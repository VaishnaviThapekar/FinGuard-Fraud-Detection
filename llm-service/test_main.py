from fastapi.testclient import TestClient
from unittest.mock import patch, MagicMock
from main import app

client = TestClient(app)


def test_health_endpoint():
    res = client.get("/health")
    assert res.status_code == 200
    data = res.json()
    assert data["status"] == "UP"
    assert set(data["agents_loaded"]) == {"fraud", "compliance", "advisor"}


def test_chat_routes_to_fraud_agent_with_rag_context():
    mock_rag_res = MagicMock()
    mock_rag_res.status_code = 200
    mock_rag_res.json.return_value = {
        "results": [
            {"text": "Structuring thresholds apply above $10k.", "metadata": {"filename": "aml.txt", "score": 0.94}}
        ]
    }
    with patch("main.requests.post", return_value=mock_rag_res):
        res = client.post(
            "/api/v1/llm/chat",
            json={"messages": [{"role": "user", "content": "Why was this fraud transaction flagged?"}]}
        )

    assert res.status_code == 200
    body = res.json()
    assert body["status"] == "COMPLETED"
    assert body["active_agent"] == "fraud"
    assert "[Fraud Agent Node]" in body["response"]
    assert "aml.txt" in body["response"]


def test_chat_routes_to_compliance_and_advisor_and_handles_offline_rag():
    with patch("main.requests.post", side_effect=ConnectionError("RAG offline")):
        comp_res = client.post(
            "/api/v1/llm/chat",
            json={"messages": [{"role": "user", "content": "Explain tax compliance rule 8300"}]}
        )
        assert comp_res.status_code == 200
        assert comp_res.json()["active_agent"] == "compliance"
        assert "Knowledge base search offline" in comp_res.json()["response"]

        adv_res = client.post(
            "/api/v1/llm/chat",
            json={"messages": [{"role": "user", "content": "Suggest portfolio savings allocation"}]}
        )
        assert adv_res.status_code == 200
        assert adv_res.json()["active_agent"] == "advisor"


def test_chat_handles_empty_messages_gracefully():
    res = client.post("/api/v1/llm/chat", json={"messages": []})
    assert res.status_code == 200
    assert res.json()["active_agent"] == "end"
    assert "[FinGuard Assistant Node]" in res.json()["response"]
