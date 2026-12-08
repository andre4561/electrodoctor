# SPDX-License-Identifier: AGPL-3.0-or-later
"""Перевод статей диагнозов ru → en через синхронный Yandex Translate.

Параллель: несколько статей сразу (ThreadPool). Внутри статьи — пачки
строк подряд (лимит 10k). При 429 — backoff в клиенте.

Примеры:
  python tools/dx_articles_en_translate.py --limit 20
  python tools/dx_articles_en_translate.py --workers 4
  python tools/dx_articles_en_translate.py --rebuild-only
"""
from __future__ import annotations

import argparse
import re
import sys
import threading
import time
import traceback
from concurrent.futures import ThreadPoolExecutor, as_completed
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT / "tools"))

from yandex_translate import translate_batch, translate_many  # noqa: E402

RU_DIR = ROOT / "docs" / "articles" / "diagnoses" / "ru"
EN_DIR = ROOT / "docs" / "articles" / "diagnoses" / "en"
LOG_DIR = ROOT / "tools" / "out"
SKIP_EN = {"soon.en.md"}

_print_lock = threading.Lock()


def log(msg: str) -> None:
    with _print_lock:
        print(msg, flush=True)


def needs_tr(s: str) -> bool:
    return bool(re.search(r"[А-Яа-яЁё]", s))


def split_fm(text: str) -> tuple[str, str]:
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n(.*)$", text, re.S)
    if not m:
        raise ValueError("no YAML front matter")
    return m.group(1), m.group(2)


def list_missing() -> list[str]:
    ru = sorted(
        p.stem
        for p in RU_DIR.glob("*.md")
        if p.is_file() and p.name.lower() != "index.md"
    )
    have = set()
    if EN_DIR.is_dir():
        for p in EN_DIR.glob("*.en.md"):
            if p.name in SKIP_EN:
                continue
            have.add(p.name[: -len(".en.md")])
    return [s for s in ru if s not in have]


def translate_article(stem: str) -> str:
    src = RU_DIR / f"{stem}.md"
    dst = EN_DIR / f"{stem}.en.md"
    fm, body = split_fm(src.read_text(encoding="utf-8"))

    title_m = re.search(r"^Title:\s*(.+)$", fm, re.M)
    title_ru = title_m.group(1).strip() if title_m else stem
    title_en = translate_batch([title_ru])[0]

    tags_block = re.search(r"^tags:\n((?:  - .+\n)+)", fm, re.M)
    aliases_block = re.search(r"^aliases:\n((?:  - .+\n)+)", fm, re.M)
    sec_block = re.search(r"^sections:\n((?:  - .+\n?)+)", fm, re.M)
    tags_ru = re.findall(r"^  - (.+)$", tags_block.group(1), re.M) if tags_block else []
    aliases_ru = (
        re.findall(r"^  - (.+)$", aliases_block.group(1), re.M) if aliases_block else []
    )
    sections = re.findall(r"^  - (.+)$", sec_block.group(1), re.M) if sec_block else []

    tag_src = [t for t in tags_ru if needs_tr(t)]
    alias_src = [a for a in aliases_ru if needs_tr(a)]
    tag_map = dict(zip(tag_src, translate_many(tag_src))) if tag_src else {}
    alias_map = dict(zip(alias_src, translate_many(alias_src))) if alias_src else {}
    tags_en = [tag_map.get(t, t) for t in tags_ru]

    aliases_en: list[str] = []
    seen: set[str] = set()
    for a in aliases_ru:
        v = alias_map.get(a, a)
        if v not in seen:
            aliases_en.append(v)
            seen.add(v)
    if title_ru not in seen:
        aliases_en.append(title_ru)

    lines = body.splitlines()
    to_tr: list[str] = []
    line_map: list[int] = []
    for raw_line in lines:
        if not raw_line.strip() or not needs_tr(raw_line):
            line_map.append(-1)
            continue
        if re.fullmatch(r"</?table[^>]*>|</?tr>|</?td>|</?th>", raw_line.strip()):
            line_map.append(-1)
            continue
        line_map.append(len(to_tr))
        to_tr.append(raw_line)

    translated = translate_many(to_tr) if to_tr else []
    out_body_lines = [
        translated[j] if (j := line_map[i]) >= 0 else raw
        for i, raw in enumerate(lines)
    ]
    out_body = "\n".join(out_body_lines)
    if body.endswith("\n"):
        out_body += "\n"

    # мелкая правка типичной метки
    out_body = out_body.replace("** The bottom line:**", "**Essence:**")
    out_body = out_body.replace("**The bottom line:**", "**Essence:**")

    fm_lines = [
        "---",
        "lang: en",
        f"Title: {title_en}",
        "Рубрики: диагноз",
        "tags:",
        *[f"  - {t}" for t in tags_en],
        "aliases:",
        *[f"  - {a}" for a in aliases_en],
        "sections:",
        *[f"  - {s}" for s in sections],
        "---",
        "",
    ]
    EN_DIR.mkdir(parents=True, exist_ok=True)
    tmp = dst.with_suffix(dst.suffix + ".partial")
    tmp.write_text("\n".join(fm_lines) + out_body.lstrip("\n"), encoding="utf-8")
    tmp.replace(dst)
    return title_en


def rebuild_index() -> int:
    import subprocess

    r = subprocess.run(
        [sys.executable, str(ROOT / "tools" / "dx_articles_en_build.py")],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
        encoding="utf-8",
        errors="replace",
    )
    if r.returncode != 0:
        raise RuntimeError(r.stderr or r.stdout or "dx_articles_en_build failed")
    log(r.stdout.strip())
    m = re.search(r"(\d+) en articles", r.stdout or "")
    return int(m.group(1)) if m else 0


def main() -> int:
    ap = argparse.ArgumentParser(description=__doc__)
    ap.add_argument("--workers", type=int, default=1, help="параллельных статей (1 надёжнее; 2–3 быстрее, но чаще таймауты)")
    ap.add_argument("--limit", type=int, default=0, help="сколько взять из missing (0=все)")
    ap.add_argument("--offset", type=int, default=0, help="пропустить первые N missing")
    ap.add_argument("--rebuild-only", action="store_true")
    ap.add_argument(
        "--rebuild-every",
        type=int,
        default=25,
        help="пересобирать dx-articles-en.json каждые N успехов",
    )
    args = ap.parse_args()
    workers = max(1, min(8, args.workers))

    if args.rebuild_only:
        rebuild_index()
        return 0

    missing = list_missing()
    if args.offset:
        missing = missing[args.offset :]
    if args.limit and args.limit > 0:
        missing = missing[: args.limit]

    log(f"missing total queueable: {len(list_missing())} → take {len(missing)}, workers={workers}")
    if not missing:
        rebuild_index()
        return 0

    LOG_DIR.mkdir(parents=True, exist_ok=True)
    err_log = LOG_DIR / "dx_en_translate_errors.log"
    ok = 0
    fail = 0
    t0 = time.time()

    def job(stem: str) -> tuple[str, str | None, str | None]:
        try:
            title = translate_article(stem)
            return stem, title, None
        except Exception as e:
            return stem, None, f"{e}\n{traceback.format_exc()}"

    with ThreadPoolExecutor(max_workers=workers) as pool:
        futs = {pool.submit(job, s): s for s in missing}
        done_n = 0
        for fut in as_completed(futs):
            stem, title, err = fut.result()
            done_n += 1
            if err:
                fail += 1
                with open(err_log, "a", encoding="utf-8") as f:
                    f.write(f"\n=== {stem} ===\n{err}\n")
                log(f"[{done_n}/{len(missing)}] FAIL {stem}: {err.splitlines()[0]}")
            else:
                ok += 1
                log(f"[{done_n}/{len(missing)}] OK {stem} → {title}")
                if args.rebuild_every and ok % args.rebuild_every == 0:
                    try:
                        rebuild_index()
                    except Exception as e:
                        log(f"rebuild warn: {e}")

    rebuild_index()
    elapsed = time.time() - t0
    log(f"done ok={ok} fail={fail} in {elapsed/60:.1f} min; errors → {err_log if fail else '—'}")
    return 1 if fail and ok == 0 else 0


if __name__ == "__main__":
    raise SystemExit(main())
