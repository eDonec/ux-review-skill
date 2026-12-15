#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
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

const principles = await readFile(path.join(refs, "principles.md"), "utf8");
const report = await readFile(path.join(refs, "report-format.md"), "utf8");
const section = (text, name) => new RegExp(`^## ${name}\\s*$([\\s\\S]*?)(?=^## |$(?![\\s\\S]))`, "m").exec(text)?.[1].trim() || "";
const chat = [
  "# UX review ruleset (chat edition)",
  "",
  "A self-contained ruleset for reviewing a web UI or flow from screenshots or a description, with no tools. It is distilled from fifteen UX books and the Nielsen Norman Group articles; rule ids point into the full rule files of the ux-review skill. Give this file to an assistant as project knowledge or paste it into the conversation, then ask for a review.",
  "",
  "## How to run a review",
  "",
  "1. Ask, or state as an assumption, who the user is, what they are trying to do, where they arrive from, and what decision the review informs. One line each.",
  "2. Write the task as a scenario in the user's words, before reading the screen's labels closely.",
  "3. First glance: say what the screen is, what it is for and what the main action is, as a newcomer would after five seconds. If you cannot, that is the first finding.",
  "4. Walk the task step by step using only what is visible. At each step note what you look at, what you expect and where you would hesitate. Stop where a real user would give up.",
  "5. Then apply the rules below, the areas the screen touches first. Judge only what you can see; do not guess at hover, focus, motion, timing, error states or anything off screen.",
  "6. Keep the ten worst problems, rate each, tag its evidence, and give the smallest fix for each.",
  "7. Name what you could not see and the two or three riskiest assumptions.",
  "",
  "Ask for more screenshots when the task needs a state you were not shown (the error state, the empty state, the phone layout, the next step). A review of one screenshot covers one state.",
  "",
  report.replace(/^# Report format/, "## Report format").replace(/^## Rules for findings/m, "### Rules for findings").replace(/`contested\.md`/g, "the Contested advice section"),
  "",
  "## Principles",
  "",
  section(principles, "The principles"),
  "",
  "## First questions",
  "",
  section(principles, "Review questions"),
  "",
  "## Rules",
  "",
  "The quick-pass rules of each area. Each gives the rule, what to look for, and the default severity.",
  "",
];
for (const [file, title] of TOPICS.filter(([f]) => f !== "method.md")) {
  chat.push(`### ${title}`, "");
  for (const r of rules.filter((x) => x.file === file && x.quick)) {
    chat.push(`**${r.id} ${r.title}** (${r.severityNote})`, `- Rule: ${r.rule}`, `- Look for: ${r.byEye}`);
    if (r.notes) chat.push(`- Note: ${r.notes.length > 400 ? `${r.notes.slice(0, r.notes.lastIndexOf(".", 400) + 1)}` : r.notes}`);
    chat.push("");
  }
}
const contested = await readFile(path.join(refs, "contested.md"), "utf8");
const entries = [...contested.matchAll(/^\d+\. \*\*(.+?)\*\*.*?Today: (.+?)(?= (?:Other side|Otherwise|Exception|The other side)\b|$)/gm)].slice(0, 60);
chat.push("## Contested advice", "", "Where the sources disagree or have dated, take this position. Do not report a finding that rests only on the other side.", "");
for (const m of entries) chat.push(`- **${m[1]}** ${m[2].trim()}`);
chat.push("");
await mkdir(path.join(root, "..", "..", "chat"), { recursive: true });
await writeFile(path.join(root, "..", "..", "chat", "ux-review-chat.md"), chat.join("\n"));
console.log(`index.md: ${rules.length} rules; checks.md: ${auto.length} automated, ${recipes.length} recipes; chat edition: ${rules.filter((r) => r.quick && r.file !== "method.md").length} rules, ${entries.length} contested entries`);
