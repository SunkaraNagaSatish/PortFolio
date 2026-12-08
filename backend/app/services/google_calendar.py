import os
import logging
from datetime import datetime, time, timedelta, timezone
from typing import Dict, List, Any
import zoneinfo

logger = logging.getLogger(__name__)

DEFAULT_TIMEZONE = "Asia/Kolkata"

def sanitize_event_data(raw_events: List[Dict[str, Any]]) -> List[Dict[str, str]]:
    """
    CRITICAL PRIVACY FUNCTION:
    Takes raw Google Calendar events and extracts ONLY the start and end time boundaries.
    Strictly strips away:
    - title / summary
    - description
    - location
    - attendees / emails
    - private notes / attachments
    """
    sanitized = []
    for event in raw_events:
        start = event.get("start", {})
        end = event.get("end", {})
        
        start_str = start.get("dateTime") or start.get("date")
        end_str = end.get("dateTime") or end.get("date")
        
        if start_str and end_str:
            sanitized.append({
                "status": "BUSY",
                "start": start_str,
                "end": end_str,
            })
    return sanitized


class GoogleCalendarService:
    def __init__(self):
        self.client_id = os.getenv("GOOGLE_CLIENT_ID")
        self.client_secret = os.getenv("GOOGLE_CLIENT_SECRET")
        self.refresh_token = os.getenv("GOOGLE_REFRESH_TOKEN")
        self.calendar_id = os.getenv("GOOGLE_CALENDAR_ID", "primary")
        self.timezone_str = DEFAULT_TIMEZONE

    def _get_calendar_client(self):
        if not (self.client_id and self.client_secret and self.refresh_token):
            return None

        try:
            from google.oauth2.credentials import Credentials
            from googleapiclient.discovery import build

            creds = Credentials(
                token=None,
                refresh_token=self.refresh_token,
                token_uri="https://oauth2.googleapis.com/token",
                client_id=self.client_id,
                client_secret=self.client_secret,
                scopes=["https://www.googleapis.com/auth/calendar.readonly"],
            )
            service = build("calendar", "v3", credentials=creds)
            return service
        except Exception as e:
            logger.warning(f"Failed to initialize Google Calendar client: {e}")
            return None

    def get_availability(
        self,
        date_str: str,
        start_time_str: str = "09:00",
        end_time_str: str = "18:00",
        duration_minutes: int = 30,
    ) -> Dict[str, Any]:
        """
        Calculate available time slots for a specified date and time window.
        Returns ONLY sanitized free/busy slots with zero private metadata.
        """
        try:
            tz = zoneinfo.ZoneInfo(self.timezone_str)
        except Exception:
            tz = timezone(timedelta(hours=5, minutes=30), name="Asia/Kolkata")
        
        target_date = datetime.strptime(date_str, "%Y-%m-%d").date()

        # Sunday check (weekday 6 in Python)
        if target_date.weekday() == 6:
            now_str = datetime.now(tz).strftime("%Y-%m-%d %H:%M IST")
            return {
                "date": date_str,
                "current_time": now_str,
                "timezone": self.timezone_str,
                "window": {
                    "start": start_time_str,
                    "end": end_time_str,
                },
                "slot_duration_minutes": duration_minutes,
                "available_slots": [],
                "note": "Satish is not available on Sundays (day off).",
            }

        try:
            start_t = datetime.strptime(start_time_str, "%H:%M").time()
            end_t = datetime.strptime(end_time_str, "%H:%M").time()
        except ValueError as e:
            raise ValueError(f"Invalid date or time format. Expected YYYY-MM-DD and HH:MM: {e}")

        # Clamp to standard office hours (09:00 - 18:00 IST)
        office_open = time(9, 0)
        office_close = time(18, 0)
        start_t = max(start_t, office_open)
        end_t = min(end_t, office_close)

        if start_t >= end_t:
            start_t = office_open
            end_t = office_close

        window_start = datetime.combine(target_date, start_t).replace(tzinfo=tz)
        window_end = datetime.combine(target_date, end_t).replace(tzinfo=tz)

        busy_intervals = self._fetch_busy_intervals(window_start, window_end)
        available_slots = self._calculate_free_slots(
            window_start, window_end, busy_intervals, duration_minutes
        )

        now_str = datetime.now(tz).strftime("%Y-%m-%d %H:%M IST")
        return {
            "date": date_str,
            "current_time": now_str,
            "timezone": self.timezone_str,
            "window": {
                "start": start_time_str,
                "end": end_time_str,
            },
            "slot_duration_minutes": duration_minutes,
            "available_slots": available_slots,
        }

    def _fetch_busy_intervals(self, window_start: datetime, window_end: datetime) -> List[Dict[str, datetime]]:
        client = self._get_calendar_client()
        if not client:
            logger.info("Using mock availability calculations (Google Calendar OAuth keys not fully configured)")
            return self._mock_busy_intervals(window_start, window_end)

        try:
            body = {
                "timeMin": window_start.isoformat(),
                "timeMax": window_end.isoformat(),
                "timeZone": self.timezone_str,
                "items": [{"id": self.calendar_id}],
            }
            events_result = client.freebusy().query(body=body).execute()
            calendars = events_result.get("calendars", {})
            cal_data = calendars.get(self.calendar_id, {})
            busy_list = cal_data.get("busy", [])

            tz = window_start.tzinfo
            busy_intervals = []
            for b in busy_list:
                start_dt = datetime.fromisoformat(b["start"]).astimezone(tz)
                end_dt = datetime.fromisoformat(b["end"]).astimezone(tz)
                busy_intervals.append({"start": start_dt, "end": end_dt})
            return busy_intervals
        except Exception as e:
            logger.error(f"Error querying Google Calendar API: {e}")
            return self._mock_busy_intervals(window_start, window_end)

    def _mock_busy_intervals(self, window_start: datetime, window_end: datetime) -> List[Dict[str, datetime]]:
        """
        Mock busy intervals for demonstration when Google Calendar credentials are not active.
        Simulates typical meeting blocks (e.g. 11:00-12:00, 14:30-15:30).
        """
        tz = window_start.tzinfo
        date = window_start.date()
        
        b1_start = datetime.combine(date, time(11, 0)).replace(tzinfo=tz)
        b1_end = datetime.combine(date, time(12, 0)).replace(tzinfo=tz)

        b2_start = datetime.combine(date, time(14, 30)).replace(tzinfo=tz)
        b2_end = datetime.combine(date, time(15, 30)).replace(tzinfo=tz)

        busy = []
        if window_start <= b1_start < window_end:
            busy.append({"start": b1_start, "end": min(b1_end, window_end)})
        if window_start <= b2_start < window_end:
            busy.append({"start": b2_start, "end": min(b2_end, window_end)})
            
        return busy

    def _calculate_free_slots(
        self,
        window_start: datetime,
        window_end: datetime,
        busy_intervals: List[Dict[str, datetime]],
        duration_minutes: int,
    ) -> List[Dict[str, str]]:
        tz = window_start.tzinfo
        now = datetime.now(tz)
        step = timedelta(minutes=duration_minutes)
        slots = []
        current = window_start

        while current + step <= window_end:
            slot_end = current + step

            # Skip past time slots if date is today
            if current < now:
                current += timedelta(minutes=30)
                continue

            is_busy = False
            for b in busy_intervals:
                if max(current, b["start"]) < min(slot_end, b["end"]):
                    is_busy = True
                    break

            if not is_busy:
                slots.append({
                    "start": current.strftime("%H:%M"),
                    "end": slot_end.strftime("%H:%M"),
                })
            current += timedelta(minutes=30)  # Move in 30-min increments

        return slots
