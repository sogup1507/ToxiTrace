from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from explainability import analyze_comment

class AnalyzeRequest(BaseModel):
    text: str
    top_n: int = 5

app = FastAPI(
    title="Toxic Comment Detector API",
    description="API for multilingual toxic comment analysis",
    version="1.0.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:5173"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
def health_check():
    return {
        "status": "ok",
        "message": "Toxic Comment Detector API is running"
    }

@app.post("/analyze")
def analyze(request: AnalyzeRequest):
    result = analyze_comment(
        request.text,
        top_n=request.top_n
    )

    return {
        "text": result["text"],
        "classification": result["predicted_class"],
        "severity": result["severity"],
        "toxicity_score": result["toxic_probability_percent"],
        "explanations": result["important_terms"].to_dict(orient="records"),
        "highlighted_text": result["highlighted_text"]
    }