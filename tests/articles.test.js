// SPDX-License-Identifier: AGPL-3.0-or-later
// Ссылки «код анализа → статья»: каждая ведёт на docs/articles/lab-tests/ru/<slug>.ru.md.
import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { LAB_ARTICLES, articleUrl } from "../docs/app/articles.js";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
test("статьи для анализов существуют", () => {
  for (const [code, name] of Object.entries(LAB_ARTICLES)) {
    assert.ok(existsSync(join(ROOT, "docs/articles/lab-tests/ru", name + ".ru.md")), code + " → " + name);
    assert.ok(articleUrl(code).includes("/lab-tests/ru/"));
    assert.ok(articleUrl(code).endsWith(".html"));
  }
});
