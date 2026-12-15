import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdtempSync, readFileSync } from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";
import { CHECKS } from "./lib/checks.mjs";
import { loadRules } from "./lib/rules-index.mjs";

const here = path.dirname(fileURLToPath(import.meta.url));

test("every rule file parses into complete rules", async () => {
  const { rules } = await loadRules();
  assert.ok(rules.length > 300);
  for (const r of rules) {
    assert.ok(r.rule && r.byEye && r.byTool, `${r.id} is missing a line`);
    assert.match(r.severity, /^(blocker|major|minor)$/, `${r.id} severity`);
  }
  assert.equal(new Set(rules.map((r) => r.id)).size, rules.length);
});

test("check ids are unique", () => {
  assert.equal(new Set(CHECKS.map((c) => c.id)).size, CHECKS.length);
});

test("the bad fixture trips the expected checks", () => {
  const out = mkdtempSync(path.join(tmpdir(), "ux-review-"));
  const run = spawnSync(process.execPath, [path.join(here, "review.mjs"), "--url", path.join(here, "fixtures/bad.html"), "--out", out], { encoding: "utf8" });
  assert.equal(run.status, 0, run.stderr);
  const { findings } = JSON.parse(readFileSync(path.join(out, "findings.json"), "utf8"));
  const fired = new Set(findings.map((f) => f.check));
  for (const id of ["contrast-text", "label-for-every-field", "generic-link-name", "native-interactive-element", "no-horizontal-scroll", "focus-visible-indicator", "target-size-min", "heading-outline", "html-lang", "img-alt", "input-type-matches-purpose", "reset-button-present", "all-caps-text", "line-length"]) assert.ok(fired.has(id), `${id} did not fire`);
  assert.ok(findings.every((f) => f.check.startsWith("axe:") || f.rules.length || ["icon-only-visible-label", "img-dimensions-missing", "viewport-meta-missing", "media-autoplay", "iframe-title"].includes(f.check)), "a finding has no rule");
});
