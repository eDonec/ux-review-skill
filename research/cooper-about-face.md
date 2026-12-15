# About Face (4th edition): review ruleset

## Resource

*About Face: The Essentials of Interaction Design*, 4th edition, by Alan Cooper, Robert Reimann, David Cronin and Christopher Noessel (Wiley, 2014). 21 chapters in three parts (Goal-Directed Design; Making Well-Behaved Products; Interaction Details) plus Appendix A, a consolidated list of the design principles stated through the book.

Thesis: digital products fail because they are built around how the technology works and around lists of tasks and features, when they should be built around the goals of specific people. A product should behave like a considerate, capable human colleague: it follows the user's mental model, remembers, takes responsibility, stays out of the way of flow, charges no "excise" (work that serves the tool and not the goal), and replaces error messages, alerts and confirmations with prevention, modeless feedback and undo.

## Sources read

Fetched:

- https://content.e-bookshelf.de/media/reading/L-2753659-0f3cbca15c.pdf : publisher's reading sample. Extracted the full table of contents with every chapter and section heading (the chapter references below come from it), the foreword and the introduction.
- https://www.designprinciplesftw.com/collections/principles-for-considerate-products : the sixteen "considerate product" traits of chapter 8, titles confirmed.
- https://www.uxmatters.com/mt/archives/2014/11/about-face-the-essentials-of-interaction-design.php : the full sample chapter 6, "Creative Teamwork".
- https://learn.microsoft.com/en-us/archive/blogs/nnaderi/what-would-alan-cooper-do : a practitioner's notes on intermediates, "less is more", "design for the probable, provide for the possible" and removing error and confirmation dialogs (written against the 3rd edition; the material carries over).
- Search result listings (SitePoint, Booktopia, InfoQ) confirming the edition, the chapter count and Appendix A.

Refused or empty: SitePoint and Booktopia pages (HTTP 403). No source reproduced Appendix A, so I could not check the exact wording or count of the principles against the printed list.

From prior knowledge of the book: the body of chapters 1 to 5 and 7 to 21. Rule statements are my paraphrase. Where I quote a short principle name (for example "audit, don't edit") it is from memory and the wording may differ slightly from the print. Confidence is marked per rule; "medium" means I am sure of the idea and less sure of the detail or the number.

## Core ideas

- **Goals, not tasks.** A task is a step the current technology imposes; a goal is the end state the person wants. Judge a screen by whether it gets a specific person to their goal with dignity, not by whether every task has a control. Goals come in three layers: how the person wants to feel (experience goals), what they want to get done (end goals), and who they want to be (life goals).
- **Three models.** The implementation model is how the system works; the mental model is how the user thinks it works; the represented model is what the interface shows. The designer controls only the third, and it should sit as close to the mental model as possible. Any place the UI exposes the database, the file system, the API or a Boolean query is a leak of the implementation model.
- **Perpetual intermediates.** Nobody stays a beginner, and few become experts; most users sit in the middle for good, knowing the regular path and forgetting the rest. Optimise for them: get beginners to the middle quickly and painlessly, do not put obstacles in front of those who want to become experts, and keep the middle happy.
- **Posture.** A product has a stance that follows from how it is used. A sovereign app holds attention for hours (an editor, a dashboard a person lives in); a transient one is called up briefly for one job (a picker, a settings popover, a sign-in screen); a daemon runs unseen. Each needs a different density, visual loudness and control size. Web pages are informational, transactional, or web apps, and a web app is judged as sovereign or transient.
- **Excise.** Every interaction is either goal-directed work or tax. Navigation, window and pane management, confirmations, re-entering known data, deciphering decoration and babysitting the software are tax. Remove it; where it cannot be removed, make it cheap.
- **Considerate and smart.** Software should behave like a likeable, competent person: take an interest, remember, be forthcoming, use common sense, not burden the user with its problems, not ask many questions, fail gracefully, bend the rules when reality demands it, and take responsibility. It should spend idle time working for the user and should assume that what the user did last time is the best prediction of what they want this time.
- **Flow and orchestration.** People are productive when they forget the tool. Anything that stops the proceedings (a modal dialog, a report that all is well, a question the software could have answered) breaks flow. The best interface is less interface.
- **Modeless feedback over dialogs.** State, validity and progress belong in the main surface, visible without being asked for and without requiring dismissal. A dialog is a separate room; go there only for a reason.
- **Undo over confirmation; prevention over error.** A confirmation that appears routinely is dismissed by habit and protects nothing. Make actions reversible and just do them. Make errors impossible by construction (bounded controls, forgiving input) and let the user proceed with imperfect data that is flagged, not blocked.
- **Idioms over metaphors.** Interfaces are learned, not intuited. A simple idiom with clear affordance, learned once, beats a real-world metaphor that constrains the design. Consistency and standards make idioms learnable, so break a standard only for a clearly better alternative.

## Rules

### Goals, personas and models

### COOPER-01 Name the person and the goal before judging the screen
- Rule: A review starts by stating one primary persona and the end goal they have on this screen; every finding is argued from that persona's goal, not from the reviewer's taste or from feature completeness. A screen that tries to serve several primary personas equally fails.
- Why: Designing for an "elastic" generic user, or for oneself, produces features nobody in particular needs; one interface can fully satisfy only one primary persona (goal-directed design, primary persona).
- Applies to: research and process
- Check by eye: Can you say in one sentence who this screen is for and what they are trying to end up with? Does the layout give that outcome the dominant position?
- Check by tool: none
- Severity when broken: major
- Source: ch 1 "Recognizing User Goals", ch 3 "Modeling Users: Personas and Goals"; high.

### COOPER-02 Represent the user's mental model, not the implementation
- Rule: Labels, structure and flows must follow how the user thinks about the job. The screen fails if the user has to understand storage, record ids, sync, caches, table relations, internal status enums or the order of back-end operations to use it.
- Why: The closer the represented model is to the mental model, the easier the product is to learn and use; interfaces that mirror the code are the default output of engineering and the main cause of confusion.
- Applies to: copy, navigation, flows
- Check by eye: Look for internal nouns (ids, slugs shown as primary labels, "record", "entity", "instance", raw status codes), screens organised one per database table, and steps ordered by system need and not by user thought.
- Check by tool: Scan visible text for UUIDs, snake_case or camelCase tokens, raw enum values, HTTP status codes, stack traces, ISO timestamps shown unformatted.
- Severity when broken: major
- Source: ch 1 "Implementation Models and Mental Models"; high.

### COOPER-03 Never make the user feel stupid
- Rule: No copy, state or flow may blame the user, imply they did something wrong, or leave them unable to tell what happened. "Invalid", "illegal", "failed", "you must", "wrong" aimed at the user fail the rule.
- Why: Not feeling stupid is the near-universal experience goal; people who are told repeatedly they are wrong come to hate the product.
- Applies to: copy, errors
- Check by eye: Read every error, empty state and validation message aloud as if a colleague said it. Is it accusatory, cryptic or alarmed?
- Check by tool: Grep UI strings for blame words (invalid, illegal, forbidden, bad, wrong, failed to, you must, you cannot) and for exclamation marks and all-caps in messages.
- Severity when broken: major
- Source: ch 3 "Understanding Goals" (experience goals); ch 21 "Eliminating Errors, Alerts, and Confirmations"; high.

### COOPER-04 Do not expose Boolean or query logic to ordinary users
- Rule: Filters and searches for non-specialists must not require AND/OR/NOT reasoning or query syntax; offer constructed, sentence-like filters or faceted choices.
- Why: Everyday "and" and "or" mean the reverse of their Boolean sense for many people, so Boolean UIs are an implementation-model leak that produces wrong results silently.
- Applies to: forms, navigation
- Check by eye: Filter builders with AND/OR toggles, nested groups or a query language as the only path.
- Check by tool: Search for controls labelled AND, OR, NOT, or free-text query fields with operator syntax in the placeholder.
- Severity when broken: minor
- Source: ch 1 (mathematical thinking), ch 14 "Rethinking Data Retrieval"; medium.

### COOPER-05 Walk a key path scenario, then validation scenarios
- Rule: A flow review walks the most frequent path first, step by step, as the persona, then the less frequent variants and the edge cases; a design that handles edge cases well and the key path poorly fails. Do not let edge cases shape the main path.
- Why: Scenarios test whether the design serves the goal end to end; designing around edge cases degrades the common case for everyone.
- Applies to: research and process, flows
- Check by eye: Count the steps and decisions on the daily path. Are rare options sitting on that path?
- Check by tool: Script the key path and count clicks, page loads, fields and dialogs between start and goal.
- Severity when broken: major
- Source: ch 4 "Scenarios", ch 5 "Designing the Product: Framework and Refinement"; high.

### Posture and experience levels

### COOPER-06 Identify the posture and judge against it
- Rule: Decide whether the surface is sovereign (used for long stretches, full attention), transient (summoned briefly for one job) or informational/transactional, and fail it if its density, visual volume and control sizes belong to another posture.
- Why: Posture sets the right trade-offs; a sovereign layout on a transient job is overwhelming, and a transient layout on a sovereign job wastes space and hides tools.
- Applies to: layout, visual hierarchy
- Check by eye: An editor or daily dashboard with huge buttons, heavy branding and one function per screen (transient styling on sovereign work); or a quick picker crowded with toolbars and fine print.
- Check by tool: none
- Severity when broken: major
- Source: ch 9 "Platform and Posture"; high.

### COOPER-07 Sovereign surfaces: conservative, dense, content first
- Rule: A long-session surface uses a restrained palette and low-contrast chrome, gives most of the viewport to the user's content, keeps frequently used tools persistently visible, and supports rich input (keyboard shortcuts, direct manipulation) and rich modeless feedback.
- Why: Hours of exposure make loud colour and oversized controls tiring; intermediates in a sovereign app want tools at hand and the work maximised.
- Applies to: layout, colour, visual hierarchy
- Check by eye: Does chrome compete with content for attention? Is the canvas or document the largest area? Are the most used tools one click away without opening a menu?
- Check by tool: Ratio of content-area pixels to viewport; count of saturated colours in chrome; presence of keyboard shortcuts on primary commands.
- Severity when broken: major
- Source: ch 9 "Postures for the Desktop", "Postures for the Web"; high.

### COOPER-08 Transient surfaces: one view, obvious, remembered
- Rule: A briefly used surface (popover, picker, small utility, sign-in) shows a single view with few, large, clearly labelled controls, uses plain instructions in place of terse icons, needs no navigation, and reopens in the state and position the user left it.
- Why: A transient tool is used rarely and briefly, so the user never learns it; it must explain itself at a glance and not make them reconfigure it.
- Applies to: layout, forms
- Check by eye: Tabs, sub-navigation or scrolling inside a small popover; unlabelled icons; a picker that always opens at its default and not at the last selection.
- Check by tool: Count interactive elements and nested navigation inside popovers and dialogs; reopen a transient panel and compare state with the last close.
- Severity when broken: minor
- Source: ch 9 "Postures for the Desktop" (transient posture); high.

### COOPER-09 Optimise for the perpetual intermediate
- Rule: The default layout serves someone who knows the regular path: common functions are prominent and fast, advanced functions exist but are tucked away, and beginner scaffolding can be dismissed permanently. Fail a screen that is either a permanent tutorial or an expert-only cockpit.
- Why: Most users stay intermediate; products tuned to beginners patronise and slow them, and products tuned to experts lose them.
- Applies to: layout, onboarding
- Check by eye: Permanent coach marks, explanatory paragraphs above every form, or wizards for routine work (beginner bias); or unlabelled icon walls and shortcut-only functions (expert bias).
- Check by tool: Check that tips and tours have a dismiss control and that the dismissal persists across reloads.
- Severity when broken: major
- Source: ch 10 "Optimizing for Intermediates"; high.

### COOPER-10 Assume users are intelligent and busy
- Rule: Copy and flows explain briefly and never condescend, never make the user prove they meant it, and never hide capability "to keep it simple" without a way to reach it.
- Why: The right stance toward the user is a smart person with no time, not a slow person who needs protection.
- Applies to: copy, flows
- Check by eye: Cute or chatty filler, repeated reassurance, forced walkthroughs that cannot be skipped, "are you sure" on trivial actions.
- Check by tool: Every tour or onboarding overlay has a skip control reachable on its first step.
- Severity when broken: minor
- Source: ch 10 "Designing for Three Levels of Experience"; high.

### COOPER-11 Place controls by frequency of use
- Rule: What is used many times a session is visible and one action away; what is used occasionally is one level down (menu, panel, "more"); what is used once or rarely is deeper still. Fail a screen that gives equal prominence to daily and yearly functions, or buries a daily one.
- Why: "Design for the probable, provide for the possible": effort should be commensurate with frequency, which keeps the working set at hand and the rest out of the way.
- Applies to: layout, navigation, visual hierarchy
- Check by eye: List the three most frequent actions on the screen and see whether they are the three most prominent controls. Look for rarely used settings occupying prime space.
- Check by tool: Click depth to each command compared with usage analytics where available; count of same-weight primary buttons in one view.
- Severity when broken: major
- Source: ch 10 "Inflecting the Interface"; ch 11 "Harmonious Interactions"; high.

### COOPER-12 Give every command a learnable path and frequent commands a fast path
- Rule: Every function must be discoverable somewhere with a text label (a menu, a labelled list, a command palette), and frequent functions must also have an immediate path (a toolbar control, direct manipulation, a shortcut). A function reachable only by gesture, hover or shortcut fails.
- Why: Text-labelled lists are the teaching route for beginners and forgetful intermediates; immediate and invisible routes serve the practised; a product needs both.
- Applies to: navigation, onboarding, accessibility
- Check by eye: Features found only by right-click, hover, drag, swipe or a keystroke; frequent actions that live only inside a menu.
- Check by tool: For each keyboard shortcut or gesture handler, check a visible labelled control triggers the same command; check shortcuts are shown beside their menu items.
- Severity when broken: major
- Source: ch 16 "Learnability and Help" (command modalities), ch 18 "Menus"; high.

### COOPER-13 Label icon controls and give them tooltips
- Rule: Every icon-only control has a short text tooltip naming the function (and its shortcut if any); controls on transient or rarely seen surfaces carry visible text labels and not icons alone.
- Why: Icons are idioms that must be learned; tooltips are the cheapest bridge from beginner to intermediate and do not burden those who already know.
- Applies to: accessibility, onboarding, copy
- Check by eye: Hover each icon button; is there a name? Are any ambiguous icons unlabelled on a screen used rarely?
- Check by tool: Icon-only buttons without an accessible name, `title` or tooltip association; tooltips that only repeat a visible label.
- Severity when broken: minor
- Source: ch 16 "Learnability and Help", ch 18 "Toolbars, Palettes, and Sidebars"; high.

### COOPER-14 Do not open on a blank slate
- Rule: A new document, project, list or dashboard starts with a sensible default, a template, sample content or a best guess the user can change, not an empty canvas or a questionnaire.
- Why: People find it easier to react and adjust than to specify from nothing; asking up front for decisions they cannot yet judge is interrogation.
- Applies to: onboarding, flows, content
- Check by eye: First-run and empty states: is there a starting point and one obvious next action, or just "No items"? Does creation begin with a long setup form?
- Check by tool: Empty-state containers with no call to action; count of required fields before the first useful result.
- Severity when broken: major
- Source: ch 11 "Harmonious Interactions" (avoid blank slates); ch 16 (galleries and templates); high.

### Considerate and smart behaviour

### COOPER-15 Remember what the user told you
- Rule: Anything the user has entered, chosen or arranged (preferences, last-used values, window and panel state, sort and filter, recent items, their own details) is kept and reused; asking for the same information twice fails.
- Why: "If it is worth asking the user, it is worth the software remembering"; behaviour is highly repetitive, so the last choice is the best predictor of the next.
- Applies to: forms, feedback and state
- Check by eye: Repeat a task twice. Did the second run pre-fill from the first? Do table sort, filters, collapsed panels and the last tab survive a reload and a return visit?
- Check by tool: Reload and compare UI state; check for persisted state (storage, URL parameters, server preferences); detect fields asking for data present in the user's profile.
- Severity when broken: major
- Source: ch 8 "Designing Smart Products" (memory, task coherence); high.

### COOPER-16 Default to the most likely value
- Rule: Every field and option with a statistically likely answer is pre-set to it, preferably the user's own previous choice, with the alternatives still available. Unset required selects and blank fields with an obvious answer fail.
- Why: A good default removes a decision for most users; remembering the previous choice turns preferences into behaviour without a settings screen.
- Applies to: forms
- Check by eye: Country, language, currency, date, quantity, owner, "same as above" fields left empty; a default that is the first alphabetical item and not the likely one.
- Check by tool: Required inputs and selects with no initial value; selects whose first option is a placeholder where locale or history could supply a value.
- Severity when broken: minor
- Source: ch 8 "Designing Smart Products"; ch 14 "Rethinking Data Entry"; high.

### COOPER-17 Offer choices, do not ask questions
- Rule: Options are presented as visible, optional controls in the working surface that the user can act on or ignore; the product does not stop to ask, in a dialog or a mandatory step, something it could default, infer or defer.
- Why: A question demands an answer now and casts the software as interrogator; a choice leaves the user in charge ("do, don't ask").
- Applies to: flows, forms
- Check by eye: Interrupting prompts ("How would you like to...?", "Do you want to...?"), setup wizards before any value is delivered, mandatory choices with an obvious common answer.
- Check by tool: Count modal dialogs and blocking steps on the key path; flag dialogs whose text ends in a question mark.
- Severity when broken: major
- Source: ch 8 "Designing Considerate Products" (don't ask a lot of questions); ch 11; high.

### COOPER-18 Be forthcoming with related information
- Rule: Where the user's action has an obvious adjacent fact (the plan limit they are near, the item is already in use elsewhere, the price effect, what will change on publish), show it in context without being asked.
- Why: A considerate helper volunteers what the person would want to know instead of answering only the literal question.
- Applies to: content, feedback and state
- Check by eye: At each commit point, ask what a helpful colleague would mention. Is it on screen, or only discoverable after the fact?
- Check by tool: none
- Severity when broken: minor
- Source: ch 8 "Designing Considerate Products" (forthcoming, keeps you informed, perceptive); high.

### COOPER-19 Do not burden the user with the software's problems
- Rule: Internal conditions (retries, cache refresh, background sync, recoverable failures, missing optional data) are handled silently or shown modelessly; the product does not announce them in a blocking message or ask the user to fix what it could fix itself.
- Why: A considerate product keeps its troubles to itself and does not seek reassurance or attention for doing its job.
- Applies to: errors, feedback and state
- Check by eye: Messages about sessions, tokens, connections, versions or "something went wrong, try again" where an automatic retry was possible.
- Check by tool: Intercept failed requests and see whether a retry happens before any message; grep strings for technical vocabulary (timeout, token, null, exception, 500).
- Severity when broken: major
- Source: ch 8 (don't burden you with personal problems, take responsibility); high.

### COOPER-20 Fail gracefully and never lose the user's work
- Rule: When something goes wrong (network drop, validation failure, expired session, crash, navigation away), everything the user entered is preserved and restored; a failure that clears a form or discards edits is a blocker.
- Why: Losing work is the most damaging thing software does; a considerate product protects the user's effort above its own tidiness.
- Applies to: errors, forms, feedback and state
- Check by eye: Submit a long form with one bad field, go offline mid-edit, let the session expire, press Back: is the input still there?
- Check by tool: Automate submit-with-error and reload-mid-edit and diff field values before and after; simulate offline and 401 responses.
- Severity when broken: blocker
- Source: ch 8 (fail gracefully); ch 14 "Rethinking Data Storage"; high.

### COOPER-21 Let the user bend the rules and finish later
- Rule: Flows accept incomplete, out-of-order or provisional data and let the user continue, with the gaps flagged for later; a hard stop is justified only where proceeding would cause real harm. Do not force fields to be filled to satisfy an arbitrary notion of completeness.
- Why: Real work is fudgeable: people park things, fill in later and make exceptions; software that enforces rigid sequences forces workarounds and fake data.
- Applies to: forms, flows
- Check by eye: Can a draft be saved with required fields empty? Can steps be done in another order? Are "required" marks on fields the business does not actually need now?
- Check by tool: Ratio of required to total fields; attempt to save a partially filled form and see whether a draft is kept.
- Severity when broken: major
- Source: ch 8 (know when to bend the rules); ch 12 "Other Common Excise Traps"; high.

### COOPER-22 Use waiting time to work ahead
- Rule: While the user reads or thinks, the product prepares what they will likely need next (preload the next step, pre-validate, pre-compute previews), so the likely next action responds at once.
- Why: The machine is idle almost all the time; a smart product spends those cycles on the user's probable next move.
- Applies to: feedback and state
- Check by eye: Is the obvious next screen slow on first open and fast on second?
- Check by tool: Measure time to interactive of the most probable next step; look for prefetch of next-route data and assets.
- Severity when broken: minor
- Source: ch 8 "Designing Smart Products"; high.

### Excise

### COOPER-23 Minimise navigation; keep the work in one place
- Rule: A task that affects what is on screen is completed on that screen. Fail a flow that sends the user to another page, tab or window to perform a function on the thing they are looking at, or that needs them to hold information in their head between screens.
- Why: Navigation is pure excise: it produces nothing toward the goal, and each jump costs reorientation.
- Applies to: navigation, flows
- Check by eye: Count page or view changes on the key path. Is any step "go to Settings, change X, come back"? Does the user copy a value from one screen to type into another?
- Check by tool: Count route changes and full page loads on the scripted key path; flag paths where the same value is displayed on one route and typed on another.
- Severity when broken: major
- Source: ch 12 "Types of Excise", "Eliminating Excise"; high.

### COOPER-24 Keep hierarchies shallow and give signposts
- Rule: Navigation structure is broad and shallow, with persistent, unchanging landmarks (global navigation, a stable toolbar, the object's name and location always visible) and an overview where the space is large. Deep nesting that the user must memorise fails.
- Why: People store things in at most a couple of levels in everyday life and lose their place in deep trees; fixed signposts let them orient without thought.
- Applies to: navigation
- Check by eye: More than about two or three levels to reach routine items; navigation that changes position or content between sections; no indication of where you are.
- Check by tool: Maximum depth of navigation trees and URL paths; presence of a current-location marker (`aria-current`) and consistent nav landmarks across routes.
- Severity when broken: major
- Source: ch 12 "Eliminating Excise" (reduce places to go, signposts, overviews, avoid hierarchies); high for the idea, medium for the level count.

### COOPER-25 Do not make users manage panes, windows or layout to do the job
- Rule: The default layout shows what the task needs without the user having to resize, scroll two nested areas, open and close panels or rearrange anything; adjacent panes are preferred to overlapping or stacked ones.
- Why: Arranging the workspace is excise; information needed together should be visible together.
- Applies to: layout
- Check by eye: Nested scrollbars, panels that cover the object being edited, content cut off at common viewport sizes, a drawer that must be closed to see the result of a change made in it.
- Check by tool: Detect nested scroll containers; check overlap of open panels with the edited target; test at common viewport widths for clipped primary content.
- Severity when broken: major
- Source: ch 12 "Types of Excise", "Other Common Excise Traps"; ch 18 "Windows on the Desktop"; high.

### COOPER-26 Remove visual and stylistic excise
- Rule: Every visual element either carries information, shows structure or signals behaviour; decoration that the eye must decode or ignore (heavy borders, boxes inside boxes, gratuitous gradients, ornamental icons, competing emphasis) fails. Test: remove an element; if nothing is lost, it stays out.
- Why: Visual noise taxes perception on every glance and hides hierarchy; simplify until the design breaks, then restore the last thing removed.
- Applies to: visual hierarchy, layout
- Check by eye: Squint at the screen: do the important things still stand out, or does everything dissolve into equal clutter? Count the rules, borders and background tones.
- Check by tool: Count distinct border styles, background colours and nesting depth of bordered containers per view; count distinct font sizes and weights.
- Severity when broken: minor
- Source: ch 12 "Types of Excise" (stylistic excise); ch 17 "Visual Interface Design Principles"; high.

### COOPER-27 Do not imitate physical objects at the cost of function
- Rule: A control or layout copied from a real-world device (page-flip, dial, calendar leaf, physical switch panel) is acceptable only if it is at least as efficient as the plain idiom; any mechanical limitation carried over from the original fails.
- Why: Metaphors bring the constraints of the old medium with them and do not scale; idioms are learned as quickly and are free to do what the screen does best.
- Applies to: layout, other
- Check by eye: Skeuomorphic controls that need more steps than a text field or list would; a concept stretched to fit a metaphor (trash, folder, desk) that no longer matches behaviour.
- Check by tool: none
- Severity when broken: minor
- Source: ch 13 "Metaphors, Idioms, and Affordances"; ch 12 (skeuomorphic excise); high.

### COOPER-28 Separate configuration from command
- Rule: Doing the common thing takes one action with remembered settings; changing how it is done is a separate, optional path. Fail a command that always opens its options first (print, export, share, publish opening a settings dialog every time).
- Why: Most invocations want the same result as last time; forcing configuration on every use taxes the frequent case for the rare one.
- Applies to: flows
- Check by eye: Does the primary button do the thing, or open a form about the thing? Is there a quick path beside the "with options" path?
- Check by tool: Count interactions between pressing a primary command and its effect.
- Severity when broken: minor
- Source: ch 11 "Harmonious Interactions" (differentiate command and configuration); high.

### Feedback, flow and state

### COOPER-29 Show state and results modelessly, in place
- Rule: Status, validity, progress, selection and the result of an action appear in the main surface, next to what they describe, without requiring dismissal. A blocking dialog or a full-page interstitial used only to convey status fails.
- Why: Rich modeless feedback informs without stopping the proceedings, so the user stays in flow and can still glance at it when they choose.
- Applies to: feedback and state
- Check by eye: After each action, is the outcome visible where the user was looking? Are save state, sync state, publish state and counts always on screen in a quiet form?
- Check by tool: After triggering actions, detect whether a `dialog` or `role="alertdialog"` opens versus an inline status region (`role="status"`, `aria-live`) updating.
- Severity when broken: major
- Source: ch 15 "Using Rich Modeless Feedback"; ch 11; high.

### COOPER-30 Do not use dialogs or alerts to report normalcy
- Rule: Success that the user can already see needs no announcement, and no confirmation of success may require a click. "Saved successfully. OK" fails; a quiet inline or transient indication passes.
- Why: Reporting that things went as expected interrupts for no information, and trains users to dismiss messages unread.
- Applies to: feedback and state
- Check by eye: Any modal or must-dismiss banner whose content is that the requested thing happened.
- Check by tool: Detect dialogs whose only action is OK/Close and whose text contains success vocabulary; toasts that do not auto-dismiss for success.
- Severity when broken: major
- Source: ch 11 "Harmonious Interactions" (avoid unnecessary reporting); ch 21 (alerts); high.

### COOPER-31 Reflect object and application status on the object itself
- Rule: An item's condition (draft, published, changed since publish, shared, locked, processing, failed, selected) is visible on the item wherever it appears, through shape, badge, colour plus text, or icon, not only on a detail page or after an action is refused.
- Why: The user should be able to see the state of things at a glance and decide, instead of finding out by trying.
- Applies to: feedback and state, visual hierarchy
- Check by eye: In lists and cards, can you tell which items are live, in error or unsaved without opening them? Is state shown by more than colour?
- Check by tool: List rows expose a status element with text or accessible name; status conveyed by colour alone (no text or icon).
- Severity when broken: major
- Source: ch 11 "Harmonious Interactions" (reflect object and application status); ch 17; high.

### COOPER-32 Respond within the latency thresholds
- Rule: Feedback to direct input appears within about 0.1 s; up to about 1 s no special indicator is needed but the user notices; beyond about 1 s show that work is in progress; beyond about 10 s show determinate progress with remaining time or steps, allow cancel, and let the user do something else. Never freeze the interface for a long operation.
- Why: These are the human perception limits for "instant", "uninterrupted thought" and "attention held"; unexplained delay reads as breakage.
- Applies to: feedback and state
- Check by eye: Click things and count. Is there any moment where nothing visibly happens? Do long jobs lock the whole screen?
- Check by tool: Measure input-to-next-paint and time to result per action; assert a progress indicator exists for operations over 1 s and a cancel control for those over 10 s; assert the main thread is not blocked.
- Severity when broken: major
- Source: ch 11 "Harmonious Interactions" (optimize for responsiveness, accommodate latency); high for the rule, medium for exact figures as the book states them.

### COOPER-33 Put long-running progress in the main surface, with the four facts
- Rule: A lengthy process shows, without a blocking modal where avoidable: that it is under way, that it is proceeding normally, how much remains, and how to cancel it.
- Why: Without these the user cannot tell working from hung, cannot plan, and has no exit.
- Applies to: feedback and state
- Check by eye: Indeterminate spinners on jobs of known length; progress bars with no cancel; a modal that traps the user for the duration.
- Check by tool: `progressbar` elements with `aria-valuenow` for measurable jobs; presence of a cancel control; whether the rest of the UI stays interactive.
- Severity when broken: minor
- Source: ch 21 "Dialogs" (process dialogs); high.

### COOPER-34 Keep motion short, purposeful and interruptible
- Rule: Animation is used to explain a change of state or location (where something came from or went, what is connected to what), is brief enough not to delay the next action, and does not replay as decoration on routine interactions.
- Why: Transitions preserve context and orient the user; animation the user must wait through becomes excise by the second viewing.
- Applies to: feedback and state, other
- Check by eye: Does each animation answer "what just changed"? Would you be annoyed by it on the fiftieth repetition? Can you act before it finishes?
- Check by tool: Read `transition-duration` and `animation-duration`; flag routine UI transitions much above a few hundred milliseconds and any that block input; check `prefers-reduced-motion` is honoured.
- Severity when broken: minor
- Source: ch 11 "Motion, Timing, and Transitions"; medium (no precise duration figure is asserted here from the book).

### COOPER-35 Signal pliancy: what can be acted on must look and react like it
- Rule: Every interactive element is recognisable as interactive at rest (static hinting), reacts on hover or focus (dynamic hinting), and uses an appropriate cursor; nothing non-interactive borrows those cues. Elements that behave differently look different.
- Why: Affordance is the user's only evidence of what is possible; false or missing cues make people hunt or miss features.
- Applies to: visual hierarchy, accessibility
- Check by eye: Flat text that turns out to be clickable; cards where only a small part is live; decorative elements styled like buttons or links; draggable things with no handle or hover change.
- Check by tool: Elements with click handlers lacking a button or link role, `cursor: pointer`, and `:hover`/`:focus-visible` style changes; non-interactive elements with pointer cursor or link colour.
- Severity when broken: major
- Source: ch 13 "Manual Affordances", "Direct Manipulation and Pliancy"; ch 17; high.

### COOPER-36 Give continuous feedback during direct manipulation
- Rule: While dragging, resizing or reordering, the dragged thing is visibly identified, valid drop targets indicate they will accept it, the view auto-scrolls at the edges, a small movement threshold prevents accidental drags, and the gesture can be cancelled (Escape) and undone.
- Why: Direct manipulation only works when the user can see what will happen before they let go.
- Applies to: feedback and state
- Check by eye: Start a drag and pause over targets: is the landing position unambiguous? Drag to the edge of a long list: does it scroll? Press Escape mid-drag.
- Check by tool: Simulate pointer drag of 1 to 2 px and confirm no drag starts; check drop-target class or attribute changes on dragover; check Escape cancels; check a keyboard alternative exists for reordering.
- Severity when broken: major
- Source: ch 18 "Pointing, Selection, and Direct Manipulation"; high for the behaviours, medium for the threshold size (about three pixels as I recall).

### Preventing errors: data entry

### COOPER-37 Make errors impossible with bounded controls
- Rule: Where the set of valid values is known and limited, use a control that cannot produce an invalid one (select, radio group, slider, stepper, date picker, toggle), and reserve free text for genuinely unbounded input.
- Why: The best error message is none; a bounded control removes the possibility instead of policing it.
- Applies to: forms
- Check by eye: Text fields for things with a fixed set (state, unit, status, quantity within a range) accompanied by format rules in help text.
- Check by tool: Text inputs with `pattern`, enumerated server-side validation or a small set of accepted values; number inputs without `min`/`max`/`step`.
- Severity when broken: minor
- Source: ch 14 "Rethinking Data Entry"; ch 21 "Controls" (bounded and unbounded entry); high.

### COOPER-38 Audit, don't edit: accept input now, flag problems modelessly
- Rule: The product accepts what the user types, in any reasonable format, normalises it itself, and marks doubtful or missing values inline for later attention; it does not refuse the keystroke, clear the field, or halt the flow with a validation dialog.
- Why: Stopping data entry to demand correction treats the user as a data source for the database; the software should be immune to imperfect data, not insist on it.
- Applies to: forms, errors
- Check by eye: Type a phone number, date, price or URL in several common formats; are they accepted? On an invalid value, is the message beside the field, calm, and is the rest of the form still usable?
- Check by tool: Submit variant formats (spaces, dashes, case, leading/trailing whitespace, missing protocol) and check acceptance; validation errors render adjacent to the field with `aria-describedby`/`aria-invalid` and not in an alert or dialog; value is preserved after error.
- Severity when broken: major
- Source: ch 14 "Rethinking Data Entry" (data integrity versus data immunity); high.

### COOPER-39 Show validity as the user goes, and say what is valid
- Rule: A field with constraints states them before entry (range, unit, format example) and shows its valid or doubtful state as the user works, without flagging an error before they have had a chance to finish.
- Why: Telling people the rules only after they break them manufactures errors; modeless hints let them self-correct.
- Applies to: forms
- Check by eye: Constraints discoverable only by failing; units missing beside numeric fields; red error on first keystroke or on focus.
- Check by tool: Constrained inputs lacking a visible hint element; error state present before blur or submit; numeric inputs with no unit text adjacent.
- Severity when broken: minor
- Source: ch 21 "Controls" (entry controls, validation); ch 15; high.

### COOPER-40 Save automatically; do not make the user manage persistence
- Rule: Work is kept continuously without an explicit save step, with the saved state shown modelessly, and with versions or history available in place of "discard changes?" prompts. A "you have unsaved changes" dialog is a sign the rule is broken.
- Why: The split between a working copy and a stored copy is an implementation detail; in the user's mental model there is one document and it is theirs.
- Applies to: feedback and state, flows
- Check by eye: Is there a Save button whose omission loses work? Does closing or navigating ask about unsaved changes? Is there a visible "saved" indicator and a way back to an earlier version?
- Check by tool: Edit, then reload without saving and compare content; detect `beforeunload` prompts; check for a visible save-state indicator.
- Severity when broken: major
- Source: ch 14 "Rethinking Data Storage"; high. See "Dated or contested" for the publish exception.

### Undo, confirmations, errors and dialogs

### COOPER-41 Make actions reversible
- Rule: Every action that changes or removes the user's data can be undone, at minimum through a single undo offered at the point of action, and preferably through multi-level undo and redo or a version history. An action with no way back is allowed only where reversal is genuinely impossible.
- Why: Undo lets people explore without fear and treats slips as normal; it is the precondition for removing confirmations.
- Applies to: feedback and state, flows
- Check by eye: Delete, move, bulk-edit, replace, apply a template: is there an Undo affordance or a trash or history to restore from? Does Ctrl/Cmd+Z work in editing surfaces?
- Check by tool: Trigger destructive actions and look for an undo control or restore endpoint; send the undo shortcut and diff state; check soft-delete versus hard-delete.
- Severity when broken: blocker for data loss with no recovery; otherwise major
- Source: ch 15 "Undo, Redo, and Reversible Histories"; high.

### COOPER-42 Replace routine confirmations with do-then-undo
- Rule: The product carries out a clear command at once and offers undo; it does not ask "Are you sure?" for actions that are reversible or frequent. A confirmation is acceptable only for a rare action that truly cannot be reversed, and then it must say specifically what will be lost.
- Why: A confirmation that appears routinely is answered by reflex and so protects nothing, while taxing every legitimate use ("a dialog cannot be both routine and effective").
- Applies to: flows, errors
- Check by eye: List every confirmation dialog. For each: is the action reversible? How often is it triggered? Does the text name the object and consequence, or is it generic?
- Check by tool: Enumerate `alertdialog`/confirm prompts on destructive commands; flag generic copy ("Are you sure?") and confirmations on actions that have an undo or restore.
- Severity when broken: major
- Source: ch 21 "Eliminating Errors, Alerts, and Confirmations"; ch 11 ("ask forgiveness, not permission"); high.

### COOPER-43 Hide the ejector seat levers
- Rule: Controls with drastic, hard-to-reverse or disorienting effects (delete account, reset, unpublish all, change plan, bulk overwrite) are physically and visually separated from routine controls and are not placed where a habitual click lands.
- Why: Frequently used and dangerous controls side by side guarantee slips; distance and distinct appearance prevent the accident without a prompt.
- Applies to: layout, visual hierarchy
- Check by eye: A destructive button adjacent to, the same size as, or in the usual position of Save or Next; destructive items in the middle of a routine menu.
- Check by tool: Measure distance and style difference between destructive and primary controls; destructive item order within menus (should be last and separated).
- Severity when broken: major
- Source: ch 11 "Harmonious Interactions" (hide the ejector seat levers); ch 8 (common sense); high.

### COOPER-44 Treat every error message as a design failure to eliminate first
- Rule: For each error the product can show, ask whether the condition could be prevented (bounded control, default, disabled state with reason), absorbed (retry, accept and flag) or resolved by the software. Only what survives may be shown, and it must be shown inline and without blocking where possible.
- Why: Error dialogs stop the proceedings to report the software's failure to cope, and the user reads them as an accusation.
- Applies to: errors
- Check by eye: Provoke the common errors. Could the UI have stopped you earlier, or just handled it? Is the message a modal?
- Check by tool: Inventory error strings and their triggers; classify blocking versus inline; flag errors triggered by formats the system could normalise.
- Severity when broken: major
- Source: ch 21 "Eliminating Errors, Alerts, and Confirmations"; high.

### COOPER-45 An unavoidable error message is polite, specific and offers a way forward
- Rule: The message says in plain language what happened and its scope, what the product has already done about it, what was and was not lost, and what the user can do next, with the action available in the message. It takes responsibility and never blames; it shows no codes or jargon as the main text.
- Why: At the moment of failure the user needs orientation and options, and the software, not the person, is the party that failed to cope.
- Applies to: errors, copy
- Check by eye: Does each error answer: what, how bad, what now? Is the only button "OK"? Is there a code with no explanation?
- Check by tool: Error containers with no actionable control; strings matching generic patterns ("An error occurred", "Something went wrong", "Error 4xx/5xx"); very short error strings.
- Severity when broken: major
- Source: ch 21 "Eliminating Errors, Alerts, and Confirmations" (polite, illuminating, helpful); high.

### COOPER-46 Keep primary work out of dialogs
- Rule: The main, frequent interaction happens in the main surface. A dialog is used only for something outside the main flow, or to gather the properties of one object or the settings of one function. Fail a product where the daily task is done in a modal, or where dialogs open further dialogs.
- Why: A dialog is another room: it hides the context, blocks everything else and costs a trip there and back.
- Applies to: layout, flows
- Check by eye: Is the core create or edit loop a modal over the list? Are there stacked modals? Does a modal hide the thing it changes?
- Check by tool: Count dialogs opened on the key path; detect more than one open `dialog` at a time; measure the share of key-path interactions occurring inside modal containers.
- Severity when broken: major
- Source: ch 21 "Dialogs"; ch 12 (modal excise); high.

### COOPER-47 Dialogs are titled, scoped and terminated consistently
- Rule: A dialog's title names the function (a verb phrase) or the object whose properties it shows; its buttons are specific verbs for what will happen, keep the same labels and positions throughout the product and never change caption mid-use; modal and modeless panels look different; tabs are a single row.
- Why: The user must know which room they are in, what leaving by each door does, and whether the rest of the app is still live.
- Applies to: copy, layout
- Check by eye: Untitled or generically titled dialogs; "OK/Cancel" or "Yes/No" where a verb would say the outcome; a button that turns from Cancel to Close; primary and cancel swapping sides between dialogs; multi-row tabs.
- Check by tool: Dialogs lacking `aria-labelledby`; button text in a generic set (OK, Yes, No, Submit); order of primary and cancel buttons compared across all dialogs.
- Severity when broken: minor
- Source: ch 21 "Dialogs"; high for titles and terminating commands, medium for the verb-button preference (it follows from the book's argument more than from one stated principle).

### COOPER-48 Disable what does not apply, do not let the user fail, and say why
- Rule: A command that cannot work in the current state is shown disabled (not hidden if it normally lives there, so the layout stays stable), and the reason is discoverable; the product never lets the user invoke it and then reports an error.
- Why: Preventing an impossible action is modeless feedback; an error after the click is a trap the software set.
- Applies to: feedback and state, navigation
- Check by eye: Buttons that are always enabled and answer with "You can't do that"; menus that reshuffle as items appear and disappear; disabled controls with no hint of what would enable them.
- Check by tool: Click each enabled command in a state where it must fail and see whether an error results; disabled controls without a tooltip or described-by text.
- Severity when broken: minor
- Source: ch 18 "Menus", "Toolbars"; ch 12 "Other Common Excise Traps"; high for disabling, medium for "say why" (the book stresses the former).

### COOPER-49 Avoid flip-flop controls whose label could be state or action
- Rule: A toggle must make its current state unambiguous. A single button whose caption alternates (Play/Pause as text, "Public"/"Private", "Follow"/"Following") fails if a reader cannot tell whether the caption describes what is, or what clicking will do.
- Why: A control cannot serve as both state indicator and command label with one piece of text; users guess wrong half the time.
- Applies to: forms, copy
- Check by eye: For each toggle, ask a cold reader "is it on right now?". Prefer a switch, checkbox or pressed-state button with a stable label.
- Check by tool: Buttons whose text changes on click without `aria-pressed`, `role="switch"` or `aria-checked`.
- Severity when broken: minor
- Source: ch 21 "Controls"; high.

### COOPER-50 Offer preview and comparison for consequential choices
- Rule: Where a choice changes appearance or outcome in a way the user cannot predict from its name (theme, template, layout, filter, bulk change), show the result before commitment, ideally live on the real content, with the previous state one step away.
- Why: Showing the result lets the user decide by recognition, and makes a decision dialog unnecessary.
- Applies to: feedback and state, flows
- Check by eye: Option lists described only by name; an Apply button required to see the effect; no way to compare before and after.
- Check by tool: none
- Severity when broken: minor
- Source: ch 15 "What If: Compare and Preview"; high.

### Visual interface design and consistency

### COOPER-51 Make the visual hierarchy match the importance and the reading path
- Rule: The most important element for the persona's goal is the most prominent; related things are grouped and aligned on a grid; there is one clear path through the screen; elements of equal rank look equal. The squint test must still reveal the hierarchy.
- Why: Users take in structure before content; contrast, position, size and alignment are the cues that tell them where to look and what belongs together.
- Applies to: visual hierarchy, layout
- Check by eye: Squint or blur. What stands out first, second, third, and is that the right order? Are edges aligned? Are there several competing focal points?
- Check by tool: Count of distinct left edges and font sizes in a view; number of elements using the primary button style; blurred-screenshot saliency comparison against the declared primary action.
- Severity when broken: major
- Source: ch 17 "Visual Interface Design Principles"; high.

### COOPER-52 Never rely on colour alone, and use colour sparingly and consistently
- Rule: Any meaning carried by colour is also carried by text, shape, icon or position; the same colour means the same thing everywhere; the palette of meaningful hues is small.
- Why: Colour perception varies between people and contexts, and many simultaneous hues stop being distinguishable or memorable.
- Applies to: colour, accessibility
- Check by eye: View in greyscale: is any status or required-field cue lost? Is red used for both errors and branding?
- Check by tool: Status elements differing only in colour (same text, no icon); count of distinct hues used for semantic states; contrast ratios of text.
- Severity when broken: major
- Source: ch 17 "The Elements of Visual Interface Design"; ch 16 "Accessibility"; high.

### COOPER-53 Keep text legible, short and in the user's vocabulary
- Rule: Interface text uses high contrast, an adequate size, few typefaces and sizes, no long passages in capitals, and the fewest words that are still unambiguous; terms are the user's and are used consistently for the same thing.
- Why: People recognise words by shape and do not read interfaces closely; verbosity and inconsistency hide the one word that matters.
- Applies to: typography, copy
- Check by eye: Paragraphs where a label would do; two names for one thing; capitalised sentences; grey-on-grey secondary text.
- Check by tool: Contrast ratios; count of font families, sizes and weights; `text-transform: uppercase` on strings longer than a few words; glossary check for synonyms of the same object across routes.
- Severity when broken: minor
- Source: ch 17 "Visual Interface Design Principles"; high.

### COOPER-54 Follow standards and stay internally consistent
- Rule: The product uses platform and web conventions and its own established patterns for the same kind of interaction everywhere; a departure is justified only by a demonstrably better result for the persona, not by novelty. The same control type, position and wording is used for the same function across screens.
- Why: An idiom is learned once; each inconsistency forces relearning, and a standard carries knowledge the user already has. Consistency is not rigidity: a clearly superior alternative may replace a weak convention.
- Applies to: navigation, layout, copy
- Check by eye: Compare three screens: is the primary action in the same place, with the same label style? Are similar lists filtered, sorted and bulk-edited the same way? Do custom controls replace standard ones for no gain?
- Check by tool: Compare position and label of primary and cancel actions across routes; detect custom widgets reimplementing native controls without the matching ARIA role and keyboard behaviour.
- Severity when broken: major
- Source: ch 17 "Consistency and Standards"; ch 13 "Building Idioms"; high.

### COOPER-55 Present data so it can be compared, with text and numbers integrated
- Rule: Quantities are shown as quantities (not reduced to vague words or colour only) with their units and context; things to be compared sit side by side in the same view; labels sit on or beside the data and not in a distant legend.
- Why: Understanding comes from comparison and from seeing cause beside effect; splitting data across screens or stripping the numbers defeats it.
- Applies to: content, visual hierarchy
- Check by eye: Dashboards where two related figures need a page change to compare; "High/Low" with no number; charts with detached legends; totals without a reference period.
- Check by tool: Numeric values rendered without unit or period text nearby; charts lacking accessible data labels.
- Severity when broken: minor
- Source: ch 17 "Visual Information Design Principles" (after Tufte); medium.

### Web, accessibility and customisation

### COOPER-56 On the web, distinguish navigation from action
- Rule: Links take the user somewhere; buttons do something. A link that performs a state-changing action, or a button used only to navigate, fails unless the visual and semantic form still matches what it does.
- Why: The link and button idioms carry different expectations about reversibility and consequence; mixing them breaks the user's prediction.
- Applies to: navigation, accessibility
- Check by eye: Text links such as "Delete" or "Publish" in running text; big buttons that only go to another page inside a form.
- Check by tool: `a` elements without `href` or with click handlers that mutate state; `button` elements whose handler only changes route.
- Severity when broken: minor
- Source: ch 21 "Controls" (imperative controls, hyperlinks); ch 20 "Designing for the Web"; medium.

### COOPER-57 Keep the user's place and the page's landmarks during long or loading content
- Rule: Lists that load more content keep the scroll position on return, do not make the footer or following content unreachable, and keep global navigation and the current context available without scrolling back to the top.
- Why: Losing one's place is navigational excise; persistent signposts are what make page-based interaction navigable.
- Applies to: navigation, layout
- Check by eye: Open an item from a long list and go Back: are you where you were? Can the footer be reached under infinite scroll? Is the header or section context available mid-page?
- Check by tool: Record scroll offset, navigate away and back, compare; detect infinite scroll with a footer below it.
- Severity when broken: minor
- Source: ch 20 "Page-Based Interactions"; medium to low on the specifics (the web chapter is from memory).

### COOPER-58 Meet the book's accessibility baseline
- Rule: The interface works by keyboard using standard conventions, respects the user's system settings (font size, contrast, motion, colour scheme), gives text equivalents for visual elements, never conveys something by sound or vision alone, avoids flashing and unrequested movement, uses plain brief language, does not impose time limits the user cannot extend, and keeps layout and flow consistent.
- Why: Designing for people with disabilities is designing a secondary persona whose needs improve the product for everyone, and it is where overridden settings and custom widgets fail first.
- Applies to: accessibility
- Check by eye: Tab through the key path; zoom to 200%; look for auto-playing motion, timeouts and image-only buttons.
- Check by tool: Automated accessibility audit (names, roles, contrast, focus order); `prefers-reduced-motion` and `prefers-color-scheme` handling; fixed pixel font sizes that ignore the user's setting; session timeouts without warning.
- Severity when broken: blocker for keyboard traps and unreachable key-path actions; otherwise major
- Source: ch 16 "Accessibility"; high for the list of concerns, medium for completeness.

### COOPER-59 Offer personalisation, guard configuration
- Rule: Users may adjust comfort and decoration, and the product remembers their arrangement; moving, hiding or removing persistent navigation and core tools is not possible by accident and is always recoverable by a visible reset. Settings exist for real preferences, not to defer design decisions to the user.
- Why: Persistent objects are the landmarks intermediates navigate by; accidental reconfiguration destroys them, and a preference pushed onto every user is a design decision avoided.
- Applies to: navigation, other
- Check by eye: Can a stray drag remove a toolbar or panel? Is there a "reset layout"? Is the settings screen a long list of choices most users should never need?
- Check by tool: Count settings on preference screens; test that rearranged panels can be restored through a visible control.
- Severity when broken: minor
- Source: ch 16 "Customizability"; high.

### COOPER-60 Help and onboarding serve the move from beginner to intermediate, then get out of the way
- Rule: First-run guidance is short, about the product's concept and scope and not its every control, is skippable and dismissible for good, and can be recalled; reference help is searchable and written for someone who knows the basics and has forgotten a detail.
- Why: Beginners need a mental model, not a manual; the scaffolding that helps them becomes an obstacle the moment they are intermediate, which is where they stay.
- Applies to: onboarding
- Check by eye: Tour longer than a handful of steps; tour that repeats every visit; no way to reopen it; help that only explains what each field is called.
- Check by tool: Tour step count; persistence of dismissal across sessions; presence of a help entry point and search.
- Severity when broken: minor
- Source: ch 10 "Designing for Three Levels of Experience"; ch 16 "Learnability and Help"; high.

## Review questions

1. Who exactly is this screen for, and what end state are they after? Does the layout make that end state the easiest thing to reach?
2. Where does the interface show how the system is built instead of how the person thinks about the job?
3. Is this a sovereign, transient or informational surface, and do its density, colour and control size fit that?
4. Would someone who uses this weekly (not a first-timer, not a power user) find the things they use at hand and the rest out of the way?
5. Which interactions here are excise: navigation, arranging panels, re-entering, confirming, dismissing? Can each be removed or made cheaper?
6. What does the product ask the user that it could have remembered, defaulted, inferred or postponed?
7. What did the user tell it last time that it has forgotten?
8. After each action, can the user see what happened without a dialog and without going to look?
9. Which messages report that things went normally? Which stop the user and require a click?
10. For every confirmation: is the action reversible, is the prompt routine, and would undo serve better?
11. For every error message: could the condition have been made impossible, absorbed or fixed by the software? If it had to be shown, does it say what happened, what was kept and what to do next, without blame?
12. If the network drops, the session expires or validation fails, is the user's work still there?
13. Can the user leave something incomplete and return to it, or does the flow insist on completeness now?
14. Are the dangerous controls kept away from the routine ones?
15. Does every interactive thing look interactive, and does nothing else?
16. Is every function findable through a visible labelled route, and is every frequent function also fast?
17. Does anything take more than a second without showing it is working, or more than ten without progress and a cancel?
18. Does the daily task happen in the main surface, or in a modal?
19. Is the same thing done the same way, with the same words and position, across screens?
20. Would a considerate, competent human assistant behave the way this screen behaves?

## Anti-patterns

- **Implementation-model interface**: screens, labels and steps mirror the database, the API or the file system.
- **The elastic user**: designing for "the user" in general, who stretches to justify any feature.
- **Self-referential design**: the team designs for its own skills and mental model.
- **Edge-case-driven design**: rare cases given the same weight as the daily path.
- **Stopping the proceedings with idiocy**: a blocking message for something trivial, normal or the software's own problem.
- **Reporting normalcy**: "Operation completed successfully. OK".
- **Routine confirmation**: "Are you sure?" on frequent or reversible actions, dismissed by reflex.
- **Blame-the-user error**: "Invalid entry" with an OK button.
- **Interrogation**: wizards and prompts asking what could be defaulted or remembered.
- **Software amnesia**: forgetting preferences, last-used values, window state and what the user just typed.
- **Blank slate**: an empty canvas or empty list with no starting point.
- **Navigational excise**: jumping between pages, tabs and panes to finish one job.
- **Modal excise**: the main work trapped in dialogs; dialogs spawning dialogs.
- **Stylistic excise / visual noise**: decoration that must be decoded or ignored.
- **Training wheels left on**: beginner scaffolding that intermediates cannot remove.
- **Expert-only cockpit**: unlabelled icons and shortcuts with no learnable route.
- **Ejector seat lever beside the radio dial**: destructive control next to a routine one.
- **Flip-flop button**: a caption that might be the state or the action.
- **Data-integrity bullying**: rejecting input and halting the flow to protect the database.
- **Arbitrary completeness**: required fields that the task does not need now.
- **Metaphor straitjacket**: behaviour bent to fit a real-world analogy.
- **Unsaved-changes dialog**: making the user manage the copy in memory versus the copy on disk.
- **Burdening the user with personal problems**: surfacing tokens, timeouts, sync and internal status.
- **Uncommunicated latency**: a frozen interface or a spinner with no progress and no cancel.
- **Hidden pliancy**: clickable things that look inert, inert things that look clickable.
- **Gratuitous inconsistency**: breaking a standard or the product's own pattern for novelty.

## Dated or contested

- **"Eliminate all confirmations."** The book's position is strong and argued from desktop software with full undo. On the web, some actions are irreversible by nature (sending email, charging a card, publishing to a live site, deleting an account, actions affecting other people). Other sources, and WCAG 3.3.4 for legal, financial and data-deletion submissions, accept a confirmation or review step there. Use instead: undo by default; for the rare, irreversible, high-impact action, a specific confirmation that names the object and the consequence, optionally with typed confirmation; never a generic "Are you sure?".
- **"Eliminate all error messages."** Some errors originate outside the product (payment declined, domain already taken, network down). Keep the book's order of preference (prevent, absorb, then report inline and helpfully) without pretending the last step can reach zero.
- **Auto-save and no explicit save.** Now standard, but products with a draft-then-publish model still need an explicit, deliberate publish step, and collaborative editing adds conflict states the book barely treats. Auto-save the draft; keep publish explicit and reversible.
- **The share of intermediates.** The bell curve of beginners, intermediates and experts is asserted from experience, not measured; summaries that cite a figure such as 80% are not quoting data. Treat it as a strong heuristic and check it against real usage for products that are used once or rarely (checkout, onboarding, a marketing page), where nearly everyone is a beginner and transient-posture rules apply.
- **Hover-dependent guidance.** Tooltips, cursor hinting and dynamic hover hinting assume a mouse. On touch they do not exist, and on desktop they are not keyboard or screen-reader accessible unless built for it. Pair them with visible labels, focus-triggered tooltips and accessible names.
- **Menus as the teaching vector.** Web apps have no menu bar. The equivalent today is a labelled command palette, labelled overflow menus and searchable settings; the principle (every command has a labelled, browsable route) stands.
- **Desktop chapter detail.** Window management, MDI, title bars, status bars, right-click conventions, cursor hot-spots and the daemon posture are desktop-era specifics; apply the underlying ideas (pane adjacency, mode visibility, selection feedback) and skip the rest.
- **Mobile chapter detail.** It reflects the phone and tablet idioms of about 2013 to 2014 (the iOS 7 era); gesture navigation, bottom sheets and current platform guidelines have moved on. Use the current platform guidance for touch target sizes and navigation patterns.
- **Web chapter.** Thin and predates the dominance of single-page apps, design systems and current performance metrics. Its split into informational sites, transactional sites and web apps is still useful; its specifics should give way to current sources.
- **Accessibility section.** A reasonable list of concerns, but it predates WCAG 2.1 and 2.2 and has no measurable criteria. Use WCAG for pass or fail thresholds (contrast, target size, focus visibility, reflow).
- **Audible feedback.** The book recommends quiet positive audio feedback; on the web sound is almost never acceptable by default. Use visual and haptic modeless feedback.
- **Skeuomorphism versus flat.** The book criticises both metaphor-bound design and flat styles that remove affordance cues. The durable rule is pliancy (COOPER-35), whatever the style.
- **Personas.** Central to the book and disputed elsewhere (critics prefer jobs-to-be-done, or object that personas are often invented without research). For review purposes the useful part is the discipline of naming one specific user and goal before judging; do not require a formal persona document.
- **Software that guesses.** "Smart" behaviour (inferring, acting without asking) can surprise users, raise privacy concerns and conflict with consent rules. Remember and default freely for low-stakes choices; be transparent and reversible for anything that stores sensitive data or acts on the user's behalf.
- **Disable versus hide.** The book favours disabling inapplicable commands to keep layouts stable. Other sources point out that disabled controls can be invisible to assistive technology and give no reason. Disable with a discoverable reason, or leave enabled and explain inline when pressed; hide only what the user's role can never use.
