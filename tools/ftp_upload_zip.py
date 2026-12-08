# SPDX-License-Identifier: AGPL-3.0-or-later
# Залить архив сайта в корень FTP/FTPS (secrets/ftp.json).
# По умолчанию: tools/out/electrodoctor-site.tar.gz
# Запуск: python tools/ftp_upload_zip.py [путь/к/архиву]
#
# Внимание: для боевого 32rumba.ru агентам и людям предпочтителен WinSCP
# (см. AGENTS.md и .cursor/rules/ftp-winscp.mdc). Python FTPS часто рвёт
# data-канал; при сбое — проверить VPN-исключения для панели/хоста.
from __future__ import annotations

import sys
from pathlib import Path

from ftp_util import close, connect, load_cfg

ROOT = Path(__file__).resolve().parents[1]
DEFAULT_TGZ = ROOT / "tools" / "out" / "electrodoctor-site.tar.gz"


def main() -> int:
    print(
        "ВНИМАНИЕ: для 32rumba.ru лучше WinSCP (FTPS), не этот скрипт. "
        "Если не коннектится — VPN не должен вести на panel/хост.",
        file=sys.stderr,
    )
    zip_path = Path(sys.argv[1]) if len(sys.argv) > 1 else DEFAULT_TGZ
    if not zip_path.is_file():
        raise SystemExit(f"нет архива: {zip_path} (сначала python tools/build_site.py)")
    cfg = load_cfg()
    remote_name = zip_path.name
    size_mb = zip_path.stat().st_size / 1024 / 1024
    proto = cfg["protocol"]
    print(f"{proto.upper()} {cfg['host']}:{cfg['port']} user={cfg['user']}")
    print(f"Загрузка {zip_path.name} ({size_mb:.1f} МБ) → {cfg['remote_dir'].rstrip('/')}/{remote_name}")
    last_err: Exception | None = None
    for pasv in (True, False):
        mode = "passive" if pasv else "active"
        print(f"попытка ({mode})…")
        ftp = connect(cfg, timeout=600, pasv=pasv)
        print("pwd:", ftp.pwd())
        try:
            try:
                ftp.delete(remote_name)
            except Exception:
                pass
            with zip_path.open("rb") as f:
                ftp.storbinary(f"STOR {remote_name}", f, blocksize=64 * 1024)
            names = []
            ftp.retrlines("NLST", names.append)
            ok = any(n.replace("\\", "/").rstrip("/").endswith(remote_name) for n in names)
            size = None
            try:
                size = ftp.size(remote_name)
            except Exception:
                pass
            close(ftp)
            if size is not None:
                print(f"размер на сервере: {size / 1024 / 1024:.1f} МБ")
            if not ok:
                print("предупреждение: имя не видно в NLST, но STOR без ошибки")
            print("Готово:", remote_name, f"({mode})")
            return 0
        except Exception as e:
            last_err = e
            print(f"не вышло ({mode}): {type(e).__name__}: {e}")
            close(ftp)
    raise SystemExit(f"загрузка не удалась: {last_err}")


if __name__ == "__main__":
    raise SystemExit(main())
