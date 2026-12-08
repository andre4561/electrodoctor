# SPDX-License-Identifier: AGPL-3.0-or-later
# Общее подключение к FTP/FTPS по secrets/ftp.json.
from __future__ import annotations

import json
import re
import ssl
from ftplib import FTP, FTP_TLS
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CFG = ROOT / "secrets" / "ftp.json"


def load_cfg() -> dict:
    cfg = json.loads(CFG.read_text(encoding="utf-8"))
    raw = str(cfg.get("host") or cfg.get("server") or "").strip()
    port = int(cfg.get("port") or 21)
    protocol = str(cfg.get("protocol") or "ftpes").strip().lower()
    m = re.match(
        r"^(?:(ftp|ftps|ftpes)://)?([^:/]+)(?::(\d+))?$",
        raw,
        re.I,
    )
    if not m:
        raise SystemExit("некорректный host в secrets/ftp.json")
    if m.group(1):
        protocol = m.group(1).lower()
    host = m.group(2)
    if m.group(3):
        port = int(m.group(3))
    if protocol in ("ftps", "implicit"):
        protocol = "ftps"
        if "port" not in cfg and not m.group(3):
            port = 990
    elif protocol in ("ftp", "plain"):
        protocol = "ftp"
    else:
        protocol = "ftpes"
    return {
        "host": host,
        "port": port,
        "user": cfg["user"],
        "password": cfg["password"],
        "remote_dir": cfg.get("remote_dir") or "/",
        "protocol": protocol,
    }


def _tls_context() -> ssl.SSLContext:
    # Панели хостинга часто с чужим/self-signed сертификатом на FTP.
    ctx = ssl.create_default_context()
    ctx.check_hostname = False
    ctx.verify_mode = ssl.CERT_NONE
    return ctx


def connect(cfg: dict, *, timeout: float = 120, pasv: bool = True) -> FTP:
    """Явный FTPS (ftpes) по умолчанию; обычный FTP — если protocol=ftp."""
    protocol = cfg.get("protocol") or "ftpes"
    if protocol == "ftp":
        ftp: FTP = FTP()
        ftp.connect(cfg["host"], cfg["port"], timeout=timeout)
        ftp.login(cfg["user"], cfg["password"])
    else:
        # ftpes = explicit TLS на 21 (то, что работает у panel.grifon-radio.ru).
        ftps = FTP_TLS(context=_tls_context())
        ftps.connect(cfg["host"], cfg["port"], timeout=timeout)
        ftps.login(cfg["user"], cfg["password"])
        ftps.prot_p()
        ftp = ftps
    ftp.encoding = "utf-8"
    try:
        ftp.sendcmd("OPTS UTF8 ON")
    except Exception:
        pass
    ftp.set_pasv(pasv)
    rd = cfg.get("remote_dir") or "/"
    if rd and rd not in (".",):
        ftp.cwd(rd)
    return ftp


def close(ftp: FTP | None) -> None:
    """Не ждём QUIT: у этого хоста ответ часто не приходит, хватает close()."""
    if ftp is None:
        return
    try:
        ftp.close()
    except Exception:
        pass
