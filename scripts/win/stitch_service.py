# Label Stitch + Analyze Service v2.0.0
# Runs on Lucas_Win (Jarvis engine room), port 8084.
#
# Endpoints:
#   GET  /health  -> {"status":"ok","version":...}
#   POST /stitch  -> multipart "files" -> {"stitch_method","width","height","image_base64"}
#   POST /analyze -> multipart "files" -> {"ocr_text","stitch_method","structured":{...}}
#
# /analyze pipeline (v2.0.0):
#   OpenCV stitch (N>1) -> EasyOCR (Traditional Chinese + English, PyTorch CPU)
#   -> Ollama gemma4:e4b pure-text LLM -> structured JSON

import base64
import builtins
import json
import logging
import re
import sys
import urllib.error
import urllib.request

# Monkey-patch print to survive Windows cp1252 console / file-redirect.
# EasyOCR uses Unicode block chars (█) in its download progress bar which
# crash on cp1252. Silently skip unencodable characters.
_orig_print = builtins.print


def _safe_print(*args, **kwargs):
    try:
        _orig_print(*args, **kwargs)
    except (UnicodeEncodeError, UnicodeDecodeError):
        try:
            safe = [a.encode("ascii", "replace").decode("ascii") if isinstance(a, str) else a for a in args]
            _orig_print(*safe, **kwargs)
        except Exception:
            pass


builtins.print = _safe_print

import cv2
import easyocr
import numpy as np
import torch
from fastapi import FastAPI, File, HTTPException, UploadFile
from pydantic import BaseModel

SERVICE_VERSION = "2.2.1"
MAX_DIM_STITCH = 2000
MAX_DIM_OCR = 4000
MAX_FILES = 6
CONFIDENCE = 0.3
JPEG_QUALITY = 90

OLLAMA_URL = "http://127.0.0.1:11434/api/chat"
OLLAMA_MODEL = "gemma4:e4b"
OLLAMA_TIMEOUT = 360


def prioritize_ocr_for_llm(text: str, max_chars: int = 6000) -> str:
    """Put ingredient/nutrition lines first so LLM sees key content even if truncated."""
    lines = [ln.strip() for ln in text.splitlines() if ln.strip()]
    key = re.compile(
        r"成分|配料|ingredient|INCRED|營養|nutrition|過敏|allerg|名稱|product|"
        r"含麩|may contain|per 100|E\d{3}|\(\d{3}\)",
        re.I,
    )
    priority = [ln for ln in lines if key.search(ln)]
    rest = [ln for ln in lines if ln not in priority]
    ordered = "\n".join(priority + rest)
    return ordered[:max_chars]

logging.basicConfig(level=logging.INFO, format="%(asctime)s %(levelname)s %(message)s")
log = logging.getLogger("stitch")

app = FastAPI(title="label-stitch-analyze", version=SERVICE_VERSION)

# EasyOCR - Traditional Chinese + English, PyTorch CPU, stable on Windows
_ocr: easyocr.Reader | None = None


def get_ocr() -> easyocr.Reader:
    global _ocr
    if _ocr is None:
        log.info("Initialising EasyOCR...")
        use_gpu = torch.cuda.is_available()
        _ocr = easyocr.Reader(["ch_tra", "en"], gpu=use_gpu)
        log.info("EasyOCR ready (%s)", "GPU" if use_gpu else "CPU")
    return _ocr


# ---- image helpers -------------------------------------------------------

def decode_resized(data: bytes, max_dim: int) -> np.ndarray:
    arr = np.frombuffer(data, dtype=np.uint8)
    img = cv2.imdecode(arr, cv2.IMREAD_COLOR)
    if img is None:
        raise HTTPException(status_code=400, detail="Cannot decode image")
    h, w = img.shape[:2]
    scale = max_dim / max(h, w)
    if scale < 1:
        img = cv2.resize(img, (int(w * scale), int(h * scale)), interpolation=cv2.INTER_AREA)
    return img


def decode_b64_resized(b64: str, max_dim: int) -> np.ndarray:
    try:
        data = base64.b64decode(b64)
    except Exception as exc:
        raise HTTPException(status_code=400, detail="Invalid base64 image") from exc
    return decode_resized(data, max_dim)


def try_stitch(images: list[np.ndarray], mode: int) -> np.ndarray | None:
    stitcher = cv2.Stitcher.create(mode)
    stitcher.setPanoConfidenceThresh(CONFIDENCE)
    status, pano = stitcher.stitch(images)
    return pano if status == cv2.Stitcher_OK else None


def horizontal_concat(images: list[np.ndarray]) -> np.ndarray:
    target_h = min(img.shape[0] for img in images)
    resized = [
        cv2.resize(img, (int(img.shape[1] * target_h / img.shape[0]), target_h))
        for img in images
    ]
    return cv2.hconcat(resized)


def stitch_images(images: list[np.ndarray]) -> tuple[np.ndarray, str]:
    if len(images) == 1:
        return images[0], "single"
    pano = try_stitch(images, cv2.Stitcher_SCANS)
    if pano is not None:
        return pano, "stitch-scans"
    pano = try_stitch(images, cv2.Stitcher_PANORAMA)
    if pano is not None:
        return pano, "stitch-panorama"
    return horizontal_concat(images), "hconcat"


def encode_jpeg(img: np.ndarray) -> bytes:
    ok, encoded = cv2.imencode(".jpg", img, [cv2.IMWRITE_JPEG_QUALITY, JPEG_QUALITY])
    if not ok:
        raise RuntimeError("JPEG encode failed")
    return encoded.tobytes()


# ---- OCR helper ----------------------------------------------------------

def merge_ocr_texts(texts: list[str]) -> str:
    """Deduplicate OCR lines from multiple shots + panorama."""
    seen: set[str] = set()
    merged: list[str] = []
    for text in texts:
        for line in text.splitlines():
            line = line.strip()
            if not line:
                continue
            key = re.sub(r"\s+", " ", line).lower()
            if key in seen:
                continue
            seen.add(key)
            merged.append(line)
    return "\n".join(merged)


def run_easyocr(img: np.ndarray) -> str:
    """Run EasyOCR on a BGR numpy image; return plain text joined by newlines."""
    rgb = cv2.cvtColor(img, cv2.COLOR_BGR2RGB)
    results = get_ocr().readtext(rgb, detail=1, paragraph=False)
    lines = [text for (_, text, _conf) in (results or []) if text and str(text).strip()]
    return "\n".join(lines)


def run_easyocr_multi(images: list[np.ndarray]) -> tuple[str, str]:
    """OCR each original shot; optionally add panorama if per-shot text is thin."""
    texts: list[str] = []
    for i, img in enumerate(images):
        t = run_easyocr(img)
        log.info("easyocr shot %d: %d chars", i + 1, len(t))
        if t.strip():
            texts.append(t)

    pano, stitch_method = stitch_images(images)
    merged_shots = merge_ocr_texts(texts)

    # Panorama OCR is slow; skip when per-shot coverage already looks sufficient
    if len(images) > 1 and len(merged_shots) < 1000:
        pano_text = run_easyocr(pano)
        log.info("easyocr panorama (%s): %d chars", stitch_method, len(pano_text))
        if pano_text.strip():
            texts.append(pano_text)
        merged = merge_ocr_texts(texts)
    else:
        merged = merged_shots
        if len(images) > 1:
            log.info("skip panorama OCR — shots already %d chars", len(merged_shots))

    log.info("easyocr merged total: %d chars from %d source(s)", len(merged), len(texts))
    return merged, stitch_method


# ---- Ollama text-only LLM (two-pass: extract then explain) ---------------

LANG_RULES = (
    "LANGUAGE (CRITICAL):\n"
    "- Every string value MUST be Traditional Chinese (香港繁體中文).\n"
    "- Translate ALL English OCR text to Traditional Chinese.\n"
    "- NEVER output English for product_name, ingredients, allergens, or traces.\n"
    "- Keep E-numbers as digits (621, 322, 420).\n"
)

EXTRACT_PROMPT = (
    "You are a food label expert for Hong Kong Traditional Chinese users. "
    "Extract structured data from raw OCR text (may include multiple shots of a round label). "
    "Respond with ONLY valid JSON (no markdown):\n"
    '{"product_name": "...", "ingredients": "...", "allergens": "...", '
    '"traces": "...", '
    '"nutrition": {"energy_100g": null, "fat_100g": null, '
    '"saturated_fat_100g": null, "carbohydrates_100g": null, '
    '"sugars_100g": null, "proteins_100g": null, "salt_100g": null}}\n'
    + LANG_RULES +
    "RULES:\n"
    "- Fix OCR typos (州別→混合).\n"
    "- ingredients: list EVERY ingredient from OCR. Do NOT omit or summarize. "
    "Comma-separated.\n"
    "- Numbers per-100g; preserve decimals (4.6 not 46).\n"
    "- null for missing fields.\n"
    "- Output ONLY the JSON object."
)

EXPLAIN_PROMPT = (
    "You are a food ingredient expert for Hong Kong users. "
    "Given a comma-separated ingredients list, explain each item. "
    "Respond with ONLY valid JSON:\n"
    '{"ingredient_explanations": [{"name": "...", "explanation": "..."}]}\n'
    + LANG_RULES +
    "RULES:\n"
    "- One entry for EACH comma-separated ingredient.\n"
    "- name: ingredient name in Traditional Chinese (same as in the list).\n"
    "- explanation: one short sentence in Traditional Chinese (功能/來源).\n"
    "- Output ONLY the JSON object."
)


def _ollama_json(system: str, user: str, num_predict: int = 2048) -> dict:
    payload = {
        "model": OLLAMA_MODEL,
        "stream": False,
        "format": "json",
        "options": {"num_predict": num_predict, "temperature": 0.1},
        "messages": [
            {"role": "system", "content": system},
            {"role": "user", "content": user},
        ],
    }
    req = urllib.request.Request(
        OLLAMA_URL,
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json"},
    )
    try:
        with urllib.request.urlopen(req, timeout=OLLAMA_TIMEOUT) as resp:
            data = json.loads(resp.read())
    except (urllib.error.URLError, TimeoutError) as e:
        raise RuntimeError(f"Ollama unreachable: {e}") from e

    content = (data.get("message") or {}).get("content", "").strip()
    if not content:
        raise RuntimeError("Empty Ollama response")

    json_match = re.search(r"\{[\s\S]*\}", content)
    if not json_match:
        raise RuntimeError(f"No JSON in Ollama response: {content[:200]}")

    raw = json_match.group()
    try:
        return json.loads(raw)
    except json.JSONDecodeError:
        last_brace = raw.rfind("}")
        if last_brace > 0:
            try:
                return json.loads(raw[: last_brace + 1])
            except json.JSONDecodeError:
                pass
        raise RuntimeError(f"JSON decode failed (len={len(raw)}): {content[:300]}") from None


def call_ollama_extract(ocr_text: str) -> dict:
    focused = prioritize_ocr_for_llm(ocr_text)
    return _ollama_json(
        EXTRACT_PROMPT,
        f"OCR text from food label:\n\n{focused}",
        num_predict=2048,
    )


def call_ollama_explain(ingredients: str) -> dict:
    return _ollama_json(
        EXPLAIN_PROMPT,
        f"Ingredients list:\n\n{ingredients}",
        num_predict=4096,
    )


# ---- Endpoints -----------------------------------------------------------

class AnalyzeJsonBody(BaseModel):
    images: list[str]


def run_analyze_pipeline(images: list[np.ndarray]) -> dict:
    """Shared stitch + multi-shot EasyOCR + Ollama pipeline."""
    ocr_text, stitch_method = run_easyocr_multi(images)

    if len(ocr_text.strip()) < 10:
        raise HTTPException(status_code=422, detail="OCR returned too little text")

    structured: dict = {}
    llm_error: str | None = None
    try:
        structured = call_ollama_extract(ocr_text)
        log.info(
            "ollama extract ok: product=%s ingredients=%d chars",
            (structured.get("product_name") or "")[:40],
            len(structured.get("ingredients") or ""),
        )
        ingredients = (structured.get("ingredients") or "").strip()
        if ingredients:
            try:
                explained = call_ollama_explain(ingredients)
                structured["ingredient_explanations"] = explained.get(
                    "ingredient_explanations", []
                )
                log.info(
                    "ollama explain ok: %d entries",
                    len(structured.get("ingredient_explanations") or []),
                )
            except RuntimeError as e:
                llm_error = f"explanations failed: {e}"
                log.warning(llm_error)
    except RuntimeError as e:
        llm_error = str(e)
        log.warning("ollama extract failed: %s", e)

    return {
        "stitch_method": stitch_method,
        "ocr_text": ocr_text,
        "structured": structured,
        "llm_error": llm_error,
    }


@app.get("/health")
def health():
    return {"status": "ok", "version": SERVICE_VERSION}


@app.post("/stitch")
async def stitch_endpoint(files: list[UploadFile] = File(...)):
    if not 2 <= len(files) <= MAX_FILES:
        raise HTTPException(status_code=400, detail=f"Provide 2..{MAX_FILES} images")

    images = [decode_resized(await f.read(), MAX_DIM_STITCH) for f in files]
    pano, method = stitch_images(images)
    h, w = pano.shape[:2]
    log.info("stitch: method=%s %dx%d", method, w, h)

    return {
        "stitch_method": method,
        "width": w,
        "height": h,
        "image_base64": base64.b64encode(encode_jpeg(pano)).decode("ascii"),
    }


@app.post("/analyze")
async def analyze_endpoint(files: list[UploadFile] = File(...)):
    if not 1 <= len(files) <= MAX_FILES:
        raise HTTPException(status_code=400, detail=f"Provide 1..{MAX_FILES} images")

    log.info("analyze multipart: %d image(s)", len(files))
    images = [decode_resized(await f.read(), MAX_DIM_OCR) for f in files]
    return run_analyze_pipeline(images)


@app.post("/analyze_json")
async def analyze_json_endpoint(body: AnalyzeJsonBody):
    """JSON base64 upload — reliable from React Native iOS (FormData multipart often fails)."""
    if not 1 <= len(body.images) <= MAX_FILES:
        raise HTTPException(status_code=400, detail=f"Provide 1..{MAX_FILES} images")

    log.info("analyze_json: %d image(s)", len(body.images))
    images = [decode_b64_resized(b64, MAX_DIM_OCR) for b64 in body.images]
    return run_analyze_pipeline(images)
