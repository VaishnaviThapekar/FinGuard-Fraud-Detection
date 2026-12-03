from unittest.mock import patch, MagicMock
from types import SimpleNamespace
from fastapi.testclient import TestClient
from main import app, embeddings_model

client = TestClient(app)


def test_health_and_deterministic_embeddings():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] == "UP"

    vec = embeddings_model.embed_query("IRS Section 162 compliance rule")
    assert len(vec) == 1536


def test_upload_and_retrieve_offline_qdrant_fallback():
    with patch("main.get_qdrant_client", return_value=None):
        up_res = client.post(
            "/api/v1/rag/upload",
            files={"file": ("policy.txt", b"AML monitoring threshold rules", "text/plain")},
            data={"category": "COMPLIANCE"}
        )
        assert up_res.status_code == 200
        assert up_res.json()["status"] == "MOCKED_SUCCESS"

        ret_res = client.post(
            "/api/v1/rag/retrieve",
            json={"query": "tax compliance fees", "limit": 2}
        )
        assert ret_res.status_code == 200
        body = ret_res.json()
        assert body["search_mode"] == "HYBRID_FALLBACK"
        assert len(body["results"]) >= 1


def test_hybrid_vector_and_keyword_fusion_with_qdrant():
    mock_client = MagicMock()
    mock_client.search.return_value = [
        SimpleNamespace(
            id="pt-1",
            score=0.80,
            payload={"text": "Wire transfers over $10,000 require reporting.", "filename": "bsa.txt", "category": "AML"}
        )
    ]
    mock_client.scroll.return_value = (
        [
            SimpleNamespace(
                id="pt-1",
                payload={"text": "Wire transfers over $10,000 require reporting.", "filename": "bsa.txt", "category": "AML"}
            )
        ],
        None
    )

    with patch("main.get_qdrant_client", return_value=mock_client):
        res = client.post(
            "/api/v1/rag/retrieve",
            json={"query": "wire transfers reporting", "limit": 3}
        )

    assert res.status_code == 200
    data = res.json()
    assert data["search_mode"] == "HYBRID_VECTOR_KEYWORD"
    assert len(data["results"]) == 1
    assert data["results"][0]["metadata"]["filename"] == "bsa.txt"
    assert data["results"][0]["metadata"]["keyword_score"] == 1.0
