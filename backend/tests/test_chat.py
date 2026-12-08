from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_chat_non_streaming():
    response = client.post(
        "/api/chat",
        json={
            "message": "What technologies does Satish know?",
            "conversation": [],
            "stream": False,
        },
    )
    assert response.status_code == 200
    data = response.json()
    assert "answer" in data
    assert len(data["answer"]) > 0

def test_chat_invalid_empty_message():
    response = client.post(
        "/api/chat",
        json={
            "message": "",
            "conversation": [],
        },
    )
    assert response.status_code == 422  # Validation error
