# -*- coding: utf-8 -*-
"""Разобрать docs/data/signs.json → docs/data/signs/<имя>.json (по файлу на диагноз).

  python tools/signs_split.py
  python tools/signs_split.py --check   # круговой путь без записи папки
"""
from __future__ import annotations

import argparse
import json
import sys

from signs_io import ROOT, SIGNS_DIR, SIGNS_JSON, load_items, split_from_bundle, write_bundle


def main() -> None:
  ap = argparse.ArgumentParser()
  ap.add_argument("--check", action="store_true", help="сравнить roundtrip без записи папки")
  args = ap.parse_args()

  if args.check:
    # папка ↔ signs.json должны совпадать после split/build
    from signs_io import read_all_ones
    items = load_items()
    ones = read_all_ones()
    if set(items) != set(ones):
      print("CHECK FAIL: разные наборы имён", file=sys.stderr)
      print("только в json:", sorted(set(items) - set(ones))[:10])
      print("только в папке:", sorted(set(ones) - set(items))[:10])
      sys.exit(1)
    for name in items:
      if json.dumps(items[name], ensure_ascii=False, sort_keys=True) != json.dumps(ones[name], ensure_ascii=False, sort_keys=True):
        print(f"CHECK FAIL: расхождение «{name}»", file=sys.stderr)
        sys.exit(1)
    print(f"CHECK OK: {len(items)} диагнозов, json ≡ папка")
    return

  if not SIGNS_JSON.is_file():
    print(f"нет {SIGNS_JSON}", file=sys.stderr)
    sys.exit(1)
  n, warnings = split_from_bundle()
  write_bundle()
  print(f"записано {n} файлов → {SIGNS_DIR.relative_to(ROOT)}")
  print(f"пересобран {SIGNS_JSON.relative_to(ROOT)}")
  for w in warnings[:40]:
    print("⚠", w)
  if len(warnings) > 40:
    print(f"⚠ … ещё {len(warnings) - 40}")


if __name__ == "__main__":
  main()
