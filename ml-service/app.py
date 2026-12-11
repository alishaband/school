import json
from pathlib import Path
from typing import Any

from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, Field
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.metrics.pairwise import cosine_similarity

DATA_PATH = Path(__file__).with_name("data.json")
SCHOOLS: list[dict[str, Any]] = json.loads(DATA_PATH.read_text(encoding="utf-8"))


class Preferences(BaseModel):
    board: str | None = None
    region: str | None = None
    budget: float | None = Field(default=None, gt=0)
    priorities: list[str] = Field(default_factory=list)


app = FastAPI(title="SchoolScout Recommendation Service", version="1.0.0")
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173", "http://127.0.0.1:5173"],
    allow_methods=["GET", "POST"],
    allow_headers=["*"],
)


def school_text(school: dict[str, Any]) -> str:
    return " ".join([
        school["name"],
        school["region"],
        school["board"],
        school["accent"],
        school["description"],
        *school["features"],
    ])


@app.get("/health")
def health() -> dict[str, str]:
    return {"status": "ok", "service": "schoolscout-ml"}


@app.post("/recommend")
def recommend(preferences: Preferences) -> dict[str, Any]:
    candidates = [
        school for school in SCHOOLS
        if (not preferences.board or school["board"] == preferences.board)
        and (not preferences.region or school["region"] == preferences.region)
        and (preferences.budget is None or school["feeValue"] <= preferences.budget)
    ]
    if not candidates:
        candidates = SCHOOLS[:]

    query_parts = [
        preferences.board or "",
        preferences.region or "",
        *preferences.priorities,
    ]
    query = " ".join(query_parts)
    vectorizer = TfidfVectorizer(stop_words="english")
    vectors = vectorizer.fit_transform([query, *(school_text(school) for school in candidates)])
    similarities = cosine_similarity(vectors[0:1], vectors[1:]).flatten()

    ranked = []
    for school, similarity in zip(candidates, similarities):
        rating_bonus = (school["rating"] - 3.0) / 10
        score = min(0.99, max(0.1, float(similarity) * 0.75 + rating_bonus))
        reasons = []
        if preferences.board and school["board"] == preferences.board:
            reasons.append(f"{preferences.board} curriculum match")
        if preferences.region and school["region"] == preferences.region:
            reasons.append(f"Located in {preferences.region}")
        if preferences.budget and school["feeValue"] <= preferences.budget:
            reasons.append("Within your budget")
        reasons.append(f"{school['rating']} parent rating")
        ranked.append({"school": school, "score": round(score, 3), "reasons": reasons})

    ranked.sort(key=lambda item: item["score"], reverse=True)
    return {"recommendations": ranked[:5]}
