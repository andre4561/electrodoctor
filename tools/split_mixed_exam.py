# -*- coding: utf-8 -*-
"""Разнести смешанные строки exam[] на отдельные признаки с разными examId.

  python tools/split_mixed_exam.py           # отчёт
  python tools/split_mixed_exam.py --apply   # запись в signs.json
"""
from __future__ import annotations

import argparse
import json
import re
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIGNS = ROOT / "docs" / "data" / "signs.json"
OUT = ROOT / "tools" / "out" / "exam_split_mixed.json"

# порядок: осмотр раньше жалоб при пересечении
FRAG_RULES: list[tuple[re.Pattern[str], str]] = []


def R(pat: str, eid: str) -> None:
  FRAG_RULES.append((re.compile(pat, re.I | re.U), eid))


# --- осмотр ---
R(r"гепатоспленомегал|гепатомегал|спленомегал|увеличен\w*\s*печен|увеличен\w*\s*селез[её]н", "abd_exam")
R(r"\bасцит\b|флюктуац", "abd_exam")
R(r"эпигастральн\w*\s*болезнен|болезненност\w*\s*при\s*пальпац|напряжен\w*\s*живот|доскообраз|перитонеальн|ще[тё]ткин|блюмберг|кишечн\w*\s*шум|перистальтик", "abd_exam")
R(r"влажн\w*\s*хрип|сух\w*\s*хрип|дыхательн\w*\s*шум|ослаблен\w*\s*дыхани|жёстк\w*\s*дыхани|жестк\w*\s*дыхани|аускультац\w*\s*л", "gen_rr")
R(r"систолическ\w*\s*шум|диастолическ\w*\s*шум|шум\s*сердц|ритм\s*галопа|набух\w*\s*(шейных\s*)?вен|гепатоюгуляр", "cardio_exam")
R(r"тахикард|брадикард|артериальн\w*\s*давл|\bад\b|гипертензи|гипотензи|гипотония|сатурац|spo2", "params_bp")
R(r"лимфаденопат|лимфаденит|увеличен\w*\s*лимфоуз|увеличен\w*\s*лимф\w*\s*узл|лимфоузл", "lymph_exam")
R(r"желтух|иктерич|желт\w*\s*склер|сосудист\w*\s*зв[её]зд|паутин\w*\s*невус|петехи|экхимоз|пурпур|цианоз|сыпь|эритем", "skin_exam")
R(r"бледност|бледные?\s*слизист|мраморност", "skin_exam")
R(r"кровоподтёк|кровоподтек|синяк", "skin_exam")
R(r"ригидность|менингеальн|керниг|брудзинск|бабинск|ромберг|парез|паралич|нистагм|анизокори|дизартри|нарушени\w*\s*речи", "neuro_exam")
R(r"пастернац|поколачиван", "urine_exam")
R(r"от[её]к\w*\s*лица|периорбитальн", "urine_exam")
R(r"скованност\w*\s*ше[йи]|сустав", "msk_exam")

# --- жалобы ---
R(r"одышк", "comp_resp")
R(r"кашел|насморк|храп|боль\s*в\s*горл", "comp_resp")
R(r"тошнот|рвот|изжог|диаре|понос|запор|вздут|метеоризм|мелен|гематемез|ч[её]рн\w*\s*стул|боль\s*в\s*живот|боли\s*в\s*живот|эпигастральн\w*\s*бол|жжени\w*\s*в\s*эпигастр|кровь\s*в\s*стул", "comp_abd")
R(r"сердцебиен|боль\s*в\s*груд|дискомфорт\s*в\s*груд|стенокард", "comp_cardio")
R(r"головн\w*\s*бол|головокруж|онемени|жгуч\w*\s*бол", "comp_neuro")
R(r"бессонниц|нарушени\w*\s*сна|тревог|депресс|сниженн\w*\s*настроен", "comp_psych")
R(r"слабост|утомляем|лихорадк|озноб|потеря\s*вес|снижени\w*\s*вес|снижени\w*\s*масс|обморок|потер[яи]\s*сознания|предобморок|усталост", "comp_general")
R(r"зуд", "comp_skin")
R(r"никтури|дизури|поллакиур", "comp_urine")


def suggest(frag: str) -> str | None:
  t = frag.strip(" .;—–-")
  if len(t) < 3:
    return None
  for pat, eid in FRAG_RULES:
    if pat.search(t):
      return eid
  return None


WRAP = re.compile(
  r"^(?P<pre>.{0,60}?)[\(\[](?P<inner>[^\)\]]{4,})[\)\]]\s*$",
  re.I | re.U,
)
SEP = re.compile(r"\s*[,;]\s*|\s+/\s+|\s+\+\s+|\s+и\s+|\s+или\s+", re.I | re.U)


def split_parts(name: str) -> list[str]:
  n = name.strip()
  parts: list[str] = []

  m = WRAP.match(n)
  if m:
    inner = m.group("inner").strip()
    # список в скобках — основной источник
    if re.search(r"[,;/]|\s+и\s+", inner, re.I):
      parts = [p.strip() for p in SEP.split(inner) if p.strip()]
      pre = m.group("pre").strip(" :—–-")
      # если префикс сам по себе признак — добавить
      # обёртки вроде «признаки шока / менингеальные знаки» в отдельные строки не тащим
      if (
        pre and suggest(pre) and len(pre) > 8
        and not re.search(r"признак|симптом|проявлени|знак|дефицит|проявлен", pre, re.I)
      ):
        parts.insert(0, pre)
      return [p for p in parts if len(p) >= 3]

  # обычное деление
  if SEP.search(n):
    parts = [p.strip() for p in SEP.split(n) if p.strip()]
  return [p for p in parts if len(p) >= 3]


def plan_split(name: str, cur_id: str | None) -> list[dict] | None:
  """Если стоит разнести — список новых {name, examId}, иначе None."""
  parts = split_parts(name)
  if len(parts) < 2:
    # спец: «головокружение/обморок» уже через SEP; «А и Б» тоже
    return None

  rows = []
  for p in parts:
    # отбросить обрывки вроде «особенно за ушами…» без маркера — только если suggest есть
    eid = suggest(p)
    if not eid:
      continue
    # нормализовать имя: с заглавной
    nm = p[0].upper() + p[1:] if p else p
    rows.append({"name": nm, "examId": eid})

  if len(rows) < 2:
    return None

  ids = {r["examId"] for r in rows}
  # разносим только если ведут на разные слайдеры — иначе это одна тема
  if len(ids) < 2:
    return None

  # не плодить дубликаты имени
  seen = set()
  uniq = []
  for r in rows:
    key = (r["name"].lower(), r["examId"])
    if key in seen:
      continue
    seen.add(key)
    uniq.append(r)
  if len(uniq) < 2 or len({r["examId"] for r in uniq}) < 2:
    return None
  return uniq


def main() -> None:
  ap = argparse.ArgumentParser()
  ap.add_argument("--apply", action="store_true")
  args = ap.parse_args()

  data = json.loads(SIGNS.read_text(encoding="utf-8"))
  items = data["items"]

  examples = []
  dx_touched = 0
  rows_in = 0
  rows_out = 0
  skipped_same = 0
  by_pair = Counter()

  for dx, blk in items.items():
    exam = blk.get("exam") or []
    if not exam:
      continue
    new_exam = []
    changed = False
    for ex in exam:
      name = ex.get("name") or ""
      plan = plan_split(name, ex.get("examId"))
      if not plan:
        # посчитаем «почти смешанные» с одним слайдером
        parts = split_parts(name)
        if len(parts) >= 2:
          ids = {suggest(p) for p in parts}
          ids.discard(None)
          if len(ids) <= 1 and len(parts) >= 2:
            skipped_same += 1
        new_exam.append(ex)
        continue
      changed = True
      rows_in += 1
      rows_out += len(plan)
      for r in plan:
        by_pair[(ex.get("examId") or "?", "→" + r["examId"])]  # noqa — just count targets
        child = {"name": r["name"], "examId": r["examId"]}
        if ex.get("w") is not None:
          child["w"] = ex["w"]
        # note только на первом, пометка о разнесении
        new_exam.append(child)
      if len(examples) < 40:
        examples.append({
          "dx": dx,
          "from": name,
          "oldId": ex.get("examId"),
          "to": plan,
        })
    if changed:
      dx_touched += 1
      # дедуп по (name.lower, examId) внутри диагноза
      seen = set()
      deduped = []
      for ex in new_exam:
        key = ((ex.get("name") or "").lower(), ex.get("examId"))
        if key in seen:
          continue
        seen.add(key)
        deduped.append(ex)
      blk["exam"] = deduped

  # пересчёт целей
  target_ids = Counter()
  for ex in examples:
    for r in ex["to"]:
      target_ids[r["examId"]] += 1

  report = {
    "dx_touched": dx_touched,
    "rows_split": rows_in,
    "rows_created": rows_out,
    "net_added": rows_out - rows_in,
    "skipped_same_slider_multipart": skipped_same,
    "examples": examples,
  }
  OUT.parent.mkdir(parents=True, exist_ok=True)
  OUT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

  if args.apply:
    SIGNS.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

  print(f"диагнозов затронуто: {dx_touched}")
  print(f"смешанных строк разнесено: {rows_in} → {rows_out} (прирост {rows_out - rows_in})")
  print(f"пропущено (куски на один слайдер): {skipped_same}")
  print(f"apply={args.apply}  отчёт → {OUT.relative_to(ROOT)}")
  print("\nПримеры:")
  for ex in examples[:15]:
    print(f"  {ex['dx']}")
    print(f"    было [{ex['oldId']}]: {ex['from'][:80]}")
    for r in ex["to"]:
      print(f"    + [{r['examId']}] {r['name'][:70]}")


if __name__ == "__main__":
  main()
