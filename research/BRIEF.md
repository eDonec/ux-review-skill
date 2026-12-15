# Brief: extract a review ruleset from one UX resource

You are one of sixteen researchers. Each takes one UX resource and distils it into rules. The main session will merge all sixteen files into a single "UX review" skill that an AI model uses to review web UIs and flows (dashboards, editors, onboarding, settings, forms, marketing pages). The skill will have a tool mode (scripts and a browser inspect the DOM, CSS, screenshots and copy) and a chat mode (the model only sees a screenshot or a description). Your file is the only thing the main session will see of your work, so it must stand on its own.

## Research

- Go deep on your one resource. Use WebSearch and WebFetch if you have them: the author's own site, articles and talks, the publisher's page and table of contents, published excerpts or sample chapters, and detailed chapter-by-chapter summaries. Combine that with what you already know of the book.
- Cover the whole resource chapter by chapter, not only its famous ideas. Look for the specific, concrete guidance (numbers, thresholds, named patterns, do and don't pairs).
- Do not put anything about the user or their project in a search query; search for the resource only.
- Write every rule in your own words. No long quotations; a short phrase for a named concept is fine.
- Be honest about confidence. Do not invent a rule and attribute it to the author.

## What to write

Write one Markdown file at the output path given to you, with these sections:

1. `## Resource`: title, authors, edition, and two or three sentences on its thesis.
2. `## Sources read`: what you actually fetched (URLs) and what came from prior knowledge.
3. `## Core ideas`: five to ten bullets, the mental models a reviewer must hold.
4. `## Rules`: the main content, 25 to 60 rules, grouped under topic headings. Each rule in this form:

   ```
   ### <SLUG>-<nn> <short imperative title>
   - Rule: one or two sentences, stated so a reviewer can say pass or fail.
   - Why: the reason, one sentence, with the principle or research behind it.
   - Applies to: navigation | forms | copy | layout | visual hierarchy | colour | typography | feedback and state | errors | onboarding | accessibility | flows | content | research and process | other
   - Check by eye: what to look for in a screenshot or a walkthrough.
   - Check by tool: what a script or browser automation could measure in the DOM, CSS, accessibility tree, computed styles, text or timings; write "none" when only judgment works.
   - Severity when broken: blocker | major | minor.
   - Source: chapter or concept, and confidence high | medium | low.
   ```

5. `## Review questions`: ten to twenty questions this resource would make a reviewer ask of any screen or flow.
6. `## Anti-patterns`: named failures this resource warns about, one line each.
7. `## Dated or contested`: advice in the resource that is outdated for today's web or that other sources dispute, and what to do instead.

Prefer rules that are specific and checkable over general advice. Leave out anything that is not about judging or improving a web UI or flow, unless your resource is about research and process, in which case turn its method into rules for how a review should be run.

## Report back

Reply with at most 120 words: the file path, the rule count, the three rules you think matter most, and anything you could not verify. Do not paste the file.
