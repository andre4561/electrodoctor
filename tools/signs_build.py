# -*- coding: utf-8 -*-
"""Собрать docs/data/signs/<имя>.json → docs/data/signs.json (для кабинета).

После правки отдельных файлов или merge ИИ:

  python tools/signs_build.py
"""
from __future__ import annotations

import sys

from signs_io import ROOT, SIGNS_DIR, SIGNS_JSON, iter_one_files, read_all_ones, write_bundle


def main() -> None:
  files = iter_one_files()
  if not files:
    print(f"пусто: {SIGNS_DIR.relative_to(ROOT)}", file=sys.stderr)
    sys.exit(1)
  try:
    items = read_all_ones()
  except ValueError as e:
    print(f"ошибка: {e}", file=sys.stderr)
    sys.exit(1)
  write_bundle(items)
  print(f"собрано {len(items)} диагнозов из {len(files)} файлов → {SIGNS_JSON.relative_to(ROOT)}")


if __name__ == "__main__":
  main()
