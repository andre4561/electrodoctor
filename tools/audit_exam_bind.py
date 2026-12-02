# -*- coding: utf-8 -*-
"""Аудит привязки exam[] диагнозов к полям бланка осмотра (lineId).

Статусы (как в кабинете):
  ready  — examId + lineId есть в каталоге src/app/exams.ts
  slider — только examId (нужен lineId)
  orphan — bind: orphan в JSON
  todo   — нет слайдера / явный bind: todo / битый lineId

  python tools/audit_exam_bind.py
  → tools/out/exam_bind_audit.json и docs/articles/exam-bind.md
"""
from __future__ import annotations

import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
EXAMS_TS = ROOT / "src" / "app" / "exams.ts"
OUT_JSON = ROOT / "tools" / "out" / "exam_bind_audit.json"
OUT_MD = ROOT / "docs" / "articles" / "exam-bind.md"

import sys
sys.path.insert(0, str(ROOT / "tools"))
from signs_io import load_items  # noqa: E402


def catalog_lines() -> dict[str, set[str]]:
  """examId → set(lineId) из E(...) / L(...)/R(...) в exams.ts (упрощённый разбор)."""
  text = EXAMS_TS.read_text(encoding="utf-8")
  out: dict[str, set[str]] = {}
  # блоки E("id", ... [ ... ], ...)
  for m in re.finditer(r'\bE\("([^"]+)"', text):
    out.setdefault(m.group(1), set())
  # line ids: L("id" / R("id" / Lmm("id"
  # привязываем к ближайшему предшествующему E(
  parts = re.split(r'(\bE\("[^"]+")', text)
  cur = None
  for part in parts:
    em = re.match(r'\bE\("([^"]+)"', part)
    if em:
      cur = em.group(1)
      out.setdefault(cur, set())
      continue
    if cur is None:
      continue
    for lid in re.findall(r'\b(?:L|R|Lmm)\("([^"]+)"', part):
      if lid == "note":
        continue
      out[cur].add(lid)
  return out


def bind_of(row: dict, lines: dict[str, set[str]]) -> str:
  b = row.get("bind")
  if b in ("orphan", "todo"):
    return b
  eid = (row.get("examId") or "").strip()
  lid = (row.get("lineId") or "").strip()
  if eid and lid and lid in lines.get(eid, ()):
    return "ready"
  if eid and eid in lines:
    if lid:
      return "todo"  # lineId указан, но строки нет в каталоге
    return "slider"
  return "todo"


def main() -> None:
  lines = catalog_lines()
  items = load_items()
  counts: Counter[str] = Counter()
  by_dx: list[dict] = []
  samples = {k: [] for k in ("ready", "slider", "orphan", "todo")}

  for name, s in sorted(items.items()):
    exam = s.get("exam") or []
    if not exam:
      continue
    local: Counter[str] = Counter()
    for row in exam:
      if not isinstance(row, dict):
        continue
      st = bind_of(row, lines)
      counts[st] += 1
      local[st] += 1
      if len(samples[st]) < 12:
        samples[st].append({"dx": name, "name": row.get("name"), "examId": row.get("examId"), "lineId": row.get("lineId")})
    by_dx.append({"dx": name, "n": len(exam), **{k: local[k] for k in ("ready", "slider", "orphan", "todo")}})

  report = {
    "about": "Привязка exam[] → бланк осмотра (lineId). Сборка: python tools/audit_exam_bind.py",
    "catalog_exams": len(lines),
    "catalog_lines": sum(len(v) for v in lines.values()),
    "counts": dict(counts),
    "samples": samples,
    "diagnoses": by_dx,
  }
  OUT_JSON.parent.mkdir(parents=True, exist_ok=True)
  OUT_JSON.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

  c = counts
  md = [
    "# Привязка осмотра к бланку (`exam` → `lineId`)",
    "",
    "Сводка для доработки пакетами. Пересчёт: `python tools/audit_exam_bind.py`.",
    "",
    "## Счётчики строк `exam[]`",
    "",
    f"| Статус | Строк |",
    f"|--------|------:|",
    f"| ready (в расчёте) | {c.get('ready', 0)} |",
    f"| slider (нужен lineId) | {c.get('slider', 0)} |",
    f"| todo | {c.get('todo', 0)} |",
    f"| orphan | {c.get('orphan', 0)} |",
    f"| **всего** | {sum(c.values())} |",
    "",
    "В расчёт осмотра кабинета (`evaluateExam`) входят **только ready**.",
    "",
    "## Примеры slider (довязать)",
    "",
  ]
  for s in samples["slider"][:8]:
    md.append(f"- `{s['dx']}`: {s['name']} → `{s.get('examId')}`")
  md += ["", "## Примеры todo", ""]
  for s in samples["todo"][:8]:
    md.append(f"- `{s['dx']}`: {s['name']}")
  md += ["", f"Полный JSON: `tools/out/exam_bind_audit.json`.", ""]
  OUT_MD.write_text("\n".join(md), encoding="utf-8")
  print("counts:", dict(counts))
  print("→", OUT_JSON.relative_to(ROOT))
  print("→", OUT_MD.relative_to(ROOT))


if __name__ == "__main__":
  main()
