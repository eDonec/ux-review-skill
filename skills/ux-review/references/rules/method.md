# Review method and reporting rules

This file covers how a review is run and written up: framing the question, choosing tasks and writing scenarios, walking them as a first-time user, using heuristics honestly, separating evidence from opinion, rating severity, triage, fixes, assumptions and tests, outcome fit, reviewer bias and the shape of the report. The mental model is that an expert review is a cheap prediction about how a named person will fare on a named task. Its authority comes from what was seen during a walk and from measurements, every claim carries a label saying how it is known, and the output is a short ranked list of problems with the smallest fix for each, plus the assumptions a real test should settle.

The rules here judge the review itself, so "pass or fail" applies to the reviewer's work and report, and Severity says how badly a breach damages the review. Almost all By tool lines are `none`; the few checks listed are measurements a script takes on the rendered page while supporting the walk.

## Framing

### METHOD-01 State the question and the decision before looking
- Rule: The review opens with one written question and the decision its answer will inform. The question uses a verb with a finish line (identify, evaluate, compare, describe) and names the user and the task; "general feedback", "look at" or "improve" fails. A screen review is evaluative: it does not conclude what users want or why a number moved.
- Why: Without a question there is no test for being done, so the review sprawls, stops arbitrarily or answers something nobody asked.
- By eye: The first lines of the report name a question and a decision or owner, and a reader can say what a complete answer would contain. Look for demand claims ("users want") or causal claims ("this caused the drop") in a review that only inspected screens.
- By tool: `none`
- Severity: blocker
- Sources: HALL-01, HALL-02, HALL-05
- Notes: The list of weak verbs is the source researcher's recollection (medium confidence); treat it as examples, not a fixed deny list. When the requester gives no question, the reviewer writes one, tags it assumed and proceeds.

### METHOD-02 Name one user and the goal they came with
- Rule: Before judging, the review states one primary user for the screen or flow and the end goal they have, in the user's own terms, and argues every finding from that goal. User types are few and defined by goal, context and behaviour, never by demographics alone; a type invented for the review is tagged assumed.
- Why: A review argued from a generic user, or from the reviewer's own habits, produces findings nobody in particular needs fixed, and a polished screen that serves the wrong activity is the most serious finding there is.
- By eye: One sentence says who the screen is for and what they are trying to end up with. Check that the layout gives that outcome the dominant position, and that each user type named would change at least one design decision.
- By tool: `none`
- Severity: major
- Sources: COOPER-01, NORMAN-55, HALL-32, DISCO-07

### METHOD-03 Declare the scope, the depth and the stopping rule
- Rule: The review lists the tasks, user types, devices and states it covers and what it leaves out, keeps a round small (three to six tasks, at most three user viewpoints; reviewer threshold), and says when it stops: when the question is answered at the confidence the decision needs, or when a further pass produces no new problem. Depth follows risk and reversibility: a cheap, reversible change gets a light pass; pricing, data collection, destructive actions and anything public get the full walk and a proposed test.
- Why: Narrow scope yields detailed findings, and a larger round mostly adds minor problems that bury the serious ones.
- By eye: A scope line names tasks in and out; no finding concerns a screen outside it; each task was walked end to end, not skimmed. Ask what it costs if this change is wrong and how fast it can be undone.
- By tool: `none`
- Severity: minor
- Sources: HALL-06, NNG-01, ROCKET-03, DISCO-58
- Notes: Krug's plan is three participants in one morning with about 35 minutes of task time per session (ROCKET-03, high); the task count is the source researcher's estimate (medium). NN/g suggests one to two hours per pass (NNG-01, high). The mapping of participants to model viewpoints is this skill's adaptation.

## Tasks and scenarios

### METHOD-04 Organise the review around tasks that matter or worry
- Rule: A flow review names the tasks it walked and reports a result for each. Tasks come from two lists: what people must be able to do for the product to succeed, and what the team suspects is confusing. The most frequent path is walked first; edge cases follow and never shape the judgment of the main path.
- Why: Most serious problems appear only when someone is trying to get something done, and with limited time the most is learned where failure is costly or likely.
- By eye: The report has a task list with the reason each task was chosen, and every finding points to a task and a step. Reject tasks chosen because they are easy to walk or show the product well. A design that handles edge cases well and the daily path poorly fails.
- By tool: `none`
- Severity: major
- Sources: ROCKET-01, ROCKET-02, COOPER-05

### METHOD-05 Write each task as a scenario with a goal and a reason, never the steps
- Rule: Each task is a short scenario in the user's situation: who they are, what they want and why, the details needed to finish (a name, a date, a budget, a login), and what counts as done. It never says where to click, which page to open or in what order to work, and each step it implies is concrete enough to ask where the person gets the thing they need at that moment.
- Why: People behave realistically only with a goal and context, and giving the route removes exactly the decisions the walk exists to observe.
- By eye: The scenario reads as something a real person might say they need to do. It contains no navigation verbs tied to UI locations ("go to Settings, then"). A bare instruction such as "test the publish dialog" is not a scenario.
- By tool: `none`
- Severity: major
- Sources: ROCKET-09, ROCKET-11, DISCO-23

### METHOD-06 Keep the screen's words out of the scenario
- Rule: A scenario does not use the labels, menu names or distinctive terms that appear in the UI on the path to the goal. It describes the outcome in everyday words.
- Why: When the task and a button share a word, the walk turns into word matching and proves nothing about whether people can find the feature.
- By eye: Compare the scenario's nouns and verbs with the labels on the path. A shared distinctive term means the scenario leaks and must be reworded before the walk counts.
- By tool: `scenario-label-leak`: tokenise the scenario text and the visible text of links, buttons, headings, tabs and menu items on every screen of the path; lower-case, stem and drop stop words; flag each content word present in both. Pass: zero shared distinctive words (reviewer threshold). False positives: unavoidable everyday words (page, site, save, name), brand and product names, and data the scenario must supply such as an email or a title.
- Severity: major
- Sources: ROCKET-10

### METHOD-07 Give each task an observable finish line and a point to give up
- Rule: Each scenario defines an outcome that can be confirmed on screen, and the report gives one result per task: completed, completed with struggle, completed wrongly while believing it right, or failed. A task stops when the user would have given up or when further struggle teaches nothing new; it is recorded as failed at that step, with the later steps listed as not reached.
- Why: Without a finish line a user who succeeded cannot be told from one who only believed they did, and a task forced through to completion hides the point where real users leave.
- By eye: Every task has a stated end state and one of the four results. Failed tasks name the step where they stopped and why.
- By tool: `task-end-state`: after the walk, assert the scenario's declared end state on the page (final URL pattern, a DOM marker such as the created item's title in a list, confirmation text, or a stored record read back through the UI). Pass: the declared marker is present. False positives: optimistic UI that shows success before the save lands, confirmation text shown for a different item, and end states visible only after a reload.
- Severity: major
- Sources: ROCKET-12, ROCKET-20
- Notes: The four result labels are the source researcher's wording (medium confidence).

### METHOD-08 Start from a clean, realistic state and dry-run the scenario
- Rule: Each walk starts as a fresh or representative account with cleared storage, reloaded sample data, a viewport a typical user has, and a neutral entry point, not a deep link. Text and layout are judged in the rendered screen with realistic data lengths, never from a string list. Before the judged walk, each scenario is confirmed completable with the account, data and permissions provided; a broken scenario is fixed, not reported as a finding. The report records the session context: viewport, user agent, locale, zoom, account state and feature flags.
- Why: Leftovers from earlier sessions help or mislead the walk, and a broken or unclear task produces false problems.
- By eye: The review states the starting state for each task. No finding amounts to "the test account lacked access" or "the task did not say which item".
- By tool: `clean-start-state`: at the start of each task, read cookies, localStorage and sessionStorage for the origin, the viewport size, the locale and the entry URL. Pass: storage holds only what the declared account seeding set, the viewport is one of the declared common sizes, and the entry URL is the declared neutral one. False positives: consent or locale cookies set on first load, and service-worker caches that survive a new context.
- Severity: major
- Sources: ROCKET-06, ROCKET-07, HALL-23, COPY-48

## The walkthrough

### METHOD-09 Walk as a first-time user and never rescue the walk
- Rule: The walk is done as a first-time user with ordinary web experience and no knowledge of the product's vocabulary, routes or history. When stuck, the reviewer does only what a person alone could do from what is on screen; reading the code, the docs, the hidden DOM or a known URL to get past a step counts that step as a failure for a real user. Domain knowledge is assumed only when every real user would have it. On a finding task, navigation and page content are tried before site search, and the report says whether search rescued it.
- Why: Requiring expertise hides the problems a newcomer hits, and the point is to learn how people fare with nobody to help.
- By eye: No step relies on a label, route or concept that was not on screen or in the scenario. Wherever knowledge from outside the screen was used, the log says so and marks the step failed. The trail shows a browse attempt before any search query.
- By tool: `none`
- Severity: blocker
- Sources: ROCKET-08, ROCKET-18, ROCKET-13
- Notes: In tool mode keep two views apart: the user view (visible text, accessibility tree, screenshot) drives the walk; the diagnostic view (source, hidden DOM, computed styles) may explain a failure afterwards and never undoes it.

### METHOD-10 Log every stall, wrong turn and backtrack
- Rule: The walk records each point where the user would hesitate between options, scan without finding, take a wrong path, go back or reread, with the screen, what they were looking for and what they saw instead.
- Why: The points of confusion and failure are the findings; everything else in the report is derived from them.
- By eye: Each stall is tied to a specific element or a specific absence, not described as general unease. A walk with no stalls on a non-trivial flow is suspect: reread it as a newcomer.
- By tool: `walk-detour-count`: over the interaction trace of one task, count back navigations, repeat visits to the same URL, actions that changed nothing in URL or DOM (dead clicks), validation errors raised, and steps taken beyond the shortest known path. Pass: no fixed threshold; each non-zero count marks a step for the by-eye pass, and one back navigation followed by immediate progress is below the reporting threshold (reviewer threshold). False positives: deliberate exploration in the first-glance note, single-page apps that change the view without changing the URL, and legitimate review-and-edit loops.
- Severity: major
- Sources: ROCKET-17

### METHOD-11 Record looking, trying and expecting at every step, and every surprise
- Rule: For each step the log holds what the user is looking at, what they are trying to do and what they expect to happen; after the action it holds any mismatch between expectation and result, however small. A question the screen does not answer (what does this option do, is this saved, does this cost money) is recorded with the user's best guess, the walk continues on the guess, and the question stands as a finding.
- Why: The reasoning, not the click, explains a problem, and a broken expectation marks a misleading label, a wrong mental model or missing feedback.
- By eye: Each step has an intention and an expectation, not only an action. Steps where the outcome differed are marked and say how. The report lists the open questions per step and whether the UI ever answers them.
- By tool: `expectation-diff`: before each action the reviewer writes the expected destination or state change (URL pattern, heading or title, an element appearing or changing); after the action the script compares it with the actual URL, document title, first heading and DOM mutations. Pass: the expected marker is observed within the step's settle time. False positives: an expectation worded more narrowly than the scenario justifies, and slow responses that settle after the comparison.
- Severity: major
- Sources: ROCKET-15, ROCKET-16, ROCKET-19

### METHOD-12 Write a first-glance note before touching anything
- Rule: On the entry screen of a flow, before any click, the reviewer writes what a newcomer would make of it: whose product this is, what it is for, what can be done here and where they would start. The note takes a few minutes at most and holds no opinion on whether the screen looks good.
- Why: People who misread the starting screen carry the misreading through everything after it.
- By eye: The report has a short first-impression note for the entry screen, phrased as what the user understands. In chat mode this is written from the screenshot alone before reading any description of the product.
- By tool: `none`
- Severity: major
- Sources: ROCKET-14
- Notes: Krug limits the tour to three or four minutes of a session (ROCKET-14, high). In tool mode, capture the above-the-fold screenshot and visible text at load, before any interaction, as the basis for the note.

### METHOD-13 Walk first, diagnose afterwards
- Rule: The task is finished as the user before any cause is investigated; markup inspection, contrast measurement and close reading of copy happen in a second pass over the steps the walk flagged. Stalls are logged during the first pass, because it is the only one made without knowing the flow.
- Why: Diagnosing mid-task breaks the walk and hands the reviewer clues a user would not have.
- By eye: The report keeps what happened apart from why it probably happened. No measurement or source reading appears inside the step log.
- By tool: `none`
- Severity: minor
- Sources: ROCKET-21, NNG-01
- Notes: The sources differ on what the two passes are for. Krug holds diagnosis until the tasks are over (ROCKET-21). NN/g uses the first pass only to learn the flow and records violations on the second (NNG-01). Default here: first pass is the newcomer walk with stalls logged, second pass diagnoses and applies the rule files. Use the NN/g order only when the reviewer already knows the flow and no first-time view is possible; say so in the report.

### METHOD-14 Cover the unhappy paths and viewpoints unlike your own
- Rule: After the key path, the review walks the states that go wrong (error, empty, expired, permission denied, interrupted, offline) and repeats the key task from at least one other viewpoint: another entry point, another device width, a keyboard-only or low-vision user, a first-day account with no data and a heavy account with a lot. The report lists which states and viewpoints were examined and how many of the walks hit each problem.
- Why: A problem that recurs across viewpoints is plainly serious, and the happy path as walked by someone like the reviewer is the part of the product most likely to be fine already.
- By eye: A coverage list of states and user types exists. Findings say which walks hit them.
- By tool: `state-coverage`: for each screen in scope, record which of the states loading, empty, error, partial, full and no-permission were actually triggered and captured, and at which viewports. Pass: every state the screen can reach is captured at the smallest and one typical viewport, or listed as not reached. False positives: states that need server faults or time travel to trigger, which are listed as not reachable and not as passed.
- Severity: major
- Sources: LAWS-57, ROCKET-25, DISCO-20, COOPER-05
- Notes: LAWS-57 and ROCKET-25 are medium confidence; the mapping of Krug's three participants to three viewpoints is the source researcher's adaptation.

## Heuristic evaluation and its limits

### METHOD-15 Write predictions as predictions
- Rule: A review that observed no users writes "a first-time user is likely to", never "users cannot" or "users get lost". Frequency words (most, many, often) and percentages are reserved for counted data the reviewer was given. For each rule breach the finding says whether the context justifies the trade-off, and findings that need users to confirm are flagged for testing.
- Why: A heuristic review is done by someone who is not the user; its output is a hypothesis about usability, not a measurement of it.
- By eye: Look for present-tense claims about users, and for "x% of users will", in a report with no sessions or analytics behind it. Check that exceptions are argued from this task and not assumed.
- By tool: `none`
- Severity: major
- Sources: HALL-12, NNG-05, NORMAN-56, ROCKET-34
- Notes: NN/g accepts that some violations serve another goal (hidden navigation on a phone) and warns against assuming a design is one of the rare exceptions without research (NNG-05).

### METHOD-16 Name the yardstick and cite it in every inferred finding
- Rule: The review declares the principles it judges against (this skill's rule files, Nielsen's ten heuristics) and each inferred finding cites the rule id or principle it applies and the consequence for the user. "Best practice" with no named principle fails. Where two principles pull apart (familiar against distinctive, short against clear), the finding says which wins for this task and why.
- Why: A finding with no principle is opinion, and a principle with no consequence for the user is a guideline breach nobody needs to care about.
- By eye: Every inferred finding ends with a rule id or principle name and one clause of user consequence.
- By tool: `none`
- Severity: major
- Sources: HALL-14, NNG-02, LAWS-58
- Notes: LAWS-58 is medium confidence.

### METHOD-17 Say what kind of review this is and what it could not see
- Rule: The report states near the top that it is an expert review, that it finds obvious and likely problems cheaply, and that it does not replace testing with representative users or show whether the product meets a real need. It ends with what was not covered, what could not be judged at this fidelity or from this input (a screenshot shows no hover, focus, motion, timing or error state), which findings rest on assumptions, and which open questions need observation of real users. Sketches, wireframes and half-built flows are accepted for review; the answer is never to come back when it is finished.
- Why: Honest limits protect the reader from over-trusting a cheap method, and the rougher the work the cheaper the change.
- By eye: A method-and-limits line exists near the top and a specific "not covered and next" section closes the report. For a sketch, the review asks what a newcomer thinks this is and what they would do, and says nothing about polish. In chat mode the list of unseen states is explicit.
- By tool: `none`
- Severity: major
- Sources: HALL-15, HALL-47, HALL-07, ROCKET-04, ROCKET-05
- Notes: HALL-47 is medium confidence. When there is no build at all, walking the same task on a comparable product and naming the step where it was clearer or worse is a valid substitute (ROCKET-05).

### METHOD-18 Use more than one independent pass and reconcile
- Rule: Where the review matters, at least two passes that do not see each other's findings are run (by eye and by tool, two viewpoints, or separate lenses) and merged by element and principle, with disagreements noted. A single pass is labelled as such, and a severity that rests on one rating is marked provisional.
- Why: Each evaluator catches a different subset of problems and brings a different bias, and a single severity rating is unreliable.
- By eye: The report says how many passes produced it and shows where they disagreed.
- By tool: `none`
- Severity: minor
- Sources: NNG-04, HALL-17
- Notes: NN/g recommends three to five independent evaluators and the mean of at least three severity ratings (NNG-04, high). Hall recommends several evaluators without a number (HALL-17, medium). For a model, separate passes stand in for separate people; that substitution is this skill's adaptation and is weaker than independent humans.

## Evidence versus opinion

### METHOD-19 Tag every finding as observed, inferred, assumed or opinion
- Rule: Each finding carries exactly one tag. Observed: measured or directly seen in the artefact or in real user data, with a pointer. Inferred: a prediction from a named principle applied to something observed. Assumed: holds only if a listed assumption is true, and cites it. Opinion: the reviewer's preference. A finding with no tag, or an opinion written as fact, fails.
- Why: A reader must be able to weigh a measured contrast ratio differently from a taste judgment, and the reviewer's own view is an assumption like any other until tested.
- By eye: Every finding shows a tag; observed findings have an evidence pointer; assumed findings name an assumption id; opinions are few and marked.
- By tool: `none`
- Severity: blocker
- Sources: HALL-08, DISCO-56, NORMAN-56
- Notes: The principle is Hall's separation of observation from interpretation; the four tag names are this skill's adaptation, not Hall's terms.

### METHOD-20 Report behaviour, not taste
- Rule: Findings describe what a user could not find, misread or failed to do, restatable as "at step X the user tried Y and Z happened". No finding rests on like, feels, clean, modern, dated, intuitive or confusing without the observable thing that produces the effect and the task it affects, and "usable" is never concluded from appearance. Disputes of taste are not ruled on: the review states the situation and recommends watching people use it.
- Why: Liking does not predict behaviour, and an attractive screen hides usability problems from reviewers and testers alike.
- By eye: Read each finding for an adjective standing where an observation should be. For a polished screen, check that the tasks were actually attempted: find, create, edit, undo, recover from an error. Vague briefs ("make it more intuitive") are replaced by a step, an action and a cause, or flagged as too vague to judge.
- By tool: `none`
- Severity: major
- Sources: ROCKET-22, HALL-10, KRUG-57, LAWS-52, DISCO-11

### METHOD-21 Split each finding into what was seen, what it means and what to do
- Rule: A finding has separate parts: the step and the observation (stated so anyone can verify it), the predicted effect on the user doing the task, the probable cause, and the recommendation. A finding that gives only a fix or only a judgment fails.
- Why: Collapsing the parts hides which one is fact, and showing the chain lets a reader disagree with one link instead of with the whole review.
- By eye: A second reviewer could confirm the observation without agreeing with the interpretation. One observation per finding.
- By tool: `none`
- Severity: major
- Sources: HALL-09, DISCO-55, ROCKET-39, NNG-02

### METHOD-22 Make every observation traceable
- Rule: Each observed finding names its source precisely enough to be re-checked: page and state, element, measured value and viewport, or for user data the dataset or participant. Interface copy is quoted verbatim. The evidence is the thing seen (the screenshot at the stall, the trail, the mismatch between expectation and result), not an appeal to best practice.
- Why: A finding that cannot be located cannot be acted on, and seeing the stumble convinces where an argument from authority does not.
- By eye: Pick three findings at random and try to locate the element and the quoted text.
- By tool: `finding-locator-resolves`: for each finding that cites a URL, a selector or quoted UI text, load the URL in the stated state and viewport, resolve the selector and search the visible text for the quote. Pass: the selector matches at least one visible element and the quoted text is found verbatim. False positives: content that changed since the walk, text rendered in images or canvas, generated class names that differ between builds, and text split across elements.
- Severity: major
- Sources: HALL-11, ROCKET-41
- Notes: ROCKET-41 is medium confidence. In tool mode attach the screenshot and URL of the stall step to each finding automatically.

### METHOD-23 Count only observed behaviour as evidence
- Rule: Evidence is behaviour that was seen or measured: past use, analytics, a task-based test, a story of a specific occasion. Team conviction, a stakeholder's claim about users, what people say they would do, group reactions, praise from internal or watched users, satisfaction scores and "competitors do it" are recorded with their source and tagged assumed. Stakeholder statements still count as real constraints on what can change.
- Why: People's accounts of what they generally do or would do are unreliable, and reported opinion bends toward what is flattering to the asker.
- By eye: For each "we know that" in the brief or the report, sort the basis into saw it, measured it, were told it, or believe it. Check that no finding cites NPS, CSAT or a star average as proof a flow works, and that any cited wording research put the text inside a task.
- By tool: `none`
- Severity: major
- Sources: DISCO-37, DISCO-09, HALL-27, HALL-28, HALL-25, HALL-39, HALL-22, COPY-51
- Notes: COPY-51 is medium confidence.

### METHOD-24 State every number with its source, sample and period
- Rule: Any quantitative claim (a drop-off rate, a click count, a survey percentage) gives its source, sample size and date range, says whether it counts people or actions, and is never used to explain a cause without a qualitative observation beside it. Survey figures say who was asked, how they were reached and how many answered, and are not generalised beyond that group. A review of a few walks states no completion rates or percentages of its own.
- Why: A number says what happened and how often, not why, and a lone statistic with no denominator takes root in a decision unexamined.
- By eye: Each number has an n, a period and a source; each causal sentence has an observation behind it; "75% of users" with no response count fails.
- By tool: `none`
- Severity: major
- Sources: HALL-40, HALL-41, ROCKET-34, DISCO-52
- Notes: DISCO-52 is medium confidence.

### METHOD-25 Give confidence and the cheapest confirming check for serious findings
- Rule: Each blocker or major finding states a confidence level and the cheapest check that would confirm or refute it: a five-minute test with one outsider, a funnel report, a support-ticket search.
- Why: A review ends at a chosen level of confidence, never at certainty, and naming what would move it makes the next step obvious.
- By eye: Blocker and major findings carry "confidence" and "to confirm" lines.
- By tool: `none`
- Severity: minor
- Sources: HALL-13

## Severity rating

### METHOD-26 Rate every finding on one scale: blocker, major, minor
- Rule: Every finding carries exactly one of three severities, defined by what happens to the task, with a one-line reason. Blocker: the user cannot complete the task, completes it wrongly while believing it right, loses data or money, or a whole group (keyboard, screen reader, small screen) is shut out. Major: the task completes but with real difficulty, such as a long detour, repeated errors, a need for outside help or a likely abandonment. Minor: a brief pause, an irritation or a cosmetic fault that does not threaten the task. An item that turns out not to be a problem is dropped, not rated.
- Why: Severity allocates fixing effort, and a single shared scale keeps findings from different rule files comparable.
- By eye: Every finding has a severity justified by task completion, not by how ugly the fault is or how many rules it breaks.
- By tool: `none`
- Severity: major
- Sources: NNG-03, HALL-21, ROCKET-28
- Notes: Mapping of NN/g's 0 to 4 scale: 4 (catastrophe, must fix before release) is blocker; 3 (major, high priority) is major; 2 (minor, low priority) and 1 (cosmetic, fix if time allows) are minor, with 1 normally placed on the quick-fixes list; 0 (not a problem) is dropped. Hall's task-based levels map directly: high (prevents completion) is blocker, moderate is major, low is minor.

### METHOD-27 Derive severity from impact, frequency and persistence, after the walk
- Rule: Severity is set once the walk is over, from three factors: how hard the problem is to get past, how many users would meet it, and whether it bites once or every time. Impact sets the starting level; frequency and persistence may move it one level (reviewer threshold). Ease of fixing never raises a rank, and the effort of a fix never lowers the severity of the problem. Without sessions or analytics, frequency is written "not measured" and argued from how central the step is to the task.
- Why: Ranking by convenience is how the serious problems end up unfixed, and rating mid-walk anchors on the first thing seen.
- By eye: Each rated finding states who hits it and what it costs them (fails, wrong result, long detour, brief pause). Look for "too expensive to fix" attached to a problem instead of to a proposed solution.
- By tool: `none`
- Severity: major
- Sources: NNG-03, ROCKET-28, HALL-21, DISCO-14
- Notes: Where test sessions exist, Hall's frequency bands are roughly 30% or more of participants high, 11 to 29% moderate, 10% or fewer low (HALL-21, medium confidence, percentages recalled from memory by the source researcher). NN/g also counts market impact: a problem that is easy to overcome can still harm a product's reputation (NNG-03). ROCKET-28 is medium confidence.

## Triage

### METHOD-28 Keep the worst ten, ranked, built from the top three per task
- Rule: At the end of each task walk, before moving on, the reviewer writes the three most serious problems seen in it. The main list is built from these, holds no more than ten problems for the whole round, and is numbered worst first. Problems that are trivial to fix (a typo, a mislabelled button, a broken link) go on a separate short quick-fixes list and never take a place among the ten.
- Why: A long unranked inventory guarantees that the serious problems compete with trivia, and capacity to fix is always smaller than capacity to find.
- By eye: Each task section ends with at most three ranked problems. The main list is short and numbered, its first item is plainly the worst, and nothing is in it only because it is easy.
- By tool: `none`
- Severity: major
- Sources: ROCKET-26, ROCKET-27, ROCKET-30, KRUG-59
- Notes: Three per session and ten per round are Krug's numbers (ROCKET-26 and ROCKET-27, high); the exact debriefing procedure and the separate quick-fix list are medium confidence.

### METHOD-29 Order by effect on the goal, not by count
- Rule: The order of the list follows impact on the stated goal and the cost of being wrong: first what stops a core flow, creates liability or misleads about money or data; then systemic causes that recur; cosmetic consistency last. The number of findings in a category is never the argument. The report draws a line between what is recommended now and what is explicitly deferred.
- Why: Effort should go where it changes the outcome, and unfixed findings are waste.
- By eye: The top three items each trace to the goal stated at the start. The top of the list is flow-blocking, not capitalisation. A fix-now and deferred split is visible.
- By tool: `none`
- Severity: minor
- Sources: HALL-46, COPY-53, ROCKET-29
- Notes: COPY-53 and ROCKET-29 are medium confidence.

### METHOD-30 Leave out what users recover from and what nobody saw
- Rule: A slip that the user notices within seconds and undoes without help or distress is not reported unless recovery took real effort or several walks hit it. The main list holds only problems with a step in a walk, or a measurement on that path, as evidence. Rule breaches measured by a tool that no walk stumbled on go in a separate checks list; speculative edge cases and unreached paths are proposed as tasks for the next round.
- Why: The main list's authority comes from observed trouble, and unobserved worries dilute it.
- By eye: No finding describes a one-step slip noticed and undone at once. Every main finding links to a logged step.
- By tool: `none`
- Severity: minor
- Sources: ROCKET-31, ROCKET-33
- Notes: The sources disagree on unobserved breaches. Krug's method leaves out guideline breaches nobody stumbled on (ROCKET-33, medium); NN/g's heuristic evaluation and Hall's evidence classes treat a measured breach as a valid finding (NNG-02, HALL-08). Default here: keep both, in two lists, and let a measured breach enter the main list only when it sits on a walked path and meets the blocker or major criteria (a contrast failure on the only submit button does; one in a footer does not). The self-recovery rule is recalled from memory by the source researcher and not confirmed (ROCKET-31, medium).

### METHOD-31 Group findings into patterns before listing them
- Rule: Related observations are clustered and the cluster is named by the user need or the underlying cause it reveals; a cause that shows up in several places appears once, with its instances.
- Why: A flat list hides root causes and invites fixing symptoms one by one.
- By eye: Findings that share a cause (inconsistent terms, missing state feedback) appear once with examples. The same rule id listed more than three times ungrouped is a sign (reviewer threshold).
- By tool: `none`
- Severity: minor
- Sources: HALL-45

## Fixes

### METHOD-32 Give the smallest fix that removes each problem, one per finding
- Rule: Every finding in the main list comes with one recommended change: the least change that would stop most users hitting the problem (a word, a label, a size, an order, a default), naming one element and one change, concrete enough to start work from the sentence alone. "Improve the onboarding" or "consider simplifying" fails, and so does a menu of undecided options.
- Why: Small fixes ship, are cheap to undo and rarely break other things, while undecided options and vague mandates stall the work.
- By eye: No finding is criticism only. No fix needs a new page, component or flow unless nothing smaller works. Look for hedge verbs (consider, maybe, improve, enhance, revisit) with no object or location.
- By tool: `none`
- Severity: major
- Sources: ROCKET-35, ROCKET-39, KRUG-59, HALL-44, NORMAN-57
- Notes: The sources disagree on alternatives. Krug's method gives one chosen fix per problem (ROCKET-39, medium); the copy source proposes two or three candidate rewrites for an important string and picks between them (COPY-52). Default: one fix. For an important string, candidates may be shown, but the report names the pick and the reason. Where the current design has a likely constraint behind it (legacy, cost), the fix acknowledges it (NORMAN-57).

### METHOD-33 Tweak before redesigning, and try removal before addition
- Rule: The recommendation is a tweak to what exists; a redesign is recommended only after saying which tweaks were considered and why they fall short. Before recommending an addition (a tooltip, a help line, a banner, an onboarding step), the review asks whether removing or quieting something nearby would fix the problem. When the right fix is large, the quick partial fix is the recommendation and the larger one is a single line marked as later.
- Why: Redesigns take long and break things that worked, each addition adds noise, and a fix that helps most people now beats an ideal one that never ships.
- By eye: "Redesign", "rethink" or "rebuild" appears only with a stated reason. Each "add" recommendation notes what removal was considered. Large fixes are paired with an immediate smaller one.
- By tool: `none`
- Severity: major
- Sources: ROCKET-36, ROCKET-37, ROCKET-38

### METHOD-34 Trace each error to a cause in the design and match the fix to it
- Rule: An observed or predicted error is never closed at the user; the review asks why until the cause sits in the design. It then labels the error as a slip (right intention, wrong action or a lapse) or a mistake (wrong goal or plan), and as a failure of execution (the user could not work out what to do) or of evaluation (the user could not tell what happened), and the fix matches: distinct controls, visible modes, constraints and undo for slips; a clearer model, better information and clearer results for mistakes.
- Why: A warning dialog may catch a slip but does nothing for a mistake, and a fix aimed at the wrong cause leaves the error to recur.
- By eye: Each error finding carries a cause and a fix of the matching kind. A review with only evaluation findings has probably not attempted the tasks; one with only execution findings has not checked results.
- By tool: `none`
- Severity: minor
- Sources: NORMAN-52, NORMAN-53, NORMAN-54

### METHOD-35 Report the problem behind a feature request, not the feature
- Rule: "Add feature X" is never a finding. When the walk or the brief suggests a missing feature, the review records what the user could not do or find, checks the need can be met in more than one way, and looks first for a fix that adds nothing. A screen that exists because someone asked for it is judged against what the request was for.
- Why: A requested feature is one person's guess at a fix for a problem they could not describe.
- By eye: No recommendation is a new feature unless the task is impossible without it. After "customers asked for", look for "so that they can" and check the screen delivers the second half.
- By tool: `none`
- Severity: minor
- Sources: ROCKET-32, DISCO-10, DISCO-08
- Notes: ROCKET-32 is medium confidence.

### METHOD-36 Walk it again after the fix
- Rule: After fixes land, the same scenarios are walked again from a clean state without relying on memory of the earlier walk, checking that each problem is gone and that nothing nearby broke. A follow-up review opens with what happened to the previous list: fixed, still there or changed. When a shipped flow surprises the team, the review records what was unexpected and how it could have been learned sooner.
- Why: A tweak may not work or may cause a new problem, and unfixed problems pile up silently.
- By eye: The follow-up lists every earlier top problem with a status.
- By tool: `task-end-state` and `walk-detour-count`: replay the stored scenarios in a fresh context and compare the end state and the detour counts with the earlier run. Pass: the end state is reached and no count is higher than before. False positives: seed data that differs between runs, and counts that drop because the replay follows the earlier route instead of walking fresh.
- Severity: major
- Sources: ROCKET-40, DISCO-59
- Notes: ROCKET-40 is medium confidence. A scripted replay checks for regression only; it is not a first-time walk.

## Assumptions and tests

### METHOD-37 List the assumptions and name the riskiest two or three
- Rule: The review lists what it and the design assume, each written as what must be true and as behaviour by a named actor at a named step ("first-time owners will have their registrar login to hand"), across five kinds: desirability, usability, feasibility (including legal, privacy, third-party limits and operations, not only code), viability and ethics. Each is placed by how badly the flow fails if it is false and how strong the evidence is, and the two or three that are critical and weakly evidenced are named. Ranking is quick and relative. Findings that depend on an assumption cite it.
- Why: Unstated assumptions are where confident errors hide, and only the important, unsupported ones are worth a test.
- By eye: An assumptions list exists with entries or a reason under each of the five kinds; no line is a question, a worry or a "might not". A short ranked top few carries a reason and an evidence level each. Fewer assumptions than steps means the list is thin (reviewer threshold). Imagining the flow shipped and failed, and writing why, catches what the list missed.
- By tool: `none`
- Severity: major
- Sources: HALL-04, DISCO-27, DISCO-30, DISCO-31, DISCO-33, DISCO-34, DISCO-35, DISCO-36, DISCO-38
- Notes: The figure of a dozen or more assumptions for a few steps is the source researcher's reading of the author's examples, not a stated threshold (DISCO-35).

### METHOD-38 Give a cheap test for each of the riskiest assumptions
- Rule: For each top-ranked assumption the report names a test with four parts: the moment simulated, the audience, what the participant is asked to do, and the result that passes, written before the test as a count of people out of a total doing an observable thing. The test simulates only the step where the assumption lives, puts the participant in the moment instead of asking whether they would use or like it, and is runnable within a day or two with a handful of people. The test type fits the assumption: a prototype task for notice, understand, choose and do; a one-question survey for facts about past behaviour; existing data for how many already do something; a spike for feasibility; a small manual pilot for business impact.
- Why: Naming a risk without a way to reduce it leaves an opinion, and whole-idea tests are slow and confound many assumptions at once.
- By eye: Each top assumption has moment, audience, task and pass line. "Build it and split test" or a full usability study as the first test fails. A survey question about what people would do fails. Task wording in a proposed test follows METHOD-05 and METHOD-06.
- By tool: `none`
- Severity: major
- Sources: DISCO-39, DISCO-40, DISCO-41, DISCO-42, DISCO-43, DISCO-45, DISCO-54, HALL-19
- Notes: DISCO-54 is medium confidence. Counts are used instead of percentages because a percentage implies precision a small test does not have (DISCO-42).

### METHOD-39 Recommend watching real people, in small rounds, without leading them
- Rule: Where stakes or uncertainty are high, the review recommends observation of people outside the team, one at a time, thinking aloud on real tasks, starting before the design is finished and repeated after each revision. Participants are never colleagues or people who built the product; the facilitator does not help, explain or defend; notes record completion, errors, hesitations and the participant's own words, with stated opinions logged as quotes and not as results.
- Why: Expert review clears the obvious problems cheaply so that testing can find the ones no reviewer predicts, and one small early round beats a large late one.
- By eye: A "needs testing with users" list exists, separate from findings. Ask whether anyone outside the team has been watched using this flow.
- By tool: `none`
- Severity: major
- Sources: KRUG-58, NORMAN-56, HALL-20, HALL-22, DISCO-44, HALL-07
- Notes: Two differences between sources. Round size: Krug recommends about three participants per round, once a month (KRUG-58, high); Norman cites five, repeated with a new five after changes (NORMAN-56, high). Default three; use five when one round must stand for a while. Recruiting: Krug accepts loose recruiting because most serious problems trip anyone (KRUG-58, ROCKET-08); Hall and Torres require participants who share the target users' goals and have the need in real life (HALL-20, DISCO-44). Default: loose recruiting is enough for general usability problems; matched participants are required for desirability questions, domain-specific tasks and any test of an assumption about a particular audience.

### METHOD-40 Read test results as reduced risk, not proof
- Rule: One passed or failed test does not approve or kill a design; a conclusion cites more than one source of evidence or says it rests on one. When a test fails, the first question is whether the design can change around the failed assumption; when the assumptions of every option fail, the need itself is questioned, not the pixels. A split test is recommended only for one measurable goal, a small isolated change and enough traffic to reach a stopping rule fixed in advance, and a split-test win is not taken as proof that the overall design is right. Each test leaves a record of assumption, audience, set-up, pass line, result and decision.
- Why: Small tests give false positives and negatives, and a split test optimises toward a local best without saying why a variant won.
- By eye: Conclusions name their evidence. A proposed split test answers a tweak-sized question. Several rounds of redesign on one flow with no movement in behaviour point up to the need.
- By tool: `none`
- Severity: minor
- Sources: DISCO-47, DISCO-48, DISCO-49, DISCO-46, HALL-42
- Notes: HALL-42 is medium confidence; it gives 95% as the usual confidence bar and a full business cycle as the minimum run. Where alternatives exist, the riskiest assumption of each is tested in the same round and read as a comparison (DISCO-46).

## Outcome fit

### METHOD-41 Name the outcome the flow serves and how it is measured
- Rule: For each flow, the review states in one sentence the user behaviour it is meant to change and the measure that shows it ("more new sites reach first publish within seven days"). The measure is a behaviour in the product the team can influence, not a lagging company figure and not use of this one feature alone; the believed link from that behaviour to business value is recorded as known from data or assumed. When the goal is unknown the reviewer asks, or states a guess tagged assumed. A recommended change names the behaviour it should move.
- Why: A design can only be judged against what it is for, and a team that cannot name the outcome is shipping output.
- By eye: Each flow has a one-line goal and a success measure. For a usage metric, ask whether the team would be satisfied if everyone used this and nothing else changed. Acceptance lines of the form "the page has X" are delivery checks, not success. After release, look for the outcome measure before and after, not only feature usage.
- By tool: `none`
- Severity: major
- Sources: DISCO-01, DISCO-02, DISCO-03, DISCO-06, DISCO-53, HALL-03, COPY-50
- Notes: The source allows a feature-usage metric for mature optimisation work (DISCO-02).

### METHOD-42 Check the need behind the screen
- Rule: The review writes the need the flow answers as a sentence the customer could have said ("I don't know if my changes are live"), checks that it could be met in more than one way, and records whether it traces to specific past behaviour of real customers or only to team belief, a single request or one ticket. A need framed only from the company's side ("increase upgrades") or one that only the feature under review could satisfy fails.
- Why: A solution written as a need closes off every alternative, and a screen built on an unevidenced need can be flawless and still useless.
- By eye: Put "I" at the front of the stated problem and see whether a customer would say it. List two other ways to meet the need. Ask who did this last and what happened; "users generally" is not an answer.
- By tool: `none`
- Severity: major
- Sources: DISCO-07, DISCO-08, DISCO-09, DISCO-11

### METHOD-43 Ask what the design was compared against
- Rule: For a new or substantially changed flow, the review asks which alternatives were considered for the same need. Fewer than three that differ in kind is recorded as a finding, and the reviewer names at least two other approaches (a default in place of a setting, an inline hint in place of a tour, removing the step) with what each would do better or worse. A design that was the first idea, or a stakeholder's request, has its assumptions treated as untested; the review does not argue taste with it.
- Why: Asking which option looks best is a better question than asking whether one option is good enough.
- By eye: Describe each option in five words; matching descriptions are one idea. "It was on the roadmap" signals a first idea.
- By tool: `none`
- Severity: minor
- Sources: DISCO-16, DISCO-17, DISCO-19, DISCO-57
- Notes: Three alternatives per need is the author's working number (DISCO-16, high). This rule concerns the design decision; it does not license a menu of fixes per finding (METHOD-32). DISCO-19 and DISCO-57 are medium confidence.

## Biases

### METHOD-44 Never excuse a stall with user error, training or the docs
- Rule: If a reasonable newcomer went wrong, it is a finding; the review never dismisses it with "the user should have noticed", "it is explained in the docs" or "they will learn it". A stall is discounted only when it depends on knowledge the real audience certainly has, and discounted items are listed with the reason, not silently dropped.
- Why: Blame placed on the user fixes nothing and the same error recurs.
- By eye: No finding is closed by appeal to user error, training or documentation. A discounted list exists when anything was discounted.
- By tool: `none`
- Severity: major
- Sources: ROCKET-23, NORMAN-52, ROCKET-24
- Notes: ROCKET-23 forbids excuses and ROCKET-24 (medium) allows discounting for audience knowledge; the two are reconciled by requiring the discount to be stated and justified by the audience, never by the design's intent.

### METHOD-45 Argue against your own top findings
- Rule: For each finding in the main list the reviewer writes the strongest reason it might be wrong (a constraint, a user type it suits, data that contradicts it) and keeps the finding only if it survives. Findings that merely confirm a hypothesis handed over in the brief are flagged as such.
- Why: A review given a hypothesis tends to return it confirmed, and a first impression gathers supporting evidence by itself.
- By eye: Blocker and major findings include a "could be wrong if" line.
- By tool: `none`
- Severity: minor
- Sources: HALL-26, LAWS-57, DISCO-56
- Notes: All three sources are medium confidence; the application to the reviewer is the source researchers' own.

### METHOD-46 Declare what tilts the reviewer
- Rule: The report notes anything that biases the reviewer: familiarity with the product, having built or designed it, expert knowledge the user lacks, having read the code or the brief before the walk. A reviewer who built the screen, or who knows the system, makes no first-time-use claim without saying so and does not issue the final verdict on it alone.
- Why: People who know a system overestimate how closely a newcomer's view matches their own.
- By eye: A reviewer-context line exists. For a model, it says what was read before the walk (source, docs, earlier reviews) and so which steps could not be judged as a newcomer.
- By tool: `none`
- Severity: minor
- Sources: HALL-23

## The report's shape

### METHOD-47 Lead with the answer
- Rule: The report's first screen answers the review question in two or three sentences and lists the top problems, each with its fix; method, coverage and detail follow. The summary stays under about 150 words (reviewer threshold) and the whole write-up is short enough that a busy person reads it.
- Why: A long document delivered late changes nothing; the decision is made from the first paragraph.
- By eye: A decision-maker can stop after the first paragraph and know what to do. A report that opens with methodology or a full inventory fails.
- By tool: `none`
- Severity: major
- Sources: HALL-43, KRUG-59, ROCKET-41

### METHOD-48 Keep personal data out of the report
- Rule: Screenshots, recordings and quoted text in a report have names, emails, addresses, phone numbers and payment details removed or replaced with seeded data. Evidence involving real users is used only with consent and a plain statement of how it is stored and shared.
- Why: A report travels further than the session it came from.
- By eye: Scan each screenshot and quote for real personal details before the report is shared.
- By tool: `none`
- Severity: major
- Sources: HALL-48

## Procedure

The steps an AI reviewer follows, in order. Tool mode means scripts collect DOM, styles, accessibility tree, screenshots and text; chat mode means a screenshot or a description only. Where the modes differ the step says so.

1. Frame the question and the decision. Write one question with a finish-line verb, the user and the task, and the decision it informs (METHOD-01). State the flow's outcome and measure, asked for or guessed and tagged assumed (METHOD-41). State scope, depth and the stopping rule (METHOD-03).
2. Name the user and the task. One primary user and their goal in their own words (METHOD-02). Pick three to six tasks from what must work and what worries the team, most frequent path first (METHOD-04). Note what tilts you, including anything read before the walk (METHOD-46).
3. Write each scenario without the screen's words. Goal, reason, the data needed and the finish line; no steps, no UI labels (METHOD-05, METHOD-06, METHOD-07). Tool mode: run `scenario-label-leak`, set up a clean state, run `clean-start-state` and dry-run the scenario (METHOD-08). Chat mode: write the scenario before reading the screenshot's labels closely, then compare by eye.
4. Walk it as a first-time user, noting each stall. Write the first-glance note before any action (METHOD-12). At each step record looking at, trying to, expecting, then the result, each surprise and each unanswered question (METHOD-11). Log every hesitation, wrong turn and backtrack (METHOD-10). Use only what is on screen; if you need inside knowledge, mark the step failed (METHOD-09). Stop the task where a user would give up and give the task one of the four results (METHOD-07). At the end of each task write its three worst problems (METHOD-28). Then cover the unhappy states and a second viewpoint (METHOD-14). Chat mode: walk as far as the screenshot allows, and record every later step and state as not seen.
5. Run the checks. Only now diagnose (METHOD-13). Apply the topic rule files to the flagged steps first, then to the rest of the path. Tool mode: run `task-end-state`, `walk-detour-count`, `expectation-diff` and `state-coverage` from the trace, plus the checks named by the topic files. Keep tool findings that no walk stumbled on in a separate checks list (METHOD-30).
6. Tag each finding as observed, inferred, assumed or opinion (METHOD-19). Write it as step, observation, effect on the user, probable cause (METHOD-21), with a locator and verbatim copy (METHOD-22) and the rule id it applies (METHOD-16). Word predictions as predictions and state numbers only with source, sample and period (METHOD-15, METHOD-24). Rewrite or drop anything that is taste (METHOD-20) or that blames the user (METHOD-44). Tool mode: run `finding-locator-resolves`.
7. Rate severity. After the walk, give each finding blocker, major or minor from impact, frequency and persistence, with a one-line reason; write frequency as "not measured" when it is (METHOD-26, METHOD-27).
8. Keep the worst ten. Group findings that share a cause (METHOD-31), drop self-recovered slips (METHOD-30), move trivial fixes to the quick-fixes list, rank the rest worst first by effect on the goal and cut at ten (METHOD-28, METHOD-29). Write the strongest counter-argument for each survivor and drop any that fails it (METHOD-45). Add confidence and the cheapest confirming check to blockers and majors (METHOD-25).
9. Give the smallest fix for each. One element, one change; a tweak before a redesign, a removal before an addition, a quick fix now with the larger one noted for later (METHOD-32, METHOD-33). Match the fix to the cause of the error (METHOD-34) and turn any feature idea back into the problem behind it (METHOD-35).
10. Name the riskiest assumptions and a cheap test for each. List assumptions as what must be true across the five kinds, pick the two or three that are critical and weakly evidenced (METHOD-37), and give each a test with moment, audience, task and a pass line stated as a count (METHOD-38). Note whether the need and the alternatives were evidenced (METHOD-42, METHOD-43) and what should be watched with real people (METHOD-39).
11. Say what the review could not see. One line near the top stating that this is an expert review and its limits; a closing list of tasks, states, viewports and fidelity not covered, findings that rest on assumptions, and the next cheapest piece of research (METHOD-17). Say whether it was a single pass (METHOD-18). Chat mode: list hover, focus, motion, timing, error states and anything below the fold as not seen.
12. Assemble the report. Answer first, in under about 150 words, with the top problems and fixes (METHOD-47); then the ranked list, the quick fixes, the checks list, assumptions and tests, limits. Remove personal data from screenshots and quotes (METHOD-48). On a follow-up round, open with the status of the previous list (METHOD-36).

## Quick pass

- METHOD-01 State the question and the decision before looking
- METHOD-02 Name one user and the goal they came with
- METHOD-04 Organise the review around tasks that matter or worry
- METHOD-06 Keep the screen's words out of the scenario
- METHOD-09 Walk as a first-time user and never rescue the walk
- METHOD-10 Log every stall, wrong turn and backtrack
- METHOD-15 Write predictions as predictions
- METHOD-19 Tag every finding as observed, inferred, assumed or opinion
- METHOD-20 Report behaviour, not taste
- METHOD-26 Rate every finding on one scale: blocker, major, minor
- METHOD-28 Keep the worst ten, ranked, built from the top three per task
- METHOD-32 Give the smallest fix that removes each problem, one per finding
- METHOD-37 List the assumptions and name the riskiest two or three
- METHOD-17 Say what kind of review this is and what it could not see
- METHOD-47 Lead with the answer

## Checks index

| id | what it measures | threshold | rules |
| --- | --- | --- | --- |
| `scenario-label-leak` | Content words shared between the scenario text and the visible labels of links, buttons, headings, tabs and menu items on the path | Zero shared distinctive words (reviewer threshold) | METHOD-06 |
| `task-end-state` | Presence of the scenario's declared end marker (URL pattern, DOM marker, confirmation text, record read back) after the walk | Marker present | METHOD-07, METHOD-36 |
| `clean-start-state` | Cookies, localStorage, sessionStorage, viewport, locale and entry URL at the start of a task | Storage holds only declared seeding; viewport and entry URL match the declared ones | METHOD-08 |
| `walk-detour-count` | Back navigations, repeat URL visits, dead clicks, validation errors and steps beyond the shortest path in one task trace | No fixed pass line; any non-zero count flags the step; one back navigation followed by immediate progress is ignored (reviewer threshold); on a re-walk, no count higher than before | METHOD-10, METHOD-36 |
| `expectation-diff` | The expectation written before an action against the actual URL, title, first heading and DOM change after it | Expected marker observed within the step's settle time | METHOD-11 |
| `state-coverage` | Which of loading, empty, error, partial, full and no-permission were triggered and captured per screen, and at which viewports | Every reachable state captured at the smallest and one typical viewport, or listed as not reached | METHOD-14 |
| `finding-locator-resolves` | Whether each finding's cited URL, selector and quoted UI text resolve on the page in the stated state | Selector matches a visible element and the quote is found verbatim | METHOD-22 |

## Handed to other topics

- COPY-05 (voice chart on six dimensions), COPY-41 (the four edits in order), COPY-49 (copy scorecard and its criteria), COPY-52 (candidate rewrites for a string; only its conflict with one fix per finding is kept here): copy-content.
- COPY-48 (truncation, wrapping and overflow at the smallest viewport; only the review-in-context point is kept here): copy-content and visual.
- LAWS-17 (do not cap a visible list at seven): navigation-flows.
- DISCO-12 (visual weight and navigation position against how frequent the need is): visual and navigation-flows.
- DISCO-13 (novel interaction on a table-stakes task, a copied pattern on the central promise): navigation-flows.
- DISCO-30 (failure handling of third-party requests, emails and webhooks a flow depends on; only the assumption category is kept here): feedback-errors.
- LAWS-57 and DISCO-20 (the per-screen state matrix and the empty and large-data states as product requirements; only the coverage duty is kept here): feedback-errors.
- HALL-48 (research or metrics that deceive or pressure users; only report privacy is kept here): no topic in this set covers research ethics; nearest is copy-content for deceptive wording.
