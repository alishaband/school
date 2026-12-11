from fastapi.testclient import TestClient

from app import app

client = TestClient(app)


def test_health() -> None:
    response = client.get("/health")
    assert response.status_code == 200
    assert response.json()["status"] == "ok"


def test_recommendation_filters_and_returns_schools() -> None:
    response = client.post("/recommend", json={"board": "CBSE", "region": "Western Suburbs", "budget": 100000})
    assert response.status_code == 200
    recommendations = response.json()["recommendations"]
    assert recommendations
    assert all(item["school"]["board"] == "CBSE" for item in recommendations)
    assert all(item["school"]["feeValue"] <= 100000 for item in recommendations)
