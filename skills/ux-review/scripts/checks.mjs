#!/usr/bin/env node
import { readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { parseArgs, usage } from "./lib/args.mjs";
import { CHECKS } from "./lib/checks.mjs";
import { loadRules } from "./lib/rules-index.mjs";

const SPEC = {
  dir: { help: "Directory written by collect.mjs", default: "ux-review-out" },
  "tab-stops": { help: "The --tab-stops value used when collecting", default: "40" },
  help: { type: "boolean", help: "Show this help", default: false },
};
const args = parseArgs(process.argv.slice(2), SPEC);
if (args.help) {
  console.log(usage("checks.mjs", "[--dir <dir>]", SPEC));
  process.exit(0);
}

const RANK = { blocker: 0, major: 1, minor: 2 };
const AXE_TWINS = {
  "color-contrast": "contrast-text",
  "image-alt": "img-alt",
  label: "label-for-every-field",
  "select-name": "label-for-every-field",
  "html-has-lang": "html-lang",
  "link-name": "accessible-name-present",
  "button-name": "accessible-name-present",
  "heading-order": "heading-outline",
  "page-has-heading-one": "heading-outline",
  "landmark-one-main": "main-landmark-single",
  "document-title": "page-title-unique",
  "meta-viewport": "viewport-zoom",
  "frame-title": "iframe-title",
  "target-size": "target-size-min",
};
const dir = path.resolve(args.dir);
const manifest = JSON.parse(await readFile(path.join(dir, "manifest.json"), "utf8"));
const snapshots = await Promise.all(manifest.snapshots.map(async (s) => JSON.parse(await readFile(path.join(dir, s.file), "utf8"))));
const { rules, checks: checkRules } = await loadRules();
const ruleById = new Map(rules.map((r) => [r.id, r]));

const rulesFor = (check) => {
  const ids = new Set();
  for (const id of [check.id, ...(check.aliases || [])]) for (const rule of checkRules.get(id) || []) ids.add(rule);
  return [...ids].map((id) => ruleById.get(id)).filter(Boolean).sort((a, b) => RANK[a.severity] - RANK[b.severity]);
};

const findings = [];
for (const snap of snapshots) {
  const viewportRecord = manifest.viewports.find((v) => v.label === snap.viewportLabel) || { failedRequests: [], consoleErrors: [] };
  const ctx = { mobile: snap.viewport.w < 600, snapshots, viewportRecord, tabStops: Number(args["tab-stops"]) };
  for (const check of CHECKS) {
    let outcome;
    try {
      outcome = check.run(snap, ctx);
    } catch (error) {
      outcome = { count: 0, failed: true, message: `check crashed: ${error.message}`, evidence: [] };
    }
    if (!outcome) continue;
    const linked = rulesFor(check);
    findings.push({
      check: check.id,
      snapshot: snap.name,
      viewport: snap.viewportLabel,
      url: snap.url,
      severity: outcome.failed ? "minor" : linked[0]?.severity || "minor",
      rules: linked.map((r) => r.id),
      ruleTitle: linked[0]?.title || null,
      ...outcome,
    });
  }
  const fired = new Set(findings.filter((f) => f.snapshot === snap.name && f.viewport === snap.viewportLabel).map((f) => f.check));
  for (const v of snap.axe?.violations || []) {
    if (fired.has(AXE_TWINS[v.id])) continue;
    findings.push({
      check: `axe:${v.id}`,
      snapshot: snap.name,
      viewport: snap.viewportLabel,
      url: snap.url,
      severity: v.impact === "critical" ? "blocker" : v.impact === "serious" ? "major" : "minor",
      rules: [],
      ruleTitle: v.help,
      count: v.nodeCount,
      message: `${v.help} (${v.wcag.join(", ") || "best practice"})`,
      evidence: v.nodes.map((n) => ({ selector: n.target, detail: n.summary.slice(0, 140) })),
    });
  }
}

const merged = new Map();
for (const f of findings) {
  const key = `${f.check}|${f.evidence.map((e) => `${e.selector}=${e.detail}`).join("|")}`;
  const sameCheck = [...merged.values()].find((m) => m.check === f.check && m.snapshots.includes(f.snapshot));
  const prev = merged.get(key) || sameCheck;
  if (!prev) merged.set(key, { ...f, viewports: [f.viewport], snapshots: [f.snapshot] });
  else {
    if (!prev.viewports.includes(f.viewport)) prev.viewports.push(f.viewport);
    if (!prev.snapshots.includes(f.snapshot)) prev.snapshots.push(f.snapshot);
    if (f.count > prev.count) Object.assign(prev, { count: f.count, evidence: f.evidence, message: f.message });
    if (RANK[f.severity] < RANK[prev.severity]) prev.severity = f.severity;
  }
}
const list = [...merged.values()].map(({ viewport, snapshot, ...f }) => f).sort((a, b) => RANK[a.severity] - RANK[b.severity] || b.count - a.count);
const ran = CHECKS.map((c) => c.id);
await writeFile(path.join(dir, "findings.json"), JSON.stringify({ generatedAt: new Date().toISOString(), checksRun: ran, findings: list }, null, 1));

const lines = ["# Automated findings", "", `${list.length} finding(s) from ${ran.length} checks and axe-core over ${snapshots.length} snapshot(s). These are measurements, not the review: confirm each against the screenshot, and judge the rules no script can check.`, ""];
for (const snap of manifest.snapshots) lines.push(`- ${snap.name} at ${snap.viewport}: ${snap.url} (screenshots ${snap.fold}, ${snap.full})`);
for (const severity of ["blocker", "major", "minor"]) {
  const group = list.filter((f) => f.severity === severity);
  if (!group.length) continue;
  lines.push("", `## ${severity[0].toUpperCase()}${severity.slice(1)} (${group.length})`, "");
  for (const f of group) {
    lines.push(`### ${f.check} (${f.count}) in ${f.snapshots.join(", ")} at ${f.viewports.join(", ")}`);
    lines.push(`${f.message}${f.rules.length ? ` Rules: ${f.rules.join(", ")}.` : ""}`);
    for (const e of f.evidence.slice(0, 5)) lines.push(`- \`${e.selector}\`: ${e.detail}`);
    if (f.evidence.length > 5) lines.push(`- and ${f.count - 5} more in findings.json`);
    lines.push("");
  }
}
for (const e of manifest.errors) lines.push(`Flow step ${e.index} (${e.action}) failed at ${e.viewport}: ${e.error}`);
await writeFile(path.join(dir, "findings.md"), lines.join("\n"));
console.log(`${list.length} finding(s): ${["blocker", "major", "minor"].map((s) => `${list.filter((f) => f.severity === s).length} ${s}`).join(", ")}. See ${path.join(dir, "findings.md")}`);
