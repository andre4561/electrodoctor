# SPDX-License-Identifier: AGPL-3.0-or-later
# Статическая сборка docs/ → tools/out/site/ (как preview.py, без Jekyll).
# Архив: tools/out/electrodoctor-site.tar.gz (PAX/UTF-8 — для Linux-хостинга).
# Исходные .md на сайт не копируются — только готовый HTML.
#
# Запуск: python tools/build_site.py
from __future__ import annotations

import html
import os
import re
import shutil
import tarfile
from pathlib import Path
from urllib.parse import quote

import markdown

import article_seo

ROOT = Path(__file__).resolve().parents[1]
DOCS = ROOT / "docs"
OUT = ROOT / "tools" / "out" / "site"
TGZ = ROOT / "tools" / "out" / "electrodoctor-site.tar.gz"
OLD_ZIP = ROOT / "tools" / "out" / "electrodoctor-site.zip"

SKIP_DIRS = {"_layouts", "_includes", ".git"}
# site-inject.html — счётчики на хосте правят вручную; в архив не кладём, чтобы не затереть.
SKIP_FILES = {"_config.yml", "site-inject.html"}
SKIP_SUFFIXES = {".zip"}  # не тащить архивы внутрь выкладки
FM = re.compile(r"^---\r?\n(.*?)\r?\n---\r?\n", re.S)


def front_matter(text: str):
    m = FM.match(text)
    if not m:
        return {}, "", text
    meta = {}
    for line in m.group(1).splitlines():
        mm = re.match(r"^([^\s:][^:]*):\s*(.*)$", line)
        if mm:
            meta[mm.group(1).strip()] = mm.group(2).strip().strip('"')
    return meta, m.group(1), text[m.end():]


def redirect_html(loc: str) -> bytes:
    loc_e = html.escape(loc, quote=True)
    return (
        f'<!doctype html><html><head><meta charset="utf-8">'
        f'<meta http-equiv="refresh" content="0;url={loc_e}">'
        f'<link rel="canonical" href="{loc_e}">'
        f'<title>Redirect</title></head><body>'
        f'<p><a href="{loc_e}">Redirect</a></p></body></html>'
    ).encode("utf-8")


def render_md(path: Path) -> bytes:
    meta, fm_block, body = front_matter(path.read_text(encoding="utf-8"))
    redir = (meta.get("redirect_to") or "").strip()
    if redir:
        return redirect_html(redir)
    content = markdown.markdown(body, extensions=["tables", "fenced_code", "sane_lists"])
    title = meta.get("title") or meta.get("Title") or path.stem
    exam = (meta.get("exam") or "").strip()
    exam_meta = f'\n<meta name="ed-exam" content="{html.escape(exam, quote=True)}">' if exam else ""
    seo_meta = article_seo.head_tags(meta, fm_block, body, title)
    icons = article_seo.favicon_tags()
    page = f"""<!doctype html>
<html lang="ru">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{html.escape(title)}</title>{exam_meta}{seo_meta}
{icons}
<script src="/assets/theme.js"></script>
<script src="/assets/locale.js"></script>
<link rel="stylesheet" href="/assets/sitenav.css">
<link rel="stylesheet" href="/assets/site.css" id="ed-site-css-link">
<script src="/assets/articles-config.js"></script>
<script src="/assets/site-style.js" defer></script>
<script src="/assets/site-inject.js" defer></script>
<script src="/assets/totop.js" defer></script>
<script src="/assets/sitenav.js" defer></script>
<script src="/assets/articles-dx-link.js" defer></script>
<script src="/assets/articles-lang-links.js" defer></script>
</head>
<body>
<main class="pv-wrap">
{content}
</main>
</body>
</html>
"""
    return page.encode("utf-8")


def should_skip(rel: Path) -> bool:
    parts = set(rel.parts)
    if parts & SKIP_DIRS:
        return True
    if rel.name in SKIP_FILES:
        return True
    return False


def emit_missing_en_fallbacks() -> int:
    """Нет <slug>.en.md → в выкладке HTML-редирект на soon.en.html#stem=…"""
    arts = DOCS / "articles"
    if not arts.is_dir():
        return 0
    n = 0
    for sec in arts.iterdir():
        if not sec.is_dir() or sec.name.startswith("."):
            continue
        ru = sec / "ru"
        if not ru.is_dir():
            continue
        soon_html = OUT / "articles" / sec.name / "en" / "soon.en.html"
        for ru_md in ru.glob("*.ru.md"):
            if ru_md.name.startswith("soon."):
                continue
            head = ru_md.read_text(encoding="utf-8", errors="replace")[:500]
            if "redirect_to:" in head:
                continue
            stem = ru_md.name[: -len(".ru.md")]
            out_html = OUT / "articles" / sec.name / "en" / f"{stem}.en.html"
            if out_html.is_file():
                continue
            out_html.parent.mkdir(parents=True, exist_ok=True)
            if soon_html.is_file():
                loc = f"/articles/{sec.name}/en/soon.en.html#stem={quote(stem)}"
                out_html.write_bytes(redirect_html(loc))
            else:
                continue
            n += 1
    return n


def build() -> tuple[int, int, int]:
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir(parents=True)
    copied = rendered = 0
    for dirpath, dirnames, filenames in os.walk(DOCS):
        dirnames[:] = [d for d in dirnames if d not in SKIP_DIRS and not d.startswith(".")]
        src_dir = Path(dirpath)
        rel_dir = src_dir.relative_to(DOCS)
        if should_skip(rel_dir) and rel_dir != Path("."):
            continue
        dst_dir = OUT / rel_dir
        dst_dir.mkdir(parents=True, exist_ok=True)
        for name in filenames:
            src = src_dir / name
            rel = src.relative_to(DOCS)
            if should_skip(rel):
                continue
            if src.suffix.lower() in SKIP_SUFFIXES:
                continue
            if src.suffix.lower() == ".md":
                if name.lower() == "index.md":
                    dst = dst_dir / "index.html"
                else:
                    dst = dst_dir / (src.stem + ".html")
                dst.write_bytes(render_md(src))
                rendered += 1
            else:
                shutil.copy2(src, dst_dir / name)
                copied += 1
    en_fb = emit_missing_en_fallbacks()
    return rendered, copied, en_fb


def make_tgz() -> int:
    if TGZ.exists():
        TGZ.unlink()
    n = 0
    # PAX хранит имена в UTF-8 — на Linux-хостинге обычно без кракозябр
    with tarfile.open(TGZ, "w:gz", format=tarfile.PAX_FORMAT) as tf:
        for path in OUT.rglob("*"):
            if path.is_file():
                tf.add(path, arcname=path.relative_to(OUT).as_posix())
                n += 1
    return n


def main() -> int:
    print("Сборка", DOCS, "→", OUT)
    rendered, copied, en_fb = build()
    print(
        f"HTML из Markdown: {rendered}, скопировано файлов: {copied}, "
        f"en-заглушки: {en_fb} (исходные .md не копируются)"
    )
    if OLD_ZIP.exists():
        OLD_ZIP.unlink()
        print("удалён устаревший", OLD_ZIP.name)
    files_t = make_tgz()
    print(f"TAR.GZ: {TGZ} ({files_t} файлов, {TGZ.stat().st_size / 1024 / 1024:.1f} МБ)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
