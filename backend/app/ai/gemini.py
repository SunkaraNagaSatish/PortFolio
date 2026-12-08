import os
import json
import logging
from typing import AsyncGenerator, List, Dict, Any

from app.ai.prompt import SYSTEM_PROMPT
from app.ai.tools import TOOL_DISPATCHER, TOOL_DECLARATIONS, search_portfolio, get_project_details, get_experience, get_skills, get_availability

logger = logging.getLogger(__name__)


class GeminiService:
    def __init__(self):
        self.api_key = os.getenv("GEMINI_API_KEY")
        self.model_name = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")

    def _get_genai_client(self):
        if not self.api_key:
            return None
        try:
            from google import genai
            return genai.Client(api_key=self.api_key)
        except Exception as e:
            logger.warning(f"Failed to initialize google-genai Client: {e}")
            return None

    def execute_tool_call(self, tool_name: str, args: Dict[str, Any]) -> Any:
        """Secure execution of explicitly registered tools only."""
        if tool_name not in TOOL_DISPATCHER:
            return {"error": f"Tool '{tool_name}' is not authorized or registered."}
        
        handler = TOOL_DISPATCHER[tool_name]
        try:
            return handler(**args)
        except Exception as e:
            logger.error(f"Error executing tool '{tool_name}' with args {args}: {e}")
            return {"error": f"Failed to execute tool {tool_name}: {str(e)}"}

    async def stream_chat(
        self, message: str, conversation_history: List[Dict[str, str]]
    ) -> AsyncGenerator[str, None]:
        """
        Streams chat events as SSE JSON strings.
        Event types emitted:
        - {"type": "thinking"}
        - {"type": "tool_call", "name": "...", "args": {...}}
        - {"type": "tool_result", "name": "...", "result": {...}}
        - {"type": "text_delta", "delta": "..."}
        - {"type": "final_response", "content": "..."}
        """
        yield self._format_sse("thinking", {"status": "Analyzing request..."})

        # Heuristic intent detection for fast tool routing fallback or client initialization check
        client = self._get_genai_client()

        if not client:
            # Fallback local agent mode when GEMINI_API_KEY is not configured
            yield self._format_sse("thinking", {"status": "Processing via local portfolio knowledge agent..."})
            answer = self._offline_answer(message)
            yield self._format_sse("final_response", {"content": answer})
            return

        try:
            from google.genai import types

            # Format conversation for Gemini
            contents = []
            for item in conversation_history:
                role = "user" if item.get("role") in ["user", "human"] else "model"
                contents.append(types.Content(role=role, parts=[types.Part.from_text(text=item.get("content", ""))]))
            contents.append(types.Content(role="user", parts=[types.Part.from_text(text=message)]))

            from datetime import datetime, timedelta, timezone
            IST = timezone(timedelta(hours=5, minutes=30), name="Asia/Kolkata")
            now_str = datetime.now(IST).strftime("%Y-%m-%d %H:%M:%S IST")
            dynamic_prompt = f"{SYSTEM_PROMPT}\n\n[System Context: Current local time is {now_str}]"

            config = types.GenerateContentConfig(
                system_instruction=dynamic_prompt,
                temperature=0.2,
                tools=[types.Tool(function_declarations=TOOL_DECLARATIONS)],
            )

            # Step 1: Initial call to Gemini
            response = client.models.generate_content(
                model=self.model_name,
                contents=contents,
                config=config,
            )

            # Check if Gemini requested function calls
            function_calls = getattr(response, "function_calls", None)
            
            # If function_calls is empty, inspect candidate parts
            if not function_calls and response.candidates:
                for candidate in response.candidates:
                    if candidate.content and candidate.content.parts:
                        for part in candidate.content.parts:
                            fn_call = getattr(part, "function_call", None)
                            if fn_call:
                                if not function_calls:
                                    function_calls = []
                                function_calls.append(fn_call)

            if function_calls:
                for fn in function_calls:
                    fn_name = fn.name
                    fn_args = dict(fn.args) if hasattr(fn, "args") and fn.args else {}

                    yield self._format_sse("tool_call", {"name": fn_name, "args": fn_args})
                    
                    tool_result = self.execute_tool_call(fn_name, fn_args)
                    
                    yield self._format_sse("tool_result", {"name": fn_name, "result": tool_result})

                    # Add model request and tool response parts to contents for turn 2
                    contents.append(response.candidates[0].content)
                    
                    tool_part = types.Part.from_function_response(
                        name=fn_name,
                        response={"result": tool_result}
                    )
                    contents.append(types.Content(role="user", parts=[tool_part]))

                # Turn 2: Generate final text answer with tool result in context
                second_response = client.models.generate_content(
                    model=self.model_name,
                    contents=contents,
                    config=config,
                )
                final_text = second_response.text or "Here is the information from Satish's portfolio."
            else:
                final_text = response.text or "I searched Satish's portfolio."

            yield self._format_sse("final_response", {"content": final_text})

        except Exception as e:
            logger.error(f"Gemini API error: {e}", exc_info=True)
            yield self._format_sse("thinking", {"status": "Fallback to local knowledge engine..."})
            answer = self._offline_answer(message)
            yield self._format_sse("final_response", {"content": answer})

    def _format_sse(self, event_type: str, data: Dict[str, Any]) -> str:
        payload = {"type": event_type, **data}
        return f"data: {json.dumps(payload)}\n\n"

    def _offline_answer(self, message: str) -> str:
        msg = message.lower()
        if "availab" in msg or "free" in msg or "calendar" in msg or "tomorrow" in msg or "today" in msg:
            target_date = "today" if ("today" in msg or "now" in msg) else "tomorrow"
            avail = get_availability(date=target_date)
            slots = avail.get("available_slots", [])
            if slots:
                slot_strs = [f"🟢 {s['start']}–{s['end']} IST" for s in slots]
                return f"Satish has availability windows on {avail['date']}:\n\n" + "\n".join(slot_strs)
            return f"Satish is currently fully booked during regular hours on {avail['date']}."

        if "talentai" in msg:
            p = get_project_details("TalentAI")
            return f"**TalentAI**: {p['description']}\n\nKey features: {', '.join(p['features'][:3])}."

        if "kip bot" in msg or "kip" in msg:
            p = get_project_details("KIP Bot")
            return f"**KIP Bot**: {p['description']}\n\nTechnologies: {', '.join(p['technologies'])}."

        if "skill" in msg or "tech" in msg or "know" in msg:
            skills = get_skills()
            return f"Satish specializes in: Frontend ({', '.join(skills['skills']['frontend'][:4])}), Backend ({', '.join(skills['skills']['backend'][:3])}), and AI ({', '.join(skills['skills']['AI'][:4])})."

        res = search_portfolio(message)
        if res.get("matched_projects"):
            p = res["matched_projects"][0]
            return f"**{p['name']}**: {p['description']}"
        
        return "Satish is a Senior Full Stack & AI Developer specializing in React, FastAPI, real-time voice AI, and RAG pipelines."
