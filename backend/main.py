"""
FastAPI backend — proxies image enhancement requests to the Kaggle/ngrok model server.

Environment variables (set in backend/.env or system env):
  KAGGLE_NGROK_URL   — base URL of the ngrok tunnel exposing the Kaggle notebook
                       e.g. https://xxxx-xx-xx-xx.ngrok-free.app
  ALLOWED_ORIGINS    — comma-separated CORS origins (default: http://localhost:3000)
"""

import os
import time
import json
import httpx

from dotenv import load_dotenv
from fastapi import FastAPI, File, HTTPException, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

load_dotenv()

KAGGLE_NGROK_URL = os.getenv("KAGGLE_NGROK_URL", "").rstrip("/")
if not KAGGLE_NGROK_URL:
    raise RuntimeError(
        "KAGGLE_NGROK_URL is not set. "
        "Create backend/.env and add: KAGGLE_NGROK_URL=https://<your-ngrok-url>"
    )

_raw_origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:3000")
ALLOWED_ORIGINS = [o.strip() for o in _raw_origins.split(",") if o.strip()]

app = FastAPI(title="Low-Light Image Enhancer — Proxy API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=ALLOWED_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Shared httpx client with a generous timeout for model inference
_http_client = httpx.AsyncClient(
    timeout=httpx.Timeout(120.0),
    # Pass the ngrok browser-warning bypass header on every request
    headers={"ngrok-skip-browser-warning": "true"},
)


def _extract_upstream_error(response: httpx.Response) -> str:
    """Normalize error text coming from upstream Kaggle API responses."""
    try:
        payload = response.json()
    except Exception:
        return response.text.strip() or "Unknown upstream error"

    if isinstance(payload, dict):
        detail = payload.get("detail", payload)
    else:
        detail = payload

    if isinstance(detail, str):
        try:
            nested = json.loads(detail)
            if isinstance(nested, dict) and "detail" in nested:
                return str(nested["detail"])
        except Exception:
            pass
        return detail

    return str(detail)


@app.get("/health")
async def health():
    """Quick liveness check."""
    return {"status": "ok", "upstream": KAGGLE_NGROK_URL}


@app.post("/api/enhance/fast")
async def enhance_fast(image: UploadFile = File(...)):
    """
    Accept an image upload, forward it to the Kaggle model's fast-enhance
    endpoint, and return the JSON response unchanged.
    """
    content = await image.read()
    files = {"image": (image.filename, content, image.content_type)}

    try:
        response = await _http_client.post(
            f"{KAGGLE_NGROK_URL}/api/enhance/fast",
            files=files,
        )
    except httpx.RequestError as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Could not reach Kaggle model server: {exc}",
        )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=_extract_upstream_error(response),
        )

    return response.json()


class QualityRequest(BaseModel):
    session_id: str


@app.post("/api/enhance/quality")
async def enhance_quality(body: QualityRequest):
    """
    Forward a quality-enhancement request (by session_id) to the Kaggle model
    and return its JSON response unchanged.
    """
    try:
        response = await _http_client.post(
            f"{KAGGLE_NGROK_URL}/api/enhance/quality",
            json={"session_id": body.session_id},
        )
    except httpx.RequestError as exc:
        raise HTTPException(
            status_code=502,
            detail=f"Could not reach Kaggle model server: {exc}",
        )

    if response.status_code != 200:
        raise HTTPException(
            status_code=response.status_code,
            detail=_extract_upstream_error(response),
        )

    return response.json()
