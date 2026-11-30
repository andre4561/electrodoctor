# -*- coding: utf-8 -*-
"""Связка строк exam[] диагнозов (prior>10%) со слайдерами осмотра/жалоб.

Журнал: tools/out/exam_complaint_link_progress.json
Каталог id: парсится из src/app/exams.ts (E("id"...)).

Команды:
  python tools/exam_complaint_link_batch.py status
  python tools/exam_complaint_link_batch.py dump-batch N
  python tools/exam_complaint_link_batch.py apply [--dry-run]
  python tools/exam_complaint_link_batch.py validate
  python tools/exam_complaint_link_batch.py orphans
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PROGRESS = ROOT / "tools" / "out" / "exam_complaint_link_progress.json"
SIGNS = ROOT / "docs" / "data" / "signs.json"
EXAMS_TS = ROOT / "src" / "app" / "exams.ts"
_progress_path = PROGRESS


def set_progress_path(path: Path | str) -> None:
    global _progress_path
    _progress_path = Path(path)


def load_progress() -> dict:
    return json.loads(_progress_path.read_text(encoding="utf-8"))


def save_progress(p: dict) -> None:
    _progress_path.parent.mkdir(parents=True, exist_ok=True)
    _progress_path.write_text(json.dumps(p, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def catalog_ids() -> set[str]:
    text = EXAMS_TS.read_text(encoding="utf-8")
    return set(re.findall(r'\bE\("([^"]+)"', text))


def cmd_status(p: dict) -> None:
    by = {}
    for d in p["diagnoses"]:
        by.setdefault(d["status"], 0)
        by[d["status"]] += 1
    print("diagnoses:", len(p["diagnoses"]), by)
    print("name_to_examId:", len(p.get("name_to_examId") or {}))
    print("orphans:", len(p.get("orphans") or []))
    ids = catalog_ids()
    bad = {k: v for k, v in (p.get("name_to_examId") or {}).items() if v not in ids}
    if bad:
        print("UNKNOWN examIds in map:", len(bad))
        for k, v in list(bad.items())[:20]:
            print(f"  {v} ← {k[:60]}")


def cmd_dump_batch(p: dict, n: int) -> None:
    for d in p["diagnoses"]:
        if d["batch"] != n:
            continue
        print(f"\n=== {d['i']}. {d['dx']} ({d['prior']}%) [{d['status']}] ===")
        for r in d["rows"]:
            print(f"  {r['name']}")


def resolve_row(name: str, p: dict) -> tuple[str, str | None, str | None]:
    """→ (linked|orphan|unset, examId|None, reason|None)"""
    m = p.get("name_to_examId") or {}
    if name in m:
        return "linked", m[name], None
    for o in p.get("orphans") or []:
        if o.get("name") == name:
            return "orphan", None, o.get("reason")
    return "unset", None, None


def cmd_apply(p: dict, dry: bool) -> None:
    ids = catalog_ids()
    signs = json.loads(SIGNS.read_text(encoding="utf-8"))
    changed_dx = 0
    linked = 0
    orphaned = 0
    unset = 0
    bad_id = 0
    for d in p["diagnoses"]:
        s = signs["items"].get(d["dx"])
        if not s:
            print("MISSING dx in signs.json:", d["dx"])
            continue
        exam = s.get("exam") or []
        dx_changed = False
        decisions = []
        for x in exam:
            name = x.get("name") or ""
            kind, eid, reason = resolve_row(name, p)
            if kind == "linked":
                if eid not in ids:
                    bad_id += 1
                    print(f"BAD examId {eid} for {name[:50]}")
                    decisions.append({"name": name, "decision": "bad_id", "examId": eid})
                    continue
                if x.get("examId") != eid:
                    x["examId"] = eid
                    dx_changed = True
                linked += 1
                decisions.append({"name": name, "decision": "linked", "examId": eid})
            elif kind == "orphan":
                if "examId" in x:
                    del x["examId"]
                    dx_changed = True
                orphaned += 1
                decisions.append({"name": name, "decision": "orphan", "reason": reason})
            else:
                unset += 1
                decisions.append({"name": name, "decision": "unset"})
        d["decisions"] = decisions
        if unset == 0 or all(x["decision"] != "unset" for x in decisions):
            # mark done only if this dx has no unset
            if all(x["decision"] != "unset" for x in decisions):
                d["status"] = "done"
        if dx_changed:
            changed_dx += 1
    print(f"linked={linked} orphaned={orphaned} unset={unset} bad_id={bad_id} dx_changed={changed_dx}")
    if not dry:
        SIGNS.write_text(json.dumps(signs, ensure_ascii=False, indent=1) + "\n", encoding="utf-8")
        save_progress(p)
        print("wrote signs.json + progress")
    else:
        print("dry-run, not written")


def cmd_validate(p: dict) -> None:
    ids = catalog_ids()
    signs = json.loads(SIGNS.read_text(encoding="utf-8"))
    errors = 0
    for d in p["diagnoses"]:
        s = signs["items"].get(d["dx"])
        if not s:
            print("missing", d["dx"])
            errors += 1
            continue
        for x in s.get("exam") or []:
            name = x.get("name") or ""
            kind, eid, _ = resolve_row(name, p)
            if kind == "unset" and d["status"] == "done":
                print(f"DONE but unset: {d['dx']}: {name}")
                errors += 1
            if kind == "linked":
                if not x.get("examId"):
                    print(f"map says linked but no examId in signs: {d['dx']}: {name}")
                    errors += 1
                elif x.get("examId") != eid:
                    print(f"mismatch {d['dx']}: want {eid} got {x.get('examId')} ({name[:40]})")
                    errors += 1
                elif x.get("examId") not in ids:
                    print(f"dead examId {x.get('examId')} in {d['dx']}")
                    errors += 1
            if x.get("examId") and x["examId"] not in ids:
                print(f"unknown examId in signs {x['examId']} ({d['dx']})")
                errors += 1
    print("errors:", errors)
    sys.exit(1 if errors else 0)


def cmd_orphans(p: dict) -> None:
    seen = set()
    for o in p.get("orphans") or []:
        key = o.get("name")
        if key in seen:
            continue
        seen.add(key)
        print(f"- {key}" + (f"  ({o.get('reason')})" if o.get("reason") else ""))
    # also from decisions
    for d in p["diagnoses"]:
        for dec in d.get("decisions") or []:
            if dec.get("decision") == "orphan":
                n = dec["name"]
                if n not in seen:
                    seen.add(n)
                    print(f"- {n}" + (f"  ({dec.get('reason')})" if dec.get("reason") else ""))


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("cmd", choices=["status", "dump-batch", "apply", "validate", "orphans"])
    ap.add_argument("batch", nargs="?", type=int)
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--progress", default=str(PROGRESS), help="путь к журналу JSON")
    args = ap.parse_args()
    set_progress_path(args.progress)
    p = load_progress()
    if args.cmd == "status":
        cmd_status(p)
    elif args.cmd == "dump-batch":
        cmd_dump_batch(p, args.batch or 1)
    elif args.cmd == "apply":
        cmd_apply(p, args.dry_run)
    elif args.cmd == "validate":
        cmd_validate(p)
    elif args.cmd == "orphans":
        cmd_orphans(p)


if __name__ == "__main__":
    main()
