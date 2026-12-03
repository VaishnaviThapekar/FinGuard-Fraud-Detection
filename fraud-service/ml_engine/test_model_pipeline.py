# test_model_pipeline.py
# Pytest suite for Fraud ML Detector pipeline and FastAPI inference endpoints

import pytest
from fastapi.testclient import TestClient
from main import app
from model_pipeline import detector

client = TestClient(app)


def test_pipeline_initialization():
    assert detector.is_trained is True
    assert detector.xgb_model is not None
    assert detector.iso_forest is not None


def test_prediction_output_format():
    # Evaluate sample transaction payload
    # amount, lat_diff, lon_diff, hour_of_day, device_risk
    result = detector.predict(
        amount=1200.0,
        lat_diff=0.7,
        lon_diff=0.8,
        hour_of_day=3.0,
        device_risk=0.9
    )

    assert "fraud_probability" in result
    assert "confidence_score" in result
    assert "risk_level" in result
    assert "reason" in result
    assert "model_name" in result
    assert "shap_explanation" in result
    assert "lime_explanation" in result


def test_risk_level_bounds():
    # 1. Low risk scenario
    low_risk_res = detector.predict(
        amount=10.0,
        lat_diff=0.0,
        lon_diff=0.0,
        hour_of_day=12.0,
        device_risk=0.1
    )
    assert low_risk_res["risk_level"] == "LOW"

    # 2. Critical risk scenario
    crit_risk_res = detector.predict(
        amount=5000.0,
        lat_diff=0.9,
        lon_diff=0.9,
        hour_of_day=2.0,
        device_risk=0.9
    )
    assert crit_risk_res["risk_level"] in ["HIGH", "CRITICAL"]


def test_fastapi_health_and_evaluate_dual_contract():
    health_res = client.get("/health")
    assert health_res.status_code == 200
    assert health_res.json()["status"] == "UP"
    assert health_res.json()["model_loaded"] is True

    eval_res = client.post(
        "/api/v1/ml/evaluate",
        json={
            "transactionId": "tx_test_001",
            "amount": 9500.0,
            "merchantCategory": "off-shore",
            "senderAccountNumber": "US123456",
            "receiverAccountNumber": "KY998877",
            "channel": "ONLINE",
            "deviceFingerprint": "Chrome 122 on Linux x86_64",
        },
    )
    assert eval_res.status_code == 200
    body = eval_res.json()
    # Dual contract keys for both Java (camelCase) and Python/TS (snake_case)
    assert "fraudProbability" in body and "fraud_probability" in body
    assert "riskLevel" in body and "risk_level" in body
    assert "shapExplanation" in body and "shap_explanation" in body
    assert body["riskLevel"] in ["HIGH", "CRITICAL"]


def test_fastapi_handles_null_device_and_rejects_negative_amount():
    null_fp_res = client.post(
        "/api/v1/ml/evaluate",
        json={
            "transactionId": "tx_test_002",
            "amount": 45.0,
            "senderAccountNumber": "US111",
            "receiverAccountNumber": "US222",
            "deviceFingerprint": None,
        },
    )
    assert null_fp_res.status_code == 200
    assert null_fp_res.json()["riskLevel"] == "LOW"

    neg_res = client.post(
        "/api/v1/ml/evaluate",
        json={
            "transactionId": "tx_test_neg",
            "amount": -50.0,
            "senderAccountNumber": "US111",
            "receiverAccountNumber": "US222",
        },
    )
    assert neg_res.status_code == 422
