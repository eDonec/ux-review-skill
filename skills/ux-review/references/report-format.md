# Report format

Write the report in this shape, in the language the person wrote in. Lead with the answer; a reader who stops after the first section still knows what to fix.

```
# UX review: <screen or flow>

**Verdict.** Two to four sentences: can the named user finish the named task, the two or three problems that matter most, and the first thing to fix.

**Reviewed.** What was looked at (URL, screenshots, viewports, states, mode: tool or chat), for which user and task, and the decision this review informs.
**Kind of review.** Expert review against a ruleset, not a test with users. Findings marked inferred are predictions.

## Top problems

### 1. <Short problem title> — <blocker | major | minor>
- Where: step or screen, and the element (selector or visible label, quoted exactly).
- What happens: what the user meets, in terms of the task.
- Why it matters: the effect on the user, and the rule id(s), e.g. FORM-11, A11Y-02.
- Evidence: observed | inferred | assumed, with the measurement or screenshot detail.
- Smallest fix: one change to one element.

(At most ten, worst first. Group findings that share a cause.)

## Quick fixes
One line each: small faults that take minutes (label wording, a missing attribute, a contrast value), with rule ids.

## Checks
Tool mode only: automated findings not covered above, one line each, and the checks that passed that are worth knowing.

## Riskiest assumptions
Two or three things that must be true for this design to work and are not evidenced, each with a cheap test: who, what task, and the pass line as a count.

## Not covered
Tasks, states (empty, loading, error, signed-out), viewports and behaviours (hover, focus, motion, timing) the review could not see, and the next cheapest thing to check with real users.
```

## Rules for findings

- One severity scale. Blocker: the user cannot finish, finishes wrongly while believing it right, loses data or money, or a whole group (keyboard, screen reader, small screen) is shut out. Major: the task completes with real difficulty (a long detour, repeated errors, outside help, likely abandonment). Minor: a brief pause, an irritation or a cosmetic fault.
- Tag the evidence. Observed: measured by a script or plainly visible in the material. Inferred: a prediction from a rule about what users will do. Assumed: rests on something not seen (a state, a later step, who the user is). Opinion is taste; rewrite it as one of the other three or drop it.
- Cite the rule id for every finding. A finding with no rule is either a new observation, said so, or taste.
- Do not report a finding that rests only on the losing side of an entry in `contested.md`; where sources disagree, say so and give the default.
- Never state a number (a percentage of users, a conversion effect) without its source. The rule files mark thresholds that are the reviewers' own as "(reviewer threshold)"; present those as guidance, not as research findings.
- Say what works, briefly, when it bears on the decision: a design that passes the walk on its main task should hear so.
- Remove personal data from quotes and screenshots.
