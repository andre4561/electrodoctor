# SPDX-License-Identifier: AGPL-3.0-or-later
"""SEO-мета для страниц статей: description и keywords из YAML / «Суть» / тегов."""
from __future__ import annotations

import html
import re

DESC_MAX = 160
KW_MAX = 3

RE_SUT = re.compile(
    r"\*\*Суть:\*\*\s*(.+?)(?=\n\s*\n|\n##|\n\*\*[А-ЯA-Z]|\Z)",
    re.S,
)
RE_PARA = re.compile(r"(?m)^(?!\s*#|\s*\||\s*<|\s*-{3,})(.+)$")


def _clean(text: str) -> str:
    t = re.sub(r"<[^>]+>", " ", text)
    t = re.sub(r"[*_`]+", "", t)
    t = re.sub(r"\[([^\]]*)\]\([^)]*\)", r"\1", t)
    t = re.sub(r"\s+", " ", t).strip()
    return t


def _truncate(text: str, n: int = DESC_MAX) -> str:
    if len(text) <= n:
        return text
    cut = text[: n - 1]
    if " " in cut:
        cut = cut.rsplit(" ", 1)[0]
    return cut.rstrip(" ,.;:—-") + "…"


def fm_list(fm_block: str, key: str) -> list[str]:
    """Список из YAML-блока: key: затем строки « - item» / «- item»."""
    lines = fm_block.splitlines()
    out: list[str] = []
    i = 0
    key_l = key.lower()
    while i < len(lines):
        line = lines[i]
        m = re.match(r"^([^\s:][^:]*):\s*(.*)$", line)
        if m and m.group(1).strip().lower() == key_l:
            rest = m.group(2).strip()
            if rest and rest not in ("|", ">", ">-", "|-"):
                # tags: [a, b] или tags: one
                if rest.startswith("[") and rest.endswith("]"):
                    inner = rest[1:-1]
                    return [x.strip().strip("\"'") for x in inner.split(",") if x.strip()]
                if not rest.startswith("-"):
                    return [rest.strip("\"'")]
            i += 1
            while i < len(lines):
                lm = re.match(r"^\s*-\s+(.+)$", lines[i])
                if not lm:
                    break
                out.append(lm.group(1).strip().strip("\"'"))
                i += 1
            return out
        i += 1
    return out


def description(meta: dict, body: str, title: str) -> str:
    for key in ("description", "Description", "desc"):
        raw = (meta.get(key) or "").strip()
        if raw:
            return _truncate(_clean(raw))
    m = RE_SUT.search(body)
    if m:
        return _truncate(_clean(m.group(1)))
    for line in body.splitlines():
        s = line.strip()
        if not s or s.startswith("#") or s.startswith("|") or s.startswith("<"):
            continue
        if s.startswith("**МКБ") or s.lower().startswith("мкб"):
            continue
        if s.startswith("**Суть"):
            continue
        t = _clean(s)
        if len(t) >= 40:
            return _truncate(t)
    t = _clean(title)
    return _truncate(f"{t} — статья Электродоктор Генетер") if t else ""


def keywords(meta: dict, fm_block: str, title: str) -> str:
    raw = (meta.get("keywords") or meta.get("Keywords") or "").strip()
    if raw:
        parts = [p.strip() for p in re.split(r"[,;]", raw) if p.strip()]
        return ", ".join(parts[:KW_MAX])
    tags = fm_list(fm_block, "tags")
    # теги вида Иммунная_система → Иммунная система
    norm = [t.replace("_", " ").strip() for t in tags if t.strip()]
    if len(norm) < KW_MAX:
        for a in fm_list(fm_block, "aliases"):
            a = a.strip()
            if a and a not in norm and a.lower() != (title or "").lower():
                norm.append(a)
            if len(norm) >= KW_MAX:
                break
    if not norm and title:
        norm = [title.strip()]
    return ", ".join(norm[:KW_MAX])


def favicon_tags() -> str:
    """Иконки сайта (корень docs/): для вкладки, iOS и Google Search."""
    return (
        '<link rel="icon" href="/favicon.ico" sizes="any">\n'
        '<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n'
        '<link rel="icon" type="image/png" sizes="96x96" href="/favicon-96x96.png">\n'
        '<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n'
        '<link rel="manifest" href="/site.webmanifest">'
    )


def head_tags(meta: dict, fm_block: str, body: str, title: str) -> str:
    """Фрагмент для <head>: description + keywords (если есть)."""
    bits: list[str] = []
    desc = description(meta, body, title)
    if desc:
        bits.append(f'<meta name="description" content="{html.escape(desc, quote=True)}">')
    kw = keywords(meta, fm_block, title)
    if kw:
        bits.append(f'<meta name="keywords" content="{html.escape(kw, quote=True)}">')
    return ("\n" + "\n".join(bits)) if bits else ""
