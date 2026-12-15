#!/usr/bin/env node
import { writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { CHECKS } from "./lib/checks.mjs";
import { loadRules } from "./lib/rules-index.mjs";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const refs = path.join(root, "references");
const { rules, checks } = await loadRules();
const TOPICS = [
  ["navigation-flows.md", "Navigation, flows and onboarding"],
  ["forms.md", "Forms and input"],
  ["feedback-errors.md", "Feedback, system state and errors"],
  ["copy-content.md", "Interface copy and content"],
  ["visual.md", "Layout, visual hierarchy, colour and typography"],
  ["accessibility.md", "Accessibility and inclusive markup"],
  ["method.md", "Review method and reporting"],
];
const cell = (s) => s.replace(/\|/g, "\\|");

const index = ["# Rule index", "", `${rules.length} rules in ${TOPICS.length} files. A star marks the rules of each file's quick pass. Open the topic file for a rule's full text, its checks and its sources.`, ""];
for (const [file, title] of TOPICS) {
  const list = rules.filter((r) => r.file === file);
  index.push(`## ${title} (\`rules/${file}\`, ${list.length} rules)`, "");
  let section = "";
  for (const r of list) {
    if (r.section !== section) {
      section = r.section;
      index.push(`**${section}**`, "");
    }
    index.push(`- ${r.quick ? "★ " : ""}${r.id} ${r.title} (${r.severityNote})`);
  }
  index.push("");
}
await writeFile(path.join(refs, "index.md"), index.join("\n"));

const automated = new Map();
for (const c of CHECKS) for (const id of [c.id, ...(c.aliases || [])]) automated.set(id, c.id);
const ownOnly = CHECKS.filter((c) => !checks.has(c.id));
const rows = [...checks.entries()].sort((a, b) => a[0].localeCompare(b[0]));
const auto = rows.filter(([id]) => automated.has(id));
const recipes = rows.filter(([id]) => !automated.has(id));
const out = [
  "# Checks",
  "",
  `The rule files name ${rows.length} tool checks. \`scripts/checks.mjs\` computes ${auto.length} of them, fully or in part, from one page snapshot with ${CHECKS.length} checks of its own (several rule-file names map to one computation, and where a rule asks for more than a snapshot can show, the script covers only the static part); axe-core adds its own rules. The other ${recipes.length} are recipes: the rule's By tool line says what to measure, and the reviewer measures it from the snapshot JSON or by adding flow steps (many need an interaction, a second route or a forced failure, which a single snapshot cannot show).`,
  "",
  "## Automated",
  "",
  "| Check in the rule files | Computed by | Rules |",
  "| --- | --- | --- |",
  ...auto.map(([id, r]) => `| \`${id}\` | \`${automated.get(id)}\` | ${r.join(", ")} |`),
  "",
  "Checks the script runs that no rule file names: " + (ownOnly.map((c) => `\`${c.id}\``).join(", ") || "none") + ".",
  "",
  "## Recipes (not automated)",
  "",
  "| Check | What it measures | Rules | File |",
  "| --- | --- | --- | --- |",
  ...recipes.map(([id, r]) => `| \`${id}\` | ${cell(r.meta?.measures || "")} | ${r.join(", ")} | ${r.meta?.file || ""} |`),
  "",
];
await writeFile(path.join(refs, "checks.md"), out.join("\n"));

console.log(`index.md: ${rules.length} rules; checks.md: ${auto.length} automated, ${recipes.length} recipes`);
