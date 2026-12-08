# SPDX-License-Identifier: AGPL-3.0-or-later
# OAuth 2.0 для LinkedIn → secrets/linkedin.json
#
# Обычный запуск:
#   python tools/linkedin_oauth.py
#
# Если браузер показал bad state / сервер уже умер — скопируй ПОЛНЫЙ URL
# из адресной строки (с ?code=...&state=...) и:
#   python tools/linkedin_oauth.py --callback "http://127.0.0.1:8765/callback?code=...&state=..."
from __future__ import annotations

import json
import secrets
import socket
import subprocess
import sys
import threading
import time
import urllib.parse
import urllib.request
import webbrowser
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CFG = ROOT / "secrets" / "linkedin.json"
STATE_FILE = ROOT / "tools" / "out" / "linkedin_oauth_state.txt"
CODE_FILE = ROOT / "tools" / "out" / "linkedin_oauth_code.txt"
SCOPES = "openid profile email w_member_social"
AUTH = "https://www.linkedin.com/oauth/v2/authorization"
TOKEN = "https://www.linkedin.com/oauth/v2/accessToken"
USERINFO = "https://api.linkedin.com/v2/userinfo"
HOST = "127.0.0.1"
PORT = 8765
# VPN/happ DNS часто врёт NXDOMAIN для www/api.linkedin.com — обходим через DoH.
_LI_HOSTS = frozenset({"www.linkedin.com", "api.linkedin.com"})
_gai_orig = socket.getaddrinfo
_li_ip: dict[str, str] = {}
_dns_patched = False


def _doh_a(host: str) -> str:
    url = f"https://dns.google/resolve?name={urllib.parse.quote(host)}&type=A"
    with urllib.request.urlopen(url, timeout=20) as r:
        data = json.loads(r.read().decode())
    for ans in data.get("Answer") or []:
        if ans.get("type") == 1 and ans.get("data"):
            return str(ans["data"]).strip()
    raise OSError(f"DoH: нет A-записи для {host}")


def _gai_linkedin(host, port, family=0, type=0, proto=0, flags=0):
    if isinstance(host, str) and host in _LI_HOSTS:
        try:
            return _gai_orig(host, port, family, type, proto, flags)
        except OSError:
            ip = _li_ip.get(host)
            if not ip:
                ip = _doh_a(host)
                _li_ip[host] = ip
                print(f"DNS обход: {host} → {ip} (DoH)", flush=True)
            return [
                (
                    socket.AF_INET,
                    socket.SOCK_STREAM,
                    6,
                    "",
                    (ip, int(port) if port else 0),
                )
            ]
    return _gai_orig(host, port, family, type, proto, flags)


def patch_linkedin_dns() -> None:
    global _dns_patched
    if _dns_patched:
        return
    socket.getaddrinfo = _gai_linkedin  # type: ignore[assignment]
    _dns_patched = True


def load() -> dict:
    return json.loads(CFG.read_text(encoding="utf-8"))


def save(cfg: dict) -> None:
    CFG.write_text(json.dumps(cfg, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def free_port(port: int) -> None:
    """Снести чужой процесс на порту (старый OAuth), иначе bad state."""
    try:
        out = subprocess.check_output(
            ["netstat", "-ano"], text=True, encoding="utf-8", errors="replace"
        )
    except Exception:
        return
    pids: set[str] = set()
    for line in out.splitlines():
        if f":{port}" not in line or "LISTENING" not in line.upper():
            continue
        parts = line.split()
        if parts:
            pids.add(parts[-1])
    for pid in pids:
        if pid in ("0", "4"):
            continue
        try:
            subprocess.run(
                ["taskkill", "/PID", pid, "/F"],
                check=False,
                capture_output=True,
            )
            print(f"освободил порт {port}, PID {pid}")
        except Exception:
            pass


def exchange_code(cfg: dict, code: str) -> None:
    patch_linkedin_dns()
    CODE_FILE.parent.mkdir(parents=True, exist_ok=True)
    CODE_FILE.write_text(code, encoding="utf-8")
    cid = (cfg.get("client_id") or "").strip()
    secret = (cfg.get("client_secret") or "").strip()
    redirect = (cfg.get("redirect_uri") or f"http://{HOST}:{PORT}/callback").strip()
    body = urllib.parse.urlencode(
        {
            "grant_type": "authorization_code",
            "code": code,
            "redirect_uri": redirect,
            "client_id": cid,
            "client_secret": secret,
        }
    ).encode()
    req = urllib.request.Request(
        TOKEN,
        data=body,
        headers={"Content-Type": "application/x-www-form-urlencoded"},
        method="POST",
    )
    last_err: Exception | None = None
    tok = None
    for attempt in range(1, 4):
        try:
            with urllib.request.urlopen(req, timeout=45) as r:
                tok = json.loads(r.read().decode())
            break
        except Exception as e:
            last_err = e
            print(f"обмен code→token попытка {attempt}/3: {type(e).__name__}: {e}")
            time.sleep(2 * attempt)
            # urllib Request нельзя переиспользовать с тем же data? создадим заново
            req = urllib.request.Request(
                TOKEN,
                data=body,
                headers={"Content-Type": "application/x-www-form-urlencoded"},
                method="POST",
            )
    if tok is None:
        raise SystemExit(
            f"не удалось достучаться до LinkedIn token endpoint: {last_err}\n"
            f"code сохранён в {CODE_FILE} — когда сеть ок:\n"
            f"  python tools/linkedin_oauth.py --reuse-code"
        ) from last_err

    cfg["access_token"] = tok.get("access_token") or ""
    cfg["refresh_token"] = tok.get("refresh_token") or cfg.get("refresh_token") or ""
    if tok.get("expires_in"):
        cfg["expires_at"] = str(int(time.time()) + int(tok["expires_in"]))
    else:
        cfg["expires_at"] = ""

    req2 = urllib.request.Request(
        USERINFO,
        headers={"Authorization": f"Bearer {cfg['access_token']}"},
    )
    with urllib.request.urlopen(req2, timeout=45) as r:
        info = json.loads(r.read().decode())
    sub = info.get("sub") or ""
    if sub:
        cfg["person_urn"] = f"urn:li:person:{sub}"
    print("user:", info.get("name") or info.get("given_name"), cfg.get("person_urn"))
    save(cfg)
    try:
        CODE_FILE.unlink()
    except Exception:
        pass
    print("сохранено в", CFG)


def parse_callback(url: str) -> tuple[str | None, str | None, str | None]:
    u = urllib.parse.urlparse(url.strip().strip('"'))
    q = urllib.parse.parse_qs(u.query)
    code = (q.get("code") or [None])[0]
    state = (q.get("state") or [None])[0]
    err = (q.get("error_description") or q.get("error") or [None])[0]
    return code, state, err


def from_callback_url(url: str) -> int:
    cfg = load()
    code, state, err = parse_callback(url)
    if err:
        raise SystemExit(err)
    if not code:
        raise SystemExit("в URL нет code=… — скопируй адрес целиком из строки браузера")
    expected = ""
    if STATE_FILE.is_file():
        expected = STATE_FILE.read_text(encoding="utf-8").strip()
    if expected and state and state != expected:
        print("предупреждение: state не совпал с ожидаемым — всё равно меняем code")
    exchange_code(cfg, code)
    return 0


def interactive() -> int:
    cfg = load()
    cid = (cfg.get("client_id") or "").strip()
    secret = (cfg.get("client_secret") or "").strip()
    redirect = (cfg.get("redirect_uri") or f"http://{HOST}:{PORT}/callback").strip()
    if not cid or not secret:
        raise SystemExit("заполни client_id и client_secret в secrets/linkedin.json")

    free_port(PORT)
    time.sleep(0.3)

    state = secrets.token_urlsafe(16)
    STATE_FILE.parent.mkdir(parents=True, exist_ok=True)
    STATE_FILE.write_text(state, encoding="utf-8")

    code_holder: dict[str, str] = {}

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):  # noqa: N802
            u = urllib.parse.urlparse(self.path)
            if u.path != "/callback":
                self.send_response(404)
                self.end_headers()
                return
            q = urllib.parse.parse_qs(u.query)
            got_state = (q.get("state") or [None])[0]
            expected = STATE_FILE.read_text(encoding="utf-8").strip() if STATE_FILE.is_file() else state
            if got_state != expected:
                # не рвём flow: отдаём подсказку, code всё же заберём если есть
                code = (q.get("code") or [None])[0]
                self.send_response(200)
                self.send_header("Content-Type", "text/html; charset=utf-8")
                self.end_headers()
                if code:
                    code_holder["code"] = code
                    msg = (
                        "<p>state не совпал, но code принят. Можно закрыть вкладку.</p>"
                    )
                else:
                    code_holder["error"] = "bad state (нет code)"
                    msg = (
                        "<p>bad state. Скопируй полный URL из адресной строки и выполни:<br>"
                        "<code>python tools/linkedin_oauth.py --callback \"URL\"</code></p>"
                    )
                self.wfile.write(f"<html><body>{msg}</body></html>".encode())
                return
            if "error" in q:
                code_holder["error"] = (q.get("error_description") or q["error"])[0]
            else:
                code_holder["code"] = q["code"][0]
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.end_headers()
            self.wfile.write(
                "<html><body><p>Ок, можно закрыть вкладку и вернуться в терминал.</p></body></html>".encode()
            )

        def log_message(self, *_args):
            return

    httpd = HTTPServer((HOST, PORT), Handler)
    threading.Thread(target=httpd.serve_forever, daemon=True).start()

    url = (
        f"{AUTH}?response_type=code"
        f"&client_id={urllib.parse.quote(cid)}"
        f"&redirect_uri={urllib.parse.quote(redirect, safe='')}"
        f"&state={urllib.parse.quote(state)}"
        f"&scope={urllib.parse.quote(SCOPES)}"
    )
    print("1) Открой ссылку (если браузер не открыл сам):", flush=True)
    print(url, flush=True)
    print("2) Разреши доступ.", flush=True)
    print(
        "3) Если снова bad state — скопируй ПОЛНЫЙ URL из адресной строки "
        "(там должен быть code=) и пришли агенту или:\n"
        f'   python tools/linkedin_oauth.py --callback "URL"',
        flush=True,
    )
    webbrowser.open(url)

    deadline = time.time() + 300
    while time.time() < deadline:
        if "code" in code_holder or "error" in code_holder:
            break
        time.sleep(0.2)
    httpd.shutdown()

    if "error" in code_holder and "code" not in code_holder:
        raise SystemExit(code_holder["error"])
    if "code" not in code_holder:
        raise SystemExit("таймаут: не дождались callback. Запусти ещё раз или --callback")
    exchange_code(cfg, code_holder["code"])
    return 0


def main() -> int:
    if len(sys.argv) >= 2 and sys.argv[1] == "--reuse-code":
        if not CODE_FILE.is_file():
            raise SystemExit(f"нет сохранённого code: {CODE_FILE}")
        code = CODE_FILE.read_text(encoding="utf-8").strip()
        if not code:
            raise SystemExit("пустой code")
        exchange_code(load(), code)
        return 0
    if len(sys.argv) >= 3 and sys.argv[1] == "--callback":
        return from_callback_url(sys.argv[2])
    if len(sys.argv) == 2 and sys.argv[1].startswith("http"):
        return from_callback_url(sys.argv[1])
    return interactive()


if __name__ == "__main__":
    raise SystemExit(main())
