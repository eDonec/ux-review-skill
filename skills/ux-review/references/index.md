# Rule index

349 rules in 7 files. A star marks the rules of each file's quick pass. Open the topic file for a rule's full text, its checks and its sources.

## Navigation, flows and onboarding (`rules/navigation-flows.md`, 50 rules)

**Orientation: where am I**

- ★ NAV-01 Mark the current location in every navigation level (major)
- ★ NAV-02 Name every page and dialog, and match the name to the link that led there (major)
- NAV-03 Keep the same global navigation and site identity on every page (major)
- NAV-04 Make deep pages pass the cold-arrival test (major)
- NAV-05 Use breadcrumbs on deep hierarchies, in the conventional form (minor)
- NAV-06 Let people see what they have already visited or completed (minor)
**Structure and labels**

- ★ NAV-07 Label the path with the words the user has in mind (major)
- NAV-08 Organise by what users are trying to do, not by the organisation or the database (major)
- NAV-09 Make sibling choices mutually exclusive and obvious (major)
- NAV-10 Keep frequent tasks close and the hierarchy shallow (major)
- NAV-11 Keep the options at one level few enough to scan (major)
- NAV-12 Show no navigation for features that do not exist (major)
**Menus, links and controls**

- ★ NAV-13 Show the main navigation; hide it only on small screens with many items (major)
- NAV-14 Make menus open on click, mark what expands, and avoid cascades (major)
- ★ NAV-15 Give every function a visible, labelled path (major)
- NAV-16 Follow conventions and do the same thing the same way everywhere (major)
- NAV-17 Use links to go somewhere and buttons to do something (minor)
- NAV-18 Make tabs few, single-row and clearly selected (minor)
- NAV-19 Give frequent and repeated work a faster path (minor)
**Search, filters and long lists**

- NAV-20 Make search a plain box with a button, in the same place on every page (major)
- NAV-21 Keep the query on the results page and handle no results (major)
- NAV-22 Refine with filters beside the results, and make their effect visible (major)
- NAV-23 Give long lists ways to find, sort and jump (major)
**Home and first screen**

- ★ NAV-24 Make the first screen say what this is and where to start (blocker)
**Task flows**

- ★ NAV-25 Make the next step evident at every screen (major)
- NAV-26 Keep the work, and what it needs, on one screen (major)
- NAV-27 Show progress and position in every multi-step flow (major)
- ★ NAV-28 Keep Back, Escape and close safe (major)
- ★ NAV-29 Keep partly finished work through interruption (major)
- NAV-30 Give every constrained place a marked exit (major)
- ★ NAV-31 End the flow at the moment of value, and surface any step that remains (major)
- ★ NAV-32 Act at once and offer undo; confirm only the rare irreversible action (major)
- NAV-33 Show the scope of a change and let people check before they commit (major)
- NAV-34 Use a step-by-step flow only where guidance is worth its cost (major)
- NAV-35 Ask in the order the person thinks, and enforce an order that is required (major)
- NAV-36 Say what a long task needs, and cover the unhappy paths (major)
- NAV-37 Make important states addressable by URL (major)
**Defaults and deferred choices**

- NAV-38 Do not ask what can be defaulted, inferred or deferred (major)
**Modes and interruptions**

- ★ NAV-39 Show no popup before value, never stack them, and do not nag (major)
- NAV-40 Use a modal only when the interruption is worth it (major)
**Onboarding and first run**

- ★ NAV-41 Give every empty area an explanation and a first action (major)
- NAV-42 Put new users in the product, not in a tour (major)
- NAV-43 Deliver a first success within a screen or two, from a filled starting point (major)
- NAV-44 Give help in context, keep it visible while it is followed, and make it findable again (minor)
**Sign-up gating**

- ★ NAV-45 Put no login wall before value (major)
- NAV-46 Offer a guest path for one-off tasks, and explain social sign-in (major)
**Mobile navigation**

- NAV-47 Offer the full product on mobile, prioritised, not cut down (major)
**Persuasion and dark patterns**

- ★ NAV-48 Preselect and sneak in nothing; make declining as easy and neutral as accepting (blocker)
- NAV-49 Make leaving as easy as joining (blocker)
- NAV-50 Invent no urgency, scarcity or progress, and give endless content a stopping point (blocker)

## Forms and input (`rules/forms.md`, 50 rules)

**What to ask and when**

- ★ FORM-01 Ask only what the task needs now (major)
- ★ FORM-02 Never ask for what the system already knows or can work out (major)
- FORM-03 Say why you ask for anything personal (minor)
- FORM-04 Let people continue with incomplete answers (major)
- FORM-05 Order questions as a conversation (minor)
**Structure and steps**

- ★ FORM-06 Use one column, in reading order (minor)
- FORM-07 Reveal dependent fields only when needed, beside their trigger (major)
- FORM-08 Group a long form by topic, with light grouping (minor)
- FORM-09 Show the steps, the position and the earlier answers (major)
- FORM-10 Title the form and say what submitting does (minor)
**Labels**

- ★ FORM-11 Give every field a visible, persistent, linked label (blocker when a control has no accessible name at all, otherwise major)
- FORM-12 Put the label above its field, closer to it than to the previous one (minor)
- FORM-13 Write labels short, plain and one question each (major)
- FORM-14 Name every option group and make each control's state unambiguous (major)
**Hints, help and placeholders**

- ★ FORM-15 State every rule, format and limit before the person types (major)
- FORM-16 Put help at the field, short, linked and visible without hover (major when needed help is hover-only or absent, otherwise minor)
- ★ FORM-17 Let no placeholder carry anything essential (major when a rule or the label lives only in the placeholder, otherwise minor)
**Choosing the control**

- FORM-18 Offer the valid answers instead of asking people to type them (major)
- FORM-19 Show few options as radios and treat the dropdown as a last resort (minor)
- FORM-20 Take one value in one input (major)
- FORM-21 Match the date control to the kind of date (major)
- FORM-22 Make each control look and behave as its type (major)
- FORM-23 Make inputs look like inputs, readable and large enough to hit (major)
- FORM-24 Size each field to the answer it expects (minor)
**Input types, autofill and formats**

- ★ FORM-25 Accept any reasonable format and normalise it (major)
- ★ FORM-26 Enable autofill with the right autocomplete tokens (major)
- FORM-27 Give each field the right keyboard and text behaviour (major for number-type misuse, otherwise minor)
- FORM-28 Never truncate, block or silently alter what is typed or pasted (major)
- FORM-29 Never take control of the input away from the person (blocker when typed characters are lost or focus is stolen, otherwise major)
**Required, optional and defaults**

- ★ FORM-30 Mark optional fields with the word "optional" (major when optional and required cannot be told apart, otherwise minor)
- FORM-31 Default to the likely answer, and never preselect on the person's behalf (major for a preselected consent or charge, otherwise minor)
**Validation and errors**

- ★ FORM-32 Keep every answer and let the error be fixed in place (blocker)
- ★ FORM-33 Never show an error before the answer is finished, then choose timing by how hard the field is (major)
- ★ FORM-34 Put each error at its field, say how to fix it, and keep it until fixed (major)
- FORM-35 Announce a failed submit at the top of the form (blocker when a failed submit leaves no visible sign in the viewport, otherwise major)
- FORM-36 Query values that are valid but implausible (major)
**Buttons**

- ★ FORM-37 Give each form one obvious primary action, named for what it does (major)
- ★ FORM-38 Keep the submit button enabled (major)
- FORM-39 Show that the action is in progress and block repeats (major)
- FORM-40 Use real buttons, one submit per form, quiet secondaries and no reset (major)
- FORM-41 Put the primary button under the last field, on the inputs' edge, and keep it in view (minor)
**Passwords, sign-in and sign-up**

- ★ FORM-42 Make passwords easy to enter, check and store (major)
- FORM-43 Keep sign-in plain, conventional and consistently named (minor)
- FORM-44 Answer the predictable doubts on the sign-up form (major on trial or paid sign-up, otherwise minor)
**Search, filters, settings and surveys**

- FORM-45 Build filters from choices, not Boolean logic (minor)
- FORM-46 Keep settings few, readable and on one save model (major for a mixed save model, otherwise minor)
- FORM-47 Write survey questions that everyone can answer (minor)
**Upload and repeating groups**

- FORM-48 Ask for a file only when needed, with limits stated and a native input (major)
- FORM-49 Treat drag and drop as an extra and report every file's state (major)
- FORM-50 Make "add another" predictable: one group, managed focus, named removes (major)

## Feedback, system state and errors (`rules/feedback-errors.md`, 50 rules)

**Acknowledgement and response time**

- ★ FB-01 Acknowledge every action within 0.1 second (major (blocker when a primary action gives no acknowledgement at all))
- ★ FB-02 Show the busy state on the control and stop double submission (major)
- ★ FB-03 Past one second show work in progress; past ten show how much remains (major)
- FB-04 Say in words what the wait is for (minor (major for operations over a few seconds))
- FB-05 Do not flash a loader, and choose the indicator by duration (minor)
- FB-06 Fill a page load with the shape of the content, and do not let it jump (minor)
- FB-07 Show the important part first and stay usable on a slow connection (major)
- FB-08 A long operation shows it is alive, how much remains, and whether the user may leave (major)
- FB-09 Make long operations cancellable (major)
- FB-10 Keep progress indicators truthful (minor)
- FB-11 Give continuous feedback during drag, resize and reorder (major)
- FB-12 Apply the expected result at once when failure is rare, and roll back visibly (minor)
- FB-13 Keep feedback motion brief, explanatory and never in the way (minor)
- FB-14 Prepare the likely next step while the user reads (minor)
- FB-15 Do not let weighty work look as if nothing happened, and add no fake delay (minor)
**Visibility of state**

- ★ FB-16 The current state can be read from the screen without interaction (major)
- FB-17 Show an item's status on the item, with more than colour (major)
- FB-18 Avoid modes; make any that remain impossible to miss (major)
- FB-19 Say so when the system acts or changes something by itself (major)
- FB-20 Keep work automatically and show the saved state (major)
- FB-21 Make a changed screen look changed, near where the user is looking (major)
- FB-22 Show progress through a multi-step process (minor)
- FB-23 Show the result of each small change at once in creation tools (major)
- FB-24 Mark unfinished work so it can be resumed (minor)
**Success and confirmation**

- ★ FB-25 After a consequential action the user can tell it worked and what changed (major)
- FB-26 Do not interrupt to report that things went as expected (major)
- FB-27 A confirmation says what happens next (major)
**Notifications, toasts and modals**

- ★ FB-28 Match the channel to the stakes (major)
- FB-29 Keep routine feedback quiet so that important feedback stands out (major)
- FB-30 Leave messages on screen long enough to be read (minor)
- FB-31 Keep the software's own problems to itself (major)
- FB-32 A badge or notification says what needs doing and leads there (minor)
- FB-33 Survey and rating prompts wait until the task is done (major)
**Empty, loading and error as distinct states**

- ★ FB-34 Never show "empty" while still loading (major)
- ★ FB-35 Every collection has a designed empty state that points forward (major)
- FB-36 Tell the kinds of empty apart (major)
**Error prevention**

- FB-37 Remove the cause of an error before writing its message (major)
- FB-38 Show unavailable actions as unavailable, and say why (minor)
- FB-39 Show the outcome before a costly or hard-to-reverse commitment (major (minor for light, easily reversed choices))
**Undo, confirmation and destructive actions**

- ★ FB-40 Make every data-changing action reversible (blocker when user data is lost with no recovery; otherwise major)
- ★ FB-41 Confirm only what cannot be undone (major)
- ★ FB-42 A confirmation names the object, the consequence and the outcomes (major)
- FB-43 Undo is easy to find and stays available (major)
**Error reporting and recovery**

- ★ FB-44 Never lose what the user entered (blocker when a long form or an editor loses work; otherwise major)
- ★ FB-45 Report a failure at once; nothing fails silently (blocker)
- ★ FB-46 Put the message at its cause, inside the user's view (major (blocker when the only message is off screen))
- FB-47 Mark errors with more than colour, and keep red for errors (major)
- ★ FB-48 Every error says what happened and offers the way forward (major (blocker when it ends a core flow))
- FB-49 A system failure owns the fault and says what was saved (major (blocker when the user cannot tell whether a payment, send or save went through))
- FB-50 Error pages keep the site around them and offer ways on (major)

## Interface copy and content (`rules/copy-content.md`, 51 rules)

**Vocabulary and terms**

- ★ COPY-01 Use the words the audience uses (major)
- ★ COPY-02 Keep identifiers and raw system values out of visible text (major)
- ★ COPY-03 One term per concept, one concept per term (major)
- COPY-04 Name things by the task, not the implementation (major)
- COPY-05 Text built from data reads correctly for every value (major)
- COPY-06 Write copy that survives translation (minor)
**Buttons, links and titles**

- ★ COPY-07 Buttons name the specific action, verb first (major)
- ★ COPY-08 Link labels stand alone and keep their promise (major)
- ★ COPY-09 Paired actions have clearly different, predictable results (blocker for destructive or paid actions, otherwise major)
- COPY-10 Trigger, title and primary button share the same words (major)
- COPY-11 Titles name the task or the object (minor; major for destructive confirmations)
- COPY-12 Keep button labels to three words or fewer (minor)
- COPY-13 Passive labels are short noun or adjective phrases, never verbs (minor; major when state and action are confused)
- COPY-14 Use sentence case consistently, and no all caps (minor)
- COPY-15 A field label names the task in its context (minor)
- COPY-16 Parallel items share one grammatical form (minor)
**Confirmations, notifications and messages**

- ★ COPY-17 A confirmation names the action, the object and the consequence (major)
- COPY-18 Progress and success text reuse the button's verb (minor)
- ★ COPY-19 Messages never blame or alarm the user (major)
- ★ COPY-20 A failure message gives the cause and the next step (major)
- COPY-21 One request per message (minor)
- COPY-22 A notification earns its interruption and leads with what to do (major)
- COPY-23 A notification makes sense away from its screen (minor)
**Voice and tone**

- COPY-24 The product speaks in one voice (minor; major when the outlier is an error, payment or security screen)
- ★ COPY-25 Tone follows the user's situation (major)
- COPY-26 Strings pass the say-it-aloud test (minor)
- COPY-27 Address the user directly, in simple active sentences (minor)
- COPY-28 In a working tool, recurring text is short, literal and neutral (minor)
- COPY-29 Humour and celebration are rare and placed at peaks (minor)
- COPY-30 No happy talk, marketese or faux sincerity (minor)
- COPY-31 Address is inclusive and gender-neutral (minor)
**Concision and scanning**

- ★ COPY-32 Every string earns its place (major)
- ★ COPY-33 Break text so it can be scanned (major)
- COPY-34 Put the most informative words first (major)
- COPY-35 Sentences are plain and readable (minor)
- COPY-36 Descriptions fit in three short lines (minor)
- COPY-37 Instructions are a short phrase at the point of use (minor; major when the hidden instruction is needed to complete the task)
- COPY-38 Helper text appears only where and when a question exists (minor)
- COPY-39 Explain a non-obvious setting by its effect (minor)
- COPY-40 Fold the label into the value where the value explains itself (minor)
- COPY-41 Show quantities as computed results with units and context (major)
**Trust, reassurance and honesty**

- ★ COPY-42 Prices, limits and a way to get help are findable before commitment (major)
- ★ COPY-43 Choices are worded straight and persuasion is truthful (blocker for trick wording and false claims, major for guilt wording)
- COPY-44 No asterisk or fine print takes back the main text (major on pricing and plan screens, otherwise minor)
- COPY-45 The answer to a predictable question is on the screen where it arises (major on commitment screens, otherwise minor)
- COPY-46 Reassurance sits beside the commit button (minor)
- COPY-47 A call to action states what the user gets (major)
- COPY-48 A permission or sensitive-data request comes with its reason (major)
- COPY-49 Options to choose between are described on the same terms (major)
**First impressions and questions**

- ★ COPY-50 The first screen says what this is and what you can do here (blocker when a newcomer cannot tell what the product is, otherwise major)
- COPY-51 Ask only questions people can answer truthfully (major)

## Layout, visual hierarchy, colour and typography (`rules/visual.md`, 50 rules)

**Hierarchy and emphasis**

- ★ VIS-01 Make the most important element the most prominent (major)
- ★ VIS-02 One primary action per view (major)
- ★ VIS-03 Ration emphasis so the target pops out (major)
- ★ VIS-04 Put the purpose and main action in the first screenful, and show that more follows (major)
- VIS-05 Do not make important content look or sit like an advert (major)
- ★ VIS-06 Keep destructive controls apart from routine ones, and quiet (major)
- VIS-07 Build hierarchy with weight and colour before size (major)
- VIS-08 Make heading levels distinct, ordered, and sized for their role (minor)
**Grouping and structure**

- ★ VIS-09 Let spacing encode what belongs together (major)
- ★ VIS-10 Same function, same look; different function, different look (major)
- VIS-11 Enclose only what belongs together (minor)
- VIS-12 Divide the screen into clearly defined, nameable regions (major)
- VIS-13 Put controls on or next to what they affect, in matching order (major)
**Layout and density**

- VIS-14 Follow web conventions for placement (major)
- VIS-15 Keep one visual framework, and keep things where users left them (major)
- VIS-16 Give the main content the largest share of the screen (major)
- VIS-17 Give prominence by frequency of use (major)
- VIS-18 Match density to the kind of use, and give elements room (major)
- VIS-19 Do not make users manage the layout (major)
- VIS-20 Remove what carries no information (minor)
- VIS-21 Choose the sectioning pattern by how the content is read (major)
**Spacing, sizing and alignment**

- VIS-22 Take spacing and sizes from one constrained scale (major)
- VIS-23 Align elements on a few shared edges and baselines (minor)
- VIS-24 Do not stretch content to fill the screen (major)
**Typography**

- ★ VIS-25 Keep text large enough and dark enough to read (major)
- ★ VIS-26 Keep line length between about 45 and 75 characters (major)
- VIS-27 Set line height by text size and line length (minor)
- VIS-28 Use a small fixed type scale (minor)
- VIS-29 Align text to the reading edge (minor)
- VIS-30 Use a legible typeface, normal weights and sparing capitals (minor)
**Colour and contrast**

- ★ VIS-31 Never signal with colour alone (major)
- VIS-32 Make meaningful colours easy to tell apart (major)
- VIS-33 Use a defined palette, with each colour meaning one thing (major)
- VIS-34 Handle text on coloured backgrounds deliberately (minor)
- VIS-35 Give links one treatment, and colour them only where it helps (minor)
**Signifiers**

- ★ VIS-36 Make everything interactive look interactive without hover (major)
- ★ VIS-37 Let nothing static look interactive (major)
**Depth, borders and decoration**

- VIS-38 Separate with space, tone or shadow before borders (minor)
- VIS-39 Keep depth cues consistent, and overlays clearly in front (minor)
- VIS-40 Keep decoration restrained and free of borrowed mechanics (minor)
**Images, icons, lists and data**

- VIS-41 Label icons unless they are universal, and keep them in balance with text (major)
- VIS-42 Contain images the layout does not control (major)
- VIS-43 Match list presentation to what distinguishes the items (minor)
- VIS-44 Show options that must be compared side by side (major)
- VIS-45 Present data so it is read by perception, not calculation (minor)
**Responsive layout and robustness**

- ★ VIS-46 Linearise into one column on small screens (blocker)
- VIS-47 On small screens, lead with content and hide nothing needed (major)
- ★ VIS-48 Make the layout survive real content (major)
- VIS-49 Leave space between adjacent targets (major)
- ★ VIS-50 Look finished (major)

## Accessibility and inclusive markup (`rules/accessibility.md`, 50 rules)

**Names, roles and the right element**

- ★ A11Y-01 Use links to navigate and buttons to act (blocker)
- ★ A11Y-02 Give every control an accessible name (blocker)
- ★ A11Y-03 Write link and button names that make sense alone (major)
- A11Y-04 Prefer a visible label to an icon alone, and never rely on title (major)
- A11Y-05 Expose toggle state, and change the label or the state, not both (major)
- A11Y-06 Give each card one primary link, in its heading (minor (major when interactive elements are nested in a link))
- A11Y-07 Mark up groups of like items as lists (minor)
- A11Y-08 Warn before a link opens a new tab or leaves the site (minor)
**Keyboard and focus**

- ★ A11Y-09 Make every function work from the keyboard (blocker)
- ★ A11Y-10 Show a clear focus indicator on every focusable element (blocker)
- A11Y-11 Keep focus order in reading order and navigation in the same place (major)
- ★ A11Y-12 Never drop focus when the focused element disappears (major)
- A11Y-13 Make only interactive, visible elements tab stops (major)
- A11Y-14 Move focus only when the user asked for a new context (major)
- A11Y-15 Put revealed content right after its trigger (major)
**Document, headings and landmarks**

- ★ A11Y-16 Use headings to describe structure, not size (major)
- ★ A11Y-17 Provide one main landmark and a skip link as the first tab stop (major)
- A11Y-18 Give each page and view a unique, front-loaded title (major)
- A11Y-19 Declare the page language (major)
- A11Y-20 Frame the page with landmarks and label the repeated ones (major)
- A11Y-21 Mark the current page in the navigation by more than colour (major)
- A11Y-22 Build navigation as a list of links inside nav (major)
- A11Y-23 Keep core content usable before the script runs (major on marketing and published pages, minor on authenticated app shells)
**Widgets**

- ★ A11Y-24 Build a modal as a real dialog, and only when the task must interrupt (blocker)
- A11Y-25 Make the navigation toggle a labelled button with aria-expanded (major)
- A11Y-26 Build a disclosure as a button inside the heading (major)
- A11Y-27 If it looks like tabs, build it as tabs (major)
- A11Y-28 Do not dress navigation as tabs, and manage focus on a route change (major)
- A11Y-29 Show tooltips on focus as well as hover, and build click-to-reveal help as a button (major (minor for a toggletip that works but is not announced))
- A11Y-30 Use ARIA menu roles only for action menus, with the full keyboard behaviour (major)
- A11Y-31 Do not hide site structure in hover-only dropdowns (minor (major when submenu items cannot be reached by keyboard or touch))
- A11Y-32 Label disclosures by their content and let deep links open them (minor)
**Live regions and notifications**

- ★ A11Y-33 Announce status changes through a live region, without moving focus (major)
- A11Y-34 Say a notification's type in text and give it time (major for auto-dismissing errors, minor otherwise)
- A11Y-35 Do not over-announce (minor)
**Images and text alternatives**

- ★ A11Y-36 Give every image a deliberate text alternative (major (blocker when the image is the only content of a control, see A11Y-02))
**Tables**

- A11Y-37 Mark up tabular data as a real table with scoped headers and a caption (major)
- A11Y-38 Give sortable columns a sort button and aria-sort (major)
- A11Y-39 Let wide tables scroll inside a focusable, labelled region (major)
**Contrast and colour**

- ★ A11Y-40 Meet text contrast: 4.5:1, or 3:1 for large text (blocker for essential text, major otherwise)
- ★ A11Y-41 Never signal by colour alone (major)
- A11Y-42 Make links in running text distinguishable without colour (major)
- A11Y-43 Give text over images consistent contrast (major)
- A11Y-44 Survive forced colours and high-contrast modes (minor)
- A11Y-45 Do not refer to controls by position, colour or shape alone (minor)
**Zoom, motion and target size**

- ★ A11Y-46 Make targets big enough, spaced apart and active over their whole shape (major (blocker for a primary action on mobile))
- ★ A11Y-47 Never block zoom (blocker)
- A11Y-48 Keep content intact at 200 percent zoom and 320 px width (major)
- A11Y-49 Use motion sparingly, never autoplay, and honour reduced motion (major)
- A11Y-50 Respect the user's settings and never impose a time limit they cannot extend (major)

## Review method and reporting (`rules/method.md`, 48 rules)

**Framing**

- ★ METHOD-01 State the question and the decision before looking (blocker)
- ★ METHOD-02 Name one user and the goal they came with (major)
- METHOD-03 Declare the scope, the depth and the stopping rule (minor)
**Tasks and scenarios**

- ★ METHOD-04 Organise the review around tasks that matter or worry (major)
- METHOD-05 Write each task as a scenario with a goal and a reason, never the steps (major)
- ★ METHOD-06 Keep the screen's words out of the scenario (major)
- METHOD-07 Give each task an observable finish line and a point to give up (major)
- METHOD-08 Start from a clean, realistic state and dry-run the scenario (major)
**The walkthrough**

- ★ METHOD-09 Walk as a first-time user and never rescue the walk (blocker)
- ★ METHOD-10 Log every stall, wrong turn and backtrack (major)
- METHOD-11 Record looking, trying and expecting at every step, and every surprise (major)
- METHOD-12 Write a first-glance note before touching anything (major)
- METHOD-13 Walk first, diagnose afterwards (minor)
- METHOD-14 Cover the unhappy paths and viewpoints unlike your own (major)
**Heuristic evaluation and its limits**

- ★ METHOD-15 Write predictions as predictions (major)
- METHOD-16 Name the yardstick and cite it in every inferred finding (major)
- ★ METHOD-17 Say what kind of review this is and what it could not see (major)
- METHOD-18 Use more than one independent pass and reconcile (minor)
**Evidence versus opinion**

- ★ METHOD-19 Tag every finding as observed, inferred, assumed or opinion (blocker)
- ★ METHOD-20 Report behaviour, not taste (major)
- METHOD-21 Split each finding into what was seen, what it means and what to do (major)
- METHOD-22 Make every observation traceable (major)
- METHOD-23 Count only observed behaviour as evidence (major)
- METHOD-24 State every number with its source, sample and period (major)
- METHOD-25 Give confidence and the cheapest confirming check for serious findings (minor)
**Severity rating**

- ★ METHOD-26 Rate every finding on one scale: blocker, major, minor (major)
- METHOD-27 Derive severity from impact, frequency and persistence, after the walk (major)
**Triage**

- ★ METHOD-28 Keep the worst ten, ranked, built from the top three per task (major)
- METHOD-29 Order by effect on the goal, not by count (minor)
- METHOD-30 Leave out what users recover from and what nobody saw (minor)
- METHOD-31 Group findings into patterns before listing them (minor)
**Fixes**

- ★ METHOD-32 Give the smallest fix that removes each problem, one per finding (major)
- METHOD-33 Tweak before redesigning, and try removal before addition (major)
- METHOD-34 Trace each error to a cause in the design and match the fix to it (minor)
- METHOD-35 Report the problem behind a feature request, not the feature (minor)
- METHOD-36 Walk it again after the fix (major)
**Assumptions and tests**

- ★ METHOD-37 List the assumptions and name the riskiest two or three (major)
- METHOD-38 Give a cheap test for each of the riskiest assumptions (major)
- METHOD-39 Recommend watching real people, in small rounds, without leading them (major)
- METHOD-40 Read test results as reduced risk, not proof (minor)
**Outcome fit**

- METHOD-41 Name the outcome the flow serves and how it is measured (major)
- METHOD-42 Check the need behind the screen (major)
- METHOD-43 Ask what the design was compared against (minor)
**Biases**

- METHOD-44 Never excuse a stall with user error, training or the docs (major)
- METHOD-45 Argue against your own top findings (minor)
- METHOD-46 Declare what tilts the reviewer (minor)
**The report's shape**

- ★ METHOD-47 Lead with the answer (major)
- METHOD-48 Keep personal data out of the report (major)
