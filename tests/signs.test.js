// SPDX-License-Identifier: AGPL-3.0-or-later
// Ядро расчёта: prior / missing / сила осмотра (без UI).
import { test } from "node:test";
import assert from "node:assert/strict";

// Кабинетные модули тянут window/document; в node — минимальные заглушки.
const noop = () => {};
globalThis.window = {
  addEventListener: noop,
  removeEventListener: noop,
  showDirectoryPicker: undefined,
};
globalThis.document = { addEventListener: noop, removeEventListener: noop };
if (typeof globalThis.indexedDB === "undefined") globalThis.indexedDB = undefined;
if (typeof globalThis.localStorage === "undefined") {
  const mem = new Map();
  globalThis.localStorage = {
    getItem: (k) => (mem.has(k) ? mem.get(k) : null),
    setItem: (k, v) => { mem.set(k, String(v)); },
    removeItem: (k) => { mem.delete(k); },
  };
}

const Sg = await import("../docs/app/signs.js");

test("evaluate: нет значений → P ≈ prior, код в missing", () => {
  const signs = {
    prior: 2,
    labs: [{ code: "CRP", dir: "up", w: 10 }],
  };
  const r = Sg.evaluate(signs, {}, undefined, "dev");
  assert.ok(Math.abs(r.p - 2) < 0.05, "p=" + r.p);
  assert.deepEqual(r.missing, ["CRP"]);
  assert.equal(r.contribs.length, 0);
});

test("evaluate: DEFAULT_PRIOR если prior не задан", () => {
  const r = Sg.evaluate({ labs: [] }, {}, undefined, "dev");
  assert.ok(Math.abs(r.p - Sg.DEFAULT_PRIOR) < 0.05, "p=" + r.p);
});

test("examStrength: check вкл/выкл", () => {
  assert.deepEqual(Sg.examStrength("check", 1), { s: 1, dir: "up" });
  assert.equal(Sg.examStrength("check", 0), null);
  assert.equal(Sg.examStrength("check", ""), null);
});

test("константы калибровки на месте", () => {
  assert.equal(Sg.K, 0.5);
  assert.equal(Sg.DEV_FULL, 50);
  assert.equal(Sg.DEV_NORMAL, 10);
  assert.equal(Sg.NORMAL_LOWER, 0.5);
  assert.equal(Sg.DEFAULT_PRIOR, 2);
  assert.equal(Sg.SPEC_FULL, 3);
  assert.equal(Sg.SPEC_MIN, 0.3);
});
