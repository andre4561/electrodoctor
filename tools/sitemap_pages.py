# SPDX-License-Identifier: AGPL-3.0-or-later
"""XML-карта сайта для поисковых роботов.

Пишет:
  docs/sitemap.xml              — индекс (ссылки на XML разделов)
  docs/sitemap/<раздел>.xml     — urlset со всеми статьями раздела

Архив диагнозов не включается. База URL — боевой хост.

Запуск: python tools/sitemap_pages.py
"""
from __future__ import annotations

import os
import re
from urllib.parse import quote

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DOCS = os.path.join(ROOT, "docs")
ARTICLES = os.path.join(DOCS, "articles")
OUT_DIR = os.path.join(DOCS, "sitemap")
INDEX = os.path.join(DOCS, "sitemap.xml")

BASE = "https://32rumba.ru"

SECTIONS = [
    "diagnoses",
    "lab-tests",
    "exams",
    "supplements",
    "peptides",
    "probiotics",
    "drugs",
    "general",
    "therapy",
    "practices",
    "education",
    "protocols",
]


def is_redirect(path: str) -> bool:
    head = open(path, encoding="utf-8").read(600)
    return bool(re.search(r"^redirect_to:", head, re.M))


def abs_url(*parts: str) -> str:
    """Склеить абсолютный URL; сегменты с кириллицей кодируются."""
    segs = []
    for p in parts:
        for bit in str(p).split("/"):
            if bit == "":
                continue
            segs.append(quote(bit, safe=""))
    return BASE + "/" + "/".join(segs)


def collect_stems(folder_path: str) -> list[str]:
    stems = []
    if not os.path.isdir(folder_path):
        return stems
    for f in sorted(os.listdir(folder_path)):
        if not f.endswith(".md") or f == "index.md":
            continue
        if f.lower() == "soon.en.md":
            continue
        path = os.path.join(folder_path, f)
        if not os.path.isfile(path):
            continue
        if is_redirect(path):
            continue
        stems.append(f[:-3])
    return stems


def collect_lang_urls(folder: str, folder_path: str) -> list[str]:
    """Короткие URL: /articles/<folder>/ru|en/<stem>.html"""
    urls: list[str] = []
    for lang in ("ru", "en"):
        d = os.path.join(folder_path, lang)
        if not os.path.isdir(d):
            continue
        for stem in collect_stems(d):
            urls.append(abs_url("articles", folder, lang, stem + ".html"))
    if urls:
        return urls
    # плоский каталог (на всякий случай)
    return [abs_url("articles", folder, stem + ".html") for stem in collect_stems(folder_path)]


def esc(s: str) -> str:
    return (
        s.replace("&", "&amp;")
        .replace("<", "&lt;")
        .replace(">", "&gt;")
        .replace('"', "&quot;")
        .replace("'", "&apos;")
    )


def write_urlset(path: str, urls: list[str]) -> None:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for u in urls:
        lines.append("  <url>")
        lines.append(f"    <loc>{esc(u)}</loc>")
        lines.append("  </url>")
    lines.append("</urlset>")
    lines.append("")
    open(path, "w", encoding="utf-8", newline="\n").write("\n".join(lines))


def write_index(entries: list[str]) -> None:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for u in entries:
        lines.append("  <sitemap>")
        lines.append(f"    <loc>{esc(u)}</loc>")
        lines.append("  </sitemap>")
    lines.append("</sitemapindex>")
    lines.append("")
    open(INDEX, "w", encoding="utf-8", newline="\n").write("\n".join(lines))


def clear_old_md() -> None:
    """Убрать прежнюю Markdown-карту, если осталась."""
    if not os.path.isdir(OUT_DIR):
        return
    for name in os.listdir(OUT_DIR):
        if name.endswith(".md"):
            os.remove(os.path.join(OUT_DIR, name))


def main() -> None:
    os.makedirs(OUT_DIR, exist_ok=True)
    clear_old_md()

    index_locs: list[str] = []

    # Служебные страницы сайта
    pages_urls = [
        abs_url(""),
        abs_url("app") + "/",
        abs_url("help.html"),
        abs_url("help.ru.html"),
        abs_url("articles") + "/",
    ]
    for folder in SECTIONS:
        if os.path.isdir(os.path.join(ARTICLES, folder)):
            pages_urls.append(abs_url("articles", folder) + "/")
    pages_path = os.path.join(OUT_DIR, "pages.xml")
    write_urlset(pages_path, pages_urls)
    index_locs.append(abs_url("sitemap", "pages.xml"))
    print("pages", len(pages_urls))

    for folder in SECTIONS:
        path = os.path.join(ARTICLES, folder)
        if not os.path.isdir(path):
            continue
        urls = collect_lang_urls(folder, path)
        out = os.path.join(OUT_DIR, f"{folder}.xml")
        write_urlset(out, urls)
        index_locs.append(abs_url("sitemap", f"{folder}.xml"))
        print(folder, len(urls))

    write_index(index_locs)
    print("index", len(index_locs), "→", INDEX)


if __name__ == "__main__":
    main()
