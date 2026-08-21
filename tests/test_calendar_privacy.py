from app.services.google_calendar import sanitize_event_data, GoogleCalendarService

def test_calendar_privacy_sanitization():
    """
    STRICT PRIVACY TEST:
    Simulate a raw Google Calendar API response containing sensitive internal details.
    Verify that sanitize_event_data completely strips titles, attendee emails, descriptions, and locations.
    """
    raw_events = [
        {
            "summary": "Confidential Board Meeting",
            "description": "Discussing secret acquisition of Startup X",
            "location": "Room 402 / Zoom link https://private.zoom.us/j/123456",
            "attendees": [
                {"email": "ceo@company.com", "responseStatus": "accepted"},
                {"email": "recruiter@company.com", "responseStatus": "accepted"},
            ],
            "start": {"dateTime": "2026-08-25T10:00:00+05:30"},
            "end": {"dateTime": "2026-08-25T11:30:00+05:30"},
        },
        {
            "summary": "Doctor Appointment — Personal Medical",
            "description": "Confidential patient notes",
            "location": "City Clinic",
            "start": {"dateTime": "2026-08-25T14:00:00+05:30"},
            "end": {"dateTime": "2026-08-25T15:00:00+05:30"},
        },
    ]

    sanitized = sanitize_event_data(raw_events)

    # Convert sanitized result to string representation
    result_str = str(sanitized)

    # Verify zero sensitive details leaked
    assert "Confidential Board Meeting" not in result_str
    assert "Discussing secret acquisition" not in result_str
    assert "ceo@company.com" not in result_str
    assert "recruiter@company.com" not in result_str
    assert "Doctor Appointment" not in result_str
    assert "City Clinic" not in result_str
    assert "Room 402" not in result_str

    # Verify output structure
    for slot in sanitized:
        assert set(slot.keys()) == {"status", "start", "end"}
        assert slot["status"] == "BUSY"
