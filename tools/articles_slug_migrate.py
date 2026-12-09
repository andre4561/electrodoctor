# SPDX-License-Identifier: AGPL-3.0-or-later
"""Миграция статей по docs/data/articles-slug-map.json → {slug}.ru.md / {slug}.en.md.

Также: signs/, diagnoses.json, diagnoses-archive.json, labs.json article,
LAB_ARTICLES в articles.ts, поле article / E(..., article) в exams.ts.

Запуск (сначала карта):
  python tools/articles_slug_map_build.py
  python tools/articles_slug_migrate.py --dry-run
  python tools/articles_slug_migrate.py --section diagnoses
  python tools/articles_slug_migrate.py
"""
from __future__ import annotations

import argparse
import json
import os
import re
import shutil
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ART = os.path.join(ROOT, "docs", "articles")
MAP = os.path.join(ROOT, "docs", "data", "articles-slug-map.json")
SIGNS = os.path.join(ROOT, "docs", "data", "signs")
SIGNS_ARCH = os.path.join(ROOT, "docs", "data", "signs-archive")
DX_JSON = os.path.join(ROOT, "docs", "data", "diagnoses.json")
DX_ARCH = os.path.join(ROOT, "docs", "data", "diagnoses-archive.json")
LABS_JSON = os.path.join(ROOT, "docs", "data", "labs.json")
EXAMS_TS = os.path.join(ROOT, "src", "app", "exams.ts")
ARTICLES_TS = os.path.join(ROOT, "src", "app", "articles.ts")

sys.path.insert(0, os.path.join(ROOT, "tools"))
from slugify_lib import lang_suffix_filename, stem_from_filename  # noqa: E402


def load_map() -> dict:
    if not os.path.isfile(MAP):
        raise SystemExit(f"нет карты {MAP} — сначала articles_slug_map_build.py")
    return json.load(open(MAP, encoding="utf-8"))


def rename_file(src: str, dst: str, dry: bool) -> bool:
    if os.path.normpath(src) == os.path.normpath(dst):
        return False
    if not os.path.isfile(src):
        return False
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    if os.path.exists(dst):
        raise RuntimeError(f"цель существует: {dst}")
    print(f"  mv {os.path.relpath(src, ROOT)} → {os.path.relpath(dst, ROOT)}")
    if not dry:
        shutil.move(src, dst)
    return True


def migrate_lang_dir(section: str, lang: str, mapping: dict[str, dict], dry: bool) -> int:
    d = os.path.join(ART, section, lang)
    if not os.path.isdir(d):
        # archive flat
        if section == "diagnoses-archive" and lang == "ru":
            d = os.path.join(ART, section)
            if not os.path.isdir(d):
                return 0
        else:
            return 0
    n = 0
    # collect first — don't mutate while listing
    files = [f for f in os.listdir(d) if f.endswith(".md") and os.path.isfile(os.path.join(d, f))]
    for f in files:
        if f in ("index.md",) or f.startswith("soon"):
            continue
        old_stem = stem_from_filename(f)
        if old_stem not in mapping:
            # уже slug?
            if f == lang_suffix_filename(old_stem, lang):
                continue
            # добавить .ru/.en суффикс если stem==slug и нет суффикса
            if f == f"{old_stem}.md" and old_stem in {v["slug"] for v in mapping.values()}:
                dst = os.path.join(d if os.path.basename(d) == lang else os.path.join(ART, section, lang),
                                   lang_suffix_filename(old_stem, lang))
                # skip complex
                pass
            continue
        slug = mapping[old_stem]["slug"]
        dest_dir = d
        if section == "diagnoses-archive" and os.path.basename(d) != lang:
            dest_dir = os.path.join(ART, section, lang)
            os.makedirs(dest_dir, exist_ok=True)
        dst = os.path.join(dest_dir, lang_suffix_filename(slug, lang))
        src = os.path.join(d, f)
        if os.path.normpath(src) == os.path.normpath(dst):
            continue
        rename_file(src, dst, dry)
        n += 1
    return n


def rewrite_json_keys(path: str, mapping: dict[str, dict], dry: bool, items_key: str = "items") -> int:
    if not os.path.isfile(path):
        return 0
    data = json.load(open(path, encoding="utf-8"))
    items = data.get(items_key)
    if not isinstance(items, dict):
        return 0
    new_items = {}
    n = 0
    for k, v in items.items():
        if k in mapping:
            nk = mapping[k]["slug"]
            if nk != k:
                n += 1
            # title остаётся человеческим
            new_items[nk] = v
        else:
            new_items[k] = v
    if n and not dry:
        data[items_key] = new_items
        with open(path, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
            f.write("\n")
    print(f"  json keys {os.path.relpath(path, ROOT)}: {n} renamed")
    return n


def rename_signs_dir(folder: str, mapping: dict[str, dict], dry: bool) -> int:
    if not os.path.isdir(folder):
        return 0
    n = 0
    for f in list(os.listdir(folder)):
        if not f.endswith(".json"):
            continue
        old = f[:-5]
        if old not in mapping:
            continue
        slug = mapping[old]["slug"]
        if slug == old:
            continue
        src = os.path.join(folder, f)
        dst = os.path.join(folder, slug + ".json")
        rename_file(src, dst, dry)
        n += 1
    return n


def rewrite_labs_articles(mapping: dict[str, dict], dry: bool) -> int:
    if not os.path.isfile(LABS_JSON):
        return 0
    data = json.load(open(LABS_JSON, encoding="utf-8"))
    items = data.get("items") or {}
    n = 0
    for _code, meta in items.items():
        art = (meta.get("article") or "").strip()
        if art and art in mapping:
            ns = mapping[art]["slug"]
            if ns != art:
                meta["article"] = ns
                n += 1
    if n and not dry:
        with open(LABS_JSON, "w", encoding="utf-8") as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
            f.write("\n")
    print(f"  labs.json article fields: {n}")
    return n


def rewrite_lab_articles_ts(mapping: dict[str, dict], dry: bool) -> int:
    if not os.path.isfile(ARTICLES_TS):
        return 0
    text = open(ARTICLES_TS, encoding="utf-8").read()
    n = 0

    def repl(m: re.Match) -> str:
        nonlocal n
        code, art = m.group(1), m.group(2)
        if art in mapping:
            ns = mapping[art]["slug"]
            if ns != art:
                n += 1
                return f'{code}: "{ns}"'
        return m.group(0)

    new = re.sub(r'([A-Z][A-Z0-9_]*):\s*"([^"]+)"', repl, text)
    # URL helper: …/ru/<slug>.ru.html
    new2 = re.sub(
        r'return name \? "\.\./articles/lab-tests/ru/" \+ encodeURIComponent\(name\) \+ "\.html"',
        'return name ? "../articles/lab-tests/ru/" + encodeURIComponent(name) + ".ru.html"',
        new,
    )
    new2 = re.sub(
        r'// Электродоктор — статьи об анализах: код → файл в docs/articles/lab-tests/ru/ \(без \.md\)\.',
        "// Электродоктор — статьи об анализах: код → slug файла в docs/articles/lab-tests/ru/<slug>.ru.md.",
        new2,
    )
    if not dry and new2 != text:
        open(ARTICLES_TS, "w", encoding="utf-8").write(new2)
    print(f"  articles.ts LAB_ARTICLES: {n}")
    return n


def rewrite_exams_ts(mapping: dict[str, dict], dry: bool) -> int:
    if not os.path.isfile(EXAMS_TS):
        return 0
    text = open(EXAMS_TS, encoding="utf-8").read()
    n = 0

    # E("id", "group", "Name", [...], "Article")
    def repl_e(m: re.Match) -> str:
        nonlocal n
        prefix, article = m.group(1), m.group(2)
        if article in mapping:
            ns = mapping[article]["slug"]
            if ns != article:
                n += 1
                return f'{prefix}"{ns}")'
        return m.group(0)

    new = re.sub(
        r'(E\(\s*"[^"]+"\s*,\s*"[^"]+"\s*,\s*"[^"]*"\s*,\s*\[[^\]]*\]\s*,\s*)"([^"]*)"(\s*\))',
        lambda m: (n := n) or True and (
            # can't use walrus easily in lambda with nonlocal — do manual
            m.group(0)
        ),
        text,
        flags=re.S,
    )
    # simpler loop
    pattern = re.compile(
        r'(E\(\s*"[^"]+"\s*,\s*"[^"]+"\s*,\s*"[^"]*"\s*,\s*\[[^\]]*\]\s*,\s*)"([^"]*)"(\s*\))',
        re.S,
    )
    parts = []
    last = 0
    for m in pattern.finditer(text):
        parts.append(text[last:m.start()])
        article = m.group(2)
        if article in mapping and mapping[article]["slug"] != article:
            parts.append(f'{m.group(1)}"{mapping[article]["slug"]}"{m.group(3)}')
            n += 1
        else:
            parts.append(m.group(0))
        last = m.end()
    parts.append(text[last:])
    new = "".join(parts)

    # itemArticleHref paths — updated in exams.ts source separately if needed
    new = new.replace(
        'return "../articles/exams/ru/" + encodeURIComponent(name) + ".html";',
        'return "../articles/exams/ru/" + encodeURIComponent(name) + ".ru.html";',
    )
    new = new.replace(
        'return "../articles/exams/en/" + encodeURIComponent(name) + ".en.html";',
        'return "../articles/exams/en/" + encodeURIComponent(name) + ".en.html";',
    )
    # comment about article path
    new = new.replace(
        "/** Имя статьи в docs/articles/exams/ru/ без .md — ссылка в заголовке пункта. */",
        "/** Slug статьи в docs/articles/exams/ru/<slug>.ru.md — ссылка в заголовке пункта. */",
    )

    if not dry and new != text:
        open(EXAMS_TS, "w", encoding="utf-8").write(new)
    print(f"  exams.ts article fields: {n}")
    return n


def rewrite_diagnoses_ts_urls(dry: bool) -> None:
    path = os.path.join(ROOT, "src", "app", "diagnoses.ts")
    if not os.path.isfile(path):
        return
    text = open(path, encoding="utf-8").read()
    new = text
    new = new.replace(
        'return "../articles/diagnoses/ru/" + encodeURIComponent(name) + ".html";',
        'return "../articles/diagnoses/ru/" + encodeURIComponent(name) + ".ru.html";',
    )
    new = new.replace(
        'return "../articles/diagnoses-archive/ru/" + encodeURIComponent(name) + ".html";',
        'return "../articles/diagnoses-archive/ru/" + encodeURIComponent(name) + ".ru.html";',
    )
    new = new.replace(
        'return "../articles/protocols/ru/" + encodeURIComponent(stem) + ".ru.html";',
        'return "../articles/protocols/ru/" + encodeURIComponent(stem) + ".ru.html";',
    )
    # protocol was already .ru.html; after migration stem is cause_id slug
    if not dry and new != text:
        open(path, "w", encoding="utf-8").write(new)
        print("  diagnoses.ts article/archive urls → .ru.html")


def migrate_section(section: str, mapping: dict[str, dict], dry: bool) -> None:
    print(f"=== {section} ({len(mapping)} stems) ===")
    n_ru = migrate_lang_dir(section, "ru", mapping, dry)
    n_en = migrate_lang_dir(section, "en", mapping, dry)
    print(f"  renamed ru={n_ru} en={n_en}")

    if section == "diagnoses":
        rename_signs_dir(SIGNS, mapping, dry)
        rewrite_json_keys(DX_JSON, mapping, dry)
        rewrite_diagnoses_ts_urls(dry)
    elif section == "diagnoses-archive":
        rename_signs_dir(SIGNS_ARCH, mapping, dry)
        rewrite_json_keys(DX_ARCH, mapping, dry)
    elif section == "lab-tests":
        rewrite_labs_articles(mapping, dry)
        rewrite_lab_articles_ts(mapping, dry)
    elif section == "exams":
        rewrite_exams_ts(mapping, dry)
    elif section == "protocols":
        rewrite_diagnoses_ts_urls(dry)


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--section", action="append", dest="sections")
    ap.add_argument("--dry-run", action="store_true")
    args = ap.parse_args()
    doc = load_map()
    sections = args.sections or list((doc.get("sections") or {}).keys())
    dry = args.dry_run
    if dry:
        print("DRY RUN")
    for sec in sections:
        mapping = (doc.get("sections") or {}).get(sec) or {}
        if not mapping:
            print(f"skip {sec}: empty")
            continue
        migrate_section(sec, mapping, dry)
    print("done")


if __name__ == "__main__":
    main()
