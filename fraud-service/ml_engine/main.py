# main.py
# FastAPI server for the ML Fraud Inference Engine

from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import RedirectResponse
from pydantic import BaseModel, Field
from typing import Optional
from model_pipeline import detector

app = FastAPI(title="FinGuard AI ML Inference Engine", version="1.0.0")

# Enable CORS for local dev and microservice communication
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/")
def root():
    return RedirectResponse(url="/docs")

class TransactionPayload(BaseModel):
    transactionId: str
    amount: float = Field(..., ge=0.0, description="Transaction amount must be non-negative")
    merchantCategory: Optional[str] = "unknown"
    senderAccountNumber: str
    receiverAccountNumber: str
    channel: Optional[str] = "ONLINE"
    ipAddress: Optional[str] = "127.0.0.1"
    deviceFingerprint: Optional[str] = "unknown"

@app.get("/health")
def health():
    return {"status": "UP", "model_loaded": detector.is_trained}

@app.post("/api/v1/ml/evaluate")
def evaluate(payload: TransactionPayload):
    try:
        amount = float(payload.amount)
        category = (payload.merchantCategory or "").lower()
        lat_diff = 0.8 if category in ["off-shore", "restricted"] else 0.1
        lon_diff = 0.8 if category in ["off-shore", "restricted"] else 0.1
        hour_of_day = 3.0 if payload.channel == "ONLINE" else 14.0
        
        fingerprint = (payload.deviceFingerprint or "").lower()
        device_risk = 0.9 if "linux" in fingerprint else 0.1

        result = detector.predict(amount, lat_diff, lon_diff, hour_of_day, device_risk)
        
        # Dual-contract response: supports both Java camelCase (Jackson) and Python/TS snake_case
        return {
            "fraudProbability": result["fraud_probability"],
            "confidenceScore": result["confidence_score"],
            "riskLevel": result["risk_level"],
            "reason": result["reason"],
            "modelName": result["model_name"],
            "shapExplanation": result["shap_explanation"],
            "limeExplanation": result["lime_explanation"],
            **result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Inference exception: {str(e)}")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
