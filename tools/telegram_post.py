# SPDX-License-Identifier: AGPL-3.0-or-later
# Пост в Telegram-каналы из secrets/telegram.json.
# Запуск:
#   python tools/telegram_post.py "текст"
#   python tools/telegram_post.py --git   # кратко по последнему коммиту
from __future__ import annotations

import json
import subprocess
import sys
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CFG = ROOT / "secrets" / "telegram.json"


def load_cfg() -> dict:
    if not CFG.is_file():
        raise SystemExit(f"нет {CFG}")
    return json.loads(CFG.read_text(encoding="utf-8"))


def channel_ids(cfg: dict) -> list[int | str]:
    out: list[int | str] = []
    for ch in cfg.get("channels") or []:
        if isinstance(ch, dict):
            if ch.get("id") is not None:
                out.append(ch["id"])
            elif ch.get("username"):
                out.append(str(ch["username"]))
        else:
            out.append(ch)
    return out


def api(token: str, method: str, payload: dict) -> dict:
    url = f"https://api.telegram.org/bot{token}/{method}"
    data = urllib.parse.urlencode(payload).encode("utf-8")
    req = urllib.request.Request(url, data=data, method="POST")
    try:
        with urllib.request.urlopen(req, timeout=45) as r:
            return json.loads(r.read().decode())
    except urllib.error.HTTPError as e:
        body = e.read().decode("utf-8", "replace")
        try:
            return json.loads(body)
        except Exception:
            return {"ok": False, "error_code": e.code, "description": body[:500]}


def git_summary() -> str:
    def run(*args: str) -> str:
        return subprocess.check_output(["git", *args], cwd=ROOT, text=True, encoding="utf-8").strip()

    subject = run("log", "-1", "--pretty=%s")
    body = run("log", "-1", "--pretty=%b")
    sha = run("log", "-1", "--pretty=%h")
    lines = [
        "🧬 Электродоктор Генетер — обновление",
        "",
        subject,
    ]
    if body:
        lines.append("")
        lines.append(body[:800])
    lines += ["", f"коммит {sha}", "https://32rumba.ru/"]
    return "\n".join(lines)


def main() -> int:
    cfg = load_cfg()
    token = cfg.get("bot_token") or ""
    if not token:
        raise SystemExit("пустой bot_token")

    if len(sys.argv) >= 2 and sys.argv[1] == "--git":
        text = git_summary()
    elif len(sys.argv) >= 2:
        text = " ".join(sys.argv[1:])
    else:
        raise SystemExit("usage: telegram_post.py TEXT | --git")

    chats = channel_ids(cfg)
    if not chats:
        raise SystemExit("в secrets/telegram.json нет channels")

    # проверка связи
    me = api(token, "getMe", {})
    if not me.get("ok"):
        print("getMe FAIL:", me)
        return 1
    print("bot:", (me.get("result") or {}).get("username"))

    ok_n = 0
    for chat in chats:
        res = api(
            token,
            "sendMessage",
            {
                "chat_id": str(chat),
                "text": text,
                "disable_web_page_preview": "true",
            },
        )
        if res.get("ok"):
            ok_n += 1
            print("OK ->", chat)
        else:
            print("FAIL ->", chat, res)
            # частый случай: id канала без префикса -100
            if isinstance(chat, int) and chat > 0:
                alt = int(f"-100{chat}")
                res2 = api(
                    token,
                    "sendMessage",
                    {
                        "chat_id": str(alt),
                        "text": text,
                        "disable_web_page_preview": "true",
                    },
                )
                if res2.get("ok"):
                    ok_n += 1
                    print("OK ->", alt, "(авто -100)")
                else:
                    print("FAIL ->", alt, res2)

    return 0 if ok_n else 1


if __name__ == "__main__":
    raise SystemExit(main())
