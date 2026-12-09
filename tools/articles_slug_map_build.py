# SPDX-License-Identifier: AGPL-3.0-or-later
"""Собрать docs/data/articles-slug-map.json: section → oldStem → {slug, source, title_ru, title_en?}.

Источники slug:
  diagnoses — EN Title / Translate(RU) → slugify
  protocols — cause_id
  exams — YAML exam: или id пункта из exams (по полю article)
  lab-tests — код анализа (labs.json / LAB_ARTICLES), иначе Translate
  прочие — Translate(RU Title) → slugify

Запуск:
  python tools/articles_slug_map_build.py
  python tools/articles_slug_map_build.py --section diagnoses
  python tools/articles_slug_map_build.py --no-translate   # только id/en/транслит
"""
from __future__ import annotations

import argparse
import json
import os
import re
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ART = os.path.join(ROOT, "docs", "articles")
OUT = os.path.join(ROOT, "docs", "data", "articles-slug-map.json")
DX_EN = os.path.join(ROOT, "docs", "data", "dx-articles-en.json")
DX_JSON = os.path.join(ROOT, "docs", "data", "diagnoses.json")
DX_ARCH = os.path.join(ROOT, "docs", "data", "diagnoses-archive.json")
LABS_JSON = os.path.join(ROOT, "docs", "data", "labs.json")
EXAMS_TS = os.path.join(ROOT, "src", "app", "exams.ts")
ARTICLES_TS = os.path.join(ROOT, "src", "app", "articles.ts")

sys.path.insert(0, os.path.join(ROOT, "tools"))
from slugify_lib import slugify, unique_slug, stem_from_filename  # noqa: E402

SECTIONS_ALL = [
    "diagnoses", "diagnoses-archive", "exams", "protocols", "lab-tests",
    "peptides", "probiotics", "supplements", "drugs", "education",
    "general", "therapy", "practices",
]

FM_RE = re.compile(r"^---\r?\n(.*?)\r?\n---", re.S)
TITLE_RE = re.compile(r"^(?:Title|title):\s*(.+)$", re.M)


def read_fm(path: str) -> tuple[str, str]:
    text = open(path, encoding="utf-8").read(8000)
    m = FM_RE.match(text)
    fm = m.group(1) if m else ""
    tm = TITLE_RE.search(fm)
    title = tm.group(1).strip().strip('"').replace('\\"', '"') if tm else ""
    return fm, title


def list_md(section: str, lang: str) -> list[tuple[str, str]]:
    """[(old_stem, path), ...] без index/soon."""
    d = os.path.join(ART, section, lang)
    if not os.path.isdir(d):
        # diagnoses-archive может быть плоско + ru/
        d2 = os.path.join(ART, section)
        if lang == "ru" and os.path.isdir(d2):
            d = d2
        else:
            return []
    out = []
    for f in sorted(os.listdir(d)):
        if not f.endswith(".md") or f in ("index.md", "soon.en.md", "soon.ru.md"):
            continue
        if f.startswith("index"):
            continue
        path = os.path.join(d, f)
        if not os.path.isfile(path):
            continue
        stem = stem_from_filename(f)
        if stem in ("soon", "index"):
            continue
        out.append((stem, path))
    return out


def load_dx_en_titles() -> dict[str, str]:
    if not os.path.isfile(DX_EN):
        return {}
    j = json.load(open(DX_EN, encoding="utf-8"))
    items = j.get("items") or {}
    return {k: (v.get("title") or "").strip() for k, v in items.items() if isinstance(v, dict)}


def load_lab_article_to_codes() -> dict[str, list[str]]:
    """Русское имя статьи → коды (из labs.json + LAB_ARTICLES в ts)."""
    rev: dict[str, list[str]] = {}
    if os.path.isfile(LABS_JSON):
        labs = json.load(open(LABS_JSON, encoding="utf-8")).get("items") or {}
        for code, meta in labs.items():
            art = (meta.get("article") or "").strip()
            if art:
                rev.setdefault(art, []).append(code)
    if os.path.isfile(ARTICLES_TS):
        text = open(ARTICLES_TS, encoding="utf-8").read()
        for m in re.finditer(r'^\s*([A-Z][A-Z0-9_]*):\s*"([^"]+)"', text, re.M):
            code, art = m.group(1), m.group(2)
            rev.setdefault(art, [])
            if code not in rev[art]:
                rev[art].append(code)
    return rev


def load_exam_article_to_id() -> dict[str, str]:
    """article stem / имя → exam id из exams.ts (E(id, group, name, …[, article]))."""
    if not os.path.isfile(EXAMS_TS):
        return {}
    text = open(EXAMS_TS, encoding="utf-8").read()
    out: dict[str, str] = {}
    # грубый разбор: E("id", "group", "name"
    for m in re.finditer(
        r'\bE\(\s*"([^"]+)"\s*,\s*"[^"]+"\s*,\s*"([^"]*)"',
        text,
    ):
        eid, name = m.group(1), m.group(2).strip()
        if name:
            out[name] = eid
    # 5-й аргумент-article, если есть в той же строке/хвосте вызова
    for m in re.finditer(
        r'\bE\(\s*"([^"]+)"\s*,\s*"[^"]+"\s*,\s*"([^"]*)"\s*,\s*\[[^\]]*\]\s*,\s*"([^"]+)"\s*\)',
        text,
        re.S,
    ):
        eid, _name, article = m.group(1), m.group(2), m.group(3).strip()
        if article:
            out[article] = eid
    return out


def code_to_slug(code: str) -> str:
    return slugify(code.replace("_", "-").lower())


class Translator:
    def __init__(self, enabled: bool):
        self.enabled = enabled
        self.cache: dict[str, str] = {}
        self._fn = None

    def en(self, ru: str) -> str | None:
        ru = (ru or "").strip()
        if not ru:
            return None
        if ru in self.cache:
            return self.cache[ru]
        if not self.enabled:
            return None
        if self._fn is None:
            try:
                from yandex_translate import translate_batch  # type: ignore
                self._fn = translate_batch
            except Exception as e:
                print("translate unavailable:", e, file=sys.stderr)
                self.enabled = False
                return None
        try:
            out = self._fn([ru], source="ru", target="en")
            en = (out[0] if out else "") or ""
            en = en.strip()
            if en:
                self.cache[ru] = en
                return en
        except Exception as e:
            print(f"translate fail «{ru[:40]}»: {e}", file=sys.stderr)
        return None


def pick_slug(
    *,
    old: str,
    title_ru: str,
    title_en: str | None,
    preferred: str | None,
    source_pref: str | None,
    used: set[str],
    tr: Translator,
) -> tuple[str, str, str | None]:
    """→ (slug, source, title_en_used)."""
    if preferred:
        return unique_slug(preferred, used), (source_pref or "id"), title_en
    if title_en:
        return unique_slug(title_en, used), "en-title", title_en
    # translate
    en = tr.en(title_ru or old)
    if en:
        return unique_slug(en, used), "translate", en
    # fallback translit
    return unique_slug(title_ru or old, used), "translit", None


def build_section(section: str, tr: Translator) -> dict[str, dict]:
    used: set[str] = set()
    # зарезервировать soon
    used.add("soon")
    items: dict[str, dict] = {}

    if section == "diagnoses":
        en_titles = load_dx_en_titles()
        for old, path in list_md("diagnoses", "ru"):
            _, title_ru = read_fm(path)
            title_ru = title_ru or old
            en = en_titles.get(old) or None
            # если нет в индексе — пробуем YAML en-файла
            if not en:
                en_path = os.path.join(ART, "diagnoses", "en", f"{old}.en.md")
                if os.path.isfile(en_path):
                    _, en = read_fm(en_path)
                    en = en or None
            slug, src, en_u = pick_slug(
                old=old, title_ru=title_ru, title_en=en,
                preferred=None, source_pref=None, used=used, tr=tr,
            )
            items[old] = {
                "slug": slug, "source": src, "title_ru": title_ru,
                **({"title_en": en_u} if en_u else {}),
            }
        return items

    if section == "diagnoses-archive":
        # ru/ + иногда корень
        paths = list_md("diagnoses-archive", "ru")
        for old, path in paths:
            if old in items:
                continue
            _, title_ru = read_fm(path)
            title_ru = title_ru or old
            slug, src, en_u = pick_slug(
                old=old, title_ru=title_ru, title_en=None,
                preferred=None, source_pref=None, used=used, tr=tr,
            )
            items[old] = {
                "slug": slug, "source": src, "title_ru": title_ru,
                **({"title_en": en_u} if en_u else {}),
            }
        return items

    if section == "protocols":
        for old, path in list_md("protocols", "ru"):
            fm, title_ru = read_fm(path)
            title_ru = title_ru or old
            m = re.search(r"^cause_id:\s*(\S+)", fm, re.M)
            cid = m.group(1).strip() if m else None
            slug, src, en_u = pick_slug(
                old=old, title_ru=title_ru, title_en=None,
                preferred=cid, source_pref="cause_id", used=used, tr=tr,
            )
            items[old] = {
                "slug": slug, "source": src, "title_ru": title_ru,
                **({"title_en": en_u} if en_u else {}),
            }
        return items

    if section == "exams":
        art_to_id = load_exam_article_to_id()
        for old, path in list_md("exams", "ru"):
            fm, title_ru = read_fm(path)
            title_ru = title_ru or old
            m = re.search(r"^exam:\s*(\S+)", fm, re.M)
            eid = m.group(1).strip() if m else art_to_id.get(old)
            slug, src, en_u = pick_slug(
                old=old, title_ru=title_ru, title_en=None,
                preferred=eid, source_pref="exam-id", used=used, tr=tr,
            )
            items[old] = {
                "slug": slug, "source": src, "title_ru": title_ru,
                **({"title_en": en_u} if en_u else {}),
            }
        return items

    if section == "lab-tests":
        rev = load_lab_article_to_codes()
        for old, path in list_md("lab-tests", "ru"):
            _, title_ru = read_fm(path)
            title_ru = title_ru or old
            codes = rev.get(old) or []
            preferred = code_to_slug(sorted(codes)[0]) if codes else None
            slug, src, en_u = pick_slug(
                old=old, title_ru=title_ru, title_en=None,
                preferred=preferred, source_pref="lab-code", used=used, tr=tr,
            )
            rec = {
                "slug": slug, "source": src, "title_ru": title_ru,
            }
            if en_u:
                rec["title_en"] = en_u
            if codes:
                rec["codes"] = sorted(codes)
            items[old] = rec
        return items

    # generic sections
    for old, path in list_md(section, "ru"):
        _, title_ru = read_fm(path)
        title_ru = title_ru or old
        slug, src, en_u = pick_slug(
            old=old, title_ru=title_ru, title_en=None,
            preferred=None, source_pref=None, used=used, tr=tr,
        )
        items[old] = {
            "slug": slug, "source": src, "title_ru": title_ru,
            **({"title_en": en_u} if en_u else {}),
        }
    return items


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--section", action="append", dest="sections",
                    help="только эти разделы (можно несколько)")
    ap.add_argument("--no-translate", action="store_true",
                    help="не звать Translate (en-title / id / транслит)")
    ap.add_argument("--merge", action="store_true",
                    help="влить в существующую карту, не затирая другие разделы")
    args = ap.parse_args()
    sections = args.sections or SECTIONS_ALL
    tr = Translator(enabled=not args.no_translate)

    doc: dict = {}
    if args.merge and os.path.isfile(OUT):
        doc = json.load(open(OUT, encoding="utf-8"))
    else:
        doc = {
            "format": "electrodoctor-articles-slug-map",
            "version": 1,
            "about": (
                "oldStem → slug для миграции и редиректов. Id сущности = slug. "
                "Файлы: <slug>.ru.md / <slug>.en.md. Сборка: tools/articles_slug_map_build.py"
            ),
            "sections": {},
        }

    sec_map = doc.setdefault("sections", {})
    for sec in sections:
        print(f"building {sec}…", flush=True)
        sec_map[sec] = build_section(sec, tr)
        n = len(sec_map[sec])
        srcs: dict[str, int] = {}
        for v in sec_map[sec].values():
            srcs[v.get("source", "?")] = srcs.get(v.get("source", "?"), 0) + 1
        print(f"  {n} items {srcs}", flush=True)

    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"→ {OUT}")


if __name__ == "__main__":
    main()
