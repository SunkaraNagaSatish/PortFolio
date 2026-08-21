from typing import Optional
from fastapi import APIRouter, Request, HTTPException, status
from pydantic import BaseModel, Field
from datetime import datetime

from app.services.google_calendar import GoogleCalendarService
from app.security.rate_limit import rate_limiter

router = APIRouter()
calendar_service = GoogleCalendarService()


class AvailabilityRequest(BaseModel):
    date: str = Field(..., description="Target date in YYYY-MM-DD format (or 'today'/'tomorrow')")
    start_time: Optional[str] = Field(default="09:00", description="Start of time window (HH:MM)")
    end_time: Optional[str] = Field(default="18:00", description="End of time window (HH:MM)")
    duration_minutes: Optional[int] = Field(default=30, ge=15, le=240, description="Slot duration in minutes")


@router.post("/availability")
async def availability_endpoint(payload: AvailabilityRequest, req: Request):
    rate_limiter.check_rate_limit(req)

    try:
        result = calendar_service.get_availability(
            date_str=payload.date,
            start_time_str=payload.start_time or "09:00",
            end_time_str=payload.end_time or "18:00",
            duration_minutes=payload.duration_minutes or 30,
        )
        return result
    except ValueError as ve:
        raise HTTPException(
            status_code=status.HTTP_400_BAD_REQUEST,
            detail={
                "error": {
                    "code": "INVALID_REQUEST",
                    "message": str(ve),
                }
            },
        )
    except Exception as e:
        raise HTTPException(
            status_code=status.HTTP_500_INTERNAL_SERVER_ERROR,
            detail={
                "error": {
                    "code": "CALENDAR_UNAVAILABLE",
                    "message": "Calendar availability calculation failed.",
                }
            },
        )
