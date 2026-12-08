# SPDX-License-Identifier: AGPL-3.0-or-later
# Пост в LinkedIn (Share / ugcPosts) из secrets/linkedin.json.
# Запуск: python tools/linkedin_post.py "текст"
#         python tools/linkedin_post.py --file path.md
from __future__ import annotations

import json
import sys
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CFG = ROOT / "secrets" / "linkedin.json"
UGC = "https://api.linkedin.com/v2/ugcPosts"


def load() -> dict:
    return json.loads(CFG.read_text(encoding="utf-8"))


def post_text(text: str) -> dict:
    # тот же обход VPN DNS, что в linkedin_oauth.py
    from linkedin_oauth import patch_linkedin_dns

    patch_linkedin_dns()
    cfg = load()
    token = (cfg.get("access_token") or "").strip()
    author = (cfg.get("person_urn") or "").strip()
    if not token or not author:
        raise SystemExit(
            "нет access_token/person_urn — сначала python tools/linkedin_oauth.py"
        )
    payload = {
        "author": author,
        "lifecycleState": "PUBLISHED",
        "specificContent": {
            "com.linkedin.ugc.ShareContent": {
                "shareCommentary": {"text": text},
                "shareMediaCategory": "NONE",
            }
        },
        "visibility": {"com.linkedin.ugc.MemberNetworkVisibility": "PUBLIC"},
    }
    data = json.dumps(payload).encode("utf-8")
    req = urllib.request.Request(
        UGC,
        data=data,
        headers={
            "Authorization": f"Bearer {token}",
            "Content-Type": "application/json",
            "X-Restli-Protocol-Version": "2.0.0",
        },
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            body = r.read().decode()
            return {
                "ok": True,
                "status": r.status,
                "id": r.headers.get("X-RestLi-Id") or r.headers.get("x-restli-id"),
                "body": body[:500] if body else "",
            }
    except urllib.error.HTTPError as e:
        err = e.read().decode("utf-8", "replace")
        return {"ok": False, "status": e.code, "body": err[:1500]}


def main() -> int:
    if len(sys.argv) >= 3 and sys.argv[1] == "--file":
        text = Path(sys.argv[2]).read_text(encoding="utf-8").strip()
    elif len(sys.argv) >= 2:
        text = " ".join(sys.argv[1:]).strip()
    else:
        raise SystemExit("usage: linkedin_post.py TEXT | --file path")
    if not text:
        raise SystemExit("пустой текст")
    res = post_text(text)
    print(json.dumps(res, ensure_ascii=False, indent=2))
    return 0 if res.get("ok") else 1


if __name__ == "__main__":
    raise SystemExit(main())
