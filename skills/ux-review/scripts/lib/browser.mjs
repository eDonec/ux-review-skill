import { existsSync } from "node:fs";
import { chromium } from "playwright-core";

const SYSTEM_PATHS = [
  "/usr/bin/chromium",
  "/usr/bin/chromium-browser",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/Applications/Chromium.app/Contents/MacOS/Chromium",
  "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe",
];

export async function launchBrowser() {
  const explicit = process.env.UX_REVIEW_CHROMIUM;
  if (explicit) return chromium.launch({ executablePath: explicit });
  try {
    return await chromium.launch();
  } catch {
    const found = SYSTEM_PATHS.find((p) => existsSync(p));
    if (!found)
      throw new Error("No Chromium found. Run `npx playwright-core install chromium`, or set UX_REVIEW_CHROMIUM to a Chrome or Chromium binary.");
    return chromium.launch({ executablePath: found });
  }
}
