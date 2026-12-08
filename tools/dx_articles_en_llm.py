# SPDX-License-Identifier: AGPL-3.0-or-later
"""Перевод статей диагнозов ru→en через Yandex AI Studio (chat), не Translate API.

  python tools/dx_articles_en_llm.py --limit 10 --model yandexgpt-5.1
  python tools/dx_articles_en_llm.py --names Бессонница Акне
"""
from __future__ import annotations

import argparse
import json
import re
import sys
import time
import urllib.error
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
RU_DIR = ROOT / "docs" / "articles" / "diagnoses" / "ru"
EN_DIR = ROOT / "docs" / "articles" / "diagnoses" / "en"
URL = "https://llm.api.cloud.yandex.net/v1/chat/completions"
# кусок тела за один вызов (символы); длиннее — по ##-секциям
CHUNK = 10000

SYSTEM = """You are a medical translator RU→EN for Electrodoctor articles.
Translate the user's Russian Markdown into English Markdown.
Rules:
- Keep the same structure: headings, lists, tables (<table>…), bold/italic, links.
- Keep ICD codes, lab codes, drug INNs, numbers, units as-is when already Latin.
- Do not add new medical advice or remove sections.
- Do not wrap the answer in ``` fences.
- Output ONLY the translated markdown (or the requested fragment).
- For YAML Title/tags: natural English medical terms (e.g. Бессонница → Insomnia)."""


def load_cfg() -> dict:
    raw = json.loads((ROOT / "secrets" / "yandex.json").read_text(encoding="utf-8-sig"))
    if isinstance(raw, list):
        raw = raw[0]
    return raw


def list_missing() -> list[str]:
    have = {
        p.name[: -len(".en.md")]
        for p in EN_DIR.glob("*.en.md")
        if p.name != "soon.en.md"
    }
    return sorted(
        p.stem
        for p in RU_DIR.glob("*.md")
        if p.name.lower() != "index.md" and p.stem not in have
    )


def chat(cfg: dict, model: str, user: str, *, max_tokens: int = 8000) -> str:
    mid = model if "/" in model else f"{model}/latest"
    body = {
        "model": f"gpt://{cfg['folder_id']}/{mid}",
        "temperature": 0.1,
        "max_tokens": max_tokens,
        "messages": [
            {"role": "system", "content": SYSTEM},
            {"role": "user", "content": user},
        ],
    }
    data = json.dumps(body, ensure_ascii=False).encode("utf-8")
    req = urllib.request.Request(
        URL,
        data=data,
        method="POST",
        headers={
            "Authorization": "Api-Key " + cfg["api_key"],
            "OpenAI-Project": cfg["folder_id"],
            "x-folder-id": cfg["folder_id"],
            "Content-Type": "application/json",
        },
    )
    last: Exception | None = None
    for attempt in range(4):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                j = json.loads(r.read().decode("utf-8"))
            return (j["choices"][0]["message"]["content"] or "").strip()
        except urllib.error.HTTPError as e:
            err = e.read().decode("utf-8", errors="replace")
            last = RuntimeError(f"HTTP {e.code}: {err[:400]}")
            if e.code in (429, 500, 502, 503, 504) and attempt < 3:
                time.sleep(2 * (attempt + 1))
                continue
            raise last from e
        except Exception as e:
            last = e
            if attempt < 3:
                time.sleep(2 * (attempt + 1))
                req = urllib.request.Request(
                    URL,
                    data=data,
                    method="POST",
                    headers={
                        "Authorization": "Api-Key " + cfg["api_key"],
                        "OpenAI-Project": cfg["folder_id"],
                        "x-folder-id": cfg["folder_id"],
                        "Content-Type": "application/json",
                    },
                )
                continue
            raise
    raise RuntimeError(str(last))


def split_fm(text: str) -> tuple[str, str]:
    m = re.match(r"^---\r?\n(.*?)\r?\n---\r?\n(.*)$", text, re.S)
    if not m:
        raise ValueError("no front matter")
    return m.group(1), m.group(2)


def translate_body(cfg: dict, model: str, body: str) -> str:
    body = body.strip("\n")
    if len(body) <= CHUNK:
        return chat(
            cfg,
            model,
            "Translate this diagnosis article body to English Markdown:\n\n" + body,
        )
    # по заголовкам ##
    parts = re.split(r"(?=^## )", body, flags=re.M)
    out: list[str] = []
    buf = ""
    for p in parts:
        if not p:
            continue
        if buf and len(buf) + len(p) > CHUNK:
            out.append(
                chat(
                    cfg,
                    model,
                    "Translate this fragment of a diagnosis article to English Markdown. "
                    "Keep headings as in source:\n\n" + buf,
                )
            )
            buf = p
            time.sleep(0.3)
        else:
            buf += p
    if buf:
        out.append(
            chat(
                cfg,
                model,
                "Translate this fragment of a diagnosis article to English Markdown. "
                "Keep headings as in source:\n\n" + buf,
            )
        )
    return "\n\n".join(out).strip() + "\n"


def translate_one(cfg: dict, model: str, stem: str) -> str:
    raw = (RU_DIR / f"{stem}.md").read_text(encoding="utf-8")
    fm, body = split_fm(raw)
    title_m = re.search(r"^Title:\s*(.+)$", fm, re.M)
    title_ru = title_m.group(1).strip() if title_m else stem
    tags_block = re.search(r"^tags:\n((?:  - .+\n)+)", fm, re.M)
    aliases_block = re.search(r"^aliases:\n((?:  - .+\n)+)", fm, re.M)
    sec_block = re.search(r"^sections:\n((?:  - .+\n?)+)", fm, re.M)
    tags = re.findall(r"^  - (.+)$", tags_block.group(1), re.M) if tags_block else []
    aliases = (
        re.findall(r"^  - (.+)$", aliases_block.group(1), re.M) if aliases_block else []
    )
    sections = re.findall(r"^  - (.+)$", sec_block.group(1), re.M) if sec_block else []

    meta_prompt = (
        "Translate these YAML fields to English. Reply as JSON only:\n"
        '{"title":"...","tags":["..."],"aliases":["..."]}\n'
        f"title: {title_ru}\n"
        f"tags: {json.dumps(tags, ensure_ascii=False)}\n"
        f"aliases: {json.dumps(aliases, ensure_ascii=False)}\n"
        "Keep already-English aliases. Add the Russian title as an alias if missing."
    )
    meta_raw = chat(cfg, model, meta_prompt, max_tokens=1500)
    meta_raw = re.sub(r"^```(?:json)?\s*|\s*```$", "", meta_raw.strip())
    try:
        meta = json.loads(meta_raw)
    except json.JSONDecodeError:
        m = re.search(r"\{.*\}", meta_raw, re.S)
        meta = json.loads(m.group(0)) if m else {"title": title_ru, "tags": tags, "aliases": aliases}

    title_en = str(meta.get("title") or title_ru).strip()
    tags_en = [str(x) for x in (meta.get("tags") or tags)]
    aliases_en = [str(x) for x in (meta.get("aliases") or aliases)]
    if title_ru not in aliases_en:
        aliases_en.append(title_ru)

    body_en = translate_body(cfg, model, body)
    body_en = body_en.replace("** The bottom line:**", "**Essence:**")
    body_en = body_en.replace("**The bottom line:**", "**Essence:**")
    if body_en.startswith("```"):
        body_en = re.sub(r"^```(?:markdown|md)?\s*", "", body_en)
        body_en = re.sub(r"\s*```$", "", body_en)

    lines = [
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
        body_en.lstrip("\n"),
    ]
    if not lines[-1].endswith("\n"):
        text = "\n".join(lines) + "\n"
    else:
        text = "\n".join(lines)
    EN_DIR.mkdir(parents=True, exist_ok=True)
    dst = EN_DIR / f"{stem}.en.md"
    tmp = dst.with_suffix(dst.suffix + ".partial")
    tmp.write_text(text, encoding="utf-8")
    tmp.replace(dst)
    return title_en


def pick_batch(missing: list[str], limit: int) -> list[str]:
    """Средние по размеру — быстрее для пилота."""
    sized = []
    for s in missing:
        n = (RU_DIR / f"{s}.md").stat().st_size
        sized.append((n, s))
    sized.sort()
    # отбросить крошечные и гигантские края, взять limit из середины-начала
    mid = [s for n, s in sized if 2500 <= n <= 18000]
    if len(mid) < limit:
        mid = [s for _, s in sized]
    return mid[:limit]


def main() -> int:
    ap = argparse.ArgumentParser()
    ap.add_argument("--model", default="yandexgpt-5.1")
    ap.add_argument("--limit", type=int, default=10)
    ap.add_argument("--names", nargs="*", default=[])
    args = ap.parse_args()
    cfg = load_cfg()
    if args.names:
        stems = args.names
    else:
        stems = pick_batch(list_missing(), args.limit)
    print(f"model={args.model} count={len(stems)}", flush=True)
    ok = fail = 0
    for i, stem in enumerate(stems, 1):
        t0 = time.time()
        try:
            title = translate_one(cfg, args.model, stem)
            ok += 1
            print(f"[{i}/{len(stems)}] OK {stem} → {title} ({time.time()-t0:.0f}s)", flush=True)
        except Exception as e:
            fail += 1
            print(f"[{i}/{len(stems)}] FAIL {stem}: {e}", flush=True)
        time.sleep(0.4)
    # индекс
    import subprocess

    subprocess.run(
        [sys.executable, str(ROOT / "tools" / "dx_articles_en_build.py")],
        cwd=str(ROOT),
        check=False,
    )
    print(f"done ok={ok} fail={fail}", flush=True)
    return 0 if fail == 0 else 1


if __name__ == "__main__":
    raise SystemExit(main())
