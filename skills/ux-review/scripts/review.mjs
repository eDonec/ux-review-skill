#!/usr/bin/env node
import { spawnSync } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";

const here = path.dirname(fileURLToPath(import.meta.url));
const argv = process.argv.slice(2);
const pick = (name, fallback) => (argv.includes(name) ? argv[argv.indexOf(name) + 1] : fallback);
const collect = spawnSync(process.execPath, [path.join(here, "collect.mjs"), ...argv], { stdio: "inherit" });
if (collect.status !== 0 && collect.status !== 2) process.exit(collect.status ?? 1);
const checks = spawnSync(process.execPath, [path.join(here, "checks.mjs"), "--dir", pick("--out", "ux-review-out"), "--tab-stops", pick("--tab-stops", "40")], { stdio: "inherit" });
process.exit(checks.status || collect.status || 0);
