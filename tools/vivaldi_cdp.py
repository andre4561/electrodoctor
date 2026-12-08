# -*- coding: utf-8 -*-
"""CDP-хелпер для уже запущенного Vivaldi (--remote-debugging-port=9222).

Зачем: сессия LinkedIn/логины Andre живут в Vivaldi. Selenium+ChromeDriver
к Vivaldi ломается из-за номера версии (8.2.x vs Chrome). Сырой CDP надёжнее.

Примеры:
  python tools/vivaldi_cdp.py status
  python tools/vivaldi_cdp.py start          # если Vivaldi закрыт
  python tools/vivaldi_cdp.py open URL
  python tools/vivaldi_cdp.py eval 'document.title'
"""
from __future__ import annotations

import argparse
import json
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

try:
    import websocket  # websocket-client
except ImportError:
    sys.exit("нужен пакет websocket-client: pip install websocket-client")

CDP = "http://127.0.0.1:9222"
VIVALDI = Path(r"C:\Users\1\AppData\Local\Vivaldi\Application\vivaldi.exe")
USER_DATA = Path(r"C:\Users\1\AppData\Local\Vivaldi\User Data")


def http_json(path: str, method: str = "GET", timeout: float = 10):
    req = urllib.request.Request(CDP + path, method=method)
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return json.loads(r.read().decode())


def cdp_up() -> bool:
    try:
        http_json("/json/version", timeout=2)
        return True
    except Exception:
        return False


def start_vivaldi() -> None:
    if not VIVALDI.is_file():
        raise SystemExit(f"нет Vivaldi: {VIVALDI}")
    if cdp_up():
        print("CDP уже слушает 9222")
        return
    subprocess.Popen(
        [
            str(VIVALDI),
            "--remote-debugging-port=9222",
            "--remote-allow-origins=*",
            f"--user-data-dir={USER_DATA}",
        ],
        stdout=subprocess.DEVNULL,
        stderr=subprocess.DEVNULL,
    )
    for _ in range(40):
        if cdp_up():
            print(json.dumps(http_json("/json/version"), ensure_ascii=False, indent=2))
            return
        time.sleep(0.25)
    raise SystemExit("Vivaldi стартовал, но CDP 9222 не ответил")


class CDPSession:
    def __init__(self, ws_url: str, timeout: float = 120):
        self.ws = websocket.create_connection(ws_url, timeout=timeout)
        self.ws.settimeout(timeout)
        self._id = 0

    def call(self, method, params=None, timeout=90, session_id=None):
        self._id += 1
        msg_id = self._id
        payload = {"id": msg_id, "method": method, "params": params or {}}
        if session_id:
            payload["sessionId"] = session_id
        self.ws.send(json.dumps(payload))
        deadline = time.time() + timeout
        while time.time() < deadline:
            try:
                data = json.loads(self.ws.recv())
            except websocket.WebSocketTimeoutException:
                continue
            if data.get("id") == msg_id:
                if "error" in data:
                    raise RuntimeError(data["error"])
                return data.get("result", {})
        raise TimeoutError(method)

    def eval(self, expression, session_id=None):
        r = self.call(
            "Runtime.evaluate",
            {"expression": expression, "returnByValue": True, "awaitPromise": True},
            session_id=session_id,
        )
        if r.get("exceptionDetails"):
            raise RuntimeError(r["exceptionDetails"])
        return r.get("result", {}).get("value")

    def close(self):
        try:
            self.ws.close()
        except Exception:
            pass


def browser_session() -> CDPSession:
    if not cdp_up():
        raise SystemExit("CDP 9222 молчит — сначала: python tools/vivaldi_cdp.py start")
    ver = http_json("/json/version")
    return CDPSession(ver["webSocketDebuggerUrl"])


def open_url(url: str) -> str:
    """Открыть URL во вкладке, вернуть sessionId flatten-attach."""
    bs = browser_session()
    try:
        bs.call("Target.setDiscoverTargets", {"discover": True})
        tid = bs.call("Target.createTarget", {"url": url})["targetId"]
        time.sleep(0.5)
        sid = bs.call("Target.attachToTarget", {"targetId": tid, "flatten": True})[
            "sessionId"
        ]
        try:
            bs.call("Runtime.enable", session_id=sid, timeout=15)
        except Exception:
            pass
        print(sid)
        return sid
    finally:
        # сокет браузера оставлять нельзя закрывать, если caller продолжает —
        # здесь CLI только печатает sid; для одноразового open закрываем.
        bs.close()


def cmd_eval(expr: str) -> None:
    """Выполнить JS на первой http(s)-вкладке."""
    bs = browser_session()
    try:
        bs.call("Target.setDiscoverTargets", {"discover": True})
        pages = [
            t
            for t in http_json("/json/list")
            if t.get("type") == "page" and (t.get("url") or "").startswith("http")
        ]
        if not pages:
            raise SystemExit("нет http-вкладок")
        tid = pages[0]["id"]
        sid = bs.call("Target.attachToTarget", {"targetId": tid, "flatten": True})[
            "sessionId"
        ]
        val = bs.eval(expr, session_id=sid)
        print(json.dumps(val, ensure_ascii=False, indent=2) if not isinstance(val, str) else val)
    finally:
        bs.close()


def main(argv: list[str] | None = None) -> None:
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="cmd", required=True)
    sub.add_parser("status", help="json/version или ошибка")
    sub.add_parser("start", help="запустить Vivaldi с CDP 9222")
    p_open = sub.add_parser("open", help="новая вкладка с URL")
    p_open.add_argument("url")
    p_eval = sub.add_parser("eval", help="JS на первой http-вкладке")
    p_eval.add_argument("expr")
    args = p.parse_args(argv)

    if args.cmd == "status":
        if not cdp_up():
            raise SystemExit("CDP 9222 недоступен")
        print(json.dumps(http_json("/json/version"), ensure_ascii=False, indent=2))
    elif args.cmd == "start":
        start_vivaldi()
    elif args.cmd == "open":
        open_url(args.url)
    elif args.cmd == "eval":
        cmd_eval(args.expr)


if __name__ == "__main__":
    main()
