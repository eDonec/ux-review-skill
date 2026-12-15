# ux-review

A Claude skill that reviews web UIs and flows against a ruleset distilled from fifteen UX books and the Nielsen Norman Group articles. It reports the worst problems with severity, evidence, rule ids and the smallest fix for each.

Two modes:

- **Tool mode.** Scripts drive a headless browser over a URL, a local page or a multi-step flow, collect the DOM, computed styles, a keyboard tab walk, screenshots and axe-core results, and run 77 deterministic checks. The model then judges the rest against the rules.
- **Chat mode.** No dependency: the model works from screenshots or a description. `chat/ux-review-chat.md` is a single self-contained file for a claude.ai Project or a pasted conversation.

## Layout

| Path | What it holds |
| --- | --- |
| `skills/ux-review/SKILL.md` | The skill: when to use it, the procedure, the file map |
| `skills/ux-review/references/rules/` | 349 canonical rules in seven topic files |
| `skills/ux-review/references/` | Index, principles, anti-patterns, contested advice, tool-mode guide, checks table, report format |
| `skills/ux-review/scripts/` | `review.mjs` (collect then check), `collect.mjs`, `checks.mjs`, `build-index.mjs`, a bad-page fixture and a test |
| `chat/ux-review-chat.md` | The chat edition, generated: procedure, report format, principles, the 90 quick-pass rules, contested advice |
| `research/` | One findings file per resource (903 source rules) and the brief they were written from |

## Install

Claude Code, for every project:

```
git clone git@github.com:nader-zouaoui/ux-review-skill.git
ln -s "$PWD/ux-review-skill/skills/ux-review" ~/.claude/skills/ux-review
cd ux-review-skill/skills/ux-review/scripts && npm install
```

For one project, link or copy `skills/ux-review` into that project's `.claude/skills/`.

claude.ai: zip the `skills/ux-review` folder without `scripts/node_modules` and upload it as a skill (it then runs in chat mode), or add `chat/ux-review-chat.md` to a Project's knowledge.

```
cd skills && zip -r ../ux-review.zip ux-review -x 'ux-review/scripts/node_modules/*'
```

## Use

Ask for a review: "review the UX of http://localhost:3000/signup", "audit the onboarding flow", "what's wrong with this screenshot". To run the scripts by hand:

```
node skills/ux-review/scripts/review.mjs --url http://localhost:3000/signup --out /tmp/ux-review/signup
node skills/ux-review/scripts/review.mjs --flow signup.flow.json --out /tmp/ux-review/signup
```

`skills/ux-review/references/tool-mode.md` documents flow files, signed-in pages and the output.

## Maintain

- Edit a rule in its topic file, keeping the rule format (`### ID title`, then `- Rule:`, `- Why:`, `- By eye:`, `- By tool:`, `- Severity:`, `- Sources:`, optional `- Notes:`).
- Add a check in `scripts/lib/checks.mjs` under the id the rule's By tool line names.
- Run `npm run build` in `scripts/` to regenerate `references/index.md`, `references/checks.md` and `chat/ux-review-chat.md`, and `npm test`.

## How it was made, and its limits

Sixteen research agents each distilled one resource into checkable rules (`research/`); eight more merged the 903 source rules by topic, resolving or recording conflicts (`references/contested.md`). The agents worked from public material (authors' sites and articles, tables of contents, excerpts, summaries) and model knowledge of the books, not from the books' full text. Each research file lists what was read and marks confidence per rule; numbers the compilers supplied are marked "(reviewer threshold)". Rules are paraphrased; no book text is reproduced.

Resources: Don't Make Me Think and Rocket Surgery Made Easy (Krug), The Design of Everyday Things (Norman), Refactoring UI (Wathan, Schoger), Designing Interfaces (Tidwell), About Face (Cooper), Laws of UX (Yablonski), Designing with the Mind in Mind (Johnson), Form Design Patterns (Silver), Web Form Design (Wroblewski), Inclusive Design Patterns (Pickering), Strategic Writing for UX (Podmajersky), Microcopy: The Complete Guide (Yifrah), Continuous Discovery Habits (Torres), Just Enough Research (Hall), nngroup.com.

An expert review predicts problems. It does not replace testing with users.
