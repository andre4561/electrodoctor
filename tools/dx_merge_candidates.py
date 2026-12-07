# -*- coding: utf-8 -*-
"""Кандидаты на склейку диагнозов: варианты «у детей/женщин/мужчин/…» vs базовая карточка.

Только отчёт, без автосклейки. «ВИЧ и инфекции» и подобные составные названия
с «и» не считаем вариантами базы.

  python tools/dx_merge_candidates.py
  → tools/out/dx_merge_candidates.md
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
DX_JSON = ROOT / "docs" / "data" / "diagnoses.json"
ARCH_JSON = ROOT / "docs" / "data" / "diagnoses-archive.json"
OUT = ROOT / "tools" / "out" / "dx_merge_candidates.md"

# суффиксы / хвосты, по которым ищем пару «база ↔ вариант»
SUFFIX_RE = re.compile(
  r"^(?P<base>.+?)\s+"
  r"(?P<tail>"
  r"у\s+(?:детей|женщин|мужчин|подростков|пожилых|новорожд[её]нных|беременных|ребёнка|ребенка|младенцев)|"
  r"\(дети\)|\(женщины\)|\(мужчины\)|\(дети и подростки\)|"
  r"в\s+детском\s+возрасте|"
  r"в\s+пожилом\s+возрасте|"
  r"при\s+беременности"
  r")\s*$",
  re.IGNORECASE,
)

# не предлагать склейку, если «вариант» — отдельная сущность (база не подходит)
SKIP_VARIANT = {
  "ВИЧ и инфекции",
}


def load_items(path: Path) -> dict[str, dict]:
  if not path.is_file():
    return {}
  j = json.loads(path.read_text(encoding="utf-8"))
  return dict(j.get("items") or {})


def find_base(stem: str, titles: dict[str, str], all_stems: set[str]) -> str | None:
  m = SUFFIX_RE.match(stem)
  if not m:
    return None
  base = m.group("base").strip()
  if not base or base == stem:
    return None
  if base in all_stems:
    return base
  # иногда база — «ВИЧ», а вариант «ВИЧ-инфекция у женщин» уже другое имя
  # ищем по точному совпадению title без хвоста — пропускаем (только stem)
  lower = {s.lower(): s for s in all_stems}
  return lower.get(base.lower())


def main() -> int:
  active = load_items(DX_JSON)
  archived = load_items(ARCH_JSON)
  all_stems = set(active) | set(archived)
  titles = {
    **{k: (v.get("title") or k) for k, v in active.items()},
    **{k: (v.get("title") or k) for k, v in archived.items()},
  }

  rows: list[tuple[str, str, str, str]] = []
  # variant, base, where (active|archive), note
  for stem in sorted(all_stems, key=lambda s: s.lower()):
    if stem in SKIP_VARIANT:
      continue
    base = find_base(stem, titles, all_stems)
    if not base or base == stem:
      continue
    if stem in SKIP_VARIANT or base in SKIP_VARIANT:
      continue
    # не предлагать «ВИЧ и инфекции» как пару к чему-либо через этот скрипт
    if " и " in stem and stem not in ("",):
      # составное «X и Y» — не суффиксный вариант; SUFFIX_RE обычно не матчит
      pass
    where = "архив" if stem in archived else "каталог"
    base_where = "архив" if base in archived else "каталог"
    note = f"база в {base_where}"
    if stem in archived and archived[stem].get("mergedInto"):
      note += f"; уже: mergedInto={archived[stem]['mergedInto']}"
    rows.append((stem, base, where, note))

  # также: база есть, вариант только по title aliases — не делаем

  OUT.parent.mkdir(parents=True, exist_ok=True)
  lines = [
    "# Кандидаты на склейку диагнозов",
    "",
    "Автоотчёт `tools/dx_merge_candidates.py`. Без автосклейки.",
    "Пары: название с хвостом «у детей / у женщин / у мужчин / …» и базовая карточка с тем же stem.",
    "«ВИЧ и инфекции» и прочие составные сущности не трогаем.",
    "",
    f"Активных диагнозов: **{len(active)}**. В архиве: **{len(archived)}**.",
    f"Найдено пар: **{len(rows)}**.",
    "",
    "| Вариант | База | Где вариант | Заметка |",
    "| --- | --- | --- | --- |",
  ]
  for stem, base, where, note in rows:
    lines.append(
      f"| {stem} | {base} | {where} | {note} |"
    )
  if not rows:
    lines.append("| — | — | — | пар не найдено |")
  lines.append("")
  lines.append("Уже в архиве после склейки:")
  lines.append("")
  for stem, meta in sorted(archived.items()):
    into = meta.get("mergedInto") or "—"
    reason = meta.get("reason") or ""
    lines.append(f"- **{stem}** → {into}" + (f" ({reason})" if reason else ""))
  if not archived:
    lines.append("- (пусто)")
  lines.append("")
  OUT.write_text("\n".join(lines), encoding="utf-8")
  print(f"пар: {len(rows)} → {OUT.relative_to(ROOT)}")
  return 0


if __name__ == "__main__":
  sys.exit(main())
