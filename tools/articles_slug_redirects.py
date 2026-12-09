# SPDX-License-Identifier: AGPL-3.0-or-later
"""Стабы редиректа для старых кириллических URL (build_site / Jekyll).

Пишет docs/articles/<section>/<lang>/<oldStem>[.ru|.en].md с redirect_to: на новый slug.
preview.py уже умеет отдавать новый файл по карте; стабы нужны для статики на хосте.

  python tools/articles_slug_redirects.py
  python tools/articles_slug_redirects.py --section diagnoses
"""
from __future__ import annotations

import argparse
import json
import os

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ART = os.path.join(ROOT, "docs", "articles")
MAP = os.path.join(ROOT, "docs", "data", "articles-slug-map.json")


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--section", action="append", dest="sections")
    args = ap.parse_args()
    doc = json.load(open(MAP, encoding="utf-8"))
    sections = args.sections or list((doc.get("sections") or {}).keys())
    n = 0
    for sec in sections:
        mapping = (doc.get("sections") or {}).get(sec) or {}
        for old, rec in mapping.items():
            slug = rec.get("slug") or ""
            if not slug or slug == old:
                continue
            for lang in ("ru", "en"):
                # только если целевой файл языка существует (en часто нет)
                target = os.path.join(ART, sec, lang, f"{slug}.{lang}.md")
                if not os.path.isfile(target):
                    continue
                # старое имя: до миграции diagnoses ru были без .ru
                candidates = [
                    f"{old}.md",
                    f"{old}.{lang}.md",
                ]
                dest_dir = os.path.join(ART, sec, lang)
                os.makedirs(dest_dir, exist_ok=True)
                for fname in candidates:
                    path = os.path.join(dest_dir, fname)
                    if os.path.isfile(path):
                        continue  # не затирать живую статью
                    # не писать stub если old уже slug-файл
                    if fname.startswith(slug + "."):
                        continue
                    body = (
                        f"---\nredirect_to: /articles/{sec}/{lang}/{slug}.{lang}.html\n"
                        f"Title: Redirect\n---\n\n"
                        f"# Redirect\n\n→ [{slug}](/articles/{sec}/{lang}/{slug}.{lang}.html)\n"
                    )
                    open(path, "w", encoding="utf-8").write(body)
                    n += 1
    print(f"redirect stubs: {n}")


if __name__ == "__main__":
    main()
