// SPDX-License-Identifier: AGPL-3.0-or-later
// Каждый диагноз каталога (кроме архива) хотя бы в одной группе Причин.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const read = (rel) => JSON.parse(readFileSync(join(ROOT, rel), "utf8"));

test("причины покрывают весь каталог diagnoses.json", () => {
  const dx = read("docs/data/diagnoses.json");
  const arch = read("docs/data/diagnoses-archive.json");
  const ce = read("docs/data/dx-cause-effects.json");
  const catalog = new Set(Object.keys(dx.items || {}));
  const archived = new Set(Object.keys(arch.items || {}));
  const inGroups = new Set();
  for (const g of ce.groups || []) {
    for (const id of g.items || []) inGroups.add(id);
    for (const p of g.parts || []) {
      for (const id of p.items || []) inGroups.add(id);
    }
  }
  const missing = [...catalog].filter((n) => !inGroups.has(n) && !archived.has(n)).sort();
  assert.equal(
    missing.length,
    0,
    "нет в причинах: " + missing.slice(0, 20).join(", ") + (missing.length > 20 ? "…" : ""),
  );
  assert.ok((ce.groups || []).some((g) => g.id === "alcohol"), "есть группа alcohol");
  const alcohol = (ce.groups || []).find((g) => g.id === "alcohol");
  assert.match(alcohol.title, /алкогол/i);
  assert.match(alcohol.title, /наркот/i);
});
