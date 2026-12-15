---
name: ux-review
description: Reviews a web UI or a user flow against a ruleset of 349 rules distilled from fifteen UX books and the Nielsen Norman Group articles, and reports the worst problems with severity, evidence, rule ids and the smallest fix for each. Use it whenever someone asks to review, critique, audit or sanity-check a screen, page, form, onboarding, checkout, dashboard, settings page, error state or flow, asks "is this usable", "what's wrong with this UI", "review the UX of X", shares a screenshot or URL for feedback, or wants a usability, accessibility, copy or visual-hierarchy pass before shipping. Works in two modes - a tool mode that drives a headless browser over a live URL or local page and runs automated checks, and a chat mode that works from screenshots or a description alone.
---

# UX review

Review a screen or flow the way a careful usability expert would: frame the task, walk it as a first-time user, then check it against the rules, and report only what matters with the smallest fix for each problem.

The ruleset merges fifteen books and nngroup.com (see `references/principles.md` for the list). It is a summary written from public material and model knowledge of those books, not the books' text; thresholds marked "(reviewer threshold)" are the compilers' own. This is an expert review, which predicts problems; it does not replace watching real users.

## Pick the mode

- **Tool mode** when you can run shell commands and the UI is reachable: a URL, a local dev server or an HTML file. Read `references/tool-mode.md` and follow it. Prefer this mode whenever it is possible; it measures what a screenshot cannot (labels, names, contrast, target sizes, focus order, type and spacing scales).
- **Chat mode** when you have only screenshots, a recording, a design file export or a description, or no way to run scripts. Work from what you can see and say plainly what you could not.

If a URL needs a sign-in you do not have, ask for a storage state, a header, test credentials or screenshots. Do not guess.

## Procedure

Follow these steps in both modes. `references/rules/method.md` holds the full method and the reasons; read its Procedure section on a first review.

1. **Frame.** State, or ask if it changes the review: the user, the task in their words, where they come from, and the decision the review informs. If the person gave none of it, assume the most likely case, say so, and continue.
2. **Scenario.** Write the task as a goal with a finish line, without using the screen's own labels.
3. **First glance.** Before any detail, note what a newcomer would take the screen to be, what it is for, and what the main action is.
4. **Walk.** Do the task using only what is on screen, step by step. Record each hesitation, wrong turn and unanswered question. Do not rescue the walk with knowledge a user would not have; a step that needs it has failed.
   - Tool mode: write the walk as a flow file, with a snapshot at every state worth judging, including at least one error state and, where it exists, the empty state. Run `scripts/review.mjs`. Then look at the screenshots before reading the measurements.
   - Chat mode: walk as far as the material shows. Ask for the states you need and were not given.
5. **Check.** Read `references/index.md` to pick the rule files the screen touches, then read those files' Quick pass rules first and the rest of the file where the screen calls for it. Do not load every rule file for a small screen.
   - Tool mode: read `findings.md`, confirm each automated finding against the screenshot, and take the recipe measurements that matter from the snapshot JSON (`references/checks.md` says which checks are automated).
6. **Decide.** For each problem: tag the evidence (observed, inferred or assumed), rate it blocker, major or minor by its effect on the task, and cite the rule id. Drop taste. Check `references/contested.md` before reporting anything the sources dispute. Group findings that share a cause, and keep the worst ten.
7. **Fix.** Give the smallest change that removes each problem: one element, one change, a tweak before a redesign.
8. **Report** in the shape of `references/report-format.md`: the verdict first, then the top problems, quick fixes, automated checks, riskiest assumptions and what was not covered.

## Reference files

| File | Use it for |
| --- | --- |
| `references/index.md` | Every rule id and title by topic; start here to choose files |
| `references/rules/navigation-flows.md` | Orientation, menus, links, task flows, onboarding, sign-up gating, dark patterns |
| `references/rules/forms.md` | What to ask, labels, hints, input types, validation, form buttons, sign-in, upload |
| `references/rules/feedback-errors.md` | System state, response times, loading, confirmations, undo, error handling, empty states |
| `references/rules/copy-content.md` | Labels, buttons, messages, voice, scanning, trust text |
| `references/rules/visual.md` | Hierarchy, grouping, spacing, type, colour, tables, responsive layout |
| `references/rules/accessibility.md` | Names and roles, keyboard, focus, landmarks, contrast, target size (WCAG 2.2 mapped) |
| `references/rules/method.md` | How to run and report a review; severity; assumptions and tests |
| `references/principles.md` | The 25 mental models and 60 opening questions |
| `references/anti-patterns.md` | Named failures to recognise at a glance |
| `references/contested.md` | Where sources disagree or have dated, and the position to take |
| `references/tool-mode.md` | Running the scripts, flow files, signed-in pages, reading the output |
| `references/checks.md` | Which tool checks are automated and which are recipes |
| `references/report-format.md` | The report's shape and the rules for findings |

Each rule has an id, the rule stated as pass or fail, why, what to look for by eye, how to measure it by tool, a default severity, and the source rules it was merged from (the per-book findings are in the repository's `research/` folder).

## Scope and depth

- Match depth to the ask. "Quick look at this screenshot" gets the walk, the quick-pass rules of the two or three relevant files, and a short report. "Audit the checkout" gets a flow file over every step and state at two viewports, and all relevant files.
- Review what was asked. Note a serious problem outside the scope in one line; do not audit the whole product.
- When asked to check one area only (accessibility, copy, forms), still do the frame and a short walk, since severity depends on the task, then use that area's file.
- If you are also asked to fix the problems, finish and show the report first unless told to go straight to changes.

## Limits to state in every report

- Tool mode sees only the states the flow reached. Chat mode sees only the pixels provided: no hover, focus, motion, timing or off-screen content.
- Automated findings are measurements with known false positives (listed in `references/tool-mode.md`). Passing them does not make a screen usable.
- Whether the feature should exist, and whether users want it, is outside what a screen review can show. Name the riskiest assumptions and how to test them.
