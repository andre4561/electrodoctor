# -*- coding: utf-8 -*-
"""Аудит/правка examId: только уверенные промахи (жалобы↔осмотр, система).

  python tools/audit_exam_links.py           # отчёт
  python tools/audit_exam_links.py --apply   # записать в signs.json
"""
from __future__ import annotations

import argparse
import json
import re
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIGNS = ROOT / "docs" / "data" / "signs.json"
OUT = ROOT / "tools" / "out" / "exam_link_audit.json"

COMP = {
  "comp_general", "comp_lifestyle", "comp_resp", "comp_cardio", "comp_abd",
  "comp_urine", "comp_skin", "comp_neuro", "comp_gyn", "comp_psych", "comp_eye",
}
EXAM = {
  "params_size", "params_skinfolds", "params_bodycomp", "params_bp",
  "gen_exam", "gen_rr", "skin_exam", "lymph_exam", "head_exam", "cardio_exam",
  "abd_exam", "urine_exam", "neuro_exam", "msk_exam", "neuro_foot", "gyn_exam",
  "breast_exam", "androl_exam", "oral_exam", "eye_exam", "other_exam",
}


def rx(p: str) -> re.Pattern[str]:
  return re.compile(p, re.I | re.U)


NEG = rx(r"^(отсутствие|нет\b|отрицательн|без\s)")
MIXED_SKIN_LIVER = rx(r"желтух|сосудист\w*\s*зв[её]зд|паутин")
GYN_CTX = rx(r"придатк|матк|вульв|влагалищ|гинеколог|маточн")
LYMPH_AND_LIVER = rx(r"лимфаден|лимфоуз")
LIVER = rx(r"гепато|селез[её]н|сплено|\bасцит\b")
TACHY = rx(r"тахикард")


# (pattern, correct_id) — находка осмотра, сейчас на жалобе → перенос
EXAM_ON_COMP: list[tuple[re.Pattern[str], str]] = [
  (rx(r"эпигастральн\w*\s*болезнен"), "abd_exam"),
  (rx(r"болезненност\w*\s*(в\s*)?эпигастр"), "abd_exam"),
  (rx(r"болезненност\w*\s*при\s*пальпац\w*.{0,40}(живот|эпигастр|брюшн|подребер)"), "abd_exam"),
  (rx(r"(живот|эпигастр|брюшн).{0,40}болезненност\w*\s*при\s*пальпац"), "abd_exam"),
  (rx(r"напряжен\w*\s*(мышц\w*\s*)?живот|доскообраз|перитонеальн|ще[тё]ткин|блюмберг"), "abd_exam"),
  (rx(r"гепатомегал|спленомегал|гепатоспленомегал|\bасцит\b"), "abd_exam"),
  (rx(r"отсутствие\s*кишечн\w*\s*шум"), "abd_exam"),
  (rx(r"влажн\w*\s*хрип|сух\w*\s*хрип|ослаблен\w*\s*дыхательн\w*\s*шум"), "gen_rr"),
  (rx(r"систолическ\w*\s*шум|диастолическ\w*\s*шум|шум\s*сердц"), "cardio_exam"),
  (rx(r"лимфаденопат|лимфаденит|увеличен\w*\s*лимфоуз"), "lymph_exam"),
  (rx(r"бледност\w*\s*(кож|слизист)|бледные?\s*слизист"), "skin_exam"),
  (rx(r"ригидность\s*(затылочн\w*\s*)?мышц|ригидность\s*ше[йи]|менингеальн\w*\s*(знак|симптом)"), "neuro_exam"),
  (rx(r"симптом\s*пастернац|поколачиван\w*\s*(по\s*)?поясниц"), "urine_exam"),
]

# Жалоба на слайдере осмотра → жалобный слайдер (только «чистые» короткие формулировки)
COMP_ON_EXAM: list[tuple[re.Pattern[str], str]] = [
  (rx(r"^одышка(/|\s|$)|одышка при нагруз"), "comp_resp"),
  (rx(r"^кашель\b"), "comp_resp"),
  (rx(r"^тошнота\b|^тошнота и|^тошнота/|^тошнота,"), "comp_abd"),
  (rx(r"^изжога\b"), "comp_abd"),
  (rx(r"^диарея\b|^понос\b|^запор\b|^вздутие\b"), "comp_abd"),
  (rx(r"^боль в животе\b|^боли в животе\b"), "comp_abd"),
  (rx(r"^эпигастральная боль\b|^эпигастральные боли\b|^боль/жжение в эпигастр|^жжение в эпигастр"), "comp_abd"),
  (rx(r"^головная боль\b|^головокружение\b"), "comp_neuro"),
  (rx(r"^бессонница\b|^нарушения? сна\b"), "comp_psych"),
  (rx(r"^тревога\b|^сниженное настроение\b"), "comp_psych"),
  (rx(r"^потеря веса\b|^снижение веса\b|^снижение массы тела\b"), "comp_general"),
  (rx(r"^слабость\b|^утомляемость\b"), "comp_general"),
  # лихорадку с params_bp не трогаем — это витал
  (rx(r"^сердцебиение\b|^перебои в сердце\b"), "comp_cardio"),
  (rx(r"^боль в груди\b|^боли в груди\b|^дискомфорт в груди\b"), "comp_cardio"),
  (rx(r"^никтурия\b|^дизурия\b|^поллакиурия\b"), "comp_urine"),
  (rx(r"^зуд кожи\b|^зуд\b$"), "comp_skin"),
  (rx(r"^мелена\b|^гематемезис\b|^чёрный стул\b|^черный стул\b"), "comp_abd"),
  (rx(r"тошнота и вздутие|тошнота и рвота|тошнота,? рвота"), "comp_abd"),
]

# Осмотр → осмотр, но не та система (и не other_exam «локально» без контекста живота)
CROSS: list[tuple[re.Pattern[str], set[str], str]] = [
  (rx(r"эпигастральн\w*\s*болезнен|болезненност\w*\s*в\s*эпигастр|болезненност\w*\s*при\s*пальпац\w*.{0,30}эпигастр|(эпигастр|живот).{0,20}болезненност\w*\s*при\s*пальпац"),
   (EXAM | COMP) - {"abd_exam"}, "abd_exam"),
  (rx(r"гепатомегал|спленомегал|гепатоспленомегал"),
   (EXAM | COMP) - {"abd_exam"}, "abd_exam"),
  (rx(r"^\s*асцит\b|асцит\s*(\(|$)|наличие\s*асцит|напряжённый\s*асцит|напряженный\s*асцит"),
   (EXAM | COMP) - {"abd_exam"}, "abd_exam"),
  (rx(r"лимфаденопат|увеличен\w*\s*лимфоуз|увеличен\w*\s*лимф\w*\s*узл"),
   (EXAM | COMP) - {"lymph_exam"}, "lymph_exam"),
  (rx(r"систолическ\w*\s*шум|диастолическ\w*\s*шум|шум\s*сердц"),
   (EXAM | COMP) - {"cardio_exam"}, "cardio_exam"),
  (rx(r"влажн\w*\s*хрип|сух\w*\s*хрип|ослаблен\w*\s*дыхательн\w*\s*шум"),
   (EXAM | COMP) - {"gen_rr"}, "gen_rr"),
  (rx(r"бледност\w*\s*(кож|слизист)|бледные?\s*слизист"),
   (COMP | {"head_exam", "comp_resp", "comp_general", "params_bp", "msk_exam", "oral_exam"}), "skin_exam"),
  (rx(r"ригидность\s*(затылочн\w*\s*)?мышц|менингеальн\w*\s*(знак|симптом|проявл)"),
   (EXAM | COMP) - {"neuro_exam"}, "neuro_exam"),
]


def classify(name: str, cur: str | None) -> tuple[str | None, str]:
  n = (name or "").strip()
  if not n or not cur:
    return None, ""
  if NEG.search(n):
    return None, ""

  for pat, wrong, good in CROSS:
    if not pat.search(n) or cur not in wrong or cur == good:
      continue
    # смешанные «желтуха + асцит» на skin_exam не уводим в живот целиком
    if good == "abd_exam" and cur == "skin_exam" and MIXED_SKIN_LIVER.search(n):
      continue
    # гинекология: пальпация придатков/матки — не общий живот
    if good == "abd_exam" and (cur == "gyn_exam" or GYN_CTX.search(n)):
      continue
    # лимфоузлы + печень/селезёнка — не отбираем у живота только ради лимфо
    if good == "lymph_exam" and cur == "abd_exam" and LIVER.search(n):
      continue
    if good == "abd_exam" and cur == "lymph_exam" and LYMPH_AND_LIVER.search(n):
      continue
    # бледность + тахикардия на виталах — смешанный, не трогаем
    if good == "skin_exam" and cur == "params_bp" and TACHY.search(n):
      continue
    return good, f"cross:{cur}→{good}"

  for pat, good in EXAM_ON_COMP:
    if pat.search(n) and cur in COMP and cur != good:
      if good == "abd_exam" and GYN_CTX.search(n):
        continue
      return good, f"exam_on_comp:{cur}→{good}"

  for pat, good in COMP_ON_EXAM:
    if pat.search(n) and cur in EXAM and cur != good:
      # лихорадка/температура на виталах — не жалоба
      if cur == "params_bp" and rx(r"лихорадк|температур|°|градус").search(n):
        continue
      if cur == "gyn_exam" and GYN_CTX.search(n):
        continue
      # «головная боль + ригидность шеи» — осмотр, не уводить в жалобы
      if cur == "neuro_exam" and rx(r"ригидность|менингеальн|керниг|брудзинск|бабинск").search(n):
        continue
      return good, f"comp_on_exam:{cur}→{good}"

  return None, ""


def main() -> None:
  ap = argparse.ArgumentParser()
  ap.add_argument("--apply", action="store_true")
  args = ap.parse_args()

  data = json.loads(SIGNS.read_text(encoding="utf-8"))
  items = data["items"]

  by_reason: Counter[str] = Counter()
  by_pair: Counter[tuple[str, str]] = Counter()
  examples: dict[str, list[list[str]]] = defaultdict(list)
  changed = 0
  scanned = 0

  for dx, blk in items.items():
    for ex in blk.get("exam") or []:
      scanned += 1
      name = ex.get("name") or ""
      cur = ex.get("examId")
      nxt, reason = classify(name, cur)
      if not nxt:
        continue
      by_reason[reason.split(":")[0]] += 1
      by_pair[(cur, nxt)] += 1
      if len(examples[reason]) < 8:
        examples[reason].append([dx, name, cur or "", nxt])
      if args.apply:
        ex["examId"] = nxt
        changed += 1

  report = {
    "scanned": scanned,
    "fixes": sum(by_pair.values()),
    "changed": changed if args.apply else 0,
    "by_reason": dict(by_reason),
    "transitions": [{"from": a, "to": b, "n": n} for (a, b), n in by_pair.most_common()],
    "examples": dict(examples),
  }
  OUT.parent.mkdir(parents=True, exist_ok=True)
  OUT.write_text(json.dumps(report, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
  if args.apply:
    SIGNS.write_text(json.dumps(data, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")

  print(f"scanned={scanned} would_fix={sum(by_pair.values())} changed={changed if args.apply else 0}")
  print("by_reason:", dict(by_reason))
  print("\nTransitions:")
  for (a, b), n in by_pair.most_common(40):
    print(f"  {n:4}  {a:16} → {b}")
  print("\nExamples:")
  for reason, rows in examples.items():
    print(f"  [{reason}]")
    for dx, name, a, b in rows[:3]:
      print(f"    {dx}: {name[:72]}")
      print(f"      {a} → {b}")
  print(f"\nreport → {OUT.relative_to(ROOT)}")


if __name__ == "__main__":
  main()
