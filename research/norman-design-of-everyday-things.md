# Norman, The Design of Everyday Things: review ruleset

## Resource

**The Design of Everyday Things**, Don Norman, revised and expanded edition (Basic Books, 2013; first published 1988 as The Psychology of Everyday Things).

Thesis: when people struggle with a product, the fault lies in the design, not the person. A usable product makes its possible actions discoverable and its results understandable, which it achieves through affordances, signifiers, mappings, constraints, feedback and a clear conceptual model, all tested against how people really act. Error is expected behaviour to be designed for (prevented, made visible, made reversible), never blamed or scolded.

Seven chapters: 1 The Psychopathology of Everyday Things; 2 The Psychology of Everyday Actions; 3 Knowledge in the Head and in the World; 4 Knowing What to Do: Constraints, Discoverability and Feedback; 5 Human Error? No, Bad Design; 6 Design Thinking; 7 Design in the World of Business.

## Sources read

Fetched in this session:

- Full text of the 2013 revised edition, from a course-hosted PDF (`https://kawilliams.github.io/teaching/hci/papers/the-design-of-everyday-things-norman.pdf`), converted to text. Read directly: the table of contents, the end of chapter 2 (seven stages as design aids, seven fundamental principles, the 0.1 second feedback passage and time estimates), chapter 3 passages on short-term memory, reminders and the three levels of mapping, chapter 4 on consistency and forcing functions, chapter 5 "Design lessons from the study of errors" (constraints, undo, confirmation, sensibility checks, minimising slips) and "Design principles for dealing with error", and chapter 6 on testing with five people. Other passages were located by keyword search, not read end to end.
- `https://jnd.org/signifiers-not-affordances/` (Norman's essay on why signifiers, not affordances, are what designers provide).
- `https://jnd.org/preface-design-of-everyday-things-revised-edition/` (what changed per chapter in the 2013 edition).
- `https://en.wikipedia.org/wiki/The_Design_of_Everyday_Things` (overview; low value).

From prior knowledge of the book, not re-read here: most of chapter 1's examples, the detail of the three levels of processing (visceral, behavioural, reflective), the four kinds of constraint, the classification of mistakes, the double diamond, and chapter 7. The translation of each principle into web UI terms is mine throughout; Norman's own examples are mostly doors, stoves, faucets, switches, aircraft and medical equipment. Every "Check by tool" line is my operationalisation and none comes from the book.

## Core ideas

- **Two gulfs.** A person faces a Gulf of Execution (how do I do what I want here?) and a Gulf of Evaluation (what happened, and is it what I wanted?). Every usability defect sits in one of them. Feedforward (signifiers, constraints, mappings) bridges the first; feedback bridges the second; the conceptual model helps both.
- **Seven stages of action as seven questions.** Goal, plan, specify, perform, perceive, interpret, compare. At any moment the screen must let the person answer: what do I want, what are my options, what can I do now, how do I do it, what happened, what does it mean, is this okay.
- **Affordance versus signifier.** An affordance is what an element can do for this person; a signifier is the perceptible cue that says where and how to act. On a screen nearly everything is clickable in principle, so the reviewer's question is almost always about signifiers. A clickable thing with no cue is undiscoverable; a cue with no action behind it is misleading.
- **The system image is all the user gets.** The designer's model reaches the user only through what the product shows, says and does (screen, labels, behaviour, help, messages). If the interface does not project the model, the user builds a wrong one and then acts on it.
- **Knowledge in the world beats knowledge in the head.** People act well with imprecise memory when the needed information is visible at the point of action. Working memory is small and wiped by interruption, so the design should carry state, options and next steps, while still allowing experts a faster path.
- **Constraints and forcing functions.** Limiting what can be done (physically, logically, semantically, culturally) is stronger than instructing. Interlocks, lock-ins and lockouts force the right order or block the dangerous act.
- **Slips versus mistakes.** A slip is a right intention executed wrongly (wrong button, wrong mode, forgotten step); it hits skilled users on autopilot. A mistake is a wrong goal or plan, usually from a wrong model or missing information. They need different remedies: slips need dissimilar controls, visible modes and undo; mistakes need a better model and better information.
- **Error is a design signal.** Expect every mishap. Minimise the chance, make it noticeable, make it cheap, make it reversible, and never scold. Ask why until the cause is found in the design, not the person.
- **Complexity is fine, confusion is not.** A powerful tool may be complex; it must not be confusing. Structure, grouping, good mapping and a clear model tame complexity; adding features without them is featuritis.
- **Consistency and convention are knowledge already in the head.** Follow the convention unless a change is vastly better, and then change it everywhere; a mixed system confuses everyone.

## Rules

### Discoverability and signifiers

### NORMAN-01 Every interactive element carries a visible signifier
- Rule: Anything a person can click, drag, edit, expand or dismiss shows a cue that it is interactive, before hover. Fail if an action is only discoverable by hovering, guessing or being told.
- Why: Discoverability is the first of Norman's seven principles; a perceivable affordance exists only when a signifier communicates it.
- Applies to: visual hierarchy
- Check by eye: Cover the cursor and ask of each region "can I act on this, and how?". Look for flat text that is really a button, cards that are secretly links, editable text with no edit cue, drag handles that appear only on hover.
- Check by tool: List elements with click handlers, `role=button`, `href`, `draggable` or `contenteditable`; flag those whose computed style is indistinguishable from surrounding static text (same colour, no underline, border, background or icon) and whose `cursor` is `auto`.
- Severity when broken: major
- Source: ch. 1, Fundamental principles of interaction (affordances, signifiers); jnd.org "Signifiers, not affordances". Confidence high.

### NORMAN-02 Nothing looks interactive that is not
- Rule: Static elements do not borrow the look of controls (button-shaped badges, underlined or link-coloured plain text, cards with hover lift that do nothing). Fail on any false signifier.
- Why: A misleading signifier is worse than none; people act on the cue, nothing happens, and they repeat the action or blame themselves.
- Applies to: visual hierarchy
- Check by eye: Find anything styled like a button, link, tab or input and confirm it responds. Check disabled and read-only states look different from enabled.
- Check by tool: Flag non-interactive elements (no handler, no href, no role) with `cursor: pointer`, link colour plus underline, or the button class; flag hover style changes on inert elements.
- Severity when broken: major
- Source: ch. 1, signifiers (misleading signifiers); ch. 4. Confidence high.

### NORMAN-03 Hidden gestures and shortcuts have a visible equivalent
- Rule: Any action available by gesture, keyboard shortcut, right-click, double-click or long-press is also reachable through a visible control or menu. Fail if a core task depends on a hidden interaction.
- Why: Gestures and shortcuts are knowledge in the head with no signifier; Norman singles out gestural interfaces for losing discoverability.
- Applies to: navigation
- Check by eye: Ask how a first-time user would find undo, duplicate, reorder, delete, multi-select. If the answer is "they would have to know", fail.
- Check by tool: Enumerate `keydown`, `contextmenu`, `dblclick` and touch gesture handlers; for each, look for a visible control with the same effect.
- Severity when broken: major
- Source: ch. 1 and ch. 3 (knowledge in the world); ch. 7 on gestures. Confidence medium (the web framing is mine).

### NORMAN-04 The current state is visible without interaction
- Rule: The screen shows where the person is, what is selected, which mode is active, and whether work is saved, published, pending or failed, without requiring a click to find out.
- Why: Discoverability covers both the possible actions and the current state of the system; the Gulf of Evaluation opens when state is hidden.
- Applies to: feedback and state
- Check by eye: From a single screenshot, can you name the current page, the selected item, the save or publish status and any active filter or mode? Each one you cannot name is a finding.
- Check by tool: Check for `aria-current`, `aria-selected`, `aria-pressed`, `aria-expanded` on navigation, tabs and toggles, and that each has a distinct computed style; check a status element exists for save or sync state.
- Severity when broken: major
- Source: ch. 2, seven fundamental principles (discoverability, feedback). Confidence high.

### NORMAN-05 Signifiers sit where the action happens
- Rule: Labels, hints and affordance cues are placed on or directly beside the control they explain, not in a legend, a separate help page or a tooltip elsewhere.
- Why: Knowledge in the world works only when it is present at the point of need.
- Applies to: layout
- Check by eye: Look for icon-only controls with the explanation elsewhere, footnoted instructions, a legend the eye must travel to.
- Check by tool: Flag icon-only buttons with no visible text and no accessible name; measure distance between a form control and its label or help text.
- Severity when broken: minor
- Source: ch. 3, knowledge in the world; ch. 4. Confidence medium.

### NORMAN-06 If it needs a label to explain a custom control, question the control
- Rule: A control that only works with an instruction sentence beside it ("click here to...", "drag to...") is redesigned to use a conventional control whose operation is self-evident; where the instruction remains, it is at least present.
- Why: Norman's door test: a simple thing that needs a "push" sign is a design failure, though a sign is better than nothing.
- Applies to: forms
- Check by eye: Count instruction sentences attached to single controls. Each is a prompt to ask whether a standard control would need none.
- Check by tool: Search copy for "click here", "tap to", "drag to", "use the ... to".
- Severity when broken: minor
- Source: ch. 1, Norman doors. Confidence high.

### Conceptual model and system image

### NORMAN-07 The interface projects one coherent conceptual model
- Rule: A reviewer can state in two sentences what the product's objects are and how they relate (for example site, page, block, draft, published version), and every screen, label and behaviour is consistent with that statement. Fail if screens imply conflicting models.
- Why: The system image is the only channel from the designer's model to the user's; an incoherent image produces a wrong model, which produces mistakes.
- Applies to: content
- Check by eye: Write down the model after a walkthrough. Then look for behaviour that contradicts it: an action that affects more or less than the screen suggests, the same object shown under two names, a "save" that sometimes publishes.
- Check by tool: Extract nouns from headings, navigation and buttons; flag multiple terms for one object and one term used for two objects.
- Severity when broken: blocker
- Source: ch. 1, conceptual models and the system image. Confidence high.

### NORMAN-08 Scope of effect is visible before acting
- Rule: Before a person commits a change, the interface shows what it will affect (this item, all selected, every page that uses this shared component, the live site). Fail if the same action can be local or global with no visible difference.
- Why: A wrong model of scope is the classic knowledge-based mistake; feedforward must show the implications of the action.
- Applies to: flows
- Check by eye: For edit, delete, apply, publish and bulk actions, look for a statement of scope near the button (count, names, "used on 6 pages").
- Check by tool: Check that bulk and destructive action labels or dialog text include a count or target name interpolated from state.
- Severity when broken: major
- Source: ch. 2 (feedforward), ch. 5 (make the item acted upon prominent). Confidence medium.

### NORMAN-09 Use one name per concept and the user's words
- Rule: Each object and action has one name across navigation, headings, buttons, messages and help, and the name is one the audience uses, not an internal or technical term.
- Why: Labels are part of the system image; inconsistent or alien words force people to hold a translation table in the head.
- Applies to: copy
- Check by eye: Follow one object through a flow and note every word used for it.
- Check by tool: Build a term frequency list from UI strings; flag near-synonyms (remove, delete, trash, archive) and check each maps to a distinct behaviour.
- Severity when broken: major
- Source: ch. 1 system image; ch. 3 knowledge in the world. Confidence medium.

### NORMAN-10 Metaphors and previews behave as they look
- Rule: Where the UI borrows a real-world or WYSIWYG model (canvas, folder, trash, drag to reorder, preview), the behaviour matches what the metaphor promises; where it cannot, the difference is signalled.
- Why: People run a mental simulation from the model; a model that breaks silently is worse than no model.
- Applies to: other
- Check by eye: Test the edges: does the preview match the published result, does trash allow restore, does dragging drop where the indicator showed?
- Check by tool: Compare a screenshot of the editor preview with the published output; diff layout and text.
- Severity when broken: major
- Source: ch. 1 conceptual models; ch. 4. Confidence medium.

### Mapping

### NORMAN-11 Controls sit on or next to what they control
- Rule: A control is placed, in order of preference, on the object it affects, immediately adjacent to it, or in an arrangement that mirrors the arrangement of the objects. Fail if a control and its effect are far apart or separated by a scroll with no visible link.
- Why: Norman's three levels of natural mapping: on the item is best, close is second, same spatial configuration is third.
- Applies to: layout
- Check by eye: For each control, point at what it changes. Note controls in a distant panel, a global toolbar acting on a selection that is not obvious, a settings form whose effect is on another page.
- Check by tool: Measure pixel distance between control and affected region; flag cases where the affected region is outside the viewport when the control is used.
- Severity when broken: major
- Source: ch. 3, Natural mapping. Confidence high.

### NORMAN-12 The order and layout of controls mirror the things controlled
- Rule: A set of controls for a set of items follows the same order and orientation as the items (left tab controls left pane, list order matches canvas order, steps listed in the order performed).
- Why: Spatial correspondence removes the need for labels and memory; the stove-burner example shows arbitrary arrangement causes persistent error.
- Applies to: layout
- Check by eye: Compare the outline or layer list with the canvas, the step indicator with the actual steps, the column toggles with the columns.
- Check by tool: Compare DOM or visual order of the control list with the order of their targets.
- Severity when broken: minor
- Source: ch. 3, Natural mapping. Confidence high.

### NORMAN-13 Direction and magnitude follow convention
- Rule: Up, right, clockwise and "more" mean increase; sliders, steppers, sort arrows, toggles and drag directions follow the platform and cultural convention of the audience, including right-to-left locales.
- Why: Natural mappings draw on spatial and cultural analogy; Norman notes they vary with culture, so the audience's convention governs.
- Applies to: forms
- Check by eye: Operate each slider, stepper, toggle and sort control and check the result goes the way the movement suggests. Check an RTL locale if supported.
- Check by tool: Read `aria-valuenow` before and after ArrowUp and ArrowRight; check `dir` handling and mirrored layout in RTL.
- Severity when broken: minor
- Source: ch. 3, Natural mapping; Culture and design. Confidence high.

### NORMAN-14 Group controls by the activity they serve
- Rule: Controls used together for one task are grouped together and separated from unrelated ones; settings are organised by what the person is trying to do, not by the system's internal structure.
- Why: Activity-centred controls (ch. 4) and activity-centred design (ch. 6): let the activity define the structure.
- Applies to: navigation
- Check by eye: Pick three real tasks and count how many separate places each requires visiting. Look for settings pages organised by database entity or technical subsystem.
- Check by tool: none
- Severity when broken: major
- Source: ch. 4, Activity-centered controls; ch. 6. Confidence high.

### Feedback

### NORMAN-15 Acknowledge every action within about 0.1 second
- Rule: Every click, tap, key press or drop produces a perceptible response within roughly 100 ms (pressed state, spinner, optimistic change), even when the operation itself takes longer.
- Why: Norman states modern systems should give feedback within 0.1 second so the person knows the request was received; without it people repeat the action.
- Applies to: feedback and state
- Check by eye: Click each primary action on a throttled connection and watch for an immediate change. Watch for double submissions.
- Check by tool: Record time from input event to first DOM or style change on the target (Interaction to Next Paint is a usable proxy); flag over 100 ms, and flag submit buttons that stay enabled and unchanged during the request.
- Severity when broken: major
- Source: ch. 2, Blaming the wrong things (0.1 second passage). Confidence high.

### NORMAN-16 Long operations show progress and a conservative estimate
- Rule: An operation that takes more than a moment shows that work is under way, how far along it is when that can be known, and a time estimate that errs on the long side.
- Why: Norman recommends progress indicators and, when a range is known, showing the slowest value so expectations are exceeded.
- Applies to: feedback and state
- Check by eye: Trigger publish, upload, import, generate. Is there a progress bar or step list, does it move, does it finish when it says?
- Check by tool: Detect `role=progressbar` or `aria-busy` during long requests; time requests over about 1 s with no indicator.
- Severity when broken: major
- Source: ch. 2 (progress and underprediction). Confidence high. The "about 1 s" trigger is my threshold, not Norman's.

### NORMAN-17 Feedback says what happened and what the new state is
- Rule: After an action completes, the interface states the result in terms of the user's goal and shows the new state where the change occurred. A generic "Done" or a silent return to the same screen fails.
- Why: Feedback must be informative, not merely present; the stages of perceive, interpret and compare all need answering.
- Applies to: feedback and state
- Check by eye: After save, publish, send, delete: can you tell from the screen alone that it worked, what changed and where?
- Check by tool: After each mutating action, assert a visible text or attribute change on the affected element and a message in an `aria-live` region.
- Severity when broken: major
- Source: ch. 1 feedback; ch. 2 seven principles. Confidence high.

### NORMAN-18 Feedback is prioritised, not constant
- Rule: Routine events get quiet, unobtrusive feedback; only important events interrupt. Fail if toasts, banners, badges or animations fire so often that critical ones compete with trivial ones.
- Why: Too much feedback is as bad as too little: people ignore or disable all of it and miss the important signal (the "backseat driver").
- Applies to: feedback and state
- Check by eye: Count notifications during a five-minute task. Check whether an error looks different from a routine confirmation, and whether anything blinks or moves without news.
- Check by tool: Count toast or `aria-live` insertions per minute during a scripted flow; check that error and success use distinct roles (`alert` versus `status`) and styles.
- Severity when broken: minor
- Source: ch. 1, Feedback. Confidence high.

### NORMAN-19 Feedback appears where attention is
- Rule: The response to an action appears at or near the point of action and in view; a result shown off-screen, at the top of a long page, or in another tab fails.
- Why: Mapping calls for spatial layout and temporal contiguity; feedback that is not perceived is not feedback.
- Applies to: layout
- Check by eye: Submit a long form with an error at the top; save from the bottom of a page; watch where the response lands.
- Check by tool: After the action, check the feedback element's bounding box intersects the viewport and whether focus moved to it.
- Severity when broken: major
- Source: ch. 2, mappings principle (spatial layout and temporal contiguity); ch. 1 feedback. Confidence medium.

### NORMAN-20 Do not rely on one sensory channel
- Rule: State and feedback are conveyed by more than colour alone and more than sound alone (add text, icon, position or shape).
- Why: Norman treats sound and other modalities as signifiers that complement vision; a single channel is easily missed or unavailable.
- Applies to: accessibility
- Check by eye: View in greyscale: are error, success, selected and disabled still distinguishable?
- Check by tool: For state pairs, check a difference exists other than colour (text, icon, `aria-*`, border width).
- Severity when broken: major
- Source: ch. 4, Using sound as signifiers; ch. 3 on modalities. Confidence medium (the colour application is mine).

### The action cycle

### NORMAN-21 Every screen answers the seven questions
- Rule: On any screen in a flow a person can answer: what can I accomplish here, what are my options, what can I do now, how, and, after acting, what happened, what it means, and whether the goal is met. Each unanswerable question is a finding, tagged execution or evaluation.
- Why: Norman offers the seven stages as a design checklist; a failure at any stage breaks the cycle.
- Applies to: flows
- Check by eye: Walk the flow and ask the seven questions at each step, writing down the first one that has no answer on screen.
- Check by tool: none
- Severity when broken: major
- Source: ch. 2, The seven stages of action as design aids. Confidence high.

### NORMAN-22 The next step is always evident
- Rule: Each screen has an evident primary action for the main goal, and empty, completed and error states each say what to do next. A dead end fails.
- Why: The Gulf of Execution: the person must be able to see which actions lead toward the goal.
- Applies to: flows
- Check by eye: Look at empty states, success pages, error pages and the last step of a wizard. Is one next action offered?
- Check by tool: Per state, count visually primary buttons (expect one) and check empty-state containers contain an actionable element.
- Severity when broken: major
- Source: ch. 2, Gulf of Execution. Confidence high.

### NORMAN-23 Support both goal-driven and opportunistic use
- Rule: The product serves a person who arrives with a goal (clear paths to it) and one who arrives to see what is possible (visible, browsable capabilities, safe to explore).
- Why: Norman notes the action cycle can start from the top (goal-driven) or from the world (event or data-driven); much everyday behaviour is opportunistic.
- Applies to: onboarding
- Check by eye: From the first screen, can a newcomer see what the product does and try it without commitment? Can a returning user reach a known task in one or two steps?
- Check by tool: none
- Severity when broken: minor
- Source: ch. 2, The seven stages of action. Confidence medium.

### NORMAN-24 Serve all three levels of processing
- Rule: The UI is acceptable at first sight (visceral), predictable and responsive in use (behavioural), and leaves the person feeling competent and in control afterwards (reflective). Flag designs that win one level by sacrificing another, most often looks over operability.
- Why: Norman maps the seven stages onto three levels; behavioural expectations confirmed produce a sense of control, violated ones produce frustration and self-blame.
- Applies to: other
- Check by eye: Note where visual polish hides state or controls, and where a flow ends without a sense of completion.
- Check by tool: none
- Severity when broken: minor
- Source: ch. 2, Human cognition and emotion. Confidence medium.

### Knowledge in the world

### NORMAN-25 Do not make people remember across screens
- Rule: Information needed at a step is shown at that step: values entered earlier, the item being edited, the criteria a field must meet. Fail if a person must memorise, note down or navigate back to retrieve something the system knows.
- Why: Working memory is small and fragile; knowledge in the world removes the load.
- Applies to: forms
- Check by eye: In multi-step flows look for "enter the code from the previous screen", summaries missing before confirm, an ID shown once and required later.
- Check by tool: Check that review or confirm steps render the previously entered values; check password and format rules are in the DOM before submission, not only in error text.
- Severity when broken: major
- Source: ch. 3, Knowledge in the head and in the world; short-term memory. Confidence high.

### NORMAN-26 Prefer selection and recognition to recall
- Rule: Where the set of valid answers is known, offer them to choose from (list, autocomplete, recent items, sensible default) and do not require free typing from memory.
- Why: Putting the options in the world turns a memory task into a perception task, and doubles as a constraint.
- Applies to: forms
- Check by eye: Find free-text fields whose answers come from a finite set (country, page, tag, colour token, date).
- Check by tool: Flag `input[type=text]` whose label matches known enumerable types with no `list`, `autocomplete` or combobox role.
- Severity when broken: minor
- Source: ch. 3, tradeoff between knowledge in the world and in the head. Confidence high.

### NORMAN-27 Survive interruption
- Rule: A person who leaves a task and returns (another tab, a call, a session timeout) finds their work kept and can see where they were. Losing entered data to a timeout or navigation fails.
- Why: People are continually interrupted and interruption wipes working memory; Norman cites systems that log users out mid-task as a cause of error and workarounds.
- Applies to: flows
- Check by eye: Half-complete a form, navigate away and back, or let the session expire. Is the draft there? Does the screen show which step you were on?
- Check by tool: Fill a form, reload or expire the session cookie, re-authenticate, and assert the values persist; check for a `beforeunload` guard or autosave request.
- Severity when broken: major
- Source: ch. 3 (short-term memory, the nurses' logout example); ch. 5 on interruptions. Confidence high.

### NORMAN-28 Reminders carry both the signal and the message
- Rule: A notification, badge or reminder says what needs doing and links to where, at a time it can be acted on. A bare dot or count with no explanation fails.
- Why: Norman splits a reminder into signal (something needs attention) and message (what); either alone is useless.
- Applies to: feedback and state
- Check by eye: For each badge, dot, banner or email: does it say what and offer the action?
- Check by tool: Check badges have an accessible name beyond a number, and notifications contain a link or button.
- Severity when broken: minor
- Source: ch. 3, Reminding: prospective memory. Confidence high.

### NORMAN-29 Give experts a fast path without hiding the visible one
- Rule: Frequent actions have accelerators (shortcuts, bulk actions, defaults) for practised users, while the visible, self-explanatory route remains for novices and for rarely used functions.
- Why: Knowledge in the head is faster once learned; knowledge in the world serves newcomers and experts returning to a rare task. Norman asks for both.
- Applies to: navigation
- Check by eye: For the three most frequent tasks, is there a quicker route than the full click path? Are shortcuts shown beside the menu items they duplicate?
- Check by tool: Check menu items expose `aria-keyshortcuts` or visible shortcut text; count clicks for top tasks.
- Severity when broken: minor
- Source: ch. 3, tradeoff table; ch. 5 design principles for dealing with error. Confidence high.

### NORMAN-30 Do not impose memory burdens in the name of security
- Rule: Authentication and verification do not demand arbitrary things to remember (complex composition rules, frequent forced changes, obscure secret questions) and do not block paste or password managers.
- Why: Norman argues the more complex the password requirement, the less secure the system, because people cope with notes and reuse.
- Applies to: forms
- Check by eye: Read the password rules and recovery flow. Try pasting into the password field.
- Check by tool: Check `autocomplete` values (`current-password`, `new-password`, `one-time-code`), absence of `onpaste` blockers, and that rules are stated up front.
- Severity when broken: minor
- Source: ch. 3, Memory for arbitrary things (passwords). Confidence high.

### Constraints and forcing functions

### NORMAN-31 Constrain input so invalid values cannot be entered
- Rule: Where only certain values are valid, the control admits only those (picker, stepper with bounds, masked input, disabled invalid options) and does not accept anything and reject it afterwards.
- Why: A constraint prevents the error; validation after the fact only reports it.
- Applies to: forms
- Check by eye: Try to enter an impossible date, a negative quantity, text in a number field, an end before a start.
- Check by tool: Check `type`, `min`, `max`, `step`, `maxlength`, `pattern`, `inputmode` on inputs; fuzz fields and record which invalid values are accepted until submit.
- Severity when broken: major
- Source: ch. 4, Four kinds of constraints; ch. 5, Adding constraints to block errors. Confidence high.

### NORMAN-32 Unavailable actions are visibly unavailable, with the reason
- Rule: An action that cannot be taken now is shown disabled or absent, and when shown disabled the interface says what is needed to enable it. A live-looking control that fails on click, or a greyed control with no explanation, fails.
- Why: Logical constraints guide action only if perceivable; an unexplained lockout leaves the person in the Gulf of Execution.
- Applies to: feedback and state
- Check by eye: Hover or focus each disabled control: is the reason given nearby or in a tooltip? Click enabled controls in incomplete states and see whether they error.
- Check by tool: For `[disabled]` and `[aria-disabled=true]` elements, check for `aria-describedby`, `title` or adjacent explanatory text.
- Severity when broken: minor
- Source: ch. 4, constraints and lockouts. Confidence medium (the "give the reason" half is my extension of discoverability).

### NORMAN-33 Use interlocks to enforce required order
- Rule: Where steps must happen in sequence (verify before publish, choose a plan before payment, complete required fields before submit), the later step is unreachable until the earlier is done, and the UI shows which step is missing.
- Why: An interlock forces operations into the proper sequence so the failure cannot occur.
- Applies to: flows
- Check by eye: Try to skip ahead by clicking a later step or its URL.
- Check by tool: Navigate directly to later-step URLs and assert a redirect or guard; check submit is gated on required fields.
- Severity when broken: major
- Source: ch. 4, Forcing functions: interlocks. Confidence high.

### NORMAN-34 Use lock-ins to protect unsaved or unfinished work
- Rule: Leaving a screen with unsaved changes, or stopping an operation midway, is intercepted: the work is autosaved or the person is offered save, discard or stay.
- Why: A lock-in keeps an operation active to prevent premature stopping; Norman's own example is the application that will not quit without offering to save.
- Applies to: flows
- Check by eye: Edit, then close the tab, press back, click another nav item.
- Check by tool: Dirty the form, trigger navigation, assert a prompt or a completed autosave request; check `beforeunload` registration.
- Severity when broken: major
- Source: ch. 4, Lock-ins. Confidence high.

### NORMAN-35 Use lockouts to make dangerous actions deliberate, and only those
- Rule: Irreversible or high-impact actions sit apart from routine ones and need a distinct, deliberate act (separate area, typed confirmation, second step). Routine actions carry no such friction.
- Why: A lockout prevents entry to a dangerous state; Norman also argues some things should be deliberately difficult, but the difficulty must be reserved for where it protects.
- Applies to: layout
- Check by eye: Is "Delete site" beside "Save"? Is the destructive button the default or the same style as the safe one? Conversely, do everyday actions ask for confirmation?
- Check by tool: Measure distance between destructive and primary controls; check destructive buttons are not the form's default submit and are not autofocused.
- Severity when broken: major
- Source: ch. 4, Lockouts; ch. 6, Deliberately making things difficult. Confidence high.

### NORMAN-36 Follow convention; break it only for a large gain, and then everywhere
- Rule: Controls, icons, positions and behaviours follow established web and platform convention. A departure is justified only when clearly much better, and is then applied consistently across the whole product, never mixed with the old way.
- Why: Conventions are cultural constraints and knowledge already in the head; Norman says be consistent when the new way is only slightly better, and that mixed systems confuse everyone.
- Applies to: other
- Check by eye: Note anything that looks or behaves unlike the same thing elsewhere on the web or elsewhere in the product (logo link, search placement, link styling, modal dismissal, custom scroll).
- Check by tool: Check Escape closes dialogs, Enter submits forms, Tab order follows visual order, native elements are used for links, buttons and selects; compare component variants across pages for divergence.
- Severity when broken: major
- Source: ch. 4, Conventions, constraints and affordances; ch. 6, Standardization. Confidence high.

### Designing for error

### NORMAN-37 Make actions reversible, with undo wherever possible
- Rule: Every action that changes or removes user content can be undone (undo, version history, trash with restore), preferably across multiple steps. A destructive action with a feasible but absent undo fails.
- Why: Norman calls undo perhaps the most powerful tool for minimising the impact of error, and multi-level undo the best form.
- Applies to: errors
- Check by eye: Delete, overwrite, bulk-edit and reorder; look for undo in a toast, a menu, a history panel or a trash.
- Check by tool: After each destructive action, check for an undo control or assert the item appears in a trash or revision endpoint; test Ctrl/Cmd+Z in editors.
- Severity when broken: blocker
- Source: ch. 5, Undo. Confidence high.

### NORMAN-38 Prefer undo to confirmation dialogs
- Rule: Confirmation dialogs are reserved for actions that truly cannot be undone; routine and reversible actions proceed at once and offer undo. A flow that asks "Are you sure?" as a matter of habit fails.
- Why: Confirmations arrive when the person is already certain, get answered automatically, and are "surprisingly ineffective against mistakes".
- Applies to: errors
- Check by eye: Count confirmation dialogs in a normal session. For each, ask whether the action could have been made reversible.
- Check by tool: Count `role=dialog` or `alertdialog` openings per scripted flow; flag those preceding reversible actions.
- Severity when broken: minor
- Source: ch. 5, Confirmation and error messages. Confidence high.

### NORMAN-39 A confirmation names the action, the object and the consequence
- Rule: When a confirmation is warranted, it states prominently what will be done and to which named thing, spells out the consequence, and its buttons are labelled with the action and its opposite ("Delete page", "Cancel"), not "Yes", "No" or "OK".
- Why: People focus on the action, not the object; the check works only if it makes the object and the implications salient.
- Applies to: copy
- Check by eye: Read each dialog without the screen behind it: do you know exactly what will be affected?
- Check by tool: Flag dialogs whose text lacks an interpolated object name or whose buttons match "OK", "Yes", "No", "Confirm" only.
- Severity when broken: major
- Source: ch. 5, Confirmation and error messages. Confidence high.

### NORMAN-40 Run sensibility checks on unusual values
- Rule: The system notices input that is valid in form but implausible (an amount or quantity orders of magnitude from the norm, a date in the wrong year, a bulk action on everything, a price of zero) and queries it before proceeding.
- Why: Norman's "common sense test": software can and should question a request far outside normal, where a mechanical device could not.
- Applies to: forms
- Check by eye: Enter 100 times a normal value, select all then delete, schedule in the past. Does the system ask?
- Check by tool: Fuzz numeric and date fields with extreme but valid values and record whether a warning appears.
- Severity when broken: major
- Source: ch. 5, Sensibility checks. Confidence high.

### NORMAN-41 Keep easily confused controls dissimilar and apart
- Rule: Controls with different effects, especially opposite or destructive ones, differ in appearance, label and position; rows of identical-looking controls distinguished only by a small label fail. Controls irrelevant to the current task are not on screen.
- Why: Description-similarity slips: people act on the wrong but similar target. Norman's remedy is to separate and differentiate, and to hide controls not relevant to the current operation.
- Applies to: visual hierarchy
- Check by eye: Squint at toolbars and action rows. Can you tell Save from Publish, Archive from Delete, by shape and position alone? Are adjacent icon buttons near-identical?
- Check by tool: Compare adjacent buttons' computed styles, sizes and icon; flag pairs identical except for text, and destructive controls within a small distance (for example under 16 px) of frequent ones.
- Severity when broken: major
- Source: ch. 5, Description-similarity slips; Minimizing slips. Confidence high. The pixel figure is mine.

### NORMAN-42 Avoid modes; where one exists, make it unmistakable
- Rule: The same control or gesture does not mean different things in different hidden states. Where modes are necessary (edit versus preview, draft versus live, staging versus production, select versus drag, impersonation), the active mode is shown continuously and conspicuously in the area the person is looking at.
- Why: Mode errors are design errors; they arise when the device does not make the current mode visible.
- Applies to: feedback and state
- Check by eye: Find every toggle that changes what other controls do. With the toggle scrolled out of view, can you still tell which mode you are in?
- Check by tool: Identify stateful toggles (`aria-pressed`, view switches); check a mode indicator persists in the viewport (sticky element, body class with distinct styling) after scrolling.
- Severity when broken: major
- Source: ch. 5, Mode errors. Confidence high.

### NORMAN-43 Guard rare procedures that begin like frequent ones
- Rule: When an infrequent, consequential procedure shares its opening steps with a frequent one (publish to production versus to preview, delete one versus delete all), the two diverge visibly from the first step, and the rare one carries a reminder of what is different.
- Why: Capture slips: the practised sequence takes over. Norman's advice is to make initial steps as dissimilar as possible.
- Applies to: flows
- Check by eye: List pairs of flows that start on the same screen with the same clicks; check the point of divergence is obvious.
- Check by tool: none
- Severity when broken: minor
- Source: ch. 5, Capture slips; Minimizing slips. Confidence high.

### NORMAN-44 Do not let the goal's completion hide a remaining step
- Rule: Any step that must follow the main goal (verify the email, connect the domain, publish after saving, download after generating) is either done by the system, forced before completion, or prominently prompted at the moment the goal is reached.
- Why: Memory-lapse slips cluster after the main goal is achieved (the card left in the machine); the fix is a forcing function or a vivid reminder, with the fewest steps possible.
- Applies to: flows
- Check by eye: At each success screen ask "is the person truly finished?". Look for work that is saved but not live, or set up but not activated, with no prompt.
- Check by tool: After a success state, check for pending-state flags in the UI (unpublished changes, unverified) and that a visible call to action accompanies them.
- Severity when broken: major
- Source: ch. 5, Memory-lapse slips. Confidence high.

### NORMAN-45 Error messages explain and help; they never blame
- Rule: An error message says what happened in plain words, what the person can do about it, and keeps their input intact. It appears at the problem, uses no accusatory or alarming language, and exposes no raw codes as the only content.
- Why: Norman: assist, do not punish or scold; treat a "wrong" input as a partly correct attempt and help it toward the right form.
- Applies to: errors
- Check by eye: Trigger validation, network and permission errors. Does each say what to do next? Is the form still filled in? Any "invalid", "illegal", "failed" with no guidance?
- Check by tool: Submit invalid data and assert field values persist, messages are associated via `aria-describedby` and `aria-invalid`, and text is not a bare status code or "Error".
- Severity when broken: major
- Source: ch. 2, Falsely blaming yourself; ch. 5, Design principles for dealing with error. Confidence high.

### NORMAN-46 Accept reasonable variation in input
- Rule: The system accepts the formats people naturally produce (spaces in card and phone numbers, any letter case, leading or trailing whitespace, common date forms) and normalises them, and does not reject input for form alone.
- Why: The mismatch between flexible people and rigid machines is the root of "human error"; the machine should do the translating.
- Applies to: forms
- Check by eye: Type a phone number with spaces, an email with a trailing space, a URL without the scheme.
- Check by tool: Fuzz fields with formatting variants and record rejections.
- Severity when broken: minor
- Source: ch. 5, Design principles for dealing with error (people need help translating goals into the form technology requires). Confidence medium.

### NORMAN-47 Make errors detectable at once and at their source
- Rule: A problem is reported when and where it arises (inline, on the field or object), not at the end of a long flow, on another screen, or never. Silent failure fails.
- Why: An error is easy to correct only if it is detected quickly and the feedback is tied to the action that caused it; delay breaks the link.
- Applies to: errors
- Check by eye: Enter a bad value early in a multi-step flow and see when it is caught. Disconnect the network and act: does the UI admit the save failed?
- Check by tool: Block the save request and assert a visible error state appears; check validation fires on blur or input, not only on final submit.
- Severity when broken: blocker
- Source: ch. 5, Detecting error; Designing for error. Confidence high.

### NORMAN-48 Layer the defences for high-stakes actions
- Rule: An action that could cause serious loss is protected by more than one independent safeguard (constraint, clear scope, sensibility check, reversibility or backup), so one failed check does not produce the loss.
- Why: Reason's Swiss cheese model as Norman presents it: accidents need the holes in several layers to align, so add layers and shrink the holes.
- Applies to: flows
- Check by eye: For account deletion, publish to live, billing changes, bulk delete: list the safeguards and count them.
- Check by tool: none
- Severity when broken: major
- Source: ch. 5, The Swiss cheese model. Confidence high.

### NORMAN-49 Keep the person informed when the system acts on its own
- Rule: Automation (autosave, sync, background jobs, AI-generated changes, scheduled publishing) shows continuously what it is doing and what it has done, and hands back control with warning and context, not abruptly at the point of failure.
- Why: The paradox of automation: when automation fails silently or suddenly, the person is out of the loop and least able to recover.
- Applies to: feedback and state
- Check by eye: Look for an autosave or sync indicator, a record of automated changes, and what the UI shows when a background job fails.
- Check by tool: Fail a background request and assert a visible, persistent status; check automated edits appear in a history or activity list.
- Severity when broken: major
- Source: ch. 5, The paradox of automation. Confidence medium (web application is mine).

### Complexity and features

### NORMAN-50 Organise complexity; do not confuse it with simplicity by removal
- Rule: A feature-rich screen is structured into meaningful groups with a clear model, so each part is understandable on its own. Fail on an undifferentiated wall of controls, and equally on a "simplified" screen that hides needed functions with no path to them.
- Why: Norman: complexity is good, confusion is bad; the remedy is structure and understanding, not fewer capabilities.
- Applies to: layout
- Check by eye: Can you name each group on the screen and its purpose? Is anything needed for a core task buried or missing?
- Check by tool: Count ungrouped interactive elements per region; check groups have headings or `fieldset` and `legend`, `role=group` with a name.
- Severity when broken: major
- Source: ch. 6, Complexity is good; it is confusion that is bad. Confidence high.

### NORMAN-51 Resist featuritis
- Rule: Each visible option, setting or feature serves a real, observed need of the target user; options added to match competitors or satisfy one request, which clutter the primary tasks, are findings.
- Why: Creeping featurism makes every release harder to use; Norman advises concentrating on strengths, not matching feature lists.
- Applies to: other
- Check by eye: On the busiest screen, mark which controls serve the top three tasks. A large unmarked remainder at the same visual weight is the symptom.
- Check by tool: Count interactive elements above the fold and settings fields per page as a trend metric across releases.
- Severity when broken: minor
- Source: ch. 7, Featuritis: a deadly temptation. Confidence high.

### Research and process (how to run the review)

### NORMAN-52 Never stop at "user error"
- Rule: A review finding is not closed with "the user should have read it" or "needs training". When a person errs, ask why repeatedly (Norman cites the "Five Whys") until the cause is located in the design, then recommend a design change.
- Why: Norman's central claim; root cause analysis that stops at human error fixes nothing, and the same error recurs.
- Applies to: research and process
- Check by eye: In the review output, every observed error traces to a named principle (signifier, mapping, feedback, model, constraint) and a design fix.
- Check by tool: none
- Severity when broken: major
- Source: ch. 2, Blaming the wrong things; ch. 5, Understanding why there is error. Confidence high.

### NORMAN-53 Classify each error as slip or mistake before recommending a fix
- Rule: The review labels each observed or predicted error: slip (action-based or memory lapse) or mistake (rule-based, knowledge-based, memory lapse), and the fix matches the class: dissimilar controls, visible modes, forcing functions and undo for slips; better model, information and feedforward for mistakes.
- Why: Slips come from skilled inattention and mistakes from wrong goals or plans; a warning dialog may catch a slip but not a mistake.
- Applies to: research and process
- Check by eye: Each error finding carries a class and a fix of the matching kind.
- Check by tool: none
- Severity when broken: minor
- Source: ch. 5, Two types of errors; classification of slips and mistakes. Confidence high.

### NORMAN-54 Locate each finding in a gulf and a stage
- Rule: Each usability finding names whether it is an execution or evaluation problem and which of the seven stages fails, so the fix targets feedforward or feedback accordingly.
- Why: Norman's own diagnostic instruction: ask at which of the seven stages the design fails and which principles are deficient.
- Applies to: research and process
- Check by eye: Findings are tagged; a review with only evaluation findings has probably not attempted the tasks, and one with only execution findings has not checked results.
- Check by tool: none
- Severity when broken: minor
- Source: ch. 2, end of chapter. Confidence high.

### NORMAN-55 Check the problem before judging the solution
- Rule: Before reviewing the screens, the reviewer states the activity the person is trying to accomplish and checks the flow serves that activity; a polished screen that solves the wrong problem is the top finding.
- Why: Norman: never solve the problem as given; find the real one first (the first diamond), and design for the activity.
- Applies to: research and process
- Check by eye: The review opens with the user's goal and activity, in the user's terms, and judges screens against it.
- Check by tool: none
- Severity when broken: major
- Source: ch. 6, Solving the correct problem; the double-diamond model; activity-centred design. Confidence high.

### NORMAN-56 A review does not replace observing real people
- Rule: The review's predictions are marked as predictions and recommend observation or testing where stakes or uncertainty are high: about five people from the target audience, one at a time, repeated after each revision.
- Why: Human-centred design is iterative (observe, ideate, prototype, test); Norman cites five people studied individually as usually enough for major findings, repeated with a new five after changes.
- Applies to: research and process
- Check by eye: The review separates what was observed from what is inferred and names what to test.
- Check by tool: none
- Severity when broken: minor
- Source: ch. 6, The human-centred design process: testing. Confidence high.

### NORMAN-57 Propose a better alternative with each criticism
- Rule: Each finding comes with a concrete, feasible alternative and an acknowledgement of the likely constraint that produced the current design.
- Why: Norman's self-imposed rule, "Don't criticize unless you can do better", and his reminder that odd designs often have sensible causes (legacy, cost, communication between groups).
- Applies to: research and process
- Check by eye: No finding is criticism only.
- Check by tool: none
- Severity when broken: minor
- Source: ch. 2, end of chapter. Confidence high.

## Review questions

1. Without hovering, can I tell what on this screen is interactive and what each control will do?
2. Does anything look clickable that is not, or act clickable without looking it?
3. From the screen alone, can I say where I am, what is selected, what mode I am in and whether my work is saved or live?
4. Is each control on or beside the thing it changes, and does the arrangement of controls mirror the arrangement of what they control?
5. When I act, do I get a response within about a tenth of a second, and for a long operation do I see progress and a believable estimate?
6. After acting, can I tell what happened, what it means and whether I achieved my goal?
7. Can I state the product's objects and their relationships in two sentences, and does every screen agree with that statement?
8. Before I commit, can I see what will be affected and how widely?
9. What must I remember from a previous screen, a previous session or training to complete this step? Could the screen carry it?
10. What would happen if I were interrupted here and came back in ten minutes?
11. What stops me entering a nonsensical value or doing things in the wrong order: a constraint, or only an error message afterwards?
12. Can I undo this? If not, why not, and what protects me?
13. Is this confirmation dialog necessary, and does it name the action, the object and the consequence?
14. Which controls here could be confused with each other, and which are dangerous yet close to routine ones?
15. Is there a hidden mode in which the same action does something different? How would I know I am in it?
16. Once the main goal is reached, is there a step left that I am likely to forget?
17. Does each error message help me recover without blaming me or discarding my input?
18. Would the system question a value a thousand times too large?
19. Is this screen complex or confusing? Which controls serve no observed need?
20. If a person fails here, what in the design led them to it, and which of the seven stages broke?

## Anti-patterns

- **Norman door**: a control whose appearance suggests the wrong action, or none, so it needs a sign.
- **Missing signifier**: flat, unstyled or hover-only affordances; "mystery meat" actions.
- **False signifier**: decoration that looks like a control.
- **Invisible state**: no indication of saved, selected, current location or mode.
- **Arbitrary mapping**: controls far from, or ordered differently from, what they control (the stove-top problem).
- **Silent action**: no response to input, leading to repeated clicks and double submission.
- **Backseat driver feedback**: so many notifications that all are ignored.
- **Uninformative feedback**: "Done", "Error", a beep, a bare status code.
- **Incoherent system image**: screens that imply different models of the same objects.
- **Memory burden**: requiring recall of codes, formats or earlier values the system already knows.
- **Timeout that eats work**: session expiry or navigation that discards input.
- **Signal without message**: a badge or alert that does not say what or where.
- **Validate-and-reject**: accepting any input, then refusing it, where a constraint could have prevented it.
- **Reflexive "Are you sure?"**: confirmations on routine, reversible actions, answered on autopilot.
- **Confirmation that hides the object**: asks about the action without naming what it applies to.
- **No undo**: a destructive action with a feasible but absent reversal.
- **Lookalike controls**: rows of identical buttons or icons differing only by a small label; destructive beside routine.
- **Hidden mode**: same control, different meaning, no visible indicator.
- **Capture trap**: a rare, consequential flow that begins exactly like a frequent one.
- **Post-completion step**: a required action left after the goal feels achieved, with no forcing function.
- **Blaming message**: "invalid", "illegal", "you failed to", with no route to recovery.
- **Meek compliance**: executing an absurd value without question.
- **Silent automation**: the system acts or fails in the background and says nothing.
- **Featuritis**: creeping additions that bury the primary tasks.
- **Mixed conventions**: a new pattern introduced in one place while the old remains elsewhere.
- **Stopping at human error**: closing an investigation with "user error" or "needs training".

## Dated or contested

- **"Affordance" as a design term.** Norman's 2013 position is that designers add signifiers, and that calling a visual cue an affordance is a misuse. Much web writing still says "affordance" for the cue. In review, use "signifier" for the cue and keep "affordance" for the capability; do not fail a design for the vocabulary.
- **Physical-world examples.** Doors, stoves, faucets and switches rely on physical constraint and tactile feedback that a screen lacks. The principles transfer; the specifics (shape that only fits one way) become input constraints, disabled states and validation. Treat my web translations as interpretation.
- **The 0.1 second figure.** Norman gives it as what good systems aim for, without a study. It matches the long-standing response-time limits reported by Miller and popularised by Nielsen (0.1 s, 1 s, 10 s) and current web guidance; for measurement use Interaction to Next Paint, where 200 ms is the "good" threshold, and treat 100 ms as the target for visible acknowledgement.
- **Underpredicting time.** Showing the longest estimate is sound for progress, but padded estimates on a decision screen (shipping, setup time) can deter people; use a range there.
- **Confirmation dialogs.** Norman is sceptical, and the consensus has moved further his way: undo, soft delete and typed confirmation for the irreversible. Do not read him as banning confirmations; he asks that they name the object and the consequence.
- **Five test participants.** Norman repeats Nielsen's five-user heuristic. It is disputed (Spool and Schroeder, Faulkner, and others found five can miss many problems on complex or varied products). Use five per distinct user group per round, iterate, and do not present it as a statistical guarantee.
- **Skeuomorphism.** Norman defends it as a bridge for learning a new technology. Flat and minimal styles that followed weakened signifiers (see Nielsen Norman Group on flat design and click uncertainty). The lesson for review is signifier strength, not a style preference in either direction.
- **Gestures.** His worry about undiscoverable gestures was written when touch conventions were young. Tap, swipe, pinch and pull-to-refresh are now conventions for most audiences, but product-specific gestures, long-press and multi-finger gestures remain undiscoverable and still need a visible equivalent.
- **Passwords.** His criticism of composition rules is now mainstream (NIST SP 800-63B drops forced complexity and periodic change). His specific proposals (two-identifier schemes, a duress password) are speculative; today recommend password managers, passkeys and multi-factor authentication.
- **Sound as signifier.** Valuable in cars and appliances; on the web, unrequested sound is unwelcome and often blocked. Translate to non-colour visual cues, motion used sparingly, and `aria-live` announcements.
- **Human-centred versus activity-centred design.** Norman himself argues activity-centred design suits products for large, varied populations, which is contested within the field. For review, state the activity and the audience both.
- **Design thinking and the double diamond.** Chapter 6's process is widely taught but criticised as idealised; Norman concedes this in "What I just told you? It doesn't really work that way". Use it as a checklist for whether the right problem was examined, not as a required sequence.
- **Chapter 7 (business, innovation, the future of books).** Mostly about product strategy and 2013-era forecasts; little is directly checkable on a screen beyond featuritis and the legacy problem.
- **Accessibility.** The book touches on designing for special needs and universal design only briefly and gives no criteria. Use WCAG for anything concrete; the `aria-*` checks in this file are my additions.
