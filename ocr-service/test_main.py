import io
from PIL import Image
from fastapi.testclient import TestClient
from main import app

client = TestClient(app)


def _make_png_bytes() -> bytes:
    img = Image.new("RGB", (120, 80), color=(24, 36, 52))
    buf = io.BytesIO()
    img.save(buf, format="PNG")
    return buf.getvalue()


def test_health_endpoint():
    res = client.get("/health")
    assert res.status_code == 200
    assert res.json()["status"] == "UP"


def test_evaluate_passport_and_license_images():
    png_bytes = _make_png_bytes()

    passport_res = client.post(
        "/api/v1/ocr/evaluate",
        files={"file": ("us_passport_front.png", png_bytes, "image/png")}
    )
    assert passport_res.status_code == 200
    body = passport_res.json()
    assert body["docType"] == "PASSPORT"
    assert body["verificationCheck"]["overallStatus"] == "VERIFIED"

    license_res = client.post(
        "/api/v1/ocr/evaluate",
        files={"file": ("driving_license.png", png_bytes, "image/png")}
    )
    assert license_res.status_code == 200
    assert license_res.json()["docType"] == "DRIVING_LICENSE"


def test_rejects_empty_and_unsupported_files():
    empty_res = client.post(
        "/api/v1/ocr/evaluate",
        files={"file": ("empty.png", b"", "image/png")}
    )
    assert empty_res.status_code == 400

    bad_ext_res = client.post(
        "/api/v1/ocr/evaluate",
        files={"file": ("malware.exe", b"not-an-image", "application/octet-stream")}
    )
    assert bad_ext_res.status_code == 400
