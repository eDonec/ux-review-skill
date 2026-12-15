# Laws of UX (Yablonski): review ruleset

## Resource

- Title: "Laws of UX: Using Psychology to Design Better Products & Services", 2nd edition (O'Reilly, 2024), by Jon Yablonski, together with the companion site lawsofux.com (30 entries at the time of reading).
- Thesis: people come to an interface with a fixed perceptual and cognitive "blueprint" (limited attention, limited working memory, learned expectations, predictable biases), so a design is good to the degree it fits that blueprint and not the other way round. Each "law" is a psychology finding or heuristic restated as a design constraint, with a key technique or consideration attached. The book closes with an ethics chapter (the same psychology can be used to exploit people) and a chapter on turning the laws into a team's own design principles.
- Book chapters (ten laws, then two closing chapters): Jakob's Law, Fitts's Law, Miller's Law, Hick's Law, Postel's Law, Peak-End Rule, Aesthetic-Usability Effect, von Restorff Effect, Tesler's Law, Doherty Threshold, With Power Comes Responsibility, Applying Psychological Principles in Design. The site adds twenty more entries: the Gestalt laws (proximity, similarity, common region, uniform connectedness, Prägnanz), goal-gradient, serial position, Zeigarnik, Parkinson, Pareto, Occam, chunking, cognitive load, working memory, mental model, selective attention, flow, paradox of the active user, choice overload, cognitive bias.

## Sources read

Fetched (2026-12-15), each law page's definition, takeaways and origins:

- https://lawsofux.com/ (full list of 30 laws)
- https://lawsofux.com/book/ (what the 2nd edition adds: paradox of choice, complexity bias, flow, accessibility, paradox of the active user, personalization, contextual inquiry, user interviews, eye-tracking)
- https://lawsofux.com/jakobs-law/, /fittss-law/, /hicks-law/, /millers-law/, /postels-law/, /peak-end-rule/, /aesthetic-usability-effect/, /von-restorff-effect/, /teslers-law/, /doherty-threshold/
- https://lawsofux.com/choice-overload/, /cognitive-load/, /paradox-of-the-active-user/, /selective-attention/, /flow/, /goal-gradient-effect/, /serial-position-effect/, /zeigarnik-effect/, /parkinsons-law/, /pareto-principle/, /occams-razor/, /chunking/, /cognitive-bias/, /mental-model/, /working-memory/
- https://lawsofux.com/law-of-common-region/, /law-of-proximity/, /law-of-similarity/, /law-of-uniform-connectedness/, /law-of-prägnanz/

Not fetched: the O'Reilly table of contents (HTTP 403) and the book text itself. Everything attributed to a book chapter beyond the site's takeaways (the touch-target table, the response-time bands, the named examples, the ethics chapter's list of persuasive patterns, the closing chapter's method) comes from prior knowledge of the book and is marked medium or low confidence where I could not confirm it. The order of the two closing chapters in the 2nd edition is not confirmed.

Thresholds: the site states only two numbers of its own (400 ms; working memory of 4 to 7 chunks fading in 20 to 30 seconds). The pixel sizes below are the platform figures the book's Fitts chapter cites (Apple 44 pt, Material 48 dp, WCAG 44 CSS px, NN/g 1 cm), plus WCAG 2.2's 24 px minimum, which I add as the current floor and label as mine.

## Core ideas

- Familiarity is a feature. Users arrive with mental models built on every other site; each deviation from convention costs learning, so it must buy something.
- Attention and working memory are the scarce resources. Roughly 4 to 7 chunks, fading in 20 to 30 seconds; every element on screen that does not serve the task (extraneous load) spends them.
- Decision time grows with the number and complexity of choices; pointing time grows with distance and shrinks with target size. Both are costs the layout sets.
- Complexity is conserved. It cannot be removed, only moved; the question on every screen is whether the system or the user is carrying it, and the system should.
- Perception groups before it reads. Proximity, similarity, shared regions and connecting lines tell the user what belongs together before any label does, so grouping cues must match the real structure.
- Emphasis is relative and a budget. One thing stands out only if the rest does not; over-emphasis, ad-like styling and simultaneous changes are filtered out (banner and change blindness).
- Time is felt, not measured. Under 400 ms feels like a conversation; beyond that the wait must be acknowledged, filled and given a visible end.
- Memory of an experience is its peak and its end, with negatives weighted more heavily; and incomplete, visibly progressing tasks pull people forward.
- Be liberal in what you accept and conservative in what you emit: tolerate any input, device, language and ability; return something predictable and accessible.
- A good-looking interface is judged more usable and forgiven more, which also hides problems from a reviewer; and the same psychology that helps can manipulate, so intent is part of the review.

## Rules

### Conventions and mental models

### LAWS-01 Use the conventional pattern for a common job
- Rule: Standard jobs (primary navigation, search, sign-in, cart and checkout, settings, tables, form controls, a logo linking home) use the placement, appearance and behaviour users know from other products. A deviation passes only if the reviewer can name what the user gains.
- Why: Jakob's Law; people transfer expectations from familiar products, and anything they must relearn takes attention from their task.
- Applies to: navigation | layout | flows
- Check by eye: Can a first-time visitor guess where navigation, search, account and the primary action are without scanning? Does any control look like one thing and behave like another?
- Check by tool: Presence and position of landmark roles (`banner`, `navigation`, `search`, `main`); logo is a link to `/`; links are `<a>`, actions are `<button>`; native controls (checkbox, radio, select) or ARIA roles that match their look.
- Severity when broken: major
- Source: Ch. 1 Jakob's Law; site "Mental Model". Confidence high.

### LAWS-02 A control looks like what it does
- Rule: A toggle is used for an immediate on/off, a radio group for one-of-many, a checkbox for many-of-many, a button for an action, a link for navigation. No control borrows another's appearance.
- Why: Form controls carry mental models from their physical counterparts; a mismatch between look and behaviour is a mental model conflict.
- Applies to: forms | navigation
- Check by eye: Toggles that need a Save press, links styled as buttons that navigate away mid-task, radio-looking controls that allow several selections.
- Check by tool: Compare element or `role` against behaviour: `role="switch"` inside a form with a submit; `<a>` without `href`; `<div>` with click handler and no role.
- Severity when broken: major
- Source: Ch. 1 Jakob's Law (form controls example). Confidence high.

### LAWS-03 Soften a redesign
- Rule: A significant change to a familiar interface offers a transition: a preview or opt-in, a way back to the old version for a limited time, or at least an announcement pointing to what moved.
- Why: Jakob's Law takeaway; a sudden change breaks the mental model users built on the old version (the book's example is YouTube's opt-in 2017 redesign).
- Applies to: flows | onboarding | research and process
- Check by eye: After a redesign, is there a "what changed" notice, an opt-in or a revert? Did key actions move without a pointer?
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 1 Jakob's Law. Confidence high.

### LAWS-04 Use the user's vocabulary and structure, not the system's
- Rule: Labels, navigation groups and the order of steps follow how users think about the task, not the data model or the team structure. Internal terms, ids and implementation states do not appear in the interface.
- Why: Mental model; good experiences come from the design model matching the user's model, and the gap is closed by research (interviews, personas, journey maps, card sorting).
- Applies to: copy | navigation | content
- Check by eye: Jargon, internal product names, menu groups that mirror departments or database tables, a step order that follows the back end.
- Check by tool: Scan visible text for snake_case, camelCase, raw enum values, UUIDs and error codes shown without a plain explanation.
- Severity when broken: major
- Source: Site "Mental Model"; Ch. 1; Ch. 4 (card sorting as the key technique). Confidence high.

### Targets and reach (Fitts)

### LAWS-05 Make interactive targets big enough
- Rule: Every touch target is at least 44 by 44 CSS px (48 by 48 where the product follows Material). On pointer-only layouts no target is under 24 by 24 CSS px. A small glyph passes if padding brings its hit area to size.
- Why: Fitts's Law; acquisition time and error rate rise as the target shrinks. The book cites Apple 44 pt, Material 48 dp, WCAG 44 CSS px and NN/g 1 cm by 1 cm.
- Applies to: accessibility | layout | forms
- Check by eye: Icon-only buttons, close crosses, table row actions, pagination numbers, inline links in dense lists, checkbox and radio glyphs without clickable labels.
- Check by tool: `getBoundingClientRect()` of every `a, button, input, select, textarea, [role=button], [tabindex]`; flag width or height under 44 at touch viewports and under 24 anywhere.
- Severity when broken: major (blocker for a primary action on mobile)
- Source: Ch. 2 Fitts's Law, touch-target table. Confidence high for the principle, medium for the exact table as recalled; the 24 px floor is WCAG 2.2 and my addition.

### LAWS-06 Space adjacent targets
- Rule: Neighbouring targets have at least 8 CSS px between their hit areas, and a destructive action is never the immediate neighbour of a frequent one without extra separation.
- Why: Fitts's Law takeaway (ample spacing); fast movement to a small target lands near it, so close neighbours get hit by mistake.
- Applies to: layout | forms | accessibility
- Check by eye: Tight icon toolbars, Delete beside Edit, Cancel touching Submit, stacked links in a footer on mobile.
- Check by tool: Pairwise distance between bounding boxes of interactive elements; flag gaps under 8 px, and any overlap.
- Severity when broken: major
- Source: Ch. 2 Fitts's Law (the 8 dp figure is Material's, cited from memory). Confidence medium.

### LAWS-07 Put the action where the attention and the hand already are
- Rule: The primary action of a form or dialog sits directly after the last field or content it concerns, not across the screen. On mobile, primary actions sit in the easy thumb zone (lower and central), not the top corners.
- Why: Fitts's Law; time grows with distance from the current focus, and reach on a phone is uneven.
- Applies to: forms | layout | flows
- Check by eye: A Save button in a far header while editing at the bottom; a submit separated from the last input by unrelated content; the main mobile action in the top left.
- Check by tool: Distance between the last form control and the submit button's box; vertical position of the primary button as a share of the viewport height at mobile widths.
- Severity when broken: minor
- Source: Ch. 2 Fitts's Law. Confidence high.

### LAWS-08 Make the label part of the target
- Rule: Clicking a field's label focuses or toggles the field, and a row or card that reads as one item is clickable across its whole area, not only on its text.
- Why: Fitts's Law; enlarging the effective target with associated labels costs nothing visually.
- Applies to: forms | accessibility
- Check by eye: Click the text beside a checkbox or radio; click the empty part of a list row or card.
- Check by tool: Every `input`, `select`, `textarea` has a `<label for>` or wrapping label; compare a card's box with its anchor's box.
- Severity when broken: minor
- Source: Ch. 2 Fitts's Law. Confidence medium.

### Choices and decisions (Hick, choice overload)

### LAWS-09 One screen, one primary action
- Rule: Each view has at most one visually primary action; other actions are visibly secondary or tertiary.
- Why: Hick's Law and von Restorff; decision time rises with competing options, and emphasis works only by contrast.
- Applies to: visual hierarchy | flows
- Check by eye: Squint at the screen: does exactly one button stand out? Two filled buttons side by side is a fail.
- Check by tool: Count elements using the primary button style per view or per dialog; flag more than one.
- Severity when broken: major
- Source: Ch. 4 Hick's Law; Ch. 8 von Restorff. Confidence high.

### LAWS-10 Cut the options at a time-critical decision
- Rule: Where the user must decide quickly or often (main navigation, a toolbar, a first-run choice, a checkout step), options at one level are few enough to scan at a glance; longer sets are grouped under headings, filtered or searched. There is no fixed number: fail when options are ungrouped and the reviewer cannot summarise them after one look.
- Why: Hick's Law; time to decide grows with the number and complexity of choices.
- Applies to: navigation | flows | forms
- Check by eye: Flat menus of a dozen ungrouped items; a settings page that is one long undivided list; a select of 50 unsorted values with no search.
- Check by tool: Count children per nav level, items per menu, options per `<select>`; flag ungrouped sets over about 7 to 9 and selects over about 15 without search or `optgroup` (my thresholds, as prompts for judgment, not the book's).
- Severity when broken: major
- Source: Ch. 4 Hick's Law. Confidence high for the rule; the counts are mine.

### LAWS-11 Recommend one
- Rule: When several options are offered for the same decision (plans, templates, methods), one is marked as the recommended or default, with the reason stated or evident.
- Why: Hick's Law takeaway; highlighting a recommended option removes the decision for users with no strong preference.
- Applies to: flows | visual hierarchy | forms
- Check by eye: Pricing tiers or setup choices all drawn identically; radio groups with nothing preselected where a sensible default exists.
- Check by tool: Radio groups with no `checked`; option sets where no element carries a distinct class, badge or `aria-describedby`.
- Severity when broken: minor
- Source: Ch. 4 Hick's Law. Confidence high.

### LAWS-12 Make comparable options comparable
- Rule: Options the user must compare are shown side by side with the same attributes in the same order, and large catalogues provide search and filters up front.
- Why: Choice overload; too many options degrade the decision and the feeling about it, and comparison across screens loads working memory.
- Applies to: layout | content | flows
- Check by eye: Plans on separate pages, feature lists in a different order per plan, a gallery of 60 templates with no filter.
- Check by tool: Count items in a listing against the presence of a search input or filter controls; compare the row labels across pricing columns.
- Severity when broken: major
- Source: Site "Choice Overload"; "Working Memory". Confidence high.

### LAWS-13 Split a long task into steps, and reveal advanced options on demand
- Rule: A task with many inputs or decisions is divided into steps or sections of related fields, with rarely needed options behind a clearly labelled disclosure. New users see a reduced first-run surface.
- Why: Hick's Law takeaways (break complex tasks down; progressive onboarding) and cognitive load.
- Applies to: forms | onboarding | flows
- Check by eye: One screen asking for everything; advanced settings mixed in with required ones; a first run that shows the whole product at once.
- Check by tool: Count form controls per view; flag forms over about 10 to 12 visible controls with no `fieldset`, heading or step structure (my threshold).
- Severity when broken: major
- Source: Ch. 4 Hick's Law. Confidence high.

### LAWS-14 Do not simplify into abstraction
- Rule: Reduction must not remove meaning: an icon without a universally known meaning carries a visible text label, and an overflow menu does not hide a frequently used action.
- Why: Hick's Law and Tesler's Law both warn that over-simplification turns into abstraction, which moves the work back to the user as guessing.
- Applies to: navigation | visual hierarchy | accessibility
- Check by eye: Rows of unlabeled icons; mystery-meat navigation; a core action living only in a kebab menu.
- Check by tool: Buttons whose only content is an `svg` or `img`: flag those with no visible text; separately flag those with no accessible name at all.
- Severity when broken: major
- Source: Ch. 4 Hick's Law (key consideration); Ch. 9 Tesler's Law. Confidence high.

### Memory, chunking and cognitive load

### LAWS-15 Chunk content into labelled groups
- Rule: Content is broken into visually distinct groups with headings and a clear hierarchy; no wall of undivided text, fields or links.
- Why: Miller's Law and chunking; grouped information is scanned, understood and remembered more easily.
- Applies to: content | layout | typography
- Check by eye: Paragraphs longer than a few lines on a task screen, long forms with no section headings, dense tables without grouping.
- Check by tool: Heading outline (`h1` to `h6`) present and nested without skips; paragraphs over about 5 lines or 80 words on app screens; lists of over about 9 items without a subheading.
- Severity when broken: major
- Source: Ch. 3 Miller's Law; site "Chunking". Confidence high for the rule; counts are mine.

### LAWS-16 Format long strings in chunks
- Rule: Long codes and numbers (phone, card, IBAN, reference, verification code) are displayed, and accepted, in conventional groups of about three or four characters.
- Why: Miller's chunking; the book's phone number example shows a grouped string is read and checked far faster than a run of digits.
- Applies to: forms | content
- Check by eye: A 16 or more character identifier shown as one run; a code input that rejects spaces.
- Check by tool: Regex over visible text for unbroken digit or alphanumeric runs longer than about 6; type a spaced value into the matching input and see whether it is accepted.
- Severity when broken: minor
- Source: Ch. 3 Miller's Law. Confidence high.

### LAWS-17 Never cite "seven plus or minus two" to cap a visible list
- Rule: A review does not fail or pass a navigation or list on the number seven. The memory limit applies to what the user must hold in mind, not to items that stay on screen.
- Why: Miller's Law takeaway; the "magical number" is routinely misused to justify arbitrary limits, and capacity varies with the person and context (later work puts it nearer four).
- Applies to: research and process | navigation
- Check by eye: none; this is a rule for the reviewer.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 3 Miller's Law (key consideration). Confidence high.

### LAWS-18 Do not make the user carry information across screens
- Rule: Anything needed to complete a step is visible on that step: earlier choices are summarised, the comparison stays on screen, a code or instruction is not shown on one screen and demanded on another.
- Why: Working memory holds about 4 to 7 chunks for 20 to 30 seconds; the system, not the user, should carry the load.
- Applies to: flows | forms | feedback and state
- Check by eye: A review step that does not show what was entered; instructions in a modal that closes before the action; "enter the id from the previous page".
- Check by tool: none
- Severity when broken: major
- Source: Site "Working Memory". Confidence high.

### LAWS-19 Support recognition: show where I am and what I have seen
- Rule: The current location is marked (active navigation item, breadcrumb or title), visited or completed items are distinguishable from new ones where that matters, and recent items or choices are offered instead of asking for recall.
- Why: Working memory; recognition is far cheaper than recall, and people lose track of what they have already seen.
- Applies to: navigation | feedback and state
- Check by eye: No active state in the navigation; a multi-level area with no breadcrumb; a checklist where done and not done look alike.
- Check by tool: Exactly one `aria-current` in each navigation; `a:visited` computed colour differs from `a:link` on content pages; breadcrumb landmark on pages deeper than two levels.
- Severity when broken: major
- Source: Site "Working Memory". Confidence high.

### LAWS-20 Remove extraneous load
- Rule: Every element on a task screen (image, border, icon, label, animation, message) can be justified by the task; decoration and repetition that do not aid understanding are removed, and the reviewer names what could go.
- Why: Cognitive load; extraneous load spends mental resources without helping the user, on top of the intrinsic load of the task itself. Occam's razor: review by removing until nothing more can go without loss of function.
- Applies to: layout | visual hierarchy | content
- Check by eye: Decorative illustrations beside a form, repeated explanatory text, several borders nested inside one another, promotional banners in a working view.
- Check by tool: Count DOM nodes, distinct font sizes, distinct colours and nested bordered containers per view as a noise signal; flag looping animations.
- Severity when broken: minor (major on a critical task screen)
- Source: Site "Cognitive Load", "Occam's Razor". Confidence high.

### Grouping and structure (Gestalt)

### LAWS-21 Spacing must encode relatedness
- Rule: Related items are closer to each other than to unrelated items: the gap inside a group is clearly smaller than the gap between groups, and a label is nearer its own field than the neighbouring one.
- Why: Law of proximity; nearness is read as grouping before any text is read.
- Applies to: layout | forms
- Check by eye: Equal spacing everywhere; a label floating midway between two fields; a heading closer to the section above than to its own.
- Check by tool: Measure gaps: label to own control versus to the previous control; heading `margin-top` versus `margin-bottom`; within-group versus between-group gaps (flag ratios under about 1.5, my threshold).
- Severity when broken: major
- Source: Site "Law of Proximity". Confidence high for the rule; the ratio is mine.

### LAWS-22 Use a boundary or background to mark a group, and only for that
- Rule: A border or filled background surrounds things that belong together and nothing else; regions are not nested more than the structure needs.
- Why: Law of common region; a shared, bounded area is read as a group, and it overrides proximity and similarity.
- Applies to: layout | visual hierarchy
- Check by eye: A card that holds unrelated controls; an action for one card sitting outside it; cards inside cards inside panels.
- Check by tool: Depth of nested elements with a visible border or a background that differs from the parent; flag more than two levels.
- Severity when broken: minor
- Source: Site "Law of Common Region". Confidence high.

### LAWS-23 Same function, same look; different function, different look
- Rule: Elements that do the same thing share colour, shape, size and behaviour across the product, and elements that do different things are visibly different. In particular, links and navigation are distinguishable from plain text, and non-interactive text never uses the link or button style.
- Why: Law of similarity; similar-looking things are assumed to share meaning or function.
- Applies to: visual hierarchy | navigation | colour
- Check by eye: Three button styles for the same level of action; a heading in the link colour; a status badge that looks like a button; links indistinguishable inside a paragraph.
- Check by tool: Cluster computed styles of `button`s and `a`s and count distinct variants; find non-interactive elements whose colour equals the link colour; in-text links with no underline and under 3:1 contrast against surrounding text.
- Severity when broken: major
- Source: Site "Law of Similarity". Confidence high.

### LAWS-24 Connect what is connected
- Rule: Steps of a sequence, a control and what it affects, and parts of one item are tied by an explicit visual link (a line, an arrow, a shared frame or colour) when distance alone does not make the relation clear.
- Why: Law of uniform connectedness; visually connected elements read as more related than any other grouping cue.
- Applies to: layout | flows | feedback and state
- Check by eye: A stepper without connecting lines; a filter whose affected list is far away with no tie; a dropdown that opens detached from its trigger.
- Check by tool: none
- Severity when broken: minor
- Source: Site "Law of Uniform Connectedness". Confidence high.

### LAWS-25 Prefer the simple form
- Rule: Icons, illustrations, charts and layouts use the simplest shape and structure that carries the meaning; a layout rests on a visible, regular alignment grid.
- Why: Law of Prägnanz; people resolve complex or ambiguous figures into the simplest form, and remember simple figures better.
- Applies to: visual hierarchy | layout
- Check by eye: Detailed icons at small sizes, ragged left edges, many distinct alignment lines, ornate charts.
- Check by tool: Count distinct left-edge x-positions of text blocks and controls in a view; a high count means no grid.
- Severity when broken: minor
- Source: Site "Law of Prägnanz". Confidence high.

### Emphasis and attention

### LAWS-26 Make the important thing visually distinct, and ration emphasis
- Rule: The key information or action on a screen is the most visually distinct element, and few enough things are emphasised that they do not compete: fail if more than about three elements in a view use the strongest emphasis treatment (accent fill, badge, highlight, motion).
- Why: Von Restorff effect; the item that differs is the one remembered, and emphasis spent everywhere stands out nowhere.
- Applies to: visual hierarchy | colour
- Check by eye: Squint test: what do you see first, and is it what matters? Count badges, highlights and coloured buttons.
- Check by tool: Count elements using the accent colour as background, elements with a badge or "new" marker, and animated elements, per viewport.
- Severity when broken: major
- Source: Ch. 8 von Restorff Effect. Confidence high for the rule; the count is mine.

### LAWS-27 Never signal by colour alone
- Rule: Any state or distinction carried by colour (error, success, selected, required, a chart series, a link) also carries a second cue: text, icon, shape, weight, underline or position.
- Why: Von Restorff takeaway; users with colour vision deficiency or low vision miss colour-only contrast.
- Applies to: accessibility | colour | errors
- Check by eye: View in greyscale: are errors, selections and statuses still distinguishable?
- Check by tool: Invalid fields: `aria-invalid` plus an associated text message, not only a border colour change; status chips contain text or an icon with an accessible name; contrast ratios (4.5:1 text, 3:1 non-text).
- Severity when broken: major
- Source: Ch. 8 von Restorff Effect (key consideration: accessibility). Confidence high.

### LAWS-28 Use motion for emphasis sparingly and respect reduced motion
- Rule: Motion draws attention only to something that needs it, does not loop indefinitely beside content the user is reading, and is disabled or reduced under `prefers-reduced-motion`.
- Why: Von Restorff takeaway; motion is the strongest contrast and can harm users with vestibular or motion sensitivity.
- Applies to: accessibility | feedback and state
- Check by eye: Pulsing badges, auto-advancing carousels, parallax, anything still moving after five seconds.
- Check by tool: `animation-iteration-count: infinite` on non-loading elements; emulate `prefers-reduced-motion: reduce` and compare computed `animation` and `transition`.
- Severity when broken: major
- Source: Ch. 8 von Restorff Effect. Confidence high.

### LAWS-29 Do not make content look like an advertisement
- Rule: Important content and actions are not styled as banners, not placed in the positions ads usually take (a top strip, the right rail), and not mixed in one visual section with promotions.
- Why: Selective attention; banner blindness makes users skip anything that looks like, or sits near, an ad.
- Applies to: visual hierarchy | layout | content
- Check by eye: A critical notice in a colourful full-width strip; the key call to action in a right-hand promo box; upsell cards between real results.
- Check by tool: none (a heuristic: wide, short, image-heavy blocks at the top or right holding the only instance of a key link).
- Severity when broken: major
- Source: Site "Selective Attention"; Ch. 8 (2nd edition). Confidence high.

### LAWS-30 Make a change noticeable, one at a time, near the user's focus
- Rule: When the interface changes in response to an action (a value updates, an error appears, an item is added), the change happens near where the user is looking or is announced, and it does not coincide with other changes elsewhere on the screen.
- Why: Selective attention; change blindness means weakly cued or simultaneous changes go unnoticed.
- Applies to: feedback and state | errors
- Check by eye: Submit a form with an error: is the message where the eye is, or at the top off-screen? Add to a list or cart: does anything visibly confirm it?
- Check by tool: After an action, diff the DOM: is the changed node inside the viewport? Is there an `aria-live` region or focus move? Count regions that changed at once.
- Severity when broken: major
- Source: Site "Selective Attention". Confidence high.

### LAWS-31 Use the first and last positions for what matters
- Rule: In any series (navigation bar, menu, list of benefits, steps), the most important or most used items are first or last, and the least important sit in the middle.
- Why: Serial position effect; primacy and recency make the ends of a series the best remembered.
- Applies to: navigation | content | layout
- Check by eye: Where are the key destinations in the nav bar and tab bar? Is the main point of a list buried third of six?
- Check by tool: Position index of the primary destination or call to action within its navigation list.
- Severity when broken: minor
- Source: Site "Serial Position Effect". Confidence high.

### Complexity and input (Tesler, Postel, Parkinson)

### LAWS-32 The system carries the complexity it can
- Rule: Anything the system already knows or can derive is not asked for: known account data is prefilled, sensible defaults are set, city is derived from postcode, card type from the number, timezone and locale from the browser, a slug from the title.
- Why: Tesler's Law; irreducible complexity lands on either the system or the user, and a week of engineering beats a minute from every user.
- Applies to: forms | flows
- Check by eye: Fields asking for something entered earlier or stored in the profile; empty fields where a default is obvious; asking for both a value and something computable from it.
- Check by tool: Inputs lacking `value` where the session has the data; missing `autocomplete` tokens; a card-type select beside a card number field.
- Severity when broken: major
- Source: Ch. 9 Tesler's Law. Confidence high.

### LAWS-33 Ask for the minimum
- Rule: A form asks only for what the task needs now. Each field has a reason a reviewer can state; optional fields are removed, deferred or clearly marked optional.
- Why: Postel's Law (conservative in what you ask) and Occam's razor; each field is effort, and a shorter form is completed more often.
- Applies to: forms | onboarding
- Check by eye: Phone number on a newsletter form; title, company and address at sign-up; "confirm email" fields.
- Check by tool: Count inputs per form; list those neither `required` nor marked optional; detect duplicate confirmation fields.
- Severity when broken: major
- Source: Ch. 5 Postel's Law. Confidence high.

### LAWS-34 Accept input in any reasonable format and normalise it
- Rule: Inputs accept the variants people actually type (spaces, dashes, case, country prefixes, leading and trailing whitespace, pasted values, local date and number formats) and convert them; a format is never rejected when its meaning is clear, and paste is never blocked.
- Why: Postel's Law; be liberal in what you accept, translate it to what the system needs, and tell the user the result.
- Applies to: forms | errors
- Check by eye: Errors such as "no spaces allowed" or "use format XXX-XXX"; a date that must be typed one exact way.
- Check by tool: Type variant inputs (spaced card number, phone with +, mixed-case email with trailing space) and see whether validation passes; look for `onpaste` prevention and strict `pattern` attributes.
- Severity when broken: major
- Source: Ch. 5 Postel's Law. Confidence high.

### LAWS-35 Set input boundaries and say so before the error
- Rule: Limits on input (length, file type and size, allowed range, required format) are stated beside the field before the user submits, and a violation produces specific feedback naming the limit and how to fix it.
- Why: Postel's Law takeaway: accept variable input, define the boundaries, give clear feedback.
- Applies to: forms | errors | copy
- Check by eye: Password rules revealed only after failing; an upload that fails with "invalid file"; a counter missing on a limited text area.
- Check by tool: Inputs with `maxlength`, `min`, `max`, `accept` or `pattern` but no associated hint (`aria-describedby`); error text that is generic ("Invalid input").
- Severity when broken: major
- Source: Ch. 5 Postel's Law. Confidence high.

### LAWS-36 The layout survives real content and real conditions
- Rule: A view holds up with long and short text, translated strings (allow about 30 to 40 percent expansion over English), missing images, zero, one and thousands of items, 200 percent text zoom, narrow viewports and a slow or failed network.
- Why: Postel's Law as design resilience; the more that is anticipated, the more robust the design, and the book names internationalisation, font-size preferences and progressive enhancement.
- Applies to: layout | accessibility | content | feedback and state
- Check by eye: Truncated or overflowing labels, clipped buttons in another language, a blank screen with no data, a broken grid when one card has a long title.
- Check by tool: Inject long strings and pseudo-localised text; check `scrollWidth > clientWidth`; set the root font size to 200 percent; test at 320 px width; throttle or block requests and look for empty, loading and error states.
- Severity when broken: major
- Source: Ch. 5 Postel's Law. Confidence high for the rule, medium for the expansion figure (commonly cited, recalled from the chapter).

### LAWS-37 Let the task take less time than the user expects
- Rule: Critical forms (checkout, booking, sign-up) support browser autofill, saved details, and the right keyboard and input type per field, so the task is finished faster than expected. Deadlines shown to users match the real time needed.
- Why: Parkinson's Law; a task swells to fill the time allowed, and finishing under the expected time improves the experience.
- Applies to: forms | flows
- Check by eye: Does autofill populate the address and payment form? Does the numeric keypad appear for numbers on mobile?
- Check by tool: `autocomplete` attributes present and correct (`email`, `name`, `tel`, `street-address`, `postal-code`, `cc-number`, `one-time-code`, `new-password`); `type` and `inputmode` suited to the data; no `autocomplete="off"` on personal data.
- Severity when broken: major
- Source: Site "Parkinson's Law". Confidence high.

### LAWS-38 Optimise the frequent path first
- Rule: The few actions that account for most use are reachable in the fewest steps and given the most prominent placement; rare actions are allowed to be further away. The reviewer names the top tasks of the screen and counts the steps to each.
- Why: Pareto principle; a small share of features produces most of the value, so effort and prominence belong there.
- Applies to: navigation | flows | research and process
- Check by eye: A daily action two menus deep while a yearly setting sits on the toolbar; equal weight given to every feature.
- Check by tool: Count clicks, keystrokes and page loads on the top-task paths; with analytics, compare the usage rank of actions against their depth.
- Severity when broken: major
- Source: Site "Pareto Principle". Confidence high.

### Time, feedback and progress

### LAWS-39 Respond within 400 ms
- Rule: Every user action gets visible feedback within 400 ms; aim for about 100 ms for direct manipulation (press, toggle, drag, typing) so it feels instant. If the result itself cannot arrive in 400 ms, an acknowledgement (pressed state, spinner, skeleton, optimistic result) must.
- Why: Doherty threshold; under 400 ms user and system stay in a rhythm and attention holds, beyond it people notice the wait and drift.
- Applies to: feedback and state
- Check by eye: Click each primary control: does anything change at once? Is there a moment where the user wonders whether the click registered?
- Check by tool: Time from input event to next paint that changes the DOM (Event Timing API, INP); flag interactions over 400 ms with no intermediate state; buttons lacking `:active`, disabled or busy states during a request.
- Severity when broken: major (blocker when a primary action gives no acknowledgement at all, since it invites double submission)
- Source: Ch. 10 Doherty Threshold. Confidence high for 400 ms; the 100 ms band is the widely used response-time limit, recalled from the chapter at medium confidence.

### LAWS-40 Fill a wait with structure, not a blank
- Rule: A load longer than about one second shows a skeleton or placeholder in the shape of the coming content, or progressively loaded content, in place of an empty screen or a lone spinner; the layout does not jump when content arrives.
- Why: Doherty threshold; perceived-performance techniques (the book cites skeleton screens and blurred image placeholders) make a wait feel shorter and keep attention.
- Applies to: feedback and state | layout
- Check by eye: Throttle the network and reload: blank page, a centred spinner, or the page's outline?
- Check by tool: Under throttling, screenshot at 500 ms and 1500 ms; measure Cumulative Layout Shift; `img` elements with `width` and `height` or `aspect-ratio`.
- Severity when broken: minor
- Source: Ch. 10 Doherty Threshold. Confidence high for the technique; the one-second trigger is mine.

### LAWS-41 Show progress for a long operation
- Rule: An operation the user must wait on for more than a few seconds (upload, publish, import, generate) shows a progress indicator, determinate where the system can estimate, with what is happening stated in words, and never a frozen screen.
- Why: Doherty threshold takeaway; a progress bar makes a wait tolerable even when it is imprecise.
- Applies to: feedback and state
- Check by eye: Start the longest operation in the flow: is there a bar, a percentage, a step label or a count?
- Check by tool: Presence of `role="progressbar"` with `aria-valuenow`, or `aria-busy` with a live status, during requests exceeding about 3 to 10 seconds.
- Severity when broken: major
- Source: Ch. 10 Doherty Threshold. Confidence high; the second counts are common practice, not the site's.

### LAWS-42 Apply the expected result at once when failure is rare
- Rule: Low-risk, usually successful actions (like, reorder, rename, toggle, add a comment) update the interface immediately and reconcile in the background, with a visible rollback and message if the request fails.
- Why: Doherty threshold; optimistic updates keep the interaction inside the threshold regardless of the network.
- Applies to: feedback and state | errors
- Check by eye: With a throttled network, does a toggle wait for the server before moving? On a forced failure, does it revert and say why?
- Check by tool: Time from click to DOM change versus time to network response; block the request and check for revert plus an error message.
- Severity when broken: minor
- Source: Ch. 10 Doherty Threshold (optimistic UI). Confidence medium.

### LAWS-43 Do not be faster than is believable for consequential work
- Rule: Where an instant answer would make users doubt the work was done (a security scan, a search across sources, a calculation, a save of something valuable), the result is accompanied by an explicit confirmation of what was done, or a brief honest indication of the process; no fake delay is added merely to prolong engagement.
- Why: Doherty threshold key consideration; a response that is too quick can reduce perceived value and trust, and a purposeful short delay can build it.
- Applies to: feedback and state | copy
- Check by eye: After a weighty action, is there a statement of what happened, or did the screen just flicker?
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 10 Doherty Threshold. Confidence medium.

### LAWS-44 Show progress and position in every multi-step flow
- Rule: A flow of more than two steps shows the steps, the current step and what remains (a stepper, "step 2 of 4", a checklist, a completion meter), and the indicator is truthful about the amount of work left.
- Why: Goal-gradient effect; motivation rises as the goal looks closer, so visible progress speeds completion.
- Applies to: flows | onboarding | feedback and state
- Check by eye: Mid-flow, can the user tell how much is left? Do steps appear that the indicator did not announce?
- Check by tool: Stepper markup with `aria-current="step"`; text matching "step N of M"; count real screens against M.
- Severity when broken: major
- Source: Site "Goal-Gradient Effect". Confidence high.

### LAWS-45 Start people with credit, and mark what is unfinished
- Rule: Setup and profile-completion flows count what the user has already done toward the goal (never start at zero when something is done), and incomplete items are shown as incomplete with a direct link to finish them.
- Why: Goal-gradient (endowed progress raises completion) and Zeigarnik (unfinished tasks stay in mind and invite completion).
- Applies to: onboarding | feedback and state
- Check by eye: An onboarding checklist with account creation already ticked; a profile meter; a draft marked as draft with a "continue" action.
- Check by tool: none
- Severity when broken: minor
- Source: Site "Goal-Gradient Effect", "Zeigarnik Effect". Confidence high. Ethics bound: the progress must reflect real remaining work (see LAWS-55).

### LAWS-46 Signal that there is more
- Rule: Where content continues beyond what is visible (below the fold, in a horizontal scroller, in a collapsed section, on later pages), a cue shows it: a partly visible next item, a count, a "show more" control, a scroll affordance.
- Why: Zeigarnik takeaway; users discover and pursue additional content only when its existence is evident.
- Applies to: layout | navigation | content
- Check by eye: A hero that exactly fills the viewport with a hard edge (false bottom); a carousel showing whole cards with no peek, arrows or dots; truncated text with no expand.
- Check by tool: Elements with `overflow: auto|scroll` and `scrollWidth > clientWidth` but no visible controls and no partially clipped child; content boundary aligned with the viewport height at common sizes.
- Severity when broken: minor
- Source: Site "Zeigarnik Effect". Confidence high.

### LAWS-47 Preserve unfinished work
- Rule: Work in progress survives interruption: drafts autosave or the user is warned before losing them, a returning user is brought back to where they stopped, and an expired session does not discard typed input.
- Why: Zeigarnik (interrupted tasks are remembered and people expect to resume) and peak-end (lost work is a strong negative peak); flow depends on not being thrown out of the task.
- Applies to: flows | feedback and state | errors
- Check by eye: Fill half a form, navigate away and back; reload mid-flow; let the session lapse.
- Check by tool: Type into a form, reload or go back and forward, and compare values; presence of a `beforeunload` guard or a saved-draft indicator.
- Severity when broken: major (blocker when substantial work is lost silently)
- Source: Inference from site "Zeigarnik Effect", "Flow" and Ch. 6. Confidence medium; the book does not state it as a rule.

### Emotion, endings and aesthetics

### LAWS-48 Design the end of the flow
- Rule: Every completed task ends on a screen that confirms what happened in specific terms, shows the result or a link to it, and offers the next sensible step. A flow never ends on a bare redirect, a generic "Success" or an unchanged page.
- Why: Peak-end rule; the last moment weighs disproportionately in how the whole experience is remembered.
- Applies to: flows | feedback and state | copy
- Check by eye: Finish the flow: is there a moment of completion, and does it say what was done and what now?
- Check by tool: After the final submit, check for a status region or heading containing a specific confirmation and at least one onward link.
- Severity when broken: major
- Source: Ch. 6 Peak-End Rule. Confidence high.

### LAWS-49 Soften the negative peaks: errors, empty states, waits, dead ends
- Rule: The worst moments of a journey (an error, a failed payment, a 404, an empty state, a long wait, a permission wall) explain what happened in plain, blameless language and always offer a way forward. The reviewer lists these moments for each flow and inspects each one.
- Why: Peak-end rule; negative moments are remembered more vividly than positive ones, so an unhandled failure defines the memory.
- Applies to: errors | feedback and state | copy
- Check by eye: Trigger each failure: is there a message, a cause, a fix, and a button? Does an empty list teach how to fill it?
- Check by tool: Request a non-existent URL and force 4xx and 5xx responses: is the page branded, and does it contain links or a retry? Error text containing raw codes, stack traces or "something went wrong" alone.
- Severity when broken: major
- Source: Ch. 6 Peak-End Rule (journey mapping as the key technique). Confidence high.

### LAWS-50 Put delight where the value peaks, not everywhere
- Rule: Celebration, illustration or playful copy is reserved for the moments where the product delivers the most value or where the user is most anxious (first publish, a sent campaign, a payment), and stays out of routine steps.
- Why: Peak-end rule; the book's example is Mailchimp turning the stressful "send" moment into a small reward.
- Applies to: copy | feedback and state | visual hierarchy
- Check by eye: Is the biggest achievement in the product marked at all? Is confetti spent on trivial clicks?
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 6 Peak-End Rule. Confidence high.

### LAWS-51 Polish the first impression, since it sets the usability verdict
- Rule: The first screen a user sees is visually coherent: consistent spacing, alignment, type scale and colour use, with no visible defects (misalignment, clipped text, low-resolution images, clashing styles).
- Why: Aesthetic-usability effect; an attractive design is believed to work better and its minor faults are forgiven, and that judgment forms within a fraction of a second.
- Applies to: visual hierarchy | layout | typography | colour
- Check by eye: A five-second look: does it read as orderly and deliberate? Any element that looks unfinished?
- Check by tool: Count distinct font sizes, font families, colours and spacing values in computed styles; off-scale outliers indicate inconsistency. Images rendered above their natural size.
- Severity when broken: minor
- Source: Ch. 7 Aesthetic-Usability Effect. Confidence high; the "fraction of a second" (about 50 ms) figure is from memory, medium.

### LAWS-52 Do not let good looks pass for usability
- Rule: A review never concludes "usable" from appearance. Each core task is walked through step by step, and judgments rest on what users do (task completion, errors, time), not on what they say they like.
- Why: Aesthetic-usability effect; attractive design masks usability problems and hides them in testing.
- Applies to: research and process
- Check by eye: For a polished screen, deliberately attempt the tasks: find, create, edit, undo, recover from an error.
- Check by tool: Scripted task walkthroughs with step counts and failure points, independent of visual assessment.
- Severity when broken: major
- Source: Ch. 7 Aesthetic-Usability Effect. Confidence high.

### Learning, guidance and flow

### LAWS-53 Guidance is in context, optional and never a gate
- Rule: Help appears at the point of need (inline hints, tooltips, empty-state instructions, examples in place) and the product is usable without reading it. No required manual, no long mandatory tour or video before first use; any tour is skippable and its content is findable later.
- Why: Paradox of the active user; people start doing immediately and do not read instructions first, so guidance must travel with the task. Tesler's takeaway says the same of tooltips for new users.
- Applies to: onboarding | copy | content
- Check by eye: First run: a wall of instructions or a multi-screen carousel before any action? Is there help beside a confusing field?
- Check by tool: First-load modals or overlays with several steps and no skip or close control; inputs with a hint linked through `aria-describedby`; tooltips reachable by keyboard focus.
- Severity when broken: major
- Source: Site "Paradox of the Active User"; Ch. 9 Tesler's Law. Confidence high.

### LAWS-54 Protect flow: match challenge to skill and remove interruptions
- Rule: Working surfaces (an editor, a dashboard in daily use) give immediate feedback for each action, keep common features discoverable without leaving the task, and do not interrupt with modals, promotions or unneeded confirmations. Novices get scaffolding (defaults, templates, hints); experts get accelerators (keyboard shortcuts, bulk actions) for frequent actions.
- Why: Flow; immersion happens when difficulty matches skill and feedback is immediate; too hard frustrates, too easy bores, and friction breaks the state.
- Applies to: flows | feedback and state | onboarding
- Check by eye: Count interruptions in ten minutes of real work: confirmations of harmless actions, upsell popups, forced tours. Is there a blank-canvas start with no template? Are there shortcuts for repeated actions?
- Check by tool: Count dialogs opened during a scripted task; presence of `aria-keyshortcuts` or a shortcuts list; time-to-feedback per action (LAWS-39).
- Severity when broken: major
- Source: Site "Flow" (2nd edition addition). Confidence high for the principle; novice and expert provisions are my application of it.

### Ethics and bias

### LAWS-55 Do not turn the laws against the user
- Rule: The interface contains no deceptive use of these principles: no invented progress, scarcity, urgency or social proof; no preselected option that benefits the business at the user's cost (paid add-ons, marketing consent); no decline option written to shame; no emphasis used to steer away from the choice the user is likely to want (cancel, reject, the cheaper plan); cancelling is no harder than signing up.
- Why: The ethics chapter; defaults, variable rewards, infinite loops, social affirmation and removal of friction exploit the same psychology and erode trust and well-being.
- Applies to: flows | copy | forms | visual hierarchy
- Check by eye: Pre-ticked consent or add-on boxes; countdown timers; "No thanks, I don't like saving money"; a greyed, tiny or hidden Reject or Cancel; a cancel path far longer than sign-up.
- Check by tool: Checkboxes with `checked` whose label mentions marketing, newsletter, insurance or add-on; contrast and size ratio between accept and decline controls; step count of sign-up versus cancel; timers that reset on reload.
- Severity when broken: blocker
- Source: Ch. "With Power Comes Responsibility". Confidence high for the chapter's stance, medium for the exact list as recalled.

### LAWS-56 Add friction on purpose where the stakes are high
- Rule: Irreversible or costly actions (delete, publish, pay, send to many, change of plan) have a deliberate check, such as a confirmation naming the object and consequence, or better an undo, while low-stakes actions have none. Endless feeds and autoplay offer a stopping point.
- Why: The ethics chapter argues friction is not always bad ("embrace friction" in the 2nd edition): well-placed friction prevents errors and supports intent, whereas removing all of it serves engagement over the user.
- Applies to: flows | errors | feedback and state
- Check by eye: Delete with one click and no undo; a generic "Are you sure?" on trivial actions (habituates users to confirm blindly); infinite scroll with no end or footer.
- Check by tool: Trigger destructive controls in a test account and check for a dialog or an undo toast; dialog text containing the object's name; infinite-scroll containers with an unreachable footer.
- Severity when broken: major (blocker for irreversible data loss with neither confirmation nor undo)
- Source: Ch. "With Power Comes Responsibility", 2nd edition. Confidence medium.

### LAWS-57 Review beyond the happy path and beyond yourself
- Rule: A review covers the unhappy and edge paths (errors, empty, offline, expired, permission denied, interrupted, abusive use) and users unlike the reviewer (new, low vision, keyboard only, slow connection, another language). The reviewer states each finding as an observation with evidence and looks for evidence against a first impression before reporting it.
- Why: Cognitive bias (confirmation bias: we seek what supports our belief) and the ethics chapter's advice to think beyond the happy path, diversify perspectives and look beyond metrics to qualitative evidence.
- Applies to: research and process
- Check by eye: Does the review list which states and user types were examined? Are claims tied to a screen, a measurement or a step?
- Check by tool: A state matrix per screen (loading, empty, error, partial, full, no permission) with each state actually triggered.
- Severity when broken: major
- Source: Site "Cognitive Bias"; Ch. "With Power Comes Responsibility". Confidence medium.

### LAWS-58 Tie each finding to a principle and its reason
- Rule: Every review finding names the principle behind it and the consequence for the user (for example "two primary buttons: Hick, the user must stop and choose"), not a taste judgment; where laws conflict (familiar versus distinctive, simple versus clear, fast versus trusted), the finding says which goal wins for this task and why.
- Why: The closing chapter's method: define design principles, connect each to the law that grounds it, and use them to make and defend decisions.
- Applies to: research and process
- Check by eye: none; a rule for the report.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. "Applying Psychological Principles in Design". Confidence medium.

## Review questions

1. Where would someone coming from other products expect this control to be and how would they expect it to behave; does it?
2. What does the user have to remember from another screen to finish this one?
3. What is the one primary action here, and is it the only thing styled as primary?
4. How many options does the user face at this decision, are they grouped, and is one recommended?
5. Is every interactive target at least 44 px on touch, with 8 px between neighbours, and is the main action near where the user's attention already is?
6. Do spacing, borders and shared styles tell the truth about what belongs together?
7. If I squint, what stands out first, and is that the most important thing? How many things are competing for emphasis?
8. Is any state shown by colour alone, or any emphasis by motion that cannot be turned off?
9. Could important content be mistaken for an ad, or a change go unnoticed because it happens away from the user's focus?
10. What is the system asking for that it already knows or could work out?
11. What happens when I paste, add spaces, use another format, a very long value, another language, or 200 percent zoom?
12. Does every action get visible feedback within 400 ms, and what does a three-second and a thirty-second wait look like?
13. In a multi-step flow, can the user see how far they are and what is left, and is that honest?
14. If interrupted now, is the work kept and can the user resume?
15. What are the worst moments of this journey (error, empty, wait, dead end) and has each been designed?
16. How does the flow end: is there a specific confirmation and a next step?
17. Can a new user succeed without reading anything first, and is help present at the point of confusion?
18. Which few tasks make up most of the use, and how many steps does each take?
19. What on this screen could be removed with no loss of function?
20. Is any psychology here used against the user's interest (defaults, urgency, shaming, obstruction)? Am I judging this screen as usable only because it is good-looking?

## Anti-patterns

- Mental model conflict: a familiar pattern reinvented or relocated for novelty.
- Sudden redesign: a changed interface with no opt-in, preview or way back.
- Tiny or crowded targets: icon buttons under 44 px, destructive actions touching frequent ones.
- Far-flung action: the submit button far from the last field.
- Choice overload: a flat, ungrouped mass of options, plans or settings with no default.
- Competing primaries: several equally loud calls to action.
- Mystery icons: simplification into abstraction, with unlabeled icons or hidden core actions.
- Wall of content: unchunked text, fields or links.
- Magic number seven: capping a menu at seven items and citing Miller.
- Memory test: requiring recall of information from an earlier screen.
- False grouping: spacing, boxes or styles that group unrelated things or split related ones.
- Everything is highlighted: emphasis so widespread that nothing stands out.
- Colour-only signalling and gratuitous motion.
- Banner blindness bait: important content styled or placed like an ad.
- Change blindness: an update far from the user's focus, or several at once.
- Complexity pushed to the user: asking for what the system knows, strict formats, no defaults.
- Brittle design: a layout that breaks with long text, translation, zoom or empty data.
- Dead air: no feedback within 400 ms, a blank screen while loading, no progress on long operations.
- Suspiciously instant: a consequential result with no sign any work was done.
- Blind flow: multi-step process with no progress indication, or a dishonest one.
- False bottom: content continues but nothing signals it.
- Flat ending: a flow that ends without confirmation; unhandled error, empty and 404 states.
- Beauty masking: polish accepted as proof of usability.
- Manual first: mandatory tours and instructions before any use.
- Flow breakers: needless modals, confirmations and promotions in a working surface.
- Dark patterns: fake progress, scarcity or urgency, manipulative defaults, confirmshaming, hard-to-cancel flows, endless feeds without a stopping point.
- Happy-path-only review, and confirmation bias in the reviewer.

## Dated or contested

- Miller's "7 plus or minus 2": the book itself warns against using it as a design limit; later research (Cowan) puts working memory nearer four chunks, and the site's Working Memory page says 4 to 7. Do not apply any item cap to visible navigation; judge grouping and scannability instead.
- Hick's Law: the original finding concerns reaction time to simple, equally likely stimuli (logarithmic, not linear). It does not apply well to scanning alphabetised or familiar lists, or to search. Do not treat "fewer options" as always better; hiding options adds navigation cost and abstraction (the book concedes this). Prefer grouping, ordering and defaults to removal.
- Choice overload: Iyengar and Lepper's jam study has replicated inconsistently; meta-analyses (Scheibehenne and colleagues, 2010) find an average effect near zero, with overload appearing mainly when options are hard to compare, the user has no prior preference, or time is short. Apply LAWS-10 to LAWS-12 in those conditions, not as a blanket cut.
- Doherty threshold: 400 ms comes from 1982 IBM terminal productivity work, not perception research. Current practice uses finer bands: about 100 ms feels instant, about 1 s keeps the train of thought, about 10 s is the limit of attention (Nielsen, after Miller and Card), and Core Web Vitals sets INP at 200 ms or less as good. Use 100 ms for direct manipulation, 200 ms as the tool-mode target, 400 ms as the outer limit for any acknowledgement.
- Deliberate delays (labour illusion): contested ethically and practically. Prefer honestly showing what was done over artificial waiting; never delay to inflate engagement.
- Touch target sizes: the book's table (44 pt, 48 dp, 1 cm) predates WCAG 2.2, which makes 24 by 24 CSS px the AA minimum (2.5.8) and keeps 44 by 44 as AAA (2.5.5). Review at 44 for touch and primary actions, and treat 24 as the hard floor.
- Fitts's Law: derived for one-dimensional pointing; on touch screens reach zones and occlusion matter as much as distance, and thumb-zone maps vary with device size and grip. Treat "bottom is easier" as a tendency, and keep conventions (LAWS-01) when they conflict.
- Jakob's Law: taken alone it argues against all innovation. The book's position is to follow convention by default and deviate only where it clearly improves the task, tested with users. Also note conventions differ by platform and change over time.
- Aesthetic-usability effect: the tolerance covers minor problems only and fades with use; later studies show the effect weakens after real interaction and with serious usability failures. Never trade function for polish.
- Peak-end rule: evidence comes from short, mostly painful episodes; it is weaker for long, multi-session product use, where memory is shaped by many episodes. Design the ending and the worst moments, but do not neglect the middle of a daily-use tool.
- Goal-gradient and endowed progress (artificial head start): effective but close to manipulation. Count only genuine prior progress; an inflated meter breaches LAWS-55.
- Zeigarnik effect: the original memory finding has replicated poorly; the practical advice (show progress, signal more content) stands on other grounds. Avoid using manufactured incompleteness (endless badges, streaks) to compel return visits.
- Serial position effect: derived from recall of word lists; in interfaces, position effects are also driven by scanning patterns and convention (for example, account and settings at the far right). Treat as a tiebreaker, low severity.
- Pareto 80/20: a rule of thumb, not a measured ratio; and the remaining minority of tasks may be critical (accessibility, recovery, legal). Prioritise by frequency times consequence, and never use it to justify ignoring edge cases, which contradicts the book's own ethics chapter.
- Occam's razor and Prägnanz as "remove until nothing is left": pushed too far they produce the abstraction the book warns about; removal stops where clarity or discoverability drops.
- Gestalt laws: the site lists five (proximity, similarity, common region, uniform connectedness, Prägnanz); continuity, closure, figure and ground, and common fate are part of the same body of work and belong in a review even though the site has no pages for them.
- Skeleton screens: evidence for perceived speed is mixed when the skeleton does not match the final layout or the wait is long; use them only when they mirror the real structure, and switch to explicit progress for long waits.
