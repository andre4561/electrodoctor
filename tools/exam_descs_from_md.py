# SPDX-License-Identifier: AGPL-3.0-or-later
# Собрать / дописать docs/data/exam-descs.json из docs/articles/exams/*.md.
# Запуск: python tools/exam_descs_from_md.py
#
# Два формата статей:
# 1) один признак: YAML exam: + sign: → ключ exam__sign, тело = вся статья;
# 2) слайдер целиком: только exam: → нарезка по ## … {#signId} → exam__signId.
#
# Уже существующие ключи в exam-descs.json, которые статьи больше не отдают
# (старые перенесённые файлы-заглушки), сохраняются — скрипт только добавляет/обновляет.
from __future__ import annotations

import json
import os
import re

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ART = os.path.join(ROOT, "docs", "articles", "exams", "ru")
OUT = os.path.join(ROOT, "docs", "data", "exam-descs.json")

FM = re.compile(r"^---\r?\n(.*?)\r?\n---\r?\n?(.*)\Z", re.S)
H2_ANCHOR = re.compile(
  r"^##\s+(?:(.+?)\s*\{#([A-Za-z0-9_]+)\}\s*|\{#([A-Za-z0-9_]+)\}\s*(.+?)\s*)$",
  re.M,
)


def parse_fm(fm: str) -> dict[str, str]:
  out: dict[str, str] = {}
  for line in fm.splitlines():
    if ":" not in line or line.strip().startswith("-"):
      continue
    k, v = line.split(":", 1)
    out[k.strip()] = v.strip().strip('"').strip("'")
  return out


def body_text(raw: str) -> str:
  t = raw.strip()
  t = re.sub(r"^#[^\n]*\n+", "", t)
  return t.strip()


def split_by_sign_anchors(body: str) -> list[tuple[str, str, str]]:
  """Список (sign_id, label, section_body) по заголовкам ## … {#id}."""
  matches = list(H2_ANCHOR.finditer(body))
  if not matches:
    return []
  out: list[tuple[str, str, str]] = []
  for i, m in enumerate(matches):
    label = (m.group(1) or m.group(4) or "").strip()
    sid = (m.group(2) or m.group(3) or "").strip()
    start = m.end()
    end = matches[i + 1].start() if i + 1 < len(matches) else len(body)
    section = body[start:end].strip()
    if not sid:
      continue
    chunk = f"## {label}\n\n{section}".strip() if label else section
    out.append((sid, label, chunk))
  return out


def load_existing() -> dict[str, dict]:
  if not os.path.isfile(OUT):
    return {}
  try:
    data = json.loads(open(OUT, encoding="utf-8").read())
  except (OSError, json.JSONDecodeError):
    return {}
  items = data.get("items")
  return dict(items) if isinstance(items, dict) else {}


def main() -> None:
  items = load_existing()
  before = len(items)
  updated = 0
  for name in sorted(os.listdir(ART)):
    if not name.endswith(".md") or name == "index.md":
      continue
    text = open(os.path.join(ART, name), encoding="utf-8").read()
    m = FM.match(text)
    if not m:
      print(f"пропуск (нет YAML): {name}")
      continue
    meta, body = parse_fm(m.group(1)), body_text(m.group(2))
    exam = meta.get("exam", "")
    sign = meta.get("sign", "")
    if not exam:
      continue
    article = name[:-3]

    if sign:
      key = f"{exam}__{sign}"
      entry: dict = {
        "article": article,
        "body": body,
        "reply": meta.get("reply", "scale"),
        "label": meta.get("Title") or meta.get("title") or article,
      }
      if meta.get("from") and meta.get("to"):
        entry["from"] = meta["from"]
        entry["to"] = meta["to"]
      items[key] = entry
      updated += 1
      continue

    parts = split_by_sign_anchors(body)
    if not parts:
      continue
    for sid, label, chunk in parts:
      key = f"{exam}__{sid}"
      items[key] = {
        "article": article,
        "body": chunk,
        "reply": "check",
        "label": label or sid,
      }
      updated += 1

  payload = {
    "format": "electrodoctor-exam-descs",
    "about": "Тела описаний признаков осмотра из docs/articles/exams/. Ключ — examId__signId. Сборка: tools/exam_descs_from_md.py (дописывает/обновляет, старые ключи не стирает).",
    "items": items,
  }
  open(OUT, "w", encoding="utf-8", newline="\n").write(
    json.dumps(payload, ensure_ascii=False, indent=2) + "\n"
  )
  print(f"было {before}, обновлено/добавлено {updated}, всего {len(items)} → {OUT}")


if __name__ == "__main__":
  main()
