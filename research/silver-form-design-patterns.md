# Form Design Patterns (Adam Silver): review ruleset

## Resource

- Title: Form Design Patterns: a practical guide to designing and coding simple and inclusive forms for the web.
- Author: Adam Silver. Publisher: Smashing Magazine, first (only) edition, October 2018, 384 pages, ISBN 978-3-945749-73-9.
- Companion material: the author's blog at adamsilver.io (2017 to 2024), which restates, extends and in places revises the book.
- Thesis: nearly every meaningful interaction on the web is a form, and forms attract usability problems. The fix is not novelty but boring, conventional, inclusive patterns built by progressive enhancement: native HTML first, CSS second, JavaScript only where it adds value. Each of the ten chapters solves one real form (registration, checkout, flight booking, login, inbox, search, filter, upload, expense, a really long form) and leaves behind reusable patterns, judged against the Paciello Group inclusive design principles (comparable experience, consider situation, be consistent, give control, offer choice, prioritise content, add value).

## Sources read

Fetched:

- https://www.smashingmagazine.com/printed-books/form-design-patterns/ (table of contents, edition data)
- https://www.smashingmagazine.com/2018/10/form-design-patterns-excerpt-a-registration-form/ (chapter 1 in full)
- https://www.smashingmagazine.com/2017/05/better-form-design-one-thing-per-page/ (the pattern behind chapter 2)
- https://raw.githubusercontent.com/schalkventer/reading-notes/main/notes/form-design-patterns.md (a reader's highlights, roughly 800 passages covering all ten chapters; used to confirm chapters 2 to 10)
- https://adamsilver.io/blog/ (index) and these articles:
  - form-design-from-zero-to-hero-all-in-one-blog-post
  - where-to-put-buttons-on-forms
  - the-problem-with-live-validation-and-what-to-do-instead
  - the-problem-with-disabled-buttons-and-what-to-do-instead
  - how-to-highlight-required-and-optional-form-fields
  - how-to-avoid-optional-form-fields-with-a-conditional-reveal
  - form-design-when-to-use-the-number-input
  - form-design-multiple-inputs-versus-one-input
  - the-problem-with-input-masks-and-what-to-do-instead
  - dont-use-the-maxlength-attribute-to-stop-users-from-exceeding-the-limit
  - the-problem-with-tooltips-and-what-to-do-instead
  - the-problem-with-automatically-focusing-the-first-input-and-what-to-do-instead
  - the-problem-with-nested-fieldsets-and-how-to-avoid-them
  - forms-with-multiple-submit-buttons-are-problematic
  - select-boxes-shouldnt-submit-on-change
  - dont-be-afraid-of-a-long-list-of-radio-buttons
  - building-an-accessible-autocomplete-control
  - the-perfect-file-upload-pattern
  - why-the-accept-attribute-degrades-file-upload-ux
  - the-problem-with-html-reset-buttons
  - should-destructive-buttons-be-hard-to-find
  - 3-common-examples-of-button-text-that-degrades-ux-and-how-to-rewrite-them-so-theyre-clear
  - 7-reasons-to-replace-advanced-search-with-filters-so-users-can-easily-find-what-they-need
  - the-first-law-of-form-design, the-second-law-of-form-design, the-third-law-of-form-design

Not fetched (failed): the noti.st slide deck of the book talk (expired certificate). From prior knowledge only: the detail of the chapter 5 action menu ARIA, the chapter 3 seat chooser, and the precise autocomplete token list in chapter 2; those rules are marked medium or low confidence.

## Core ideas

- Nobody wants to use a form. A form is a toll on the way to an outcome, so the job is to get out of the way: fewer questions, less reading, no entertainment (first law).
- Completion time is question time plus pause time. Anything that makes the user wonder (an optional field, an unexplained question, a button whose result is unclear) adds pause time (second law).
- Users will make mistakes however good the form is. Error recovery is a designed feature, not an afterthought, and "error prevention" never means hiding the error (third law; maxlength, accept, masks and disabled buttons all hide errors).
- Native first, enhance second. Start from the HTML control and the server round trip that work everywhere; add a custom component only when research shows the native one fails, and then re-implement everything the native one gave for free (keyboard, focus, state, name).
- A label is the only thing every form control must have, and everything a user needs to answer goes in permanently visible text above the control: never inside it, never behind a hover.
- Controls must look like what they are. An empty bordered box says "fill me in", a square says "choose many", a circle says "choose one", a button looks pressable. Perceived affordance beats minimalism.
- Give control. The interface never acts on the user's behalf: no submit on change, no auto-advance of focus, no autofocus, no silent truncation or reformatting, no menus opening on hover.
- Start with one thing per page and let research put things back together. Small pages make errors, branching, saving, analytics and mobile all easier.
- Be consistent and conventional. Users spend their time on other sites (Jakob's law); break a convention only after thorough research with diverse users.
- Tell users before they start what they will need, and tell them after they submit what happens next.

## Rules

### Labels

### FORMS-01 Give every control a visible, programmatically linked label
- Rule: Every input, select, textarea, radio and checkbox has a visible `<label>` whose `for` matches the control's unique `id` (or which wraps the control). Icon-only, placeholder-only and `aria-label`-only fields fail.
- Why: The label is the question; without it sighted users guess and screen reader users hear "edit text", and a linked label also enlarges the hit area.
- Applies to: forms, accessibility
- Check by eye: each field has text beside it that stays visible once the field is filled.
- Check by tool: for each form control compute the accessible name and its source; fail when it is empty or comes only from `placeholder`, `title` or `aria-label`; check `id` uniqueness and `label[for]` targets.
- Severity when broken: blocker
- Source: ch. 1 A Registration Form; "Always use a label". Confidence high.

### FORMS-02 Put the label above the control, closer to its own field than to the previous one
- Rule: Labels sit directly above their control, left-aligned, and the gap between a label and its control is smaller than the gap between that field and the one before it.
- Why: Eye-tracking (Penzo) shows top labels are fastest; they also survive zoom, narrow viewports, long translations and wrapping, and proximity signals belonging.
- Applies to: forms, layout
- Check by eye: labels to the left of fields, or equal spacing above and below a label, fail.
- Check by tool: compare bounding boxes: label bottom is at or above control top, left edges align, and label-to-control gap is less than previous-control-to-label gap.
- Severity when broken: minor
- Source: ch. 1. Confidence high.

### FORMS-03 Never use a placeholder as a label or as a hint
- Rule: No field relies on `placeholder` for its question, its format rule or its example. Placeholder text that repeats the label ("Enter your first name") is removed.
- Why: Placeholders vanish on typing, are low contrast, get cropped, are read inconsistently by assistive technology, are mistaken for a filled value and strip the empty box of its "fill me in" affordance.
- Applies to: forms, accessibility
- Check by eye: grey text inside an empty field that carries information not printed elsewhere.
- Check by tool: list inputs with a non-empty `placeholder`; flag any whose placeholder text does not also appear in the label or a described-by hint.
- Severity when broken: major
- Source: ch. 1; "The problem with placeholders". Confidence high.

### FORMS-04 Do not use float labels or Material-style fields
- Rule: Labels do not start inside the field and animate out of it; fields are not styled as a filled block or a bottom line with the label inside.
- Why: A float label is a placeholder with extra steps: it leaves no room for a hint or an error, shrinks to small low-contrast type, looks like a value and saves no real space.
- Applies to: forms, visual hierarchy
- Check by eye: label text sitting inside an empty input.
- Check by tool: label bounding box overlaps the control's box at rest; label font size changes on focus.
- Severity when broken: major
- Source: ch. 1; "The problem with float labels", "Material Design text fields are badly designed". Confidence high.

### FORMS-05 Write labels and hints in sentence case, short and consistent
- Rule: Labels, legends, hints, errors and buttons use sentence case ("Email address"), the same case and vocabulary across the product, with no trailing colon required and no all caps.
- Why: Sentence case reads faster and makes proper nouns stand out; inconsistency makes users wonder whether two things differ.
- Applies to: copy, forms
- Check by eye: Title Case Labels or UPPERCASE labels, or mixed styles on one screen.
- Check by tool: regex over label and button text for more than one capitalised non-initial word, and for `text-transform: uppercase`.
- Severity when broken: minor
- Source: ch. 1; zero-to-hero post. Confidence high.

### FORMS-06 Name the field for the task, not the data type
- Rule: A label says what to do in this context: "Choose password" on sign-up versus "Password" on sign-in; "Search products" when search covers only products.
- Why: Identical labels on different tasks cause users to mistake one form for another, and a generic label hides the scope of what the field does.
- Applies to: copy, forms
- Check by eye: sign-up and sign-in forms that look and read the same; a search box labelled only "Search" over a partial index.
- Check by tool: none
- Severity when broken: minor
- Source: ch. 1, ch. 6 A Search Form. Confidence high.

### Hints and help

### FORMS-07 Put hint text between the label and the control, always visible
- Rule: Any format rule, example, location of the data ("the last three digits on the back of the card") or reason for asking is plain text above the control, linked to it (inside the `<label>` or through `aria-describedby`). Hints are used only where needed.
- Why: Users need the rule before they answer, not after they fail; text below the field is hidden by the on-screen keyboard and by autocomplete menus.
- Applies to: forms, content, accessibility
- Check by eye: password rules, date formats or reference-number locations shown only after an error, or under the field.
- Check by tool: every element that looks like help text near a control is referenced by that control's `aria-describedby` or contained in its label; flag hints positioned below the control.
- Severity when broken: major
- Source: ch. 1, ch. 2. Confidence high.

### FORMS-08 Say why you ask when it is not obvious
- Rule: A question whose purpose is unclear (phone number, email at guest checkout, date of birth) carries a hint stating what the answer is used for.
- Why: Unexplained personal questions raise pause time and abandonment; the explanation doubles as promotion of the benefit (delivery texts, a receipt).
- Applies to: forms, copy, content
- Check by eye: a phone or birth-date field with no stated reason.
- Check by tool: none
- Severity when broken: minor
- Source: ch. 2 A Checkout Form. Confidence high.

### FORMS-09 No tooltips for help; show it inline or in a click disclosure
- Rule: Help needed to answer a question is not behind a hover, a "?" icon or an "i" icon. It is shown inline, or, if long, in a click-to-expand disclosure (`<details>`).
- Why: Tooltips are missed, need effort, cover the field, crop on small screens, fail on touch and keyboard and vanish for magnifier users.
- Applies to: forms, accessibility, content
- Check by eye: question-mark or info icons next to labels.
- Check by tool: elements with `title`, `role="tooltip"` or hover-only popovers inside a form; flag icon-only triggers.
- Severity when broken: major
- Source: "The problem with tooltips". Confidence high.

### Asking less

### FORMS-10 Justify every field with a question protocol
- Rule: For each field the team can say who uses the answer, for what, and why it must be asked now. Fields that fail are removed or deferred (for example, names at registration; "valid from" and issue number on a card form).
- Why: The cheapest way to cut errors and time is to remove the question; this shortens the form without touching the interface.
- Applies to: forms, flows, research and process
- Check by eye: sign-up forms asking for name, phone, company, title before the user has got any value; "confirm email" fields.
- Check by tool: count fields per form and per flow; flag duplicate-entry fields (two inputs of the same type with "confirm" in the label).
- Severity when broken: major
- Source: ch. 1, ch. 2. Confidence high.

### FORMS-11 Mark optional fields, not required ones, and prefer having none
- Rule: Required fields carry no asterisk and no legend explaining one. An optional field has "(optional)" in its label. Better: replace the optional field with a yes/no question that reveals the follow-up only on yes.
- Why: Users assume every field is required, so marking the majority is noise and the asterisk is often not understood; an optional field makes users wonder whether to answer.
- Applies to: forms, copy
- Check by eye: red asterisks; "Fields marked * are required"; optional fields with no marking.
- Check by tool: search label text for `*`; compare `required`/`aria-required` against labels containing "optional".
- Severity when broken: minor
- Source: ch. 1 (citing Wroblewski, Enders); "Don't mark required fields with an asterisk"; conditional reveal post. Confidence high.

### FORMS-12 Ask one question per field
- Rule: A label never asks two things at once (double-barrelled), and a single value is one input, not several boxes (card number, sort code, reference code, phone number).
- Why: Double questions cannot be answered or validated cleanly; split inputs break paste, autofill and text expansion and cannot be labelled meaningfully.
- Applies to: forms
- Check by eye: rows of small boxes for one code; labels containing "and/or".
- Check by tool: groups of adjacent short inputs with `maxlength` 1 to 4 sharing one visible label.
- Severity when broken: major
- Source: "Form design: multiple inputs versus one input"; zero-to-hero post. Confidence high.

### Field styling and layout

### FORMS-13 Make inputs look like inputs
- Rule: Text inputs are empty boxes with a visible border on all four sides against their background. Borderless, bottom-line-only and background-tint-only fields fail. Checkboxes are square, radios are round.
- Why: An empty bordered box signals "fill me in"; a single line reads as a separator and it is unclear whether the value goes above or below it.
- Applies to: forms, visual hierarchy
- Check by eye: can you tell where to click without the label? Are checkbox and radio shapes conventional?
- Check by tool: computed `border-*-width` greater than 0 on all four sides and border-to-background contrast of at least 3:1.
- Severity when broken: major
- Source: ch. 1, ch. 3 (De Laney, "checkboxes are never round"). Confidence high.

### FORMS-14 Size text at 16px or more and targets at 44px or more
- Rule: Labels and input text are at least 16px; inputs, buttons and the clickable area of radios and checkboxes (including their labels) are at least 44px tall.
- Why: Small type is hard to read and makes iOS zoom the page on focus; small targets fail users with motor impairments and everyone on touch.
- Applies to: forms, typography, accessibility
- Check by eye: cramped fields, tiny native checkboxes with unlinked text.
- Check by tool: computed `font-size` on inputs and labels; bounding box height of controls and of label plus control for radios and checkboxes.
- Severity when broken: major
- Source: ch. 1. Confidence high.

### FORMS-15 Keep a strong visible focus style
- Rule: Every control and button shows an obvious focus indicator; `outline: none` without a stronger replacement fails. The book's example is a 4px solid high-contrast outline.
- Why: Keyboard users cannot tell where they are without it, and the browser default is often too faint.
- Applies to: forms, accessibility
- Check by eye: tab through the form and watch for focus that disappears or is barely visible.
- Check by tool: focus each control and compare computed outline, border or box-shadow against the unfocused state; measure indicator contrast.
- Severity when broken: blocker
- Source: ch. 1. Confidence high.

### FORMS-16 Size each field to the answer it expects
- Rule: Field width reflects expected length: a postcode, CVC or year field is short, an email is long, free text is a textarea. Uniform full-width fields for the sake of tidiness fail.
- Why: Width is a clue to the answer; Baymard found users doubt their reading of the label when a field is much too long or short.
- Applies to: forms, layout
- Check by eye: a three-digit security code in a full-width box; a one-line input for a multi-sentence answer.
- Check by tool: compare input width in `ch` against `maxlength`, `autocomplete` token or `inputmode`; flag short-value tokens (`postal-code`, `cc-csc`, `bday-year`) wider than about 12ch.
- Severity when broken: minor
- Source: ch. 2. Confidence high.

### FORMS-17 Use a single column
- Rule: Fields stack in one column in reading order. Two fields on a row is acceptable only where they form one answer (day, month, year).
- Why: Multi-column forms are read in inconsistent orders, fields get skipped, and they break under zoom and on small screens (Baymard).
- Applies to: forms, layout
- Check by eye: side-by-side unrelated fields (first name beside last name, city beside state).
- Check by tool: count distinct x-offsets of top-level field containers within a form; more than one is a flag.
- Severity when broken: minor
- Source: zero-to-hero post; "Are there exceptions to the 'avoid multi-column forms' rule?". Confidence high.

### Input types, keyboards and autofill

### FORMS-18 Use the input type that gives the right keyboard and falls back to text
- Rule: Email uses `type="email"`, phone `type="tel"`, passwords `type="password"`, search `type="search"`, long text a `textarea`.
- Why: The right on-screen keyboard cuts effort and typos on mobile, and unsupported types degrade to a plain text box at no cost.
- Applies to: forms
- Check by eye: on a phone, does the email field show `@` and the phone field a keypad?
- Check by tool: match label text or `autocomplete` token against `type`; flag `type="text"` on email, phone and password fields.
- Severity when broken: minor
- Source: ch. 1, ch. 2. Confidence high.

### FORMS-19 Use `type="number"` only for true quantities
- Rule: A number input is used only when the value is an amount that makes sense to step up and down, has no leading zero, no separators and is not very large (passenger count). Card numbers, CVC, expiry dates, phone numbers, postcodes, PINs and one-time codes use a text input with a numeric keyboard hint.
- Why: Number inputs silently drop letters and slashes, strip leading zeros, round big values, change on scroll and have tiny spinners.
- Applies to: forms
- Check by eye: spinner arrows on a code or card field.
- Check by tool: flag `input[type=number]` whose label or `autocomplete` token is a code, card, phone, postcode or date part; for digit-only text fields expect `inputmode="numeric"` (the book used `pattern="[0-9]*"`).
- Severity when broken: major
- Source: ch. 2; "Form design: when to use the number input". Confidence high.

### FORMS-20 Enable autofill with correct `autocomplete` tokens
- Rule: Fields for personal, address, credential and payment data carry the matching `autocomplete` value (`email`, `name`, `tel`, `street-address`, `postal-code`, `cc-number`, `cc-exp`, `cc-csc`, `current-password`, `new-password`), and autofill is not switched off on them.
- Why: Autofill removes typing and typos on the forms with the highest drop-off; card scanning on mobile depends on the same hints.
- Applies to: forms
- Check by eye: does the browser offer saved details when the field is focused?
- Check by tool: inputs whose label implies a known token but have no `autocomplete`, or `autocomplete="off"` on such fields.
- Severity when broken: major
- Source: ch. 2 (autofill figures via Wroblewski); zero-to-hero post. Token list from prior knowledge; confidence medium.

### FORMS-21 Stop the browser from altering usernames, emails and codes
- Rule: Fields for non-prose values (email, username, reference, code, autocomplete text box) set `autocapitalize="none"`, `autocorrect="off"` and `spellcheck="false"`.
- Why: Auto-capitalising, auto-correcting or underlining a correct answer makes users fix mistakes they did not make.
- Applies to: forms
- Check by eye: on mobile the first letter of an email is capitalised or a username is "corrected".
- Check by tool: presence of the three attributes on inputs of type email or with tokens `username`, `one-time-code`, or on text inputs labelled as code or reference.
- Severity when broken: minor
- Source: ch. 4 A Login Form; zero-to-hero post. Confidence high.

### FORMS-22 Never truncate, mask or block input
- Rule: No `maxlength` used to stop typing, no input mask that inserts or refuses characters, no blocked paste. Users type freely; the limit is stated in a hint, a live "You have N characters remaining" count (polite live region) is shown for long text, and the over-limit case is an ordinary validation error.
- Why: Ignored keystrokes feel broken, go unnoticed by people watching the keyboard, and silently crop pasted or autofilled values; masks confuse screen readers and break text expansion.
- Applies to: forms, feedback and state, accessibility
- Check by eye: type past the limit and paste a long value; does anything disappear without a message?
- Check by tool: `maxlength` on inputs and textareas; `paste` handlers that call `preventDefault`; inputs whose value changes to something other than what was typed; character count region has `role="status"` or `aria-live="polite"`.
- Severity when broken: major
- Source: ch. 9 An Expense Form (character count); maxlength and input mask posts. Confidence high.

### FORMS-23 Forgive formatting
- Rule: Validation accepts any reasonable format: leading and trailing spaces, spaces and dashes in card numbers, phone numbers and codes, mixed case in postcodes and emails. The system normalises; the user is not told off.
- Why: A format error on a correct answer is an error the system caused.
- Applies to: forms, errors
- Check by eye: enter "4242 4242 4242 4242", " name@example.com " or "020-7946 0000" and see whether it is rejected.
- Check by tool: scripted submissions with spaced, dashed and padded variants; fail if any returns a format error.
- Severity when broken: major
- Source: ch. 1, ch. 2; multiple-inputs post. Confidence high.

### Choosing the control

### FORMS-24 Radios for one of several, checkboxes for any of several, and never the two mixed up
- Rule: Mutually exclusive options are radio buttons; independent options are checkboxes; a single on/off is one checkbox. Custom-styled versions keep the square and round shapes and remain real inputs.
- Why: The shape tells users the rule before they click; breaking it mislabels the control.
- Applies to: forms
- Check by eye: round checkboxes, toggle switches used inside a submitted form, radios that allow several picks.
- Check by tool: `role` and `type` of grouped inputs versus whether more than one can be checked.
- Severity when broken: major
- Source: ch. 3 A Flight Booking Form. Confidence high.

### FORMS-25 Treat the select box as a last resort
- Rule: A `<select>` is not used for a short list (use radios, even for a fairly long list), nor for a very long list (use an accessible autocomplete enhanced from a select), nor for dates. A long page of radios is acceptable.
- Why: Selects hide options behind a click, users try to type in them, confuse focus with selection, cannot pinch-zoom them, and they cannot hold hints; Miller's seven does not apply to options that stay visible.
- Applies to: forms
- Check by eye: dropdowns with two to roughly ten options; dropdowns for day, month, year; a 200-item country dropdown.
- Check by tool: count `option` elements per select; flag fewer than about 10 or more than about 50; flag selects labelled day, month or year.
- Severity when broken: minor
- Source: ch. 3 (Bartlett, Wroblewski); "Don't be afraid of a long list of radio buttons". Confidence high.

### FORMS-26 Group related controls with one fieldset and legend, not nested
- Rule: A set of radios or checkboxes, and the parts of a date, sit in a `<fieldset>` whose `<legend>` is the question. Fieldsets are not wrapped around ordinary groups of self-explanatory fields (an address) and are not nested, except a date inside a conditional reveal.
- Why: The legend is the only thing that gives each option its question for screen reader users; nested groups announce only the inner legend and never announce leaving it.
- Applies to: forms, accessibility
- Check by eye: a radio group whose question is a plain paragraph or heading.
- Check by tool: radio and checkbox inputs sharing a `name` have a `fieldset` with a non-empty `legend` (or `role="group"`/`radiogroup` with a name); count `fieldset fieldset`.
- Severity when broken: major
- Source: ch. 2, ch. 3; nested fieldsets post. Confidence high.

### FORMS-27 Ask for a memorable date with three text boxes; use a picker only to find a date
- Rule: Dates the user knows (birth, expiry, issue) are day, month and year text inputs in a fieldset, each labelled, with numeric keyboards. A calendar picker is offered only when the user must see days of the week or choose relative to other dates (travel, appointments), and typing remains possible.
- Why: One free-text date is ambiguous (10/9 versus 9/10), selects allow impossible dates and are slow, and a calendar is hundreds of clicks away from a birth year.
- Applies to: forms
- Check by eye: a calendar popup for date of birth; three dropdowns for a date.
- Check by tool: inputs with `autocomplete` `bday*` or labels matching birth or expiry that are `type="date"` with a custom widget, or selects.
- Severity when broken: major
- Source: ch. 2, ch. 3; multiple-inputs post. Confidence high.

### FORMS-28 Build custom components as one tab stop with full keyboard and announced state
- Rule: A custom autocomplete, date picker, stepper, seat chooser or menu is a single stop in the tab order, moves internally with arrow keys, closes on Escape returning focus to its trigger, exposes its role and state (`aria-expanded`, `aria-selected`, `aria-pressed`, full date in each calendar cell's name), announces result counts through a polite live region, and names icon buttons with text ("Add", "Remove", not plus and minus).
- Why: A custom control must give back everything the native one did for free, or it excludes keyboard and screen reader users.
- Applies to: forms, accessibility
- Check by eye: operate the widget with keyboard only; can you open, move, choose, close and carry on?
- Check by tool: count tab stops inside the widget; check roles (`combobox`, `listbox`, `option`, `grid`), `aria-expanded` toggling, a `role="status"` region updating, focus target after Escape; accessible names of icon-only buttons.
- Severity when broken: blocker
- Source: ch. 3; "Building an accessible autocomplete control". Confidence high for the principles, medium for exact roles.

### FORMS-29 Enhance custom controls from a working native control
- Rule: Autocomplete starts as a `<select>`, a stepper as a number input, a date picker as text inputs, drag and drop as a file input, an add-another row as a server round trip. With scripting unavailable the form still submits.
- Why: Scripts fail, load late and are blocked; the native control is the guaranteed baseline and the choice to fall back to it (enter the address manually, type the date) is itself a feature.
- Applies to: forms, accessibility, other
- Check by eye: is there always a manual path beside each clever widget (address lookup, picker, drop zone)?
- Check by tool: load with JavaScript disabled and submit; check that widgets wrap real form controls with `name` attributes.
- Severity when broken: major
- Source: every chapter; ch. 2 (address lookup fallback), ch. 3, ch. 8. Confidence high.

### Buttons

### FORMS-30 Label the button with a verb that states the outcome
- Rule: Submit buttons name the action in the user's words ("Create account", "Save and continue", "Pay", "Close note"). "Submit", "Next", "Done", "OK" and "Yes" without the action fail. Linear flows use "Continue" until the final step, which names the commitment.
- Why: Users should know what happens before they click; a vague label adds pause time.
- Applies to: copy, forms
- Check by eye: read each button on its own; is the result unambiguous?
- Check by tool: match button text against a deny-list (`submit`, `next`, `done`, `ok`, `go`, `send` alone).
- Severity when broken: minor
- Source: ch. 1, ch. 2; button text post. Confidence high.

### FORMS-31 Left-align the primary button directly under the last field
- Rule: The primary button sits below the last field, aligned to the left edge of the inputs, in the same place on every form. Buttons beside the input are reserved for the site-header search.
- Why: It sits on the vertical line the eye follows down the form and stays in view under zoom and magnification, where a right-aligned button is off-screen.
- Applies to: forms, layout
- Check by eye: right-aligned, centred or full-bleed-with-gap primary buttons; primary button position changing between screens.
- Check by tool: compare button left edge with the left edge of the form's inputs; compare position across pages of a flow.
- Severity when broken: minor
- Source: "Where to put buttons on forms"; ch. 1. Confidence high.

### FORMS-32 Place secondary actions by what they do, and keep them quiet
- Rule: Back is a link above the form. Cancel is a link-styled action below the primary button. "Save and exit" sits beside the primary button. "Add another" sits just above the primary button, next to what it duplicates. Bulk actions sit above the list they act on. Links unrelated to submission ("Forgot password") sit outside the fields, above or below the form, never between the last field and the submit button.
- Why: Users should not pass a different action on the way to the primary one, Enter and Tab should do the expected thing, and one prominent button per screen removes a decision.
- Applies to: forms, navigation, layout
- Check by eye: two equal-weight buttons side by side; a link between the password field and the sign-in button; a Back button to the right of Continue.
- Check by tool: tab order from the last field should reach the primary button next; count elements styled as primary buttons per form.
- Severity when broken: major
- Source: "Where to put buttons on forms"; ch. 4 A Login Form. Confidence high.

### FORMS-33 Never disable the submit button
- Rule: The submit button is enabled at all times; pressing it with incomplete or invalid answers shows the errors. (Disabling for the duration of a request to stop double submission is a separate matter, see Dated or contested.)
- Why: A disabled button gives no reason, is low contrast, cannot be focused, looks broken when one of several problems is fixed, and its change to enabled is easily missed.
- Applies to: forms, feedback and state, accessibility
- Check by eye: a greyed-out submit on first load of an empty form.
- Check by tool: `button[type=submit][disabled]` or `aria-disabled="true"` on initial render and while fields are incomplete.
- Severity when broken: major
- Source: ch. 1; "The problem with disabled buttons". Confidence high.

### FORMS-34 Use real buttons and real links, one submit per form
- Rule: Actions are `<button>` or `<input type="submit">`, navigation is `<a href>`; neither is styled as the other. Buttons that do not submit have `type="button"`. A form has one submit action; if two are unavoidable (find address, save address) they are separate forms, or the primary one comes first in source order. No reset buttons.
- Why: Enter triggers the first submit button in source order, so a secondary action placed first hijacks the keyboard; reset buttons cause accidental data loss and are almost never wanted.
- Applies to: forms, accessibility
- Check by eye: press Enter in each field and see which action fires.
- Check by tool: count submit buttons per `form`; find `button` without `type` inside forms; `a` without `href` or with `role="button"`; `[type=reset]`.
- Severity when broken: major
- Source: ch. 1, ch. 2; multiple submit buttons post; reset buttons post. Confidence high.

### FORMS-35 Do not act on change, on hover or on load
- Rule: Selects and radios do not submit or navigate on change; menus open on click, not hover; inputs in a multi-part value do not auto-advance focus; the first field is not autofocused on page load.
- Why: Each takes control from the user: arrow-key users submit on the first option (WCAG 3.2.2), hover opens by accident and needs a steady hand, auto-advance fires too early, autofocus skips the page title for screen readers, breaks keyboard scrolling and does not raise the mobile keyboard.
- Applies to: forms, accessibility, navigation
- Check by eye: a language or sort dropdown with no button; a menu that opens when the pointer passes over it; the page jumping to a field on load.
- Check by tool: `change` listeners calling `submit()` or changing `location`; `:hover` rules that reveal menus; `[autofocus]` or `document.activeElement` being an input at load.
- Severity when broken: major
- Source: ch. 5 An Inbox (hover menus), ch. 3; select, autofocus and multiple-inputs posts. Confidence high.

### Validation and errors

### FORMS-36 Validate on submit, not on keystroke or blur
- Rule: Errors appear when the user submits. Fields do not turn red while typing or on leaving them, and no green ticks appear on partial checks. A passive aid that is not an error (a password requirement checklist above the field, a character count) is allowed.
- Why: Live validation interrupts before the answer is finished, fires on blur when users switch windows or open a password manager, shifts the layout, cannot handle grouped fields, implies correctness it has not checked and is noisy for screen readers.
- Applies to: forms, errors, feedback and state
- Check by eye: type one character in the email field, then tab away from an empty required field; does an error appear?
- Check by tool: after `input` and `blur` events on untouched fields, check for new `aria-invalid="true"` or error nodes before any submit.
- Severity when broken: major
- Source: ch. 1; "The problem with live validation". Confidence high (contested, see below).

### FORMS-37 Replace native browser validation with your own
- Rule: The form has `novalidate` and its own validation that runs on the form's `submit` event (so Enter is covered) and again on the server; the `required` attribute is not relied on for the messages.
- Why: Native bubbles differ by browser, show one error at a time, cannot be styled or worded, disappear, and are poorly exposed to assistive technology.
- Applies to: forms, errors
- Check by eye: a small browser tooltip saying "Please fill out this field".
- Check by tool: `form:not([novalidate])` containing `[required]`, `[pattern]` or typed inputs; submit empty and detect `:invalid` bubbles versus rendered error nodes.
- Severity when broken: major
- Source: ch. 1. Confidence high.

### FORMS-38 Show an error summary at the top and move focus to it
- Rule: When a submit fails, a summary appears at the top of the page with a heading ("There's a problem") and a list of every error, each a link that moves focus to its field. Focus is moved to the summary (`tabindex="-1"`, named by its heading); the list matches the inline errors in order and wording.
- Why: After a reload the top of the page is where the user is; the summary tells everyone, including screen reader users, how many problems there are and takes them to each.
- Applies to: errors, forms, accessibility
- Check by eye: submit a long form with a mistake near the bottom; do you see that something went wrong without scrolling?
- Check by tool: after an invalid submit, `document.activeElement` is the summary container; each summary link's `href` resolves to a control `id` and activating it focuses that control; count of links equals count of inline errors.
- Severity when broken: blocker
- Source: ch. 1. Confidence high.

### FORMS-39 Prefix the page title with the error count
- Rule: After a failed submit the document title starts with the error state, for example "(2 errors) Register".
- Why: The title is the first thing a screen reader announces on a new page, and it flags the problem in a background tab.
- Applies to: errors, accessibility
- Check by eye: read the tab title after a failed submit.
- Check by tool: `document.title` before and after an invalid submit.
- Severity when broken: minor
- Source: ch. 1. Confidence high.

### FORMS-40 Show each error next to its field, above the control, tied to it
- Rule: Every failing field shows its message between the label and the control, in red with an icon and text, exposed to assistive technology (inside the label or through `aria-describedby`) with `aria-invalid="true"` on the control. For a radio or checkbox group and for dates, the error and `aria-invalid` belong to the fieldset, not one option. Old errors are cleared on each submit.
- Why: Errors below the field are covered by the keyboard and autocomplete menus and are read after the control; colour alone excludes colour-blind users.
- Applies to: errors, forms, accessibility, colour
- Check by eye: a red border with no text; a message under the field; a toast instead of a field message.
- Check by tool: each `aria-invalid="true"` control has an associated non-empty error text in its accessible name or description; error node precedes the control in DOM order; error contains a non-colour marker (icon or prefix).
- Severity when broken: major
- Source: ch. 1, ch. 2. Confidence high.

### FORMS-41 Write errors that say what happened and how to fix it
- Rule: Each message is specific to the cause (empty versus malformed versus too long get different messages), names the field so it reads correctly in the summary, uses plain words (no "invalid", "illegal", "forbidden", "mandatory"), no blame, no jokes, no "please", and the same wording in the summary and inline. Example shapes: "Enter your email address"; "Your email address needs an @ symbol"; "First name must be 35 characters or fewer".
- Why: Errors are the low point of the journey; a generic message forces the user to work out the rule themselves.
- Applies to: errors, copy
- Check by eye: any message of the form "Invalid X", "This field is required" or "Something went wrong".
- Check by tool: regex over rendered error text for the deny-list; check that different failure causes on one field produce different strings.
- Severity when broken: major
- Source: ch. 1. Confidence high.

### Passwords and sign-in

### FORMS-42 State password rules up front and offer a reveal, not a confirm field
- Rule: The requirements are a hint above the password field before the user types. There is no "Confirm password" field; instead a show-password control that is a real `button type="button"` (persistent label with `aria-pressed`) or a checkbox labelled "Show password". Paste is allowed.
- Why: Rules revealed only as errors guarantee a failed first attempt; typing twice doubles effort while a reveal lets users check when it is safe.
- Applies to: forms, accessibility
- Check by eye: two password boxes; rules that appear only after submit; an unlabelled eye icon.
- Check by tool: count `input[type=password]` on sign-up; presence of described-by hint; reveal control has an accessible name and toggles `type`.
- Severity when broken: major
- Source: ch. 1. Confidence high.

### FORMS-43 Keep the sign-in form plain, conventional and honest
- Rule: Sign-in shows username or email and password together with visible labels, in the product's normal layout, with consistent wording everywhere ("Sign in" and "Sign out", never mixed with "Log in"). The password field has a reveal. The failure message is as specific as policy allows rather than a ritual "username and password don't match". Characters-of-your-password challenges with separate boxes are avoided.
- Why: Nobody wants to sign in; every oddity (a special layout, a mismatched verb, a vague error) stops users doing something they did not want to do in the first place.
- Applies to: forms, copy, errors
- Check by eye: "Log in" link leading to a "Sign in" heading; a login page that looks like another site.
- Check by tool: collect the strings of sign-in and sign-out links, headings, buttons and URLs and compare verbs.
- Severity when broken: minor
- Source: ch. 4 A Login Form. Confidence high (the specific-error advice is contested, see below).

### FORMS-44 Offer guest paths and explain social sign-in
- Rule: A purchase or one-off task never requires an account first; account creation is offered after the task. Where social sign-in is offered, the page says what will and will not be shared or posted, and a non-social route exists.
- Why: Forced registration is the classic conversion killer (Spool's $300 million button), and privacy worry stops people using social buttons.
- Applies to: flows, onboarding, forms
- Check by eye: a sign-in wall between basket and payment; bare "Continue with X" buttons with no reassurance.
- Check by tool: none
- Severity when broken: major
- Source: ch. 2, ch. 4. Confidence high.

### Flow

### FORMS-45 Start with one thing per page
- Rule: A multi-step task puts one question or one tightly related group (an address, a card) on each page, with its own heading that is the question, one primary action and a real URL. Questions are merged onto one page only when research shows it helps.
- Why: Less on screen lowers load, errors are caught early and few at a time, each step can be saved, measured, branched server-side and edited, and it suits small screens.
- Applies to: flows, forms, layout
- Check by eye: a long page mixing account, address, delivery and payment; sections of a form that only apply to some users.
- Check by tool: count top-level questions (fieldsets or labelled controls) per page of a flow; check that Back and reload keep entered answers.
- Severity when broken: major
- Source: ch. 2; Smashing article "Better form design: one thing per page". Confidence high.

### FORMS-46 Branch with a question, reveal only what applies
- Rule: Fields that apply to some users appear only after the answer that makes them relevant: on the next page, or as a conditional reveal directly under the chosen radio or checkbox (for example billing address shown when "same as delivery" is unticked). Irrelevant fields are not shown disabled or marked optional.
- Why: Showing everything makes users read and decide about questions that are not theirs; progressive disclosure keeps the form to what matters.
- Applies to: flows, forms
- Check by eye: "if applicable" in labels; greyed-out sections.
- Check by tool: fields with `disabled` that depend on another control; revealed region follows its trigger in DOM order and the trigger exposes `aria-expanded` or `aria-controls`.
- Severity when broken: minor
- Source: ch. 2, ch. 9 (branching); conditional reveal and nested fieldsets posts. Confidence high.

### FORMS-47 Let users check their answers before the irreversible step
- Rule: Before payment, booking or submission of a multi-page form there is a review page listing every answer with a "Change" link per item that returns to that question and then back to the review. The final button names the commitment.
- Why: An extra step that lets people verify and fix reduces effort and anxiety overall, and catches errors validation cannot.
- Applies to: flows, forms
- Check by eye: does the flow go straight from the last question to "done"?
- Check by tool: the page before the final POST contains each previously entered value and one edit link per item; edit links carry an accessible name that says what they change.
- Severity when broken: major
- Source: ch. 2. Confidence high.

### FORMS-48 Confirm on a new page and say what happens next
- Rule: After a successful submission the user lands on a confirmation page (and gets an email where an address was given) stating that it worked, a reference where relevant, and what happens next and when. In persistent screens (inbox, lists) the result of an action is confirmed in a message at the top of the page that is announced to assistive technology.
- Why: Without confirmation users resubmit or leave unsure; in same-page actions a silent refresh looks like nothing happened.
- Applies to: feedback and state, flows
- Check by eye: after submit, is it unmistakable that it worked and what follows?
- Check by tool: post-submit URL differs from the form URL (post, redirect, get); success message container has `role="status"` or `role="alert"` or receives focus.
- Severity when broken: major
- Source: ch. 2, ch. 5 An Inbox; zero-to-hero post. Confidence medium for the inbox messaging detail.

### FORMS-49 For long tasks, say what is needed first, show a task list and save progress
- Rule: A task that takes more than one sitting opens with what the user needs and whether they are eligible, then shows a task list: sections named with verbs, of roughly equal size, each with a clear status (not started, in progress, completed), completable in any sensible order, with answers saved automatically so the user can leave and return. Prefer avoiding the long form altogether.
- Why: Knowing requirements up front saves wasted attempts and support cost; small completed tasks create momentum; long tasks span days and sometimes several people.
- Applies to: flows, onboarding, content
- Check by eye: a 40-field setup with a bare "Step 3 of 9" bar and no way to leave and resume.
- Check by tool: reload or sign out mid-flow and check answers persist; each list item exposes its status as text, not colour alone.
- Severity when broken: major
- Source: ch. 10 A Really Long and Complicated Form. Confidence high.

### Lists, search and filters

### FORMS-50 Make bulk selection plain and put its actions above the list
- Rule: Rows are chosen with native checkboxes with accessible names (the item title), "Select all" is a checkbox, and bulk action buttons sit above the list, enabled at all times (choosing none yields an error message). An overflow action menu opens on click, exposes `aria-expanded`, and is keyboard operable.
- Why: A control that affects a whole area belongs above it, leaving the bottom for pagination; disabled bulk buttons give no reason.
- Applies to: forms, navigation, accessibility
- Check by eye: row actions that appear only on hover; bulk buttons greyed until a row is ticked.
- Check by tool: row checkboxes have names; menu button has `aria-haspopup` and `aria-expanded`; bulk buttons not `disabled`.
- Severity when broken: minor
- Source: ch. 5 An Inbox; "Where to put buttons on forms". Confidence medium.

### FORMS-51 Give search a label, a button and a persistent query
- Rule: The search form has a label (visible, or at minimum a programmatic one that states scope), a text field and a real submit button (an icon inside a named button is fine). If it cannot fit the header it sits behind a click toggle that reveals the full form. The results page keeps the query in the field, says what was searched and how many results came back, offers sorting where useful, and uses pagination or "Show more" rather than infinite scroll.
- Why: Not all users know Enter submits; an icon alone hides the affordance; keeping the query lets users refine instead of retype.
- Applies to: navigation, forms
- Check by eye: a bare magnifier or a field with no button; an empty search box on the results page; endless scrolling results.
- Check by tool: `form[role=search]` or search input has an accessible name and a submit control with a name; on the results page the input's `value` equals the query; a results count is present in text.
- Severity when broken: major
- Source: ch. 6 A Search Form. Confidence high.

### FORMS-52 Search everything, or say what is searched, and handle no results
- Rule: Site search covers help and policy content as well as the catalogue, or its label states the scope. A zero-result page keeps the query, says nothing was found for it and offers ways forward. Popular zero-result queries are tracked and fixed.
- Why: Users search for whatever blocks them (a returns policy), not only for the entity in the database.
- Applies to: navigation, content, research and process
- Check by eye: search for "refund", "contact" or "pricing" on a product search.
- Check by tool: scripted queries for a small set of help terms; check the zero-result template for the query echo and at least one onward link.
- Severity when broken: minor
- Source: ch. 6. Confidence high.

### FORMS-53 Use filters beside results, not an advanced search page
- Rule: Refinement happens through filters shown with the results. Filters are real form controls (checkboxes for multi-choice, radios for single choice) in a form with an "Apply filters" button; applied filters are shown as a removable list with a "Clear filters" action; categories collapse so the button and results stay in reach; the result count updates and is announced. Options that would give zero results are avoided or flagged.
- Why: A separate advanced search form lacks context, invites users to fill every field and often returns nothing; in-context filters let users adjust without leaving the list.
- Applies to: navigation, forms, feedback and state
- Check by eye: can you see what is applied and remove one filter in one step? Does the filter panel scroll inside itself (avoid)?
- Check by tool: filter controls are inputs inside a `form` with a submit control; applied-filter chips are links or buttons with names like "Remove filter: Red"; result count region is live or receives focus after update.
- Severity when broken: major
- Source: ch. 7 A Filter Form; advanced search post. Confidence high.

### FORMS-54 Choose batch or instant filtering by device and make updates visible
- Rule: If filters apply instantly, the updated results must be visible while the user picks (on wide screens, beside the filters). Where results would update off-screen (small screens), filters are collected in a panel and applied with one button; a tray that leaves results partly visible is acceptable. Filters are never auto-applied on text entry or on blur.
- Why: Gumtree's research found desktop users expected instant updates but mobile users saw nothing change; a page refresh per click also throws keyboard users back to the top.
- Applies to: navigation, feedback and state
- Check by eye: tick a filter on a phone; is there any sign the results changed? Does focus or scroll position jump?
- Check by tool: after toggling a filter, compare scroll position and `document.activeElement` before and after; check for a visible or announced count change.
- Severity when broken: minor
- Source: ch. 7. Confidence high.

### Upload and repeated entry

### FORMS-55 Ask for a file only when you must, starting from the native file input
- Rule: Reuse a file the organisation already holds where possible. Otherwise the upload control is a labelled `input type="file"` with a hint stating accepted formats and size, validated after selection with a specific error ("The file must be a JPG or PDF", "The file must be smaller than 5MB"). The file input is not hidden with `display: none`, and `accept` is not relied on to prevent wrong files.
- Why: Uploading is the most laborious form interaction; `accept` greys files out with no explanation, ignores size, is bypassed by drag and drop and is inconsistently supported, so errors are needed anyway.
- Applies to: forms, errors
- Check by eye: an upload area with no stated limits; a wrong file that is refused with no message.
- Check by tool: `input[type=file]` has a name and a described-by hint; is focusable; scripted upload of an oversized and a wrong-type file returns field-level error text.
- Severity when broken: major
- Source: ch. 8 An Upload Form; file upload and accept posts. Confidence high (the stance on `accept` is the blog's, later than the book).

### FORMS-56 Treat drag and drop as an enhancement and report every file's state
- Rule: A drop zone always contains a visible, keyboard-operable file picker ("Upload files" button plus "or drop files here"), is large, and changes appearance on dragover. Each file shows its own progress while uploading (a `progress` element with text fallback), then a success line with the file name as a link and a "Remove" button, or an error in the standard error style. Status changes are announced politely. Several files can be added over repeated picks, not only through `multiple` in one dialog.
- Why: Dragging is impossible on most phones and hard with tremor or a keyboard, the zone is not self-evident, and without per-file feedback users cannot tell slow from failed; `multiple` alone cannot gather files from different folders.
- Applies to: forms, feedback and state, accessibility
- Check by eye: a dashed box with only "Drop files here"; no progress on a large file; no way to remove a wrong file.
- Check by tool: drop zone contains a focusable `input[type=file]` or its label; during upload a `progress` or `role="progressbar"` exists per file; a `role="status"` region updates; each uploaded item has a remove button whose name includes the file name.
- Severity when broken: major
- Source: ch. 8. Confidence high.

### FORMS-57 Add-another: clone a labelled group, manage focus, keep one row
- Rule: A repeatable group starts with one set of fields. "Add another [thing]" is a `type="button"` placed after the groups and above the submit button; pressing it adds a group and moves focus to its first field. Each group beyond the first has a "Remove" button whose accessible name says what it removes; with one group left there is no remove. After removal focus goes to a stable element (the form's heading), not into the void. Each group is individually labelled (numbered legend) so errors can name it.
- Why: Cloning in place avoids a server trip per item; without focus management screen reader and keyboard users are lost when content appears or disappears.
- Applies to: forms, accessibility, feedback and state
- Check by eye: add three, remove the middle one; do numbering, values and focus behave?
- Check by tool: after clicking add, `document.activeElement` is the first input of the new group and all cloned `id`, `for` and `name` values are unique; after remove, the active element is not `body`; remove buttons have distinct accessible names.
- Severity when broken: major
- Source: ch. 9 An Expense Form. Confidence high.

### FORMS-58 Do not add motion or stickiness to forms without a reason
- Rule: Form transitions carry no decorative animation, and action bars or menus are not made sticky to compensate for an over-long page.
- Why: Users want to finish; needless motion is jarring and harmful to some users, and sticky bars mask the real problem (the page is too long), cover content under zoom and sit far away in keyboard order.
- Applies to: forms, layout, accessibility
- Check by eye: fields that slide or fade in; a fixed footer of buttons over the form on a small screen.
- Check by tool: `position: sticky` or `fixed` on containers holding form buttons; transitions on form controls without a `prefers-reduced-motion` guard.
- Severity when broken: minor
- Source: ch. 5, ch. 7. Confidence medium.

## Review questions

1. Could this field be removed, deferred or answered from data we already hold?
2. Does every control have a visible label above it, and does the label still show once the field is filled?
3. Is everything needed to answer correctly (format, where to find it, why we ask) visible before the user types, without hovering?
4. Does anything inside a field look like an answer when the field is empty?
5. Can I tell at a glance which things are inputs, which are buttons and which are links?
6. On a phone, does each field bring up the right keyboard, and does autofill offer saved details?
7. If I paste a value with spaces or dashes, or a long value, is it accepted in full?
8. Is this control the simplest native one that works, or a dropdown or custom widget chosen to save space?
9. With keyboard only, can I complete, correct and submit the form, and is focus always visible and somewhere sensible?
10. What happens when I press Enter in each field?
11. Is the submit button enabled, left-aligned under the last field, and does its text say what will happen?
12. Does anything happen without my asking: on load, on hover, on change, on blur?
13. If I submit with mistakes, do I see at the top how many there are, can I jump to each, and does each field say what to do in plain words?
14. Would a screen reader user know the form failed (title, focus, summary) and which fields are wrong?
15. Is this page asking one thing, and if not, would splitting it make errors, saving and branching simpler?
16. Am I shown questions that do not apply to me?
17. Can I review and change my answers before the step I cannot undo?
18. After submitting, do I know it worked and what happens next?
19. For a long task, was I told what I need before starting, can I see what is left, and can I leave and come back?
20. Does the form still work if the script fails to load?

## Anti-patterns

- Placeholder as label: the question disappears as soon as the user types.
- Float label: a placeholder that moves; no room for hints or errors.
- Bottom-border or borderless fields: an input that does not look like one.
- Asterisk soup: required markers and a legend explaining them.
- Tooltip help: essential guidance behind a hover or a question-mark icon.
- Confirm password or confirm email: typing twice in place of a reveal.
- Disabled submit: a button that refuses to say why.
- Live validation: red errors or green ticks while typing or on blur.
- Native validation bubbles: browser-worded, one at a time, inconsistent.
- "Invalid input": an error that states no cause and no fix.
- Errors below the field or only in a toast: hidden by the keyboard or gone before read.
- maxlength wall and input masks: keystrokes silently ignored or rewritten.
- Split inputs for one value: boxes for a card number or code that break paste and autofill.
- Number input for a code: spinners, lost leading zeros, dropped characters.
- Dropdown by default: a select for three options, for dates, or for 200 countries.
- Submit on change: a select or radio that navigates the moment it changes.
- Hover menu: actions that open by accident and close when the pointer drifts.
- Autofocus on load: the page jumps past its own title.
- Auto-tabbing: focus moved for the user between parts of a value.
- Forgot-password link in the tab path between password and sign-in button.
- Multiple competing submit buttons: Enter fires the wrong one.
- Reset button: one click loses everything.
- Right-aligned or wandering primary button.
- "Next", "Done", "OK", "Submit": buttons that do not say what they do.
- Links dressed as buttons and buttons dressed as links.
- Round checkboxes and other controls that lie about their behaviour.
- Nested fieldsets: the outer question is never announced.
- Multi-column form layouts.
- The everything page: one long form for a multi-part task, with sections that apply to some users.
- Forced registration before checkout.
- Advanced search page in place of in-context filters.
- Icon-only search with no button; search results that forget the query.
- Infinite scroll on result lists by default.
- Inner scroll area in a filter panel.
- `accept` as error prevention: greyed-out files with no explanation.
- Drop zone with no file picker; upload with no per-file progress or remove.
- Add-another that leaves focus nowhere or duplicates ids.
- Sticky action bars and decorative animation used to paper over a long form.

## Dated or contested

- Validate on submit only. Baymard, Wroblewski's inline validation study and most product design systems favour validating a field after the user leaves it (never on first keystroke), and removing an error as soon as it is fixed. Silver's objections hold for premature and keystroke validation; a reasonable modern position is: submit-time validation is the safe default and always required, "late" on-blur validation of a completed field is acceptable if it does not fire on empty untouched fields, and success ticks are still avoided. A reviewer should fail keystroke errors and blur errors on empty fields, and treat well-behaved blur validation as a judgment call.
- Never disable buttons. Widely agreed for "disabled until valid". Disabling or showing a busy state after submit to prevent double submission is a different case that most sources accept, provided the state is announced.
- Error message above the field and hint inside the label. GOV.UK (which the book follows) still places errors above the input, but links hint and error through `aria-describedby` rather than nesting them in the label, since long accessible names are verbose and voice-control users must speak them. The book's reason for preferring nesting (no IE11 support for `aria-describedby`) is obsolete. Many systems (Material, Carbon) place errors below; the book's keyboard-occlusion argument still stands, so treat below-field errors as minor, not as a failure, if they are linked and visible.
- Error summary markup. The book uses `role="group"` with focus moved by script; GOV.UK now uses `role="alert"` on the summary plus focus. Either passes; what matters is focus moving and links working.
- `pattern="[0-9]*"` for a numeric keypad. Use `inputmode="numeric"` (with `pattern` optional) today. The avoidance of `type="number"` for codes is still correct.
- Internet Explorer and old Edge workarounds (`::-ms-reveal`, multiple-submit value bug, hidden attribute support, missing `aria-describedby`). Obsolete; modern Chromium Edge still has a native password reveal that should be hidden only if a custom one is supplied.
- `datalist` is "too buggy". Support has improved but styling, mobile behaviour and screen reader support remain uneven; a tested combobox is still the safer choice for important fields.
- Native `input type="date"`. The book treats native date inputs as a baseline to enhance; support is now universal in evergreen browsers, but accessibility and locale-format confusion persist. The three-text-box pattern for memorable dates remains the best-evidenced option.
- Select as last resort. Mobile native pickers for selects are good, and a select is reasonable for a medium-length list of well-known options. Silver himself later softened the autocomplete recommendation in favour of long radio lists. Do not fail a select automatically; fail it for two to four options, for dates, and where options need descriptions.
- Autocomplete ARIA. The book's and the blog's combobox moves real focus into the options and uses `aria-owns`; the current ARIA 1.2 combobox pattern keeps focus in the input with `aria-controls` and `aria-activedescendant`. Either can work; test with real screen readers rather than checking for one attribute set.
- Left-aligned primary button. Platform conventions (dialogs on macOS and Windows, many design systems) right-align actions in modals and wizards. The left-aligned rule is strongest for full-page forms; in dialogs follow the host platform consistently.
- Specific login errors. The book argues against the vague "username or password is incorrect" on the grounds that account existence leaks elsewhere anyway. OWASP still recommends generic authentication errors and, more importantly, making registration and reset flows non-enumerating too. Follow the security position unless the product has deliberately accepted enumeration; the usability cost can be reduced with a password reveal and an easy reset.
- No-password sign-in and passphrases. Presented as unfamiliar options to research carefully. Magic links, one-time codes and passkeys are now mainstream; password managers and `autocomplete="new-password"`/`current-password`/`one-time-code`/`webauthn` matter more than in 2018. The "no confirm password" advice still holds.
- One input for codes. One-time-code fields split into six boxes are now a common convention; Silver's objections (paste, autofill, labelling) still apply and a single input with `autocomplete="one-time-code"` and `inputmode="numeric"` is the robust choice.
- `accept` on file inputs. The book describes it neutrally; the blog (2024) argues against it, and others (and WCAG advisory techniques) defend it. Reasonable position: `accept` may be present, but it never replaces a hint and a specific post-selection error for type and size.
- `capture` on file inputs. Forces the camera on Android and removes the option to pick an existing photo; still true, avoid unless a fresh photo is the point.
- One thing per page everywhere. Evidence is largely GOV.UK and anecdotal conversion stories; for expert, repeat-use admin screens (settings panels, editors, data entry) dense single-page forms can be faster. Apply the rule to infrequent, consequential, consumer-style flows (sign-up, onboarding, checkout, applications) and judge admin screens on grouping and error handling instead.
- Chapter-level code (jQuery-style constructors, `matchMedia` mode switching, float layouts) is dated as implementation; the behaviours it produces are what to review.
