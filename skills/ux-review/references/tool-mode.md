# Tool mode

Tool mode collects facts from a live page with a headless browser, runs deterministic checks on them, and leaves the judgment to the reviewer. The scripts live in `scripts/` and need Node 20 or later.

## Setup, once

```
cd <skill folder>/scripts
npm install
```

The scripts use an installed Chrome or Chromium. If none is found, run `npx playwright-core install chromium`, or set `UX_REVIEW_CHROMIUM` to a browser binary.

## One page

```
node <skill folder>/scripts/review.mjs --url https://example.com/pricing --out /tmp/ux-review/pricing
```

`--url` takes an http or https address or a local HTML file. Default viewports are 1280x800 and 390x844; change them with `--viewports 1440x900,768x1024,390x844`. Use 320x640 to test reflow.

## A flow

Write the steps as JSON and pass `--flow`. Take a snapshot at every state worth judging: the start, each step, each error state, the end.

```json
[
  { "action": "goto", "url": "https://example.com/signup" },
  { "action": "snapshot", "name": "signup-empty" },
  { "action": "click", "role": "button", "name": "Create account" },
  { "action": "snapshot", "name": "signup-errors" },
  { "action": "fill", "label": "Email", "value": "pat@example.com" },
  { "action": "fill", "label": "Password", "value": "correct horse battery" },
  { "action": "click", "role": "button", "name": "Create account" },
  { "action": "waitFor", "text": "Welcome" },
  { "action": "snapshot", "name": "welcome" }
]
```

Actions: `goto` (url), `click`, `fill` (value), `select` (value), `check`, `hover`, `press` (key), `wait` (ms), `waitFor` (state, timeout), `snapshot` (name). An element is named by one of `selector`, `role` with `name`, `label` or `text`; add `"exact": true` for an exact match. A failed step stops that viewport, saves a `failed-step-N` snapshot and is listed in `manifest.json`: a step the script could not perform by its visible label is often a finding in itself.

Write the flow from the scenario, not from the page source: find controls by role, label and text, as a user would, and fall back to a selector only when no visible name exists (note that as a finding).

## Signed-in pages

- `--storage-state state.json` loads a Playwright storage state (cookies and local storage) saved from a signed-in session.
- `--header "Name: value"` adds a request header, repeatable, for an access proxy or a token.
- Or sign in as the first steps of the flow. Never put real credentials in a flow file that is committed.

Ask the person for credentials or a state file; do not look for them.

## What is written

In the `--out` folder:

- `manifest.json`: the snapshots, each viewport's step log with timings, failed requests and console errors.
- `<name>.<viewport>.fold.png` and `.full.png`: the first viewport and the full page. Read these; most rules are judged from them.
- `<name>.<viewport>.json`: the snapshot. Fields: `title`, `lang`, `viewport`, `document`, `horizontalScroll`, `headings`, `landmarks`, `skipLink`, `interactive` (every control with name, name source, role, rectangle, computed style, contrast), `fields` and `forms` (label and its source, type, autocomplete, required, hint, placeholder), `textBlocks` (text, size, weight, line height, characters per line, contrast), `images`, `tables`, `dialogs`, `liveRegions`, `styleStats` (font sizes, families, weights, colours, spacing values, radii, shadows by use), `vitals` (largest contentful paint, layout shift, transfer size), `tabWalk` (the element focused at each Tab press, with its focus style) and `axe` (axe-core violations).
- `findings.json` and `findings.md`: the automated findings, grouped by severity, each with the rule ids it bears on and up to eight pieces of evidence.

Options: `--tab-stops N` (default 40), `--no-axe`, `--wait-until load|domcontentloaded|networkidle`, `--locale fr-FR`, `--reduced-motion`. Run `collect.mjs` and `checks.mjs` separately to re-run checks without reloading the page.

## Reading the output

1. Read `findings.md` first, then open the fold screenshot of each snapshot, then the full-page one.
2. Treat every automated finding as a measurement to confirm. Known false positives: contrast is not measured over images and gradients (listed under `text-over-image`; judge those by eye); a control whose focus style is drawn by a parent or a pseudo-element can be reported as having no focus indicator; `keyboard-reachable` lists controls inside closed menus; reading grade is computed for English only; timings come from an unthrottled local run and only show large problems.
3. Severity in `findings.md` is the default of the linked rule. Re-rate each finding for this user and task.
4. For a rule whose check is a recipe and not automated (see `checks.md`), take the measurement from the snapshot JSON yourself, with `jq` or a few lines of Node, or add steps to the flow that put the page in the state the recipe needs. Query the JSON; do not read a whole snapshot file into context.
5. States a script did not reach (errors, empty, loading, signed-out) are not covered until a flow step produces them. List them under "Not covered".

Useful queries:

```
jq '.fields[] | {label, labelSource, type, autocomplete, required, hint}' out/signup-empty.1280x800.json
jq '.interactive[] | select(.visible) | {name, tag, role, w: .rect.w, h: .rect.h, contrast}' out/page.390x844.json
jq '.styleStats' out/page.1280x800.json
jq '.tabWalk[] | {text, outlineVisible, y: .rect.y}' out/page.1280x800.json
```
