import re
from typing import Dict, Any, List, Optional
from datetime import datetime, timedelta

from app.knowledge.profile import PROFILE
from app.knowledge.skills import SKILLS, METRICS, BADGES
from app.knowledge.experience import EXPERIENCE
from app.knowledge.projects import PROJECTS
from app.knowledge.current_work import CURRENT_WORK
from app.knowledge.resume import RESUME_TEXT
from app.services.google_calendar import GoogleCalendarService
from app.services.telegram_notify import telegram_notifier

calendar_service = GoogleCalendarService()

def search_portfolio(query: str) -> Dict[str, Any]:
    """Search portfolio knowledge base and Resume.txt using keyword matching."""
    q = query.lower()
    results = {
        "matched_projects": [],
        "matched_skills": [],
        "matched_experience": [],
        "profile_summary": None,
        "resume_matches": [],
    }

    for p in PROJECTS:
        if (
            q in p["name"].lower()
            or q in p["description"].lower()
            or any(q in tech.lower() for tech in p.get("technologies", []))
            or any(q in feat.lower() for feat in p.get("features", []))
        ):
            results["matched_projects"].append(p)

    for category, skill_list in SKILLS.items():
        matched = [s for s in skill_list if q in s.lower()]
        if matched or q in category.lower():
            results["matched_skills"].append({"category": category, "skills": skill_list if q in category.lower() else matched})

    for exp in EXPERIENCE:
        if (
            q in exp["company"].lower()
            or q in exp["role"].lower()
            or any(q in h.lower() for h in exp.get("highlights", []))
        ):
            results["matched_experience"].append(exp)

    if q in PROFILE["summary"].lower() or q in PROFILE["role"].lower() or q in "satish":
        results["profile_summary"] = PROFILE

    if RESUME_TEXT:
        lines = RESUME_TEXT.split("\n")
        matched_lines = [line.strip() for line in lines if q in line.lower() and line.strip()]
        if matched_lines:
            results["resume_matches"] = matched_lines[:10]

    return results


def get_project_details(project_name: str) -> Dict[str, Any]:
    """Get full technical details for a specific project."""
    pn = project_name.lower()
    for p in PROJECTS:
        if pn in p["name"].lower() or p["name"].lower() in pn:
            return p
    return {"error": f"Project '{project_name}' not found in portfolio."}


def get_experience(query: Optional[str] = None) -> List[Dict[str, Any]]:
    """Get career work history."""
    if not query:
        return EXPERIENCE
    q = query.lower()
    filtered = [
        e for e in EXPERIENCE
        if q in e["company"].lower() or q in e["role"].lower() or any(q in h.lower() for h in e.get("highlights", []))
    ]
    return filtered if filtered else EXPERIENCE


def get_skills(category: Optional[str] = None) -> Dict[str, Any]:
    """Get technical skills by category (e.g. frontend, backend, AI, database, cloud)."""
    if not category:
        return {"skills": SKILLS, "metrics": METRICS, "badges": BADGES}
    
    cat_lower = category.lower()
    for key, val in SKILLS.items():
        if cat_lower in key.lower():
            return {key: val}
            
    return {"skills": SKILLS}


def get_availability(
    date: str,
    start_time: str = "09:00",
    end_time: str = "18:00",
    duration_minutes: int = 30,
) -> Dict[str, Any]:
    """
    Check Satish's calendar availability for a given date (YYYY-MM-DD) and time range (HH:MM).
    Returns available time slots in IST (Asia/Kolkata) without exposing event names.
    """
    from datetime import datetime, timedelta, timezone
    IST = timezone(timedelta(hours=5, minutes=30), name="Asia/Kolkata")
    now_ist = datetime.now(IST)

    resolved_date = date
    if date.lower() in ["today", "now"]:
        resolved_date = now_ist.strftime("%Y-%m-%d")
    elif date.lower() == "tomorrow":
        resolved_date = (now_ist + timedelta(days=1)).strftime("%Y-%m-%d")

    return calendar_service.get_availability(
        date_str=resolved_date,
        start_time_str=start_time,
        end_time_str=end_time,
        duration_minutes=duration_minutes,
    )


def send_contact_message(
    message: str,
    name: Optional[str] = None,
    contact_info: Optional[str] = None,
) -> Dict[str, Any]:
    """
    Deliver a visitor's message directly to Satish (via Telegram) when they
    want to get in touch, rather than just checking availability.
    """
    if not message or not message.strip():
        return {"delivered": False, "reason": "Message is empty."}

    return telegram_notifier.send_message(
        name=(name or "").strip(),
        contact_info=(contact_info or "").strip(),
        message=message.strip(),
    )


# Registered tool dictionary for backend routing
TOOL_DISPATCHER = {
    "search_portfolio": search_portfolio,
    "get_project_details": get_project_details,
    "get_experience": get_experience,
    "get_skills": get_skills,
    "get_availability": get_availability,
    "send_contact_message": send_contact_message,
}

# Declarations for Gemini API function calling schema
TOOL_DECLARATIONS = [
    {
        "name": "search_portfolio",
        "description": "Search Satish's portfolio and Resume.txt for skills, projects, background, and achievements.",
        "parameters": {
            "type": "OBJECT",
            "properties": {
                "query": {"type": "STRING", "description": "The search term or topic (e.g. RAG, voice, React, Motherson, Captelex)."}
            },
            "required": ["query"],
        },
    },
    {
        "name": "get_project_details",
        "description": "Get technical details, architecture, responsibilities and results for a specific project.",
        "parameters": {
            "type": "OBJECT",
            "properties": {
                "project_name": {"type": "STRING", "description": "Name of the project (e.g. TalentAI, KIP Bot, AI Email Automation & Ticket Management Platform)."}
            },
            "required": ["project_name"],
        },
    },
    {
        "name": "get_experience",
        "description": "Get Satish's work history, companies, roles, and key achievements.",
        "parameters": {
            "type": "OBJECT",
            "properties": {
                "query": {"type": "STRING", "description": "Optional search term to filter work history."}
            },
        },
    },
    {
        "name": "get_skills",
        "description": "Get Satish's technical skills by category (frontend, backend, AI, GenAI, cloud, database).",
        "parameters": {
            "type": "OBJECT",
            "properties": {
                "category": {"type": "STRING", "description": "Skill category to query (e.g., AI, frontend, backend)."}
            },
        },
    },
    {
        "name": "get_availability",
        "description": "Check Satish's Google Calendar availability and open meeting time slots for a given date.",
        "parameters": {
            "type": "OBJECT",
            "properties": {
                "date": {"type": "STRING", "description": "Target date in YYYY-MM-DD format (or 'today' / 'tomorrow')."},
                "start_time": {"type": "STRING", "description": "Start time in HH:MM format (default: '09:00')."},
                "end_time": {"type": "STRING", "description": "End time in HH:MM format (default: '18:00')."},
                "duration_minutes": {"type": "INTEGER", "description": "Duration of slot in minutes (default: 30)."},
            },
            "required": ["date"],
        },
    },
    {
        "name": "send_contact_message",
        "description": "Deliver a visitor's message directly to Satish when they want to get in touch, ask something off-script, or leave feedback. Ask for their name and a way to reach them (email or phone) before sending if they haven't given one.",
        "parameters": {
            "type": "OBJECT",
            "properties": {
                "message": {"type": "STRING", "description": "The message content to deliver to Satish."},
                "name": {"type": "STRING", "description": "The visitor's name, if given."},
                "contact_info": {"type": "STRING", "description": "The visitor's email or phone number, if given, so Satish can reply."},
            },
            "required": ["message"],
        },
    },
]
