# SPDX-License-Identifier: AGPL-3.0-or-later
"""Синхронный клиент Yandex Translate API v2.

Режим: POST /translate/v2/translate — ответ сразу (не Operation/поллинг).
Секреты: secrets/yandex_translate.json, иначе secrets/yandex.json.
HTTP через requests — connect/read timeout надёжнее urllib на Windows.
"""
from __future__ import annotations

import json
import time
from pathlib import Path

import requests

ROOT = Path(__file__).resolve().parents[1]
URL = "https://translate.api.cloud.yandex.net/translate/v2/translate"
MAX_CHARS = 8000
MAX_LINES = 12
MAX_ONE = 3500
DEFAULT_TIMEOUT = (5, 15)  # connect, read

_creds: tuple[str, str] | None = None
_session: requests.Session | None = None


def load_credentials() -> tuple[str, str]:
    global _creds
    if _creds:
        return _creds
    for name in ("yandex_translate.json", "yandex.json"):
        path = ROOT / "secrets" / name
        if not path.is_file():
            continue
        raw = json.loads(path.read_text(encoding="utf-8"))
        if isinstance(raw, list):
            raw = raw[0]
        key = (raw.get("api_key") or "").strip()
        folder = (raw.get("folder_id") or "").strip()
        if key:
            _creds = (key, folder)
            return _creds
    raise FileNotFoundError(
        "Нет api_key в secrets/yandex_translate.json или secrets/yandex.json"
    )


def _sess() -> requests.Session:
    global _session
    if _session is None:
        _session = requests.Session()
    return _session


def _split_long(s: str) -> list[str]:
    if len(s) <= MAX_ONE:
        return [s]
    parts: list[str] = []
    rest = s
    while len(rest) > MAX_ONE:
        cut = rest.rfind(" ", 0, MAX_ONE)
        if cut < MAX_ONE // 2:
            cut = MAX_ONE
        parts.append(rest[:cut])
        rest = rest[cut:].lstrip()
    if rest:
        parts.append(rest)
    return parts


def translate_batch(
    texts: list[str],
    *,
    source: str = "ru",
    target: str = "en",
    timeout: tuple[float, float] | float = DEFAULT_TIMEOUT,
) -> list[str]:
    """Синхронный перевод списка строк. Пустые не шлём."""
    if not texts:
        return []
    key, folder = load_credentials()
    idx = [i for i, t in enumerate(texts) if (t or "").strip()]
    payload = [texts[i] for i in idx]
    if not payload:
        return list(texts)

    body: dict = {
        "texts": payload,
        "sourceLanguageCode": source,
        "targetLanguageCode": target,
        "format": "PLAIN_TEXT",
    }
    if folder:
        body["folderId"] = folder
    headers = {
        "Content-Type": "application/json",
        "Authorization": f"Api-Key {key}",
    }

    last_err: Exception | None = None
    for attempt in range(4):
        try:
            r = _sess().post(URL, json=body, headers=headers, timeout=timeout)
            if r.status_code in (429, 500, 502, 503, 504) and attempt < 3:
                last_err = RuntimeError(f"HTTP {r.status_code}: {r.text[:200]}")
                time.sleep(0.8 * (2**attempt))
                continue
            if r.status_code >= 400:
                raise RuntimeError(f"HTTP {r.status_code}: {r.text[:500]}")
            out = r.json()
            tr = [x["text"] for x in out["translations"]]
            if len(tr) != len(payload):
                raise RuntimeError(f"len mismatch {len(tr)} vs {len(payload)}")
            result = list(texts)
            for i, t in zip(idx, tr):
                result[i] = t
            return result
        except (requests.Timeout, requests.ConnectionError) as e:
            last_err = e
            if attempt < 3:
                time.sleep(0.8 * (2**attempt))
                continue
            raise
    raise RuntimeError(f"translate failed: {last_err}")


def translate_many(
    texts: list[str],
    *,
    source: str = "ru",
    target: str = "en",
    pause: float = 0.15,
) -> list[str]:
    """Пачки sync-запросов; длинные строки режутся и склеиваются."""
    result: list[str] = [""] * len(texts)
    batch_src: list[tuple[int, str]] = []
    size = 0

    def flush() -> None:
        nonlocal batch_src, size
        if not batch_src:
            return
        chunks = [c for _, c in batch_src]
        tr = translate_batch(chunks, source=source, target=target)
        bucket: dict[int, list[str]] = {}
        for (ri, _), t in zip(batch_src, tr):
            bucket.setdefault(ri, []).append(t)
        for ri, parts in bucket.items():
            prev = result[ri]
            joined = " ".join(parts) if len(parts) > 1 else parts[0]
            result[ri] = (prev + " " + joined).strip() if prev else joined
        batch_src, size = [], 0
        time.sleep(pause)

    for i, t in enumerate(texts):
        for c in _split_long(t) if t else [t or ""]:
            add = len(c) + 1
            if batch_src and (size + add > MAX_CHARS or len(batch_src) >= MAX_LINES):
                flush()
            batch_src.append((i, c))
            size += add
    flush()
    return result


if __name__ == "__main__":
    print(translate_batch(["Бессонница", "проверка синхронного режима"]))
