from typing import List, Optional, Dict, Any
from fastapi import APIRouter, Depends, Request, HTTPException
from fastapi.responses import StreamingResponse, JSONResponse
from pydantic import BaseModel, Field

from app.ai.gemini import GeminiService
from app.security.rate_limit import rate_limiter

router = APIRouter()
gemini_service = GeminiService()


class MessageItem(BaseModel):
    role: str = Field(default="user", description="Role of the message author (user/model)")
    content: str = Field(..., description="Message text content")


class ChatRequest(BaseModel):
    message: str = Field(..., min_length=1, max_length=2000, description="User's query")
    conversation: Optional[List[MessageItem]] = Field(default_factory=list, description="Prior conversation history")
    stream: Optional[bool] = Field(default=True, description="Whether to stream response via SSE")


@router.post("/chat")
async def chat_endpoint(request_data: ChatRequest, req: Request):
    # Enforce rate limit
    rate_limiter.check_rate_limit(req)

    history = [item.model_dump() for item in request_data.conversation] if request_data.conversation else []

    if request_data.stream:
        return StreamingResponse(
            gemini_service.stream_chat(
                message=request_data.message,
                conversation_history=history,
            ),
            media_type="text/event-stream",
            headers={
                "Cache-Control": "no-cache",
                "Connection": "keep-alive",
                "X-Accel-Buffering": "no",
            },
        )
    else:
        # Non-streaming JSON response aggregation
        tool_activity = []
        final_answer = ""

        async for sse_item in gemini_service.stream_chat(request_data.message, history):
            if sse_item.startswith("data: "):
                try:
                    payload = sse_item[6:].strip()
                    import json
                    event = json.loads(payload)
                    if event["type"] in ["tool_call", "tool_result", "thinking"]:
                        tool_activity.append(event)
                    elif event["type"] == "final_response":
                        final_answer = event.get("content", "")
                except Exception:
                    pass

        return JSONResponse(
            content={
                "answer": final_answer,
                "tool_activity": tool_activity,
            }
        )
