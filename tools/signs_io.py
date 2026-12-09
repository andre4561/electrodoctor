# -*- coding: utf-8 -*-
"""Чтение/запись признаков диагнозов: по файлу на диагноз + сборка в signs.json.

Исходники:  docs/data/signs/<имя диагноза>.json   (format: electrodoctor-signs-one)
Сборка:     docs/data/signs.json                  (format: electrodoctor-signs) — её грузит кабинет

  python tools/signs_split.py    # signs.json → папка (один раз / после правок монолита)
  python tools/signs_build.py    # папка → signs.json (после правок отдельных файлов)
"""
from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
SIGNS_JSON = ROOT / "docs" / "data" / "signs.json"
SIGNS_DIR = ROOT / "docs" / "data" / "signs"

FORMAT_ALL = "electrodoctor-signs"
FORMAT_ONE = "electrodoctor-signs-one"

ABOUT = (
  "Признаки диагнозов. Исходники — docs/data/signs/<имя>.json (по файлу на диагноз); "
  "этот файл собирает tools/signs_build.py. Ключ items — латинский slug статьи "
  "(docs/articles/diagnoses/ru/<slug>.ru.md). Поля: prior %, labs[{code,dir:up|down|any,w:0..10,normal?:lower}], "
  "exam/instr[{name,w?,note?,examId?,lineId?,bind?,pos?}], nolist. "
  "lineId — строка бланка осмотра (расчёт); bind: ready|slider|orphan|todo. "
  "Архив (не в сборке и не в расчёте): docs/data/signs-archive/ + diagnoses-archive.json. "
  "Служебное _doc в файлах игнорируется. "
  "Шпаргалка — docs/data/signs/README.md. Формула — src/app/signs.ts. "
  "В кабинете признаки смотрят; правка через JSON → settings.signs или файл в репо."
)

# Запрещённые в именах файлов Windows + управляющие
_BAD = re.compile(r'[<>:"/\\|?*\x00-\x1f]')


def safe_filename(name: str) -> str:
  """Имя файла без расширения: почти как ключ диагноза, опасные символы → _."""
  s = _BAD.sub("_", name.strip())
  s = s.rstrip(" .")
  if not s:
    raise ValueError("пустое имя диагноза")
  # лимит пути Windows ~255; оставляем запас под .json
  if len(s) > 200:
    s = s[:200].rstrip(" .")
  return s


def one_path(name: str) -> Path:
  return SIGNS_DIR / (safe_filename(name) + ".json")


def load_bundle() -> dict:
  """Весь signs.json (для скриптов, которым нужен items)."""
  return json.loads(SIGNS_JSON.read_text(encoding="utf-8"))


def load_items() -> dict[str, dict]:
  data = load_bundle()
  return dict(data.get("items") or {})


def dump_json(path: Path, obj: object) -> None:
  path.parent.mkdir(parents=True, exist_ok=True)
  path.write_text(json.dumps(obj, ensure_ascii=False, indent=1) + "\n", encoding="utf-8", newline="\n")


def one_payload(name: str, signs: dict) -> dict:
  """Файл одного диагноза (как выгрузка из карточки)."""
  out: dict = {
    "format": FORMAT_ONE,
    "name": name,
    "labs": list(signs.get("labs") or []),
    "exam": list(signs.get("exam") or []),
    "instr": list(signs.get("instr") or []),
    "nolist": list(signs.get("nolist") or []),
  }
  if signs.get("prior") is not None:
    out["prior"] = signs["prior"]
  return out


def signs_from_one(obj: dict) -> tuple[str, dict]:
  """Из файла одного диагноза → (имя, признаки без format/name)."""
  if not isinstance(obj, dict):
    raise ValueError("ожидался объект JSON")
  name = obj.get("name")
  if not name or not isinstance(name, str):
    raise ValueError("нет поля name")
  signs: dict = {"labs": list(obj.get("labs") or [])}
  if obj.get("prior") is not None:
    signs["prior"] = obj["prior"]
  if obj.get("exam"):
    signs["exam"] = list(obj["exam"])
  elif "exam" in obj:
    signs["exam"] = []
  if obj.get("instr"):
    signs["instr"] = list(obj["instr"])
  elif "instr" in obj:
    signs["instr"] = []
  if obj.get("nolist"):
    signs["nolist"] = list(obj["nolist"])
  elif "nolist" in obj:
    signs["nolist"] = []
  # убрать пустые списки как в старом стиле? кабинет ок с пустыми — оставим только непустые для компактности
  for k in ("exam", "instr", "nolist"):
    if k in signs and not signs[k]:
      del signs[k]
  return name, signs


def write_one(name: str, signs: dict) -> Path:
  path = one_path(name)
  dump_json(path, one_payload(name, signs))
  return path


def iter_one_files() -> list[Path]:
  if not SIGNS_DIR.is_dir():
    return []
  return sorted(p for p in SIGNS_DIR.glob("*.json") if p.is_file())


def read_all_ones() -> dict[str, dict]:
  """Все отдельные файлы → items[name]=signs. Коллизии имён файлов — ошибка."""
  items: dict[str, dict] = {}
  by_file: dict[str, str] = {}
  for path in iter_one_files():
    obj = json.loads(path.read_text(encoding="utf-8"))
    # допускается format one или «голый» кусок с name
    if obj.get("format") not in (None, FORMAT_ONE):
      raise ValueError(f"{path.name}: неизвестный format {obj.get('format')!r}")
    if "name" not in obj and path.stem:
      # имя только из файла — опасно при sanitizing; требуем name в JSON
      raise ValueError(f"{path.name}: нет поля name")
    name, signs = signs_from_one(obj)
    # ключ в signs.json = id статьи (латинский slug) = имя файла без .json
    if name != path.stem:
      raise ValueError(
        f"{path.name}: поле name={name!r} должно совпадать со slug файла ({path.stem!r})"
      )
    key = safe_filename(name)
    if key != path.stem:
      raise ValueError(f"{path.name}: safe_filename(name)={key!r} ≠ stem")
    if key in by_file and by_file[key] != name:
      raise ValueError(f"коллизия имени файла «{key}.json»: «{by_file[key]}» и «{name}»")
    by_file[key] = name
    if name in items:
      raise ValueError(f"дубликат name в файлах: {name}")
    items[name] = signs
  return items


def build_bundle(items: dict[str, dict] | None = None) -> dict:
  if items is None:
    items = read_all_ones()
  return {
    "format": FORMAT_ALL,
    "version": 1,
    "about": ABOUT,
    "items": dict(sorted(items.items(), key=lambda x: x[0])),
  }


def write_bundle(items: dict[str, dict] | None = None) -> Path:
  data = build_bundle(items)
  dump_json(SIGNS_JSON, data)
  return SIGNS_JSON


def save_items(items: dict[str, dict], *, sync_ones: bool = True) -> None:
  """Записать items в signs.json и (по умолчанию) обновить все файлы в папке signs/."""
  if sync_ones:
    SIGNS_DIR.mkdir(parents=True, exist_ok=True)
    keep = {safe_filename(n) + ".json" for n in items}
    for old in iter_one_files():
      if old.name not in keep:
        old.unlink()
    for name, signs in items.items():
      write_one(name, signs)
  write_bundle(items)


def split_from_bundle() -> tuple[int, list[str]]:
  """signs.json → папка. Возвращает (число файлов, предупреждения)."""
  items = load_items()
  SIGNS_DIR.mkdir(parents=True, exist_ok=True)
  # убрать старые .json в папке, чтобы не остались удалённые диагнозы
  for old in iter_one_files():
    old.unlink()
  warnings: list[str] = []
  seen_files: dict[str, str] = {}
  for name, signs in items.items():
    fn = safe_filename(name)
    if fn in seen_files:
      warnings.append(f"коллизия файла {fn}.json: «{seen_files[fn]}» и «{name}»")
    seen_files[fn] = name
    if fn != name:
      warnings.append(f"имя файла отличается от ключа: «{name}» → «{fn}.json»")
    write_one(name, signs)
  return len(items), warnings
