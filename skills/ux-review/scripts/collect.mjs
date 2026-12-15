#!/usr/bin/env node
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import path from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs, usage } from "./lib/args.mjs";
import { launchBrowser } from "./lib/browser.mjs";
import { focusProbe, pageSnapshot } from "./lib/page-snapshot.js";

const SPEC = {
  url: { help: "Page to open (http, https or file). Not needed when --flow starts with a goto." },
  flow: { help: "JSON file of steps to walk; see references/tool-mode.md" },
  out: { help: "Output directory", default: "ux-review-out" },
  viewports: { help: "Comma-separated WxH list", default: "1280x800,390x844" },
  "storage-state": { help: "Playwright storage state file, for a signed-in session" },
  header: { type: "list", help: "Extra request header as 'Name: value'; repeatable" },
  "tab-stops": { help: "How many Tab presses to record", default: "40" },
  "no-axe": { type: "boolean", help: "Skip the axe-core run", default: false },
  "wait-until": { help: "load | domcontentloaded | networkidle", default: "networkidle" },
  locale: { help: "Browser locale", default: "en-US" },
  "reduced-motion": { type: "boolean", help: "Emulate prefers-reduced-motion", default: false },
  help: { type: "boolean", help: "Show this help", default: false },
};

const args = parseArgs(process.argv.slice(2), SPEC);
if (args.help || (!args.url && !args.flow)) {
  console.log(usage("collect.mjs", "--url <url> [options]", SPEC));
  process.exit(args.help ? 0 : 1);
}

const toUrl = (value) => (/^[a-z]+:\/\//i.test(value) ? value : pathToFileURL(path.resolve(value)).href);
const require = createRequire(import.meta.url);
const axeSource = args["no-axe"] ? null : await readFile(require.resolve("axe-core/axe.min.js"), "utf8");
const headers = Object.fromEntries(
  (args.header || []).map((h) => {
    const i = h.indexOf(":");
    return [h.slice(0, i).trim(), h.slice(i + 1).trim()];
  }),
);
const flow = args.flow ? JSON.parse(await readFile(args.flow, "utf8")) : [{ action: "goto", url: args.url }, { action: "snapshot", name: "page" }];
if (args.flow && args.url && flow[0]?.action !== "goto") flow.unshift({ action: "goto", url: args.url });
if (!flow.some((s) => s.action === "snapshot")) flow.push({ action: "snapshot", name: "end" });

const outDir = path.resolve(args.out);
await mkdir(outDir, { recursive: true });
const browser = await launchBrowser();
const manifest = { collectedAt: new Date().toISOString(), viewports: [], snapshots: [], errors: [] };

const locate = (page, step) => {
  if (step.selector) return page.locator(step.selector).first();
  if (step.role) return page.getByRole(step.role, { name: step.name, exact: step.exact === true }).first();
  if (step.label) return page.getByLabel(step.label, { exact: step.exact === true }).first();
  if (step.text) return page.getByText(step.text, { exact: step.exact === true }).first();
  throw new Error(`Step needs selector, role, label or text: ${JSON.stringify(step)}`);
};

async function vitals(page) {
  return page.evaluate(
    () =>
      new Promise((resolve) => {
        const nav = performance.getEntriesByType("navigation")[0];
        const out = {
          ttfb: nav ? Math.round(nav.responseStart) : null,
          domContentLoaded: nav ? Math.round(nav.domContentLoadedEventEnd) : null,
          load: nav ? Math.round(nav.loadEventEnd) : null,
          transferKb: nav ? Math.round(performance.getEntriesByType("resource").reduce((n, r) => n + (r.transferSize || 0), nav.transferSize || 0) / 1024) : null,
          requests: performance.getEntriesByType("resource").length + 1,
          lcp: null,
          cls: 0,
        };
        try {
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            if (entries.length) out.lcp = Math.round(entries[entries.length - 1].startTime);
          }).observe({ type: "largest-contentful-paint", buffered: true });
          new PerformanceObserver((list) => {
            for (const e of list.getEntries()) if (!e.hadRecentInput) out.cls = Math.round((out.cls + e.value) * 1000) / 1000;
          }).observe({ type: "layout-shift", buffered: true });
        } catch {
          resolve(out);
          return;
        }
        setTimeout(() => resolve(out), 300);
      }),
  );
}

async function tabWalk(page, stops) {
  const walk = [];
  await page.evaluate(() => {
    document.activeElement?.blur?.();
    window.scrollTo(0, 0);
  });
  for (let i = 0; i < stops; i++) {
    await page.keyboard.press("Tab");
    const probe = await page.evaluate(focusProbe);
    if (!probe) break;
    if (walk.length && probe.id && probe.id === walk[0].id) break;
    walk.push(probe);
  }
  await page.evaluate(() => {
    document.activeElement?.blur?.();
    window.scrollTo(0, 0);
  });
  return walk;
}

async function snapshot(page, name, viewportLabel, timing) {
  const base = `${name}.${viewportLabel}`;
  const data = await page.evaluate(pageSnapshot);
  data.name = name;
  data.viewportLabel = viewportLabel;
  data.vitals = await vitals(page);
  data.stepTiming = timing;
  data.files = { fold: `${base}.fold.png`, full: `${base}.full.png` };
  await page.screenshot({ path: path.join(outDir, data.files.fold) });
  await page.screenshot({ path: path.join(outDir, data.files.full), fullPage: true });
  if (axeSource) {
    try {
      await page.evaluate(axeSource);
      const result = await page.evaluate(() => window.axe.run(document, { resultTypes: ["violations", "incomplete"] }));
      const slim = (list) =>
        list.map((v) => ({
          id: v.id,
          impact: v.impact,
          help: v.help,
          wcag: v.tags.filter((t) => /^wcag\d/.test(t)),
          nodes: v.nodes.slice(0, 8).map((n) => ({ target: n.target.join(" "), summary: (n.failureSummary || "").split("\n").slice(0, 3).join(" ") })),
          nodeCount: v.nodes.length,
        }));
      data.axe = { violations: slim(result.violations), incomplete: slim(result.incomplete) };
    } catch (error) {
      data.axe = { error: String(error.message || error) };
    }
  }
  data.tabWalk = await tabWalk(page, Number(args["tab-stops"]));
  const file = `${base}.json`;
  await writeFile(path.join(outDir, file), JSON.stringify(data, null, 1));
  manifest.snapshots.push({ name, viewport: viewportLabel, url: data.url, title: data.title, file, ...data.files });
}

for (const label of args.viewports.split(",").map((v) => v.trim()).filter(Boolean)) {
  const [width, height] = label.split("x").map(Number);
  const context = await browser.newContext({
    viewport: { width, height },
    deviceScaleFactor: 1,
    isMobile: width < 600,
    hasTouch: width < 600,
    locale: args.locale,
    reducedMotion: args["reduced-motion"] ? "reduce" : "no-preference",
    storageState: args["storage-state"] || undefined,
    extraHTTPHeaders: Object.keys(headers).length ? headers : undefined,
  });
  const page = await context.newPage();
  const consoleErrors = [];
  const failedRequests = [];
  page.on("console", (m) => m.type() === "error" && consoleErrors.push(m.text().slice(0, 300)));
  page.on("pageerror", (e) => consoleErrors.push(String(e.message).slice(0, 300)));
  page.on("response", (r) => r.status() >= 400 && failedRequests.push({ status: r.status(), url: r.url().slice(0, 200) }));
  manifest.viewports.push({ label, width, height, consoleErrors, failedRequests, steps: [] });
  const record = manifest.viewports[manifest.viewports.length - 1];
  let lastTiming = null;
  for (const [index, step] of flow.entries()) {
    const started = Date.now();
    try {
      if (step.action === "goto") await page.goto(toUrl(step.url), { waitUntil: args["wait-until"], timeout: 45000 });
      else if (step.action === "click") await locate(page, step).click({ timeout: 10000 });
      else if (step.action === "fill") await locate(page, step).fill(step.value ?? "", { timeout: 10000 });
      else if (step.action === "select") await locate(page, step).selectOption(step.value, { timeout: 10000 });
      else if (step.action === "check") await locate(page, step).check({ timeout: 10000 });
      else if (step.action === "hover") await locate(page, step).hover({ timeout: 10000 });
      else if (step.action === "press") await page.keyboard.press(step.key);
      else if (step.action === "wait") await page.waitForTimeout(step.ms ?? 500);
      else if (step.action === "waitFor") await locate(page, step).waitFor({ state: step.state || "visible", timeout: step.timeout ?? 15000 });
      else if (step.action === "snapshot") {
        await page.waitForLoadState(args["wait-until"], { timeout: 15000 }).catch(() => {});
        await snapshot(page, step.name || `step-${index}`, label, lastTiming);
      } else throw new Error(`Unknown action ${step.action}`);
      if (["click", "press", "fill", "select", "check"].includes(step.action)) {
        await page.waitForLoadState("domcontentloaded", { timeout: 15000 }).catch(() => {});
        lastTiming = { afterAction: step.action, ms: Date.now() - started };
      }
      record.steps.push({ index, action: step.action, ok: true, ms: Date.now() - started, url: page.url() });
    } catch (error) {
      const message = String(error.message || error).split("\n")[0];
      record.steps.push({ index, action: step.action, ok: false, ms: Date.now() - started, error: message });
      manifest.errors.push({ viewport: label, index, action: step.action, error: message });
      await snapshot(page, `failed-step-${index}`, label, null).catch(() => {});
      break;
    }
  }
  await context.close();
}
await browser.close();
await writeFile(path.join(outDir, "manifest.json"), JSON.stringify(manifest, null, 1));
console.log(`Collected ${manifest.snapshots.length} snapshot(s) into ${outDir}`);
for (const e of manifest.errors) console.log(`Step ${e.index} (${e.action}) failed at ${e.viewport}: ${e.error}`);
process.exit(manifest.errors.length ? 2 : 0);
