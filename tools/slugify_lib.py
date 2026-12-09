# SPDX-License-Identifier: AGPL-3.0-or-later
"""Латинский slug для статей: стабильный id сущности (не зависит от языка Title)."""
from __future__ import annotations

import re
import unicodedata

_NON_ALNUM = re.compile(r"[^a-z0-9]+")
_MULTI_DASH = re.compile(r"-{2,}")

# Частые русские буквы → латиница (fallback, если нет EN-перевода).
_RU = {
    "а": "a", "б": "b", "в": "v", "г": "g", "д": "d", "е": "e", "ё": "e",
    "ж": "zh", "з": "z", "и": "i", "й": "y", "к": "k", "л": "l", "м": "m",
    "н": "n", "о": "o", "п": "p", "р": "r", "с": "s", "т": "t", "у": "u",
    "ф": "f", "х": "h", "ц": "ts", "ч": "ch", "ш": "sh", "щ": "sch",
    "ъ": "", "ы": "y", "ь": "", "э": "e", "ю": "yu", "я": "ya",
}


def transliterate_ru(text: str) -> str:
    out: list[str] = []
    for ch in text.lower():
        if ch in _RU:
            out.append(_RU[ch])
        else:
            out.append(ch)
    return "".join(out)


def slugify(text: str, *, max_len: int = 80) -> str:
    """EN/смешанный текст → ascii-slug; кириллицу сначала транслитерирует."""
    s = (text or "").strip()
    if not s:
        return "item"
    # NFC, потом транслит кириллицы, остальное через NFKD
    s = unicodedata.normalize("NFC", s)
    s = transliterate_ru(s)
    s = unicodedata.normalize("NFKD", s)
    s = s.encode("ascii", "ignore").decode("ascii")
    s = s.lower().strip()
    s = _NON_ALNUM.sub("-", s)
    s = _MULTI_DASH.sub("-", s).strip("-")
    if not s:
        s = "item"
    if len(s) > max_len:
        s = s[:max_len].rstrip("-")
    return s or "item"


def unique_slug(base: str, used: set[str]) -> str:
    """Вернуть base или base-2, base-3… не пересекаясь с used; добавить в used."""
    b = slugify(base) if base != slugify(base) else (base or "item")
    # если base уже «чистый» slug — не гонять дважды через тяжёлые правила
    b = slugify(base)
    cand = b
    n = 2
    while cand in used:
        cand = f"{b}-{n}"
        n += 1
    used.add(cand)
    return cand


def stem_from_filename(name: str) -> str:
    """Имя файла статьи → stem/id без языкового суффикса и .md."""
    if name.endswith(".md"):
        name = name[:-3]
    if name.endswith(".en") or name.endswith(".ru"):
        name = name[:-3]
    return name


def lang_suffix_filename(slug: str, lang: str) -> str:
    lang = lang.lower()
    if lang not in ("ru", "en"):
        raise ValueError(f"lang={lang}")
    return f"{slug}.{lang}.md"
