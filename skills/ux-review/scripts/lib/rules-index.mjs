import { readdir, readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const RULES_DIR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../references/rules");

function defaultSeverity(text) {
  const level = "(blocker|major|minor)";
  const fallback = new RegExp(`otherwise ${level}|${level},? otherwise|${level} otherwise`, "i").exec(text);
  const first = new RegExp(level, "i").exec(text);
  return (fallback?.slice(1).find(Boolean) || first?.[1] || "minor").toLowerCase();
}

export async function loadRules(dir = RULES_DIR) {
  const rules = [];
  const checks = new Map();
  for (const file of (await readdir(dir)).filter((f) => f.endsWith(".md")).sort()) {
    const text = await readFile(path.join(dir, file), "utf8");
    const quick = new Set([...(/^## Quick pass\s*$([\s\S]*?)(?=^## )/m.exec(text)?.[1] || "").matchAll(/\b([A-Z0-9]+-\d+)\b/g)].map((m) => m[1]));
    let section = "";
    for (const block of text.split(/^(?=##+ )/m)) {
      const h2 = /^## (.+)$/m.exec(block);
      if (h2 && !block.startsWith("###")) section = h2[1].trim();
      const head = /^### ([A-Z0-9]+-\d+) (.+)$/m.exec(block);
      if (!head) continue;
      const line = (name) => new RegExp(`^- ${name}:\\s*(.+)$`, "m").exec(block)?.[1].trim() || "";
      const byTool = line("By tool");
      const checkIds = [...byTool.matchAll(/`([a-z0-9]+(?:-[a-z0-9]+)+)`/g)].map((m) => m[1]);
      const rule = {
        id: head[1],
        title: head[2].trim(),
        file,
        section,
        rule: line("Rule"),
        why: line("Why"),
        byEye: line("By eye"),
        byTool,
        severity: defaultSeverity(line("Severity")),
        severityNote: line("Severity"),
        sources: line("Sources"),
        notes: line("Notes"),
        checks: [...new Set(checkIds)],
        quick: quick.has(head[1]),
      };
      rules.push(rule);
      for (const id of rule.checks) checks.set(id, [...(checks.get(id) || []), rule.id]);
    }
    const index = /^## Checks index\s*$([\s\S]*?)(?=^## |\s*$(?![\s\S]))/m.exec(text)?.[1] || "";
    for (const row of index.matchAll(/^\| `([^`]+)` \| ([^|]*) \| ([^|]*) \|/gm)) {
      if (!checks.has(row[1])) checks.set(row[1], []);
      checks.get(row[1]).meta = { measures: row[2].trim(), threshold: row[3].trim(), file };
    }
  }
  return { rules, checks };
}
