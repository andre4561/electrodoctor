# SPDX-License-Identifier: AGPL-3.0-or-later
# Индекс английских статей осмотра: docs/articles/exams/en/<stem>.en.md
# → docs/data/exam-articles-en.json (title из YAML). soon.en.md в индекс не входит.
# Запуск: python tools/exam_articles_en_build.py
from __future__ import annotations

import json
import os
import re

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
ART = os.path.join(ROOT, "docs", "articles", "exams", "en")
OUT = os.path.join(ROOT, "docs", "data", "exam-articles-en.json")
SKIP = {"soon.en.md"}


def title_of(path: str, stem: str) -> str:
    text = open(path, encoding="utf-8").read(4000)
    m = re.match(r"---\r?\n(.*?)\r?\n---", text, re.S)
    fm = m.group(1) if m else ""
    tm = re.search(r"^Title:\s*(.+)$", fm, re.M) or re.search(r"^title:\s*(.+)$", fm, re.M)
    if not tm:
        return stem
    return tm.group(1).strip().strip('"').replace('\\"', '"')


def main() -> None:
    items: dict[str, dict] = {}
    if os.path.isdir(ART):
        for name in sorted(os.listdir(ART)):
            if name in SKIP or not name.endswith(".en.md"):
                continue
            stem = name[: -len(".en.md")]
            if not stem:
                continue
            path = os.path.join(ART, name)
            if not os.path.isfile(path):
                continue
            head = open(path, encoding="utf-8").read(600)
            if re.search(r"^redirect_to:", head, re.M):
                continue
            items[stem] = {"title": title_of(path, stem)}
    doc = {
        "format": "electrodoctor-exam-articles-en",
        "version": 1,
        "about": (
            "Английские статьи осмотра: stem → title. Файлы в "
            "docs/articles/exams/en/<stem>.en.md (кроме soon.en.md); stem = имя "
            "русской статьи в exams/ru/ без .md. Сборка: tools/exam_articles_en_build.py. "
            "Нет файла — кабинет ведёт на exams/en/soon.en.html#stem=…"
        ),
        "items": items,
    }
    with open(OUT, "w", encoding="utf-8") as f:
        json.dump(doc, f, ensure_ascii=False, indent=1)
        f.write("\n")
    print(f"{len(items)} en exam articles → {OUT}")


if __name__ == "__main__":
    main()
