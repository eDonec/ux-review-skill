# Nielsen Norman Group articles: review ruleset

## Resource

Nielsen Norman Group (NN/g) articles at nngroup.com, by Jakob Nielsen, Don Norman, Raluca Budiu, Kate Moran, Page Laubheimer, Aurora Harley, Kim Flaherty, Tim Neusesser, Evan Sunwall and colleagues, published from 1993 to the mid 2020s and revised in place (no editions). The thesis across the corpus: usability is empirical, people behave on the web in a few stable ways (they scan, they forage for information by its scent, they bring expectations from other sites, they have small working memories and little patience), and a small set of heuristics plus evidence-based guidelines catches most design problems cheaply. A heuristic review finds problems; only watching real users confirms them.

## Sources read

Fetched from nngroup.com during this run. Each page was read through a fetch tool that returns a model-written digest of the page, so wording below is paraphrase and a few fine details may have been lost in that digest.

- /articles/ten-usability-heuristics/
- /articles/how-to-conduct-a-heuristic-evaluation/
- /articles/how-to-rate-the-severity-of-usability-problems/
- /articles/response-times-3-important-limits/
- /articles/progress-indicators/
- /articles/skeleton-screens/
- /articles/animation-duration/
- /articles/f-shaped-pattern-reading-web-content/
- /articles/text-scanning-patterns-eyetracking/
- /articles/how-users-read-on-the-web/
- /articles/inverted-pyramid/
- /articles/plain-language-experts/
- /articles/scrolling-and-attention/
- /articles/banner-blindness-old-and-new-findings/
- /articles/information-scent/
- /articles/better-link-labels/
- /articles/clickable-elements/
- /articles/progressive-disclosure/
- /articles/wizards/
- /articles/error-message-guidelines/
- /articles/errors-forms-design-guidelines/
- /articles/indicators-validations-notifications/
- /articles/web-form-design/
- /articles/form-design-placeholders/
- /articles/empty-state-interface-design/
- /articles/mobile-app-onboarding/
- /articles/onboarding-tutorials/
- /articles/login-walls/
- /articles/hamburger-menus/
- /articles/menu-design/
- /articles/mega-menus-work-well/
- /articles/breadcrumbs/
- /articles/tabs-used-right/
- /articles/icon-usability/
- /articles/modal-nonmodal-dialog/
- /articles/popups/
- /articles/confirmation-dialog/
- /articles/deceptive-patterns/
- /articles/mobile-ux/
- /articles/touch-target-size/
- The per-heuristic articles: /articles/visibility-system-status/, /match-system-real-world/, /user-control-and-freedom/, /consistency-and-standards/, /slips/, /user-mistakes/, /recognition-and-recall/, /flexibility-efficiency-heuristic/, /aesthetic-minimalist-design/, /help-and-documentation/

From prior knowledge only (not fetched, marked lower confidence where used): "Horizontal Attention Leans Left" (roughly 80% of viewing time on the left half of the page), the "3 to 5 evaluators find about 75% of problems" curve, Nielsen's toast and accordion guidance.

## Core ideas

- **Ten heuristics are the checklist of first resort.** Status, real-world match, control, consistency, error prevention, recognition, efficiency, minimalism, error recovery, help. Every finding should name one.
- **Users scan, they do not read.** 79% scan a new page; attention concentrates at the top and the left, on headings, the first words of lines, links and bold text. Design for the layer-cake pattern (headings carry the page) so the F-pattern never has to happen.
- **Information scent decides every click.** A user weighs the predicted value of a link against its cost from the label and what surrounds it; weak or dishonest labels lose the click and the trust.
- **Jakob's Law.** People spend most of their time on other sites, so conventions are free usability and novelty is a cost that needs evidence.
- **Interaction cost and working memory are the budgets.** Every extra step, hidden option, interruption, or thing to remember between screens is spent from them; recognition is cheap, recall is expensive.
- **Three time limits (0.1 s, 1 s, 10 s)** bound what feels instant, what keeps flow and what keeps attention, and they dictate what feedback a wait needs.
- **Errors are the design's fault.** Prevent slips with constraints, defaults and forgiving input; prevent mistakes with clear models, previews and undo; when an error happens say what, where and how to fix it without blame, and keep the user's work.
- **Help should be pulled, not pushed.** Contextual help at the moment of need works; upfront tutorials, tours and launch popups are skipped and forgotten.
- **Interrupt only when it is worth the cost.** Modals, popups and confirmations are for critical, user-relevant moments; overuse trains people to dismiss without reading.
- **A heuristic violation is a hypothesis, weighted by severity.** Rate by frequency, impact and persistence on the 0 to 4 scale, combine several independent passes, and remember that context can justify a trade-off.

## Rules

### Running the review (heuristic evaluation method)

### NNG-01 Scope to a task and walk it twice
- Rule: Fix the scope before judging (one task, section, user group or device) and go through it twice: once only to learn the flow as a user would, then again to record violations.
- Why: NN/g's method separates orientation from judgment; narrow scope gives more detailed findings, and a timebox of one to two hours per pass keeps it sharp.
- Applies to: research and process
- Check by eye: The review states the task and device, and findings follow the order of the walkthrough.
- Check by tool: Script the task once to capture screenshots, DOM and timings per step before any judging; the second pass annotates them.
- Severity when broken: major
- Source: How to Conduct a Heuristic Evaluation; high

### NNG-02 Tie every finding to a heuristic, a place and a fix
- Rule: Each finding names the violated heuristic (or specific NN/g guideline), the exact screen and element, what the user would experience, and optionally a fix.
- Why: A finding without a principle is opinion; one without a location cannot be acted on.
- Applies to: research and process
- Check by eye: One observation per row, each with heuristic, location, evidence.
- Check by tool: Validate the report structure (required fields present per finding).
- Severity when broken: minor
- Source: How to Conduct a Heuristic Evaluation; high

### NNG-03 Rate severity 0 to 4 from frequency, impact and persistence
- Rule: Give every finding a rating: 0 not a problem, 1 cosmetic (fix if time allows), 2 minor (low priority), 3 major (high priority), 4 catastrophe (must fix before release). Derive it from how many users hit it, how hard it is to get past, and whether it bites once or every time; rate after the walkthrough, not during it.
- Why: Severity allocates fixing effort; NN/g also counts market impact, since an easy-to-overcome problem can still damage a product's reputation.
- Applies to: research and process
- Check by eye: Every finding has a number and a one-line reason naming the three factors.
- Check by tool: none
- Severity when broken: major
- Source: Severity Ratings for Usability Problems; high. Mapping to this skill's scale: 4 = blocker, 3 = major, 1 to 2 = minor.

### NNG-04 Combine independent passes
- Rule: Do not rely on one evaluator's pass: run three to five independent evaluations (for a model, separate passes or lenses that do not see each other's findings), then cluster duplicates and average severity across at least three ratings.
- Why: Single evaluators, even experts, miss many problems, and a single severity rating is too unreliable; the mean of three is good enough for practice.
- Applies to: research and process
- Check by eye: The report shows merged findings and where evaluators disagreed.
- Check by tool: Run the passes separately and merge by element and heuristic.
- Severity when broken: minor
- Source: How to Conduct a Heuristic Evaluation; Severity Ratings; high (the 75% figure for five evaluators is from prior knowledge, medium)

### NNG-05 Report violations as hypotheses, not verdicts
- Rule: For each violation, state whether context justifies the trade-off (for example hidden navigation on a phone) and flag findings that need user testing to confirm; never present the review as a substitute for observing users.
- Why: Heuristics are guidelines; some violations serve another goal, but NN/g warns not to assume your design is one of the rare exceptions without research.
- Applies to: research and process
- Check by eye: Findings carry a confidence note and a "test next" list exists.
- Check by tool: none
- Severity when broken: minor
- Source: How to Conduct a Heuristic Evaluation, Exceptions and limitations; high

### Heuristic 1: visibility of system status

### NNG-06 Acknowledge every user action at once
- Rule: Every click, tap, toggle, save, add or submit produces a visible response immediately (state change, checkmark, count update, message); nothing happens silently.
- Why: Without feedback users assume the action failed and repeat it; immediate feedback also lets them catch their own errors.
- Applies to: feedback and state
- Check by eye: Click each control in a walkthrough; ask "how do I know that worked?"
- Check by tool: After each scripted click, assert a DOM mutation, attribute change (`aria-pressed`, `aria-selected`, `disabled`, `aria-busy`) or live-region update within 100 ms.
- Severity when broken: major
- Source: Heuristic 1; Visibility of System Status; high

### NNG-07 Show where the user is
- Rule: The current page or section is marked in the navigation, the selected tab or item is clearly distinct, and multi-step flows show the current step among all steps.
- Why: Many users arrive by deep link, not through the home page, so the page itself must answer "where am I?".
- Applies to: navigation
- Check by eye: Cover the page title; can you still tell which section you are in from the menu?
- Check by tool: Look for `aria-current` on one nav link per page, `aria-selected="true"` on one tab, and a computed style difference between the current item and its siblings.
- Severity when broken: major
- Source: Heuristic 1; Menu Design checklist item 5; high

### NNG-08 Never change or remove things silently
- Rule: When the system changes state by itself (session expiry, an item going unavailable, autosave failing, content removed, a background job finishing), it says so briefly, and it keeps unavailable items visible with their status instead of dropping them.
- Why: Hidden backstage changes break the user's model of the system and their trust.
- Applies to: feedback and state
- Check by eye: Look for statuses on stale, failed, unavailable or pending items; look for a save indicator in editors.
- Check by tool: Force a failure (offline, 500 on save) and assert that a visible message or status appears.
- Severity when broken: major
- Source: Visibility of System Status; high

### Heuristic 2: match between system and the real world

### NNG-09 Use the user's words
- Rule: Labels, headings, menu items and messages use terms the audience uses; no internal names, codes, unexplained acronyms, invented product words or developer vocabulary. An acronym is spelled out at first use.
- Why: Users should not need to look anything up; jargon and branded terms drove even expert users away in NN/g studies.
- Applies to: copy
- Check by eye: Read every label as a first-time customer; mark any word they would not say themselves.
- Check by tool: Extract visible text and flag identifiers (snake_case, camelCase, enum values, HTTP codes, IDs), all-caps acronyms without expansion, and terms from a supplied internal-jargon list.
- Severity when broken: major
- Source: Heuristic 2; Match Between System and Real World; Plain Language Is for Everyone; high

### NNG-10 Order and map things the natural way
- Rule: Information and steps appear in the order the task naturally follows, controls sit next to what they affect, and mappings follow shared conventions (more is up or right, plus above or after minus, earlier before later).
- Why: Natural mapping makes the result of a control predictable without learning.
- Applies to: layout
- Check by eye: Does each step show what that step needs, and nothing that belongs to a later one? Do sliders, steppers and ordering controls move the expected way?
- Check by tool: Compare DOM order, visual order and tab order; flag mismatches.
- Severity when broken: minor
- Source: Heuristic 2; high

### Heuristic 3: user control and freedom

### NNG-11 Give every overlay and flow a clearly marked exit
- Rule: Every modal, drawer, wizard, full-screen mode and multi-step flow has a visible, labelled way out in the expected place (Close at top right of an overlay, Cancel beside the primary action), with adequate contrast; where X could mean either close or cancel-and-discard, it is labelled in words.
- Why: People act by mistake and need an emergency exit that does not cost a long process.
- Applies to: flows
- Check by eye: On each overlay, find the exit in under a second; check it is not a faint link in an odd corner.
- Check by tool: For each `role="dialog"`, assert a focusable close control with an accessible name, that Escape closes it, and that the control's contrast passes.
- Severity when broken: major
- Source: Heuristic 3; User Control and Freedom; high

### NNG-12 Back goes one step back and never breaks
- Rule: The browser Back button and any in-app Back return to the previous view with its state kept; Back on an overlay closes the overlay; multi-step forms offer Back (or clickable completed steps) without losing entered data.
- Why: Back is the most used escape; when it dumps users at the start or skips a level they lose work and orientation.
- Applies to: navigation
- Check by eye: At each step press Back and note where you land and what was lost.
- Check by tool: Script `history.back()` at each step and assert the previous URL and state, that open overlays close, and that form values persist.
- Severity when broken: major
- Source: User Control and Freedom; high

### NNG-13 Support undo, visibly and for long enough
- Rule: State-changing actions (delete, remove, move, archive, bulk edit, send) can be reversed, and the undo is discoverable: a visible control or menu item, with a shortcut for editors, and not only a toast that vanishes in a few seconds. Reset is not presented as if it were Undo.
- Why: Undo makes errors cheap and lets people explore without fear; hidden or fleeting undo is as good as none.
- Applies to: feedback and state
- Check by eye: Delete something; is there a way back, and is it still there ten seconds later?
- Check by tool: Trigger a destructive action, then look for an undo control, measure how long it stays in the DOM, and test Ctrl/Cmd+Z in editing surfaces.
- Severity when broken: major
- Source: User Control and Freedom; Preventing User Errors: mistakes; high

### Heuristic 4: consistency and standards

### NNG-14 One word, one look, one place for one thing
- Rule: Within the product the same action has the same label, icon, style and position everywhere (primary button position in dialogs, order of Save and Cancel, link colour, date format, tone of voice); two different things never share a name.
- Why: Users should never have to wonder whether different words or placements mean the same thing; a button that swaps sides gets pressed by mistake.
- Applies to: visual hierarchy
- Check by eye: Lay screenshots of all dialogs and forms side by side; compare button order, labels and styles.
- Check by tool: Collect all button and link text and group near-synonyms (Save/Apply/Update, Delete/Remove); compare computed styles of primary buttons across pages; compare button order in every dialog footer.
- Severity when broken: minor (major when a destructive and a safe action swap places)
- Source: Heuristic 4; Consistency and Standards; high

### NNG-15 Follow web conventions for placement and controls
- Rule: Standard elements sit where the web has taught people to look and behave as expected: logo or home link top left, primary navigation in the header (or left rail in applications), utility links and search top right, account access visible, standard icons for standard meanings, standard input controls such as a date picker.
- Why: Jakob's Law; expectations come from every other site, and breaking them adds cognitive load without benefit.
- Applies to: layout
- Check by eye: Squint at the page: can you place it as a familiar pattern? Note anything that works differently from the big sites of its category.
- Check by tool: Check for a home link in the header, a `nav` landmark in the header or left side, a visible search input when search exists.
- Severity when broken: major
- Source: Consistency and Standards; Menu Design checklist items 2 and 17; high

### Heuristic 5: error prevention

### NNG-16 Prevent slips with constraints, defaults and forgiving input
- Rule: Where valid input is known, the control makes invalid input impossible (pickers, disabled impossible dates, limited choices); fields start with sensible defaults or presets; free-text accepts the ways people naturally type (spaces, dashes, brackets, case) and formats it for them instead of rejecting it; long numbers are chunked for checking.
- Why: Slips are autopilot errors, so the remedy is design, not telling users to be careful.
- Applies to: forms
- Check by eye: Try a phone number with spaces, a card number with dashes, a return date before departure, trailing whitespace in an email.
- Check by tool: Fuzz inputs with common formatting variants and assert acceptance; check `type`, `inputmode`, `autocomplete`, `min`/`max` attributes; look for search suggestions on search fields.
- Severity when broken: major
- Source: Heuristic 5; Preventing User Errors: Avoiding Unconscious Slips; high

### NNG-17 Confirm only destructive actions, and say exactly what will happen
- Rule: A confirmation appears only before serious, hard-to-undo consequences. It restates the specific action and its scope (name or count of items), its buttons name the outcomes ("Delete 3 pages" / "Keep pages", never Yes/No or OK), the destructive choice is not the default, and the most dangerous rare actions need a deliberate step such as typing a word. Wide-scope or slow actions offer a preview first.
- Why: Routine confirmations are clicked through unread; "Are you sure?" gives nothing to recognise a mistake by.
- Applies to: errors
- Check by eye: Trigger each delete, publish, send and bulk action; read the dialog without context and see whether you know what you would lose.
- Check by tool: Find dialogs whose text matches "Are you sure" or whose buttons are Yes/No/OK/Confirm; check which button has initial focus; count confirmations on non-destructive actions.
- Severity when broken: major
- Source: Confirmation Dialogs Can Prevent User Errors; Preventing mistakes; high

### NNG-18 Warn while the error is being made
- Rule: Limits and conflicts are shown during input, before submission: a live character count near the limit, password rules that tick off as met, unavailable choices marked as such, a disabled submit with the reason visible.
- Why: Feedback in context costs less than a rejected submission.
- Applies to: forms
- Check by eye: Approach each limit (length, quota, plan cap) and see whether the interface tells you before you cross it.
- Check by tool: Type to `maxlength` and beyond; assert a counter or message updates; check that disabled submits have an adjacent explanation.
- Severity when broken: minor
- Source: Preventing User Errors: mistakes, item 9; high

### Heuristic 6: recognition rather than recall

### NNG-19 Never make users carry information between screens
- Rule: Whatever is needed to complete a step is visible on that step: earlier choices are summarised, the object being edited is named, codes and values need not be memorised or copied from another page; recent items, saved items and search suggestions are offered where people return to things.
- Why: Working memory is small and users get interrupted at any step.
- Applies to: flows
- Check by eye: At each step, cover the previous screens; can you still complete it and know what you chose?
- Check by tool: none
- Severity when broken: major
- Source: Heuristic 6; Recognition and Recall; Preventing mistakes item 6; high

### NNG-20 Put a visible text label on every icon
- Rule: Icons that trigger actions or navigation carry a visible text label at all times, not only on hover; the only tolerable exceptions are the few near-universal icons (home, search magnifier, print, close), and navigation icons always get labels.
- Why: Few icons are universal, a non-standard icon went unclicked by every participant in an NN/g test, and hover is unavailable on touch.
- Applies to: navigation
- Check by eye: Count icon-only buttons; for each, guess its function in five seconds.
- Check by tool: Find `button` and `a` elements whose only content is `svg` or `img` with no visible text node; list them with their accessible names.
- Severity when broken: major
- Source: Icon Usability; Recognition and Recall; high

### Heuristic 7: flexibility and efficiency of use

### NNG-21 Offer accelerators without burdening novices
- Rule: Frequent tasks have a faster path for regular users (keyboard shortcuts shown beside menu items or in tooltips, bulk selection with one command for many items, remembered last-used settings, role-appropriate defaults), and none of it is required to finish the task the plain way.
- Why: One design must serve beginners and experts; shortcuts shown next to commands get learned through repeated exposure.
- Applies to: flows
- Check by eye: Repeat a common task ten times in your head; is there anything to speed it up? Are lists with row actions also selectable in bulk?
- Check by tool: Look for `aria-keyshortcuts` or shortcut hints in menus; look for row checkboxes with a bulk action bar; reload and check that sort, filter and view settings persist.
- Severity when broken: minor
- Source: Heuristic 7; Flexibility and Efficiency of Use; high

### Heuristic 8: aesthetic and minimalist design

### NNG-22 Every element must earn its place, and nothing needed may be removed
- Rule: Each element on the screen supports a user goal on that screen; decoration-only graphics, repeated information, rarely used options and unexplained detail are removed or deferred. Equally, the screen is not stripped so bare that it fails to say what the product is or how to act.
- Why: Every extra unit of information competes with the relevant ones and lowers their visibility; minimalism is about signal to noise, not about looking empty.
- Applies to: visual hierarchy
- Check by eye: For each block ask "what would a user lose if this were gone?" and "is anything they need missing or hidden?"
- Check by tool: Count distinct font sizes, weights and colours in use, and count interactive elements per viewport, as noise indicators.
- Severity when broken: minor
- Source: Heuristic 8; Aesthetic and Minimalist Design; high

### Heuristic 9: help users recognise, diagnose and recover from errors

### NNG-23 Error text is plain, precise, constructive and blameless
- Rule: Every error message says in the user's language what went wrong (not "An error occurred", not a code), and what to do next; it does not use "invalid", "illegal" or "incorrect" to blame the user, and it does not joke.
- Why: A message must let the user diagnose and recover; blame damages trust and humour sours on repetition.
- Applies to: errors
- Check by eye: Read each message alone; do you know the problem and the next action?
- Check by tool: Trigger validation and failure paths, collect message text, and flag generic strings ("Something went wrong", "Error", "Invalid input"), raw codes or stack text, and messages with no verb of remedy.
- Severity when broken: major
- Source: Heuristic 9; Error-Message Guidelines, Communication; high

### NNG-24 Show the error beside its cause, with more than colour
- Rule: An error appears next to the field or element that caused it, and is marked with at least two cues (for example red text plus an icon, plus a field outline); never colour alone, never only in a hover tooltip, and never only in a summary far from the field.
- Why: Users must connect the message to its source, and many people cannot rely on red.
- Applies to: errors
- Check by eye: Submit an empty form; can you find every problem field in greyscale?
- Check by tool: After invalid submit, assert each invalid field has `aria-invalid="true"`, an associated message via `aria-describedby` positioned adjacent to it, and a non-colour indicator (icon or text).
- Severity when broken: major
- Source: Error-Message Guidelines, Visibility; How to Report Errors in Forms items 3, 5, 8, 9; high

### NNG-25 Keep the user's input and shorten the fix
- Rule: After an error, everything the user entered is still there, including the faulty value so it can be edited; where the system can guess the fix it offers it as a one-click choice.
- Why: Making people re-enter work is the costliest part of an error.
- Applies to: errors
- Check by eye: Fail a long form on one field and see what survives.
- Check by tool: Fill a form, force a validation and a server error, and assert all field values persist (password fields excepted).
- Severity when broken: blocker when a long form or editor loses work; otherwise major
- Source: Error-Message Guidelines, Efficiency; Web Form Design item 10; high

### NNG-26 Match the notification to the stakes
- Rule: Minor, workaround-able issues use inline text, a banner or a toast; only severe errors that need resolution use a modal. Conversely, an error the user must fix is never delivered only by a brief, self-dismissing toast.
- Why: Presentation signals severity; a toast is easy to miss and a modal is expensive.
- Applies to: feedback and state
- Check by eye: List every message type and what it is used for; look for mismatches both ways.
- Check by tool: Detect auto-dismissing elements (`role="status"` or alert nodes removed after a timeout) whose text contains error language.
- Severity when broken: major
- Source: Error-Message Guidelines; Indicators, Validations, and Notifications; high

### Heuristic 10: help and documentation

### NNG-27 Give help in context, on demand, and findable again
- Rule: Help appears next to the thing it explains at the moment it is relevant (helper text, tooltip, inline tip, empty-state guidance), is brief and task-worded, can be dismissed, and can be found again afterwards; standing documentation is searchable, grouped by topic and written as concrete steps.
- Why: Pull revelations tied to the user's task are used; pushed help at launch is ignored and cannot be recalled later.
- Applies to: onboarding
- Check by eye: On a complex screen, look for help at the point of need; dismiss a tip and try to get it back.
- Check by tool: Look for a help entry point on every page and a search input in the docs; detect overlays that open on load without user action.
- Severity when broken: minor
- Source: Heuristic 10; Help and Documentation; Onboarding Tutorials vs. Contextual Help; high

### Response time, loading and motion

### NNG-28 Respect the 0.1 s, 1 s and 10 s limits
- Rule: Direct manipulation (hover, press, select, toggle, typing) responds within 0.1 s; navigation and commands complete within 1 s or show a working indicator; anything over 10 s shows progress and a way to cancel, and is placed at a natural break in the work.
- Why: 0.1 s feels instantaneous, 1 s keeps the flow of thought, 10 s is the limit of attention on the task.
- Applies to: feedback and state
- Check by eye: Count "one-thousand" after each action; note anything that leaves you waiting with no sign of life.
- Check by tool: Measure time from input event to first visual change and to completion for each scripted action; flag >100 ms with no change, >1 s with no indicator, >10 s with no progress or cancel.
- Severity when broken: major
- Source: Response Times: The 3 Important Limits; high

### NNG-29 Pick the wait indicator by duration
- Rule: Under 1 s show no loader at all; roughly 2 to 10 s use a spinner for a single module or a skeleton for a full page load, with a few words on what is loading; 10 s or more use a percent-done or step-count indicator with a rough time estimate and a stop control. Skeletons mirror the real layout (not just header and footer), are not used for uploads or conversions, and a bare static "Loading..." is never the whole feedback.
- Why: A flashing loader distracts on short waits, a spinner with no progress loses people on long ones, and a layout-shaped skeleton lets users form a model of the page.
- Applies to: feedback and state
- Check by eye: Throttle the connection and watch each load; compare the skeleton with the loaded page.
- Check by tool: Record loaders (`role="progressbar"`, `aria-busy`, spinner classes) and their on-screen durations; flag loaders shown under 1 s, indeterminate ones beyond 10 s, and layout shift between skeleton and content.
- Severity when broken: minor (major for waits over 10 s with no progress)
- Source: Progress Indicators Make a Slow System Less Insufferable; Skeleton Screens 101; high

### NNG-30 Keep interface animation between 100 and 500 ms
- Rule: Simple feedback (toggle, checkbox) animates in about 100 ms, larger changes such as a modal or panel in 200 to 300 ms, nothing routine reaches 500 ms; exits are a little faster than entrances, motion is eased (ease-out for entering), and frequently seen animations are the shortest.
- Why: Animations are far more often too long than too short, and a slow one is a delay imposed on every use.
- Applies to: feedback and state
- Check by eye: Repeat an interaction five times; does the motion start to feel like waiting?
- Check by tool: Read computed `transition-duration`, `animation-duration` and timing functions; flag >500 ms on interactive elements and `linear` easing on movement.
- Severity when broken: minor
- Source: Executing UX Animations: Duration and Motion Characteristics; high

### Scanning, reading and writing for the web

### NNG-31 Front-load everything
- Rule: The conclusion or most important point comes first on the page and in each section (inverted pyramid); headings, subheadings, link text, list items and paragraph openings start with their most informative words.
- Why: In the F-pattern the first lines and the first words of each line get most fixations, and a reader who stops anywhere should already have the main point.
- Applies to: content
- Check by eye: Read only the first two paragraphs and the first two words of every heading and bullet; is the message intact?
- Check by tool: Extract headings and list items; flag those starting with filler ("Welcome to", "Introduction", "How to", "The", "Our") or sharing the same opening words down a list.
- Severity when broken: major
- Source: F-Shaped Pattern; Inverted Pyramid; Text Scanning Patterns; high

### NNG-32 Format text for the layer-cake scan
- Rule: Body text is broken by meaningful (not clever) headings that look clearly different from body text, short paragraphs with one idea each, bulleted or numbered lists for items and steps, and bold on the few key phrases; no wall of unformatted text.
- Why: Unformatted text triggers the F-pattern and skipped content; a scannable layout measured 47% better usability, and layer-cake scanning of headings is the most effective pattern.
- Applies to: content
- Check by eye: Blur the page; are there visible headings and chunks? Read only the headings; do they outline the content?
- Check by tool: Measure words per paragraph, words between headings, the heading size and weight ratio against body text, and heading level order.
- Severity when broken: major
- Source: How Users Read on the Web; F-Shaped Pattern; Text Scanning Patterns; high

### NNG-33 Write half as much, in plain objective language
- Rule: Copy is concise (about half the words of a print-style draft), free of promotional claims and superlatives, and readable: roughly grade 6 to 8 for a general audience (10 to 12 at most for specialists) with sentences around 15 to 20 words.
- Why: Concise text measured 58% better usability, objective language 27%, all three together with scannable layout 124%; nobody complains that text was too easy to understand.
- Applies to: copy
- Check by eye: Mark every sentence that could be cut and every adjective that sells instead of informs.
- Check by tool: Compute word counts, average sentence length and a readability grade (Flesch-Kincaid) per block; flag marketese terms ("best-in-class", "world-leading", "seamless", "revolutionary").
- Severity when broken: minor
- Source: How Users Read on the Web; Plain Language Is for Everyone; high

### NNG-34 Put priority content and the main action at the top, and signal that more follows
- Rule: The page's purpose, key content and primary call to action appear in the first screenful, and the layout does not create a false floor (a full-height hero or a band that looks like the end of the page) that hides the existence of content below.
- Why: About 57% of viewing time goes above the fold and 74% within the first two screenfuls; people scroll only when what they see promises value.
- Applies to: layout
- Check by eye: Look at the first viewport only at desktop and phone sizes: do you know what this is and what to do, and can you tell there is more?
- Check by tool: At common viewport sizes, check the primary CTA's bounding box is within the first viewport and that some content is cut by the fold rather than ending exactly at it.
- Severity when broken: major
- Source: Scrolling and Attention; high

### NNG-35 Do not make content look like an advert or put essentials in the right rail
- Rule: Important content and actions are not styled like promotions (boxed coloured panel, animation, text inside an image, banner shape at the very top) and are not placed only in a right-hand column or next to real ads.
- Why: Banner blindness: users skip anything ad-like by placement, treatment or proximity; a right rail received 0.8% of fixations in one study despite relevant content.
- Applies to: visual hierarchy
- Check by eye: Would this block pass for an ad at a glance? Is anything essential only in the right column?
- Check by tool: Locate key actions by bounding box; flag those that exist only in an `aside` or the right 30% of a wide layout.
- Severity when broken: major
- Source: Banner Blindness Revisited; high

### Information scent, links and clickability

### NNG-36 Link and button labels are specific, honest and stand alone
- Rule: A link or button label read out of context tells the user what they get; no "Learn more", "Click here", "Read more", "More" or "Get started" repeated across a page, and the destination delivers exactly what the label promised (a "Book now" that opens a contact form fails).
- Why: Users scan labels to judge scent; vague labels give none and a broken promise lowers trust in every later link.
- Applies to: copy
- Check by eye: Read only the links and buttons on the page; for each, predict the destination, then check.
- Check by tool: Collect link and button text; flag generic strings, duplicates of the same text pointing to different URLs, and labels under two meaningful words.
- Severity when broken: major
- Source: Information Scent; Better Link Labels: 4Ss (specific, sincere, substantial, succinct); high

### NNG-37 Clickable things look clickable, and nothing else does
- Rule: Links are visually distinct from body text by a consistent colour (and underline in running text), buttons have a bounded shape, and no static text, heading or decorative box borrows link colour, underline or button styling; related image, title and text form one target.
- Why: Users should never have to scrub with the pointer to find what is clickable; flat design that removes signifiers causes missed features.
- Applies to: visual hierarchy
- Check by eye: Point at everything that looks clickable and everything that is; the two sets should match.
- Check by tool: Compare computed colour and text-decoration of `a` in body text with surrounding text; find non-interactive elements with link colour, underline or `cursor: pointer`; find interactive elements with no visual distinction.
- Severity when broken: major
- Source: Beyond Blue Links: Making Clickable Elements Recognizable; Aesthetic and Minimalist Design; high

### Progressive disclosure and wizards

### NNG-38 Show the common options first and keep advanced ones one clear step away
- Rule: The initial view holds what most users need most of the time; rarer options sit behind one obvious control whose label says what is inside ("Advanced settings", not "More"); disclosure is at most two levels deep.
- Why: Progressive disclosure improves learnability and reduces errors, but beyond two levels users get lost, and a hidden or vague control makes the second level undiscoverable.
- Applies to: layout
- Check by eye: Is anything frequent hidden? Is anything rare upfront? Count nesting of expanders, menus within menus, dialogs opened from dialogs.
- Check by tool: Measure nesting depth of `details`, `aria-expanded` controls and dialogs opened from dialogs; list disclosure control labels for vagueness.
- Severity when broken: major
- Source: Progressive Disclosure; high

### NNG-39 Wizards show the steps, allow going back and saving, and suit rare tasks
- Rule: A multi-step flow lists all steps with the current one marked and completed ones indicated, has Back, labels the forward button with what comes next, lets the user leave and resume without losing work, and makes each step self-sufficient. A wizard is not forced on a task users repeat often.
- Why: Wizards lower load for novices on occasional tasks but cost clicks and hide context, which hurts repeat and expert use.
- Applies to: flows
- Check by eye: On step two, can you see how many steps there are, go back, and quit and return?
- Check by tool: Look for a step list with `aria-current="step"`; reload mid-flow and assert state persists; check button text is not only "Next".
- Severity when broken: major
- Source: Wizards: Definition and Design Recommendations; high

### Forms and input

### NNG-40 Labels are always visible outside the field
- Rule: Every field has a visible label outside the input, close to it (above, for most forms) and programmatically associated; placeholder text is never the only label or the only place for a format hint or instruction.
- Why: Placeholders vanish on typing (straining memory, blocking review and error fixing), look like prefilled values so fields get skipped, have poor contrast, and are not reliably announced.
- Applies to: forms
- Check by eye: Fill the form completely; can you still tell what every field is?
- Check by tool: For each input assert a visible `label[for]` or wrapping label with non-empty text; flag inputs whose only name comes from `placeholder` or `aria-label`; measure label-to-field distance against distance to the neighbouring field.
- Severity when broken: major
- Source: Placeholders in Form Fields Are Harmful; Web Form Design item 2; high

### NNG-41 One column, in the expected order
- Rule: Fields run in a single column in a conventional, logical order, with only short tightly related fields sharing a row (city, state, postcode; expiry and security code); the tab order follows the visual order.
- Why: Multiple columns break the downward flow and get read in inconsistent orders, so fields are missed.
- Applies to: forms
- Check by eye: Trace the path from first field to submit; it should be a straight line down.
- Check by tool: Compute field bounding boxes; flag rows with more than one unrelated field; Tab through and compare focus order with visual order.
- Severity when broken: minor
- Source: Web Form Design items 3 and 4; high

### NNG-42 Ask only what is needed, and mark what is optional
- Rule: Every field is necessary now; anything derivable, deferrable or nice-to-have is removed. Optional fields are few and labelled "optional" (and required ones are unambiguous). There is no Reset or Clear button, and Cancel is visually weaker than the single primary submit, which has a specific label.
- Why: Each removed field raises completion; Reset destroys work far more often than it helps.
- Applies to: forms
- Check by eye: For each field ask "what breaks if we do not ask this here?"
- Check by tool: Count fields per form; check each input for `required` or an "optional" marker; flag `type="reset"`; compare visual weight of primary and secondary buttons; flag submit labels such as "Submit" or "OK".
- Severity when broken: major
- Source: Web Form Design items 1, 7, 9; high

### NNG-43 Match the control and its size to the answer, and state format rules before the user fails
- Rule: Two or three exclusive options are radio buttons, not a dropdown; text fields are about as wide as the expected value; any format, length or composition rule (password, phone, date) is shown beside the field from the start, and arbitrary rules are dropped.
- Why: Field size and control type signal what is expected; rules revealed only on failure guarantee an error.
- Applies to: forms
- Check by eye: Look for dropdowns with very few options, a postcode field as wide as an address field, and passwords with hidden rules.
- Check by tool: Flag `select` with three or fewer options; compare input width with `maxlength` or data type; check constrained fields have visible helper text linked by `aria-describedby`.
- Severity when broken: minor
- Source: Web Form Design items 6 and 8; high

### NNG-44 Validate inline, after the field is complete, never before
- Rule: Validation runs when the user leaves a field (or on submit), shows its message beside that field, and does not fire on focus, on an untouched empty field, or mid-typing; complex fields (password strength, username availability) give live positive feedback; a top summary may be added but never replaces per-field messages.
- Why: Early errors feel hostile and punish exploration; late, distant errors make users hunt.
- Applies to: forms
- Check by eye: Tab through the empty form without typing; nothing should turn red. Then type one wrong value and leave.
- Check by tool: Focus and blur each empty field and assert no error appears; type a partial valid value and assert no error mid-typing; submit invalid and assert per-field messages.
- Severity when broken: major
- Source: How to Report Errors in Forms items 1, 2, 7, 8; Error-Message Guidelines ("don't show errors too early"); high. Note the two articles differ slightly: one says validate as soon as the field is finished, the other warns against flagging an empty field on blur; the rule above reconciles them.

### Empty states

### NNG-45 An empty area explains itself and offers the first action
- Rule: A list, table, panel or dashboard with no data shows a short message saying why it is empty (nothing yet, or no match for these filters), what will appear there, and a direct control to create the first item or change the filter, optionally with a link to learn more or sample data.
- Why: A blank area cannot be told apart from loading or failure, and the empty state is the best pull-help moment for a new user.
- Applies to: onboarding
- Check by eye: Visit every list with a fresh account and with a filter that matches nothing.
- Check by tool: Render each collection view with zero items; assert non-empty text and at least one actionable control inside the container.
- Severity when broken: major
- Source: Designing Empty States in Complex Applications; high

### NNG-46 Never show "no results" while still loading
- Rule: The empty message appears only after loading has finished; until then a loading indicator is shown, and loading, empty and error are three visibly different states.
- Why: A premature "No records" makes users leave or keep refreshing.
- Applies to: feedback and state
- Check by eye: Throttle the network and watch a list load.
- Check by tool: Delay the data request and assert the empty-state text is absent until the response arrives; force an error and assert a different message.
- Severity when broken: major
- Source: Designing Empty States in Complex Applications; high

### Onboarding and sign-up

### NNG-47 Put new users in the product, not in a tour
- Rule: First use lands in the real interface; there is no mandatory slide deck, feature promotion carousel or "what's new" modal before the user can act. Any tutorial is optional with a prominent Skip, covers only what is novel, teaches by doing, and can be reopened later.
- Why: Deck-of-cards tutorials did not improve task performance in NN/g studies; users want to start (paradox of the active user) and forget out-of-context instructions.
- Applies to: onboarding
- Check by eye: Create a fresh account and count screens and dismissals before the first real action.
- Check by tool: On first load, detect overlays or carousels opened without user action; assert a skip control exists and count the clicks to reach the main interface.
- Severity when broken: major
- Source: Mobile-App Onboarding; Onboarding Tutorials vs. Contextual Help; high

### NNG-48 Onboarding questions are few, justified and skippable
- Rule: Setup asks only for what the product needs to work or to tailor content, says why each item is asked and how it will be used, offers Skip, and leaves visual preferences (themes, colours) to settings later.
- Why: Users cannot judge preferences before using the product and defaults are generally kept; unjustified questions are friction before value.
- Applies to: onboarding
- Check by eye: For each setup question, find the stated reason and the way to skip.
- Check by tool: Count required steps and fields before first use; check each step for a skip control.
- Severity when broken: minor
- Source: Mobile-App Onboarding, Customization; high

### NNG-49 No login wall before value
- Rule: Users can see real content or try the core offer before being asked to register; sign-up is requested at the point of commitment (save, publish, buy), and the no-account path, where one exists, is as visible as sign-up. Exception: personal-data services where an account is inherent.
- Why: A wall demands effort before giving anything, violating reciprocity; many users leave rather than pay that cost.
- Applies to: flows
- Check by eye: Arrive logged out; how far can you get, and what have you been given, before the wall?
- Check by tool: Crawl logged out and record which key pages redirect to sign-in.
- Severity when broken: major
- Source: Login Walls Stop Users in Their Tracks; high

### Navigation and menus

### NNG-50 Show the main navigation; hide it only on small screens with more than four items
- Rule: On desktop widths the top-level navigation is visible (across the top or down the left), never behind a hamburger. On phones, four or fewer top-level links stay visible; with more, a hamburger is acceptable if key destinations are also reachable from in-page links.
- Why: Hidden navigation cut content discoverability by over 20%, was used far less (27% against 48 to 50% on desktop), and made desktop tasks at least 39% slower.
- Applies to: navigation
- Check by eye: At a wide viewport, are the main sections readable without opening anything?
- Check by tool: At 1280 px and wider, assert primary nav links are visible (non-zero box, not inside a collapsed `aria-expanded="false"` container); at 375 px count visible top-level links.
- Severity when broken: major
- Source: Hamburger Menus and Hidden Navigation Hurt UX Metrics; Menu Design checklist item 1; high

### NNG-51 Menus open predictably, show what expands, and do not cascade
- Rule: Submenus open on click (hover alone is never the only way), expandable items carry a caret, there is at most one tier of dropdown (deeper structures use a mega menu showing two or three tiers at once, or a landing page), open menus overlay rather than replace the page on large screens, labels are familiar words with the key term first, and targets are generously sized. Hover-triggered panels wait about 0.5 s before opening and before closing, and render within 0.1 s. Mega menus group options under clear headings, list each option once, need no scrolling, and hold no form widgets or the search box.
- Why: Hover fails on touch and keyboard and triggers by accident; cascading menus demand precise steering; grouping makes a large menu scannable.
- Applies to: navigation
- Check by eye: Move diagonally from a menu item to its panel; does it stay open? Is every expandable item marked? Count tiers.
- Check by tool: Assert menu triggers are `button` elements with `aria-expanded` that toggle on click and Enter; measure open and close delays on hover; count nested menu depth; detect duplicate links in one menu and inputs inside the panel.
- Severity when broken: major
- Source: Menu-Design Checklist items 4, 7, 8, 11 to 14; Mega Menus Work Well; high

### NNG-52 Breadcrumbs show the hierarchy and end on the current page
- Rule: On sites three or more levels deep, a breadcrumb sits near the top below the global navigation, reflects the site hierarchy (not click history) along one canonical path, starts at Home, links every ancestor that is a real page, and ends with the current page unlinked and visually distinct. On phones it stays on one line (showing only the parent is acceptable) with tappable targets. Flat or linear sites omit it; it never replaces the main navigation.
- Why: Breadcrumbs orient deep-link arrivals and offer one-click access upward at almost no space cost.
- Applies to: navigation
- Check by eye: On a deep page, is there a trail, and does its last item do nothing when clicked?
- Check by tool: Look for `nav[aria-label*="breadcrumb" i]`; assert the last item is not a link or has `aria-current="page"`, the first links to the root, and the trail does not wrap at 375 px.
- Severity when broken: minor
- Source: Breadcrumbs: 11 Design Guidelines for Desktop and Mobile; high

### NNG-53 Tabs are few, single-row, clearly selected, and never needed side by side
- Rule: Tabs organise parallel chunks of related content the user does not need to compare; they fit in one row directly above their panel, have one or two word plain labels (not all caps), put the most used content first and selected by default, mark the selected tab with at least two cues and visually join it to the panel, and in-page tabs switch instantly without a page load. Links are not styled as tabs.
- Why: Users mostly stay on the default tab, lose spatial memory with stacked rows, and cannot compare across hidden panels.
- Applies to: navigation
- Check by eye: Can you tell the selected tab in greyscale? Would a user need two tabs' content at once?
- Check by tool: Check `role="tablist"`, `tab`, `tabpanel` and `aria-selected`; compare computed styles of selected and unselected tabs on two or more properties; assert tabs occupy one row at each breakpoint; assert arrow-key and Enter/Space operation.
- Severity when broken: minor
- Source: Tabs, Used Right; high

### Modals and popups

### NNG-54 Use a modal only when the interruption is worth it
- Rule: A modal dialog is used only to prevent or confirm a critical or irreversible action, to collect information without which a user-started task cannot continue, or to break a complex user-started task into steps. It is not used for nonessential content, in the middle of a high-stakes flow such as checkout, or where the user needs to see the page behind it to answer.
- Why: A modal seizes attention, blocks the content and adds a dismissal task; users may lose their place.
- Applies to: flows
- Check by eye: For each modal ask who started it (user or system), whether the task could continue without it, and whether it hides information needed to respond.
- Check by tool: Enumerate `role="dialog"`/`aria-modal="true"` and record the trigger of each (user action or timer/load).
- Severity when broken: major
- Source: Modal & Nonmodal Dialogs: When (& When Not) to Use Them; high

### NNG-55 No popup before value, never stacked, never mid-task
- Rule: Nothing pops up on page load before the content is seen (legally required consent or age checks excepted, and consent is better as a nonmodal bar at the bottom or side), nor right after login, nor during a critical task; requests for email, feedback, ratings or app installs come at a natural break after the user has got something, as a small dismissible nonmodal element stating the benefit; only one overlay is shown at a time.
- Why: Early and stacked popups read as desperate, are closed unread, and lower trust; feedback asked before any experience is worthless.
- Applies to: flows
- Check by eye: Load the page fresh and log in fresh; count what appears before you have done anything.
- Check by tool: On first load and after login, wait ten seconds and count overlays, fixed-position elements covering more than about 30% of the viewport, and simultaneous dialogs.
- Severity when broken: major
- Source: Popups: 10 Problematic Trends and Alternatives; high

### Deceptive patterns

### NNG-56 Choices are worded and drawn straight, and persuasion is truthful
- Rule: No decline option shames the user ("No thanks, I don't like saving money"), no double negatives or trick questions, accept and decline are comparably visible and the close control is where it is expected, and any urgency, scarcity or social-proof claim is factually true.
- Why: Persuasion with accurate content is legitimate; it becomes deception once it misleads, pressures or exploits a bias, and mild deception goes unnoticed by the most vulnerable users.
- Applies to: copy
- Check by eye: Read each choice as a rushed, low-literacy user: could you misread it, or feel guilty declining?
- Check by tool: Flag decline labels in first person with negative self-description, checkbox labels containing "not"/"don't" with opt-out meaning, countdown timers that reset on reload, and large contrast or size gaps between accept and decline buttons.
- Severity when broken: blocker
- Source: Deceptive Patterns in UX; high

### NNG-57 Nothing is preselected, sneaked in, nagged or obstructed
- Rule: No paid extra, consent or subscription is pre-ticked or added automatically; a declined request is not asked again repeatedly; and leaving, cancelling, downgrading, unsubscribing or deleting an account takes about as few steps, and is as easy to find, as signing up.
- Why: Obstruction and sludge are friction placed deliberately against the user's interest; users end up spending or sharing more than they intended.
- Applies to: flows
- Check by eye: Compare the steps to subscribe with the steps to cancel; check the cart and consent boxes for anything you did not choose.
- Check by tool: Find checkboxes for marketing, add-ons or consent with `checked` by default; count clicks from home to cancel against clicks to sign up; detect a dismissed prompt reappearing in the same session.
- Severity when broken: blocker
- Source: Deceptive Patterns in UX (obstruction, sneaking and preselection, nagging); high

### Mobile and touch

### NNG-58 Touch targets are at least 1 cm by 1 cm with space between
- Rule: Every tappable element has a hit area of at least 1 cm by 1 cm physical size, with a gap of about 2 mm from neighbouring targets; primary actions are larger; spacing never compensates for a target that is too small.
- Why: Fingertips are 1.6 to 2 cm wide; small or crowded targets cause mistaps, and close and dismiss icons are the usual offenders.
- Applies to: accessibility
- Check by eye: On a phone screenshot, look at close icons, inline text links, pagination, swatches and icon rows.
- Check by tool: At a mobile viewport, measure bounding boxes of interactive elements; flag those under about 44 to 48 CSS px in either dimension (the common CSS proxy for 1 cm; NN/g states the physical size) and neighbours closer than 8 px.
- Severity when broken: major
- Source: Touch Targets on Touchscreens; Breadcrumbs guideline 10; high (the CSS px conversion is my mapping, medium)

### NNG-59 On small screens, content first and typing last
- Rule: On a phone the first screen is mostly content, not chrome (no stacked bars, oversized headers or banners pushing content away); the main point comes before detail; typing is minimised through defaults, pickers, autofill, the right keyboard and device features; nothing depends on hover or on an undiscoverable gesture.
- Why: A small screen multiplies the cost of every element and of every keystroke; gestures without signifiers are not found.
- Applies to: layout
- Check by eye: On the first phone viewport estimate the share taken by headers, bars and banners against real content.
- Check by tool: At 375 px compute the height of fixed and sticky elements as a share of the viewport; check inputs for `autocomplete`, `inputmode` and appropriate `type`; flag hover-only reveals.
- Severity when broken: major
- Source: Mobile User Experience: Limitations and Strengths; high

### NNG-60 Survive interruption
- Rule: A partly completed task (a long form, an editor session, a checkout, a wizard) keeps its state through a reload, a timeout, a lost connection or a switch of device or tab, and the user can pick up where they stopped.
- Why: Mobile sessions are short and fragmented (about 72 s on average against 150 s on desktop) and attention is interrupted everywhere; lost work is the most punishing failure.
- Applies to: flows
- Check by eye: Half-fill a flow, reload or leave for a while, and return.
- Check by tool: Fill half a form, reload, and assert values persist; go offline mid-task and assert a warning and no data loss; check for autosave requests or draft storage.
- Severity when broken: blocker for editors and long forms; otherwise major
- Source: Mobile User Experience; Wizards guideline 5; Error-Message Guidelines (preserve input); high

## Review questions

1. What is the user's task on this screen, and can they tell within the first screenful what this is and what to do?
2. After each action, how does the user know it worked, is working, or failed?
3. Can the user tell where they are, how they got here, and how to get back or out?
4. Is every label a word the user would use, and does every link say where it leads when read alone?
5. If someone read only the headings and the first two words of each line, would they get the message?
6. What must the user remember from a previous screen to act here, and could the screen show it instead?
7. Which mistakes are easy to make here, and does the design prevent them or merely report them?
8. For each destructive action: is it reversible, and if not, does the confirmation name exactly what will be lost?
9. When an error appears: is it next to its cause, in plain words, with a fix, without blame, and is the input kept?
10. How long does each wait last, and is the feedback right for under 1 s, 2 to 10 s, and over 10 s?
11. What does this screen look like empty, loading and failed, and are the three distinguishable?
12. Is anything frequent hidden, anything rare in the way, and is disclosure deeper than two levels?
13. Does every field need to be asked now, does each have a visible label, and does validation wait until the user has finished the field?
14. What interrupts the user here (modal, popup, tour, prompt), who asked for it, and is it worth the interruption at this moment?
15. Does anything work differently here from the same thing elsewhere in the product or on the rest of the web?
16. Is the main navigation visible, is the current location marked, and does every expandable item show that it expands?
17. Could a rushed or less literate user spend more, share more or agree to more than they meant to, and is leaving as easy as joining?
18. On a phone: are targets finger-sized, is content ahead of chrome, and does the task survive an interruption?
19. Would an expert doing this fifty times a day have a faster path?
20. How severe is each finding by frequency, impact and persistence, and which ones need a user test before anyone acts on them?

## Anti-patterns

- F-pattern wall of text: unformatted prose that leaves users skimming the left edge and missing the content.
- Marketese: promotional, superlative copy users must filter and distrust.
- "Learn more" links: generic labels with no information scent.
- Clickbait or insincere link: a label that promises one thing and delivers another.
- Mystery-meat icons: unlabeled or nonstandard icons users must guess.
- Hamburger on desktop: hidden navigation where there is room to show it.
- Multilevel cascading menu: nested hover dropdowns that need precise steering.
- Hover-only menus and labels: functions unreachable by touch or keyboard.
- Placeholder as label: the label vanishes when the user starts typing.
- Premature validation: errors on focus, on empty blur or mid-typing.
- Error by tooltip or toast only: a must-fix error that is hidden or disappears.
- "An error occurred": generic, code-filled or blaming messages.
- Reset button: one click destroys the form.
- "Are you sure?" with Yes/No: a confirmation that restates nothing.
- Confirmation overuse: dialogs on routine actions that train blind clicking.
- Fleeting undo: the only way back is a snackbar that vanishes in seconds.
- Broken Back: Back restarts the flow, skips a level or is disabled.
- Blank empty state: an empty area indistinguishable from loading or failure.
- Premature "No results": the empty message shown while data is still loading.
- Frame-only skeleton: header and footer with a blank middle that looks broken.
- Endless spinner: an indeterminate loader on a wait over ten seconds.
- Deck-of-cards tutorial: swipe-through slides before first use.
- Push revelation: help, tips or "what's new" thrown at launch with no relation to the task.
- Login wall: registration demanded before any value is shown.
- Popup on arrival: a modal before the content, straight after login, or stacked on another.
- False floor: a first screen that looks like the whole page.
- Ad-like content and right-rail essentials: real content dismissed by banner blindness.
- Tabs for comparison: content users need side by side split across tabs; stacked tab rows.
- Session-history breadcrumbs: a trail that duplicates Back instead of showing hierarchy.
- Confirmshaming, sneaking, preselection, nagging, obstruction, sludge: the deceptive pattern families.
- Tiny touch targets: close buttons, swatches and inline links smaller than a fingertip.
- Chrome-heavy mobile screen: bars and banners leaving little room for content.

## Dated or contested

- **"Blue underlined links."** NN/g now accepts any colour that clearly separates links from text, and no underline in navigation. Keep the principle (consistent, distinct, nothing else looks like a link), not the colour. WCAG still requires a non-colour cue for links inside running text.
- **Above the fold.** The fold matters less than it did (80% of viewing time above it in 2010, 57% in 2018) and viewports vary widely. Treat it as "prioritise the top and signal more below", not as a hard line.
- **Hamburger study (2016).** The icon is far better recognised now and the data is old; the desktop recommendation still holds on evidence of discoverability, but on mobile a hamburger plus a bottom tab bar for the top destinations is today's mainstream pattern and is not a violation.
- **Bold red error text.** Red plus a second cue is still right, but pure styling advice must be read with WCAG contrast and non-colour requirements; the article's "semitransparent red field background" needs a contrast check.
- **1 cm touch target.** A physical size cannot be measured in CSS. Use WCAG 2.2 (24 CSS px minimum at AA, 44 px at AAA) and platform guidance (44 pt Apple, 48 dp Material) as the measurable proxies; NN/g's figure is the more generous one.
- **Mega menu hover timings (0.5 s in, 0.5 s out).** From 2009 mouse-era advice; NN/g's own newer checklist prefers click-activated menus. Apply the timings only where hover is kept as an enhancement.
- **Breadcrumb separators and "Home in breadcrumb or nav, not both".** Minor and inconsistently followed across the web; do not report as a problem on its own.
- **Response-time limits.** The 0.1 s, 1 s and 10 s limits are from 1993 research on older studies (Miller 1968, Card et al. 1991). They remain widely used, but modern performance practice is stricter for page loads (Core Web Vitals: LCP under 2.5 s, INP under 200 ms). Use both: NN/g for what feedback a wait needs, Web Vitals for what counts as slow.
- **Skeleton screens.** NN/g's benefits are argued from principle; independent studies on perceived speed are mixed. Keep the layout-fidelity and "not for under 1 s" rules, and do not claim skeletons make waits measurably shorter.
- **Reading statistics (79% scan, +124% usability).** From a 1997 study with a small sample; the direction is well replicated by later eyetracking, the exact percentages should not be quoted as current measurements.
- **Readability grade levels.** Formulas such as Flesch-Kincaid are English-specific and crude; for other languages use sentence length and word familiarity instead.
- **Heuristic evaluation itself.** Critics note evaluator effects and false positives (problems reported that real users never hit). NN/g agrees it does not replace testing; a model-run review should mark findings as hypotheses and prefer checks backed by a specific guideline or measurement.
- **Onboarding scepticism.** NN/g's stance comes largely from mobile consumer apps. Complex products with unfamiliar models (builders, editors, analytics tools) can warrant interactive, skippable, learn-by-doing guidance and setup checklists, which NN/g itself allows; judge by whether it is pulled, brief and replayable.
- **"Avoid placeholders."** Still valid for placeholder-as-label. An example-format placeholder alongside a visible label is common and low risk, provided the hint is not essential and its contrast is adequate.
- **Humour in error messages.** NN/g advises against it for routine errors yet endorses novelty for total outages (the "fail whale" case). Treat humour as acceptable only on a full-failure page that also explains and apologises.
