# SPDX-License-Identifier: AGPL-3.0-or-later
# Пост в X (Twitter) из secrets/x.json (OAuth 1.0a, API v2).
# Запуск:
#   python tools/x_post.py "текст"
#   python tools/x_post.py --git
from __future__ import annotations

import base64
import hashlib
import hmac
import json
import secrets
import subprocess
import sys
import time
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CFG = ROOT / "secrets" / "x.json"
TWEET_URL = "https://api.twitter.com/2/tweets"
ME_URL = "https://api.twitter.com/2/users/me"
MAX_LEN = 280


def load_cfg() -> dict:
    if not CFG.is_file():
        raise SystemExit(f"нет {CFG}")
    return json.loads(CFG.read_text(encoding="utf-8"))


def require_oauth(cfg: dict) -> tuple[str, str, str, str]:
    keys = (
        cfg.get("api_key") or "",
        cfg.get("api_secret") or "",
        cfg.get("access_token") or "",
        cfg.get("access_token_secret") or "",
    )
    if not all(keys):
        raise SystemExit(
            "заполни secrets/x.json: api_key, api_secret, access_token, access_token_secret "
            "(developer.x.com → app → Keys and tokens, доступ Read and Write)"
        )
    return keys  # type: ignore[return-value]


def percent_encode(s: str) -> str:
    return urllib.parse.quote(str(s), safe="~-._")


def oauth1_header(
    method: str,
    url: str,
    api_key: str,
    api_secret: str,
    access_token: str,
    access_token_secret: str,
    oauth_extra: dict[str, str] | None = None,
) -> str:
    oauth: dict[str, str] = {
        "oauth_consumer_key": api_key,
        "oauth_nonce": secrets.token_hex(16),
        "oauth_signature_method": "HMAC-SHA1",
        "oauth_timestamp": str(int(time.time())),
        "oauth_token": access_token,
        "oauth_version": "1.0",
    }
    if oauth_extra:
        oauth.update(oauth_extra)

    # для signature base — только oauth_* (тело JSON в v2 не входит в подпись)
    items = sorted((k, percent_encode(v)) for k, v in oauth.items())
    param_str = "&".join(f"{k}={v}" for k, v in items)
    base = "&".join(
        [
            method.upper(),
            percent_encode(url),
            percent_encode(param_str),
        ]
    )
    signing_key = f"{percent_encode(api_secret)}&{percent_encode(access_token_secret)}"
    dig = hmac.new(signing_key.encode(), base.encode(), hashlib.sha1).digest()
    oauth["oauth_signature"] = base64.b64encode(dig).decode()

    auth = ", ".join(
        f'{percent_encode(k)}="{percent_encode(v)}"' for k, v in sorted(oauth.items())
    )
    return "OAuth " + auth


def api_json(
    method: str,
    url: str,
    cfg: dict,
    body: dict | None = None,
) -> dict:
    api_key, api_secret, access_token, access_token_secret = require_oauth(cfg)
    headers = {
        "Authorization": oauth1_header(
            method, url, api_key, api_secret, access_token, access_token_secret
        ),
        "Content-Type": "application/json",
    }
    data = None if body is None else json.dumps(body).encode("utf-8")
    req = urllib.request.Request(url, data=data, headers=headers, method=method)
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            raw = r.read().decode()
            return json.loads(raw) if raw else {}
    except Exception as e:
        if hasattr(e, "read"):
            err = e.read().decode("utf-8", "replace")  # type: ignore[attr-defined]
            try:
                return {"ok": False, "http_error": getattr(e, "code", None), "body": json.loads(err)}
            except Exception:
                return {"ok": False, "http_error": getattr(e, "code", None), "body": err[:800]}
        raise


def clip(text: str, limit: int = MAX_LEN) -> str:
    text = text.strip()
    if len(text) <= limit:
        return text
    return text[: limit - 1].rstrip() + "…"


def git_summary() -> str:
    def run(*args: str) -> str:
        return subprocess.check_output(
            ["git", *args], cwd=ROOT, text=True, encoding="utf-8"
        ).strip()

    subject = run("log", "-1", "--pretty=%s")
    sha = run("log", "-1", "--pretty=%h")
    # короткий твит: заголовок + ссылки
    return clip(f"Electrodoctor update: {subject}\n{sha}\nhttps://32rumba.ru/")


def main() -> int:
    cfg = load_cfg()
    if len(sys.argv) >= 2 and sys.argv[1] == "--git":
        text = git_summary()
    elif len(sys.argv) >= 2:
        text = clip(" ".join(sys.argv[1:]))
    else:
        raise SystemExit("usage: x_post.py TEXT | --git")

    me = api_json("GET", ME_URL, cfg)
    if "data" in me:
        u = me["data"]
        print("account:", u.get("username"), u.get("id"))
        if not cfg.get("username") and u.get("username"):
            cfg["username"] = u["username"]
            CFG.write_text(
                json.dumps(cfg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8"
            )
    else:
        print("users/me:", me)
        # всё равно пробуем твит — иногда me закрыт тарифом, а tweets открыты

    res = api_json("POST", TWEET_URL, cfg, {"text": text})
    data = res.get("data") or {}
    if data.get("id"):
        uname = cfg.get("username") or "i"
        print("OK", f"https://x.com/{uname}/status/{data['id']}")
        return 0
    print("FAIL", json.dumps(res, ensure_ascii=False)[:1200])
    return 1


if __name__ == "__main__":
    raise SystemExit(main())
