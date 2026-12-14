from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)


def test_record_visit_increments_counts():
    first = client.post("/api/visits").json()
    second = client.post("/api/visits").json()

    assert second["total"] == first["total"] + 1
    assert second["today"] == first["today"] + 1
