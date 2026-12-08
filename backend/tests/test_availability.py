from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_availability_valid_request():
    response = client.post(
        "/api/availability",
        json={
            "date": "2026-08-25",  # Tuesday
            "start_time": "10:00",
            "end_time": "16:00",
            "duration_minutes": 30,
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert data["timezone"] == "Asia/Kolkata"
    assert "available_slots" in data
    assert isinstance(data["available_slots"], list)

def test_availability_sunday_day_off():
    response = client.post(
        "/api/availability",
        json={
            "date": "2026-08-23",  # Sunday
            "start_time": "10:00",
            "end_time": "16:00",
            "duration_minutes": 30,
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert len(data["available_slots"]) == 0
    assert "note" in data
    assert "Sundays" in data["note"]

def test_availability_invalid_date():
    response = client.post(
        "/api/availability",
        json={
            "date": "invalid-date-format",
            "start_time": "10:00",
            "end_time": "16:00",
        },
    )
    assert response.status_code == 400
    data = response.json()
    assert data["error"]["code"] == "INVALID_REQUEST"
