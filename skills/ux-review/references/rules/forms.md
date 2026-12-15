# Forms and input rules

This file covers every place a person gives the product information: what is asked and when, how a form is structured and stepped, labels, hints and placeholders, the choice of control, input types and autofill, required and optional marking, defaults, validation timing, field errors and summaries, form buttons, passwords and sign-in, filters, settings, surveys and upload. The mental model is a conversation: each field is a question the product asks, so it should ask few questions, ask them clearly, accept the answer the way the person gives it, and never make the person repeat or re-enter anything. The computer does the formatting, remembering and deriving; the person only supplies what nobody else can.

## What to ask and when

### FORM-01 Ask only what the task needs now
- Rule: Every field is needed to finish this task at this moment; a field that could be removed, inferred or asked later (after the person has had some value) fails. An optional field stays only if it has a stated benefit to the person, and a form where optional fields outnumber required ones fails.
- Why: Each question costs reading, deciding and typing, and removing questions is the cheapest way to raise completion and cut errors.
- By eye: For each field ask what breaks if it is not asked here. Look for title, company, phone, date of birth, second phone, "how did you hear about us" on sign-up, contact or checkout forms; forced account creation before the first useful action; no "skip" or "do this later" on setup questions.
- By tool: `form-field-count`: count visible, enabled `input` (excluding hidden, submit, button), `select` and `textarea` per `form` and per step; flag more than 5 on a sign-up, contact or newsletter form (reviewer threshold) and list fields whose name, label or `autocomplete` token matches tel, bday, organization, honorific or a marketing pattern. Also report the share of controls without `required` or `aria-required`; flag above 50 percent. False positives: checkout and legally required data, search and filter bars, settings pages.
- Severity: major
- Sources: KRUG-41, NNG-42, FORMS-10, LUKEW-01, LUKEW-25, LAWS-33, TIDWELL-05, TIDWELL-55, TIDWELL-39
- Notes: LUKEW reports an 11-field contact form cut to 4 fields raising submissions by 160 percent, and one unmarked optional phone field showing a 37 percent drop-off. FORMS asks the team to state, per field, who uses the answer, for what and why now.

### FORM-02 Never ask for what the system already knows or can work out
- Rule: Nothing the product holds (account email, saved address, an earlier answer in the same flow, the current name of the thing being renamed) or can derive (card type from the number, city from postcode, locale and timezone from the browser, a slug from a title) is asked again, and no value is typed twice ("confirm email", "confirm password").
- Why: Re-asking moves work from the system to the person, and a confirm field mostly copies the same mistake.
- By eye: As a signed-in user, look for fields the profile could fill; a rename dialog that opens empty; a second address form that ignores the first; a card-type selector; paired identical fields.
- By tool: `duplicate-confirm-field`: flag two `input[type=email]` or two `input[type=password]` in one form, or a label containing "confirm", "repeat" or "re-enter". `derivable-field`: flag a select or radio group labelled card type or card brand in a form that has a `cc-number` input. `known-value-prefill`: in edit and rename dialogs assert the input `value` is non-empty on open. False positives: change-password forms (current plus new is two password inputs); `known-value-prefill` cannot know what the server holds, so treat an empty field as a prompt for By eye.
- Severity: major
- Sources: COOPER-15, COPY-31, LUKEW-23, LUKEW-47, LUKEW-46, LAWS-32, TIDWELL-59, FORMS-10, FORMS-42, LAWS-33
- Notes: Where a mistyped email is costly, LUKEW's alternative to a confirm field is a field wide enough to read and the address echoed back for checking.

### FORM-03 Say why you ask for anything personal
- Rule: A question whose purpose is not obvious (phone, date of birth, email at guest checkout, identity numbers) carries a short visible reason saying what the answer is used for, and an email field says it will not be shared or spammed when that is true.
- Why: An unexplained personal question reads as a reason to leave or to enter junk.
- By eye: Find each sensitive field and look for its reason beside it, before typing.
- By tool: `sensitive-field-has-hint`: for inputs with `type=tel`, `autocomplete` of `tel`, `bday*`, or a label matching phone, birth, national id, tax id, assert a non-empty description (text referenced by `aria-describedby` or inside the label beyond the field name). False positives: a description that states only a format; forms where the purpose is self-evident (a phone field on a callback request).
- Severity: minor
- Sources: FORMS-08, LUKEW-35, MICRO-43, KRUG-41

### FORM-04 Let people continue with incomplete answers
- Rule: A long or work-like form accepts partial, provisional or out-of-order data and keeps it as a draft with the gaps flagged; a hard stop is used only where going on would cause real harm.
- Why: Real work gets parked and finished later, and rigid completeness rules produce fake data and workarounds.
- By eye: Try to save or leave a part-filled form. Is a draft kept? Are "required" marks on things the business does not need yet?
- By tool: none
- Severity: major
- Sources: COOPER-21, COOPER-38, LUKEW-10

### FORM-05 Order questions as a conversation
- Rule: Fields follow the order a person would expect to be asked: easy and familiar first, related questions together, sensitive or costly ones late and after their reason is clear.
- Why: An order that follows the database schema breaks the person's train of thought.
- By eye: Read the labels aloud top to bottom. It should sound like a sensible interview, not jump between topics or open with the hardest question.
- By tool: none
- Severity: minor
- Sources: LUKEW-02, NNG-41

## Structure and steps

### FORM-06 Use one column, in reading order
- Rule: Fields stack in a single column sharing one left edge, and Tab moves through them in the order they read. Two fields share a row only when they are parts of one answer.
- Why: Multi-column forms are read in inconsistent orders, so fields are skipped, and they break under zoom and on narrow screens.
- By eye: Trace the path from the first field to the button; it should be a straight line down. Tab through and watch the focus ring.
- By tool: `form-single-column`: collect bounding boxes of top-level field containers in a form at a desktop width; flag any row holding two or more controls, and report the labels so a reviewer can judge whether they form one answer. `focus-order-matches-visual`: press Tab through the form and compare the sequence with top-to-bottom, start-to-end box order; flag mismatches and any positive `tabindex`. False positives: date parts, expiry and security code, a search field with its button, filter toolbars.
- Severity: minor
- Sources: NNG-41, FORMS-17, LUKEW-06, LUKEW-09, TIDWELL-55
- Notes: The sources differ on which pairs may share a row. FORMS allows only the parts of one answer (day, month, year) and fails first name beside last name or city beside state; LUKEW and NNG also accept short, tightly related fields (first and last name, city, state and postcode, expiry and security code). Default: report unrelated pairs as a finding; report related short pairs only when the row breaks on a narrow viewport or the tab order.

### FORM-07 Reveal dependent fields only when needed, beside their trigger
- Rule: Fields that apply only after a choice (a follow-up to "yes", a gift message, a promo code, the fields of one payment method) stay hidden until then, appear directly under or beside the selected option without moving the other options, and the fields of unselected branches are neither shown disabled in a crowd nor submitted.
- Why: Showing every branch makes the form look long, a change far from the control goes unnoticed, and leftover answers from another branch leave people unsure what will count.
- By eye: Change each choice. Do the new fields appear where you are looking? Does the option list jump under the pointer? Fill one branch, switch, fill the other: is it obvious which one counts?
- By tool: `dependent-field-reveal`: toggle each radio, checkbox and disclosure; assert newly visible inputs follow the trigger in DOM order and that inputs of inactive branches are not focusable. `layout-shift-on-reveal`: record bounding boxes of sibling options before and after selection; flag vertical displacement of options above the revealed block, or a layout-shift score above 0.1 (reviewer threshold). `inactive-branch-submitted`: fill two branches, submit, and inspect the request payload for values from the inactive branch. False positives: branches the server deliberately ignores; reveals placed in a side panel by design.
- Severity: major
- Sources: LUKEW-50, LUKEW-51, LUKEW-52, LUKEW-48, TIDWELL-35, FORMS-11, LAWS-13
- Notes: LUKEW rates the remedies for exclusive branches (explicit "or" separators, an active mark) as untested, so judge the outcome, not the device.

### FORM-08 Group a long form by topic, with light grouping
- Rule: A form with many fields is divided into sections or pages that each hold one nameable topic, with a short heading and separation by whitespace or a thin rule. One endless undivided page fails, and so does one trivial field per page purely to look short, or heavy boxes and colours around groups.
- Why: Topic groups let people process the form in chunks, while decoration louder than the labels competes with them.
- By eye: Name each section or step in two words; if you cannot, the split is arbitrary. Squint: labels and inputs should be the darkest things, group borders barely visible.
- By tool: `long-form-has-groups`: for forms with more than 10 visible controls (reviewer threshold) assert at least one `fieldset` with `legend`, heading element or step structure inside the form. False positives: data grids and bulk editors.
- Severity: minor
- Sources: LUKEW-03, LUKEW-04, LAWS-13, TIDWELL-55
- Notes: Dated or contested: LUKEW found that which questions are asked mattered far more than page structure, and treats one-question-per-page as acceptable for mobile single-question patterns. Do not fail a one-question-per-page flow where each page is a real decision.

### FORM-09 Show the steps, the position and the earlier answers
- Rule: A multi-step form shows how many steps there are, which one is current and what they are called (or overall position without a fixed count when the number depends on answers), and anything entered earlier that a later step needs, including a review before a committing step, is shown at that step.
- Why: People decide whether to go on from the effort they can see, and working memory does not carry values across screens.
- By eye: On step two, can you say how many steps remain and what they cover? Does the confirm step show what was entered? Is anything shown once and required later?
- By tool: `step-indicator-present`: on a flow of two or more form pages look for an `ol` with `aria-current="step"`, a `progressbar` role, or text matching "step N of M"; assert the review step renders previously submitted values as text. False positives: two-page flows where the second page is only confirmation.
- Severity: major
- Sources: LUKEW-08, NORMAN-25

### FORM-10 Title the form and say what submitting does
- Rule: The form has a heading that names the task, and where there is commitment or doubt a line says what submitting does and what follows: a charge, a publication, what a subscriber receives and how often, who answers a contact message and when.
- Why: People fill in forms to get something, and an unstated outcome leaves them unsure whether to commit.
- By eye: Cover everything but the title and the button: can you tell what will happen? On a newsletter form look for content, frequency and privacy; on a contact form for a response time and another channel.
- By tool: `form-has-heading`: assert a heading element inside the form or immediately before it, or an `aria-labelledby` or `aria-label` on the `form`. False positives: inline search and filter forms.
- Severity: minor
- Sources: LUKEW-05, TIDWELL-55, MICRO-16, MICRO-17

## Labels

### FORM-11 Give every field a visible, persistent, linked label
- Rule: Every input, select, textarea, checkbox and radio has a visible text label outside the control that stays visible while typing and after the field is filled, and is programmatically linked (`label[for]`, a wrapping label, or `aria-labelledby` to visible text). Placeholder-only, icon-only and `aria-label`-only fields fail.
- Why: A placeholder label vanishes at the moment it is needed, cannot be checked afterwards, looks like a filled value and is unreliable for assistive technology; a linked label also enlarges the click target.
- By eye: Fill the whole form, then try to tell what each field is. Click the text beside a checkbox: does it toggle?
- By tool: `label-for-every-field`: compute each control's accessible name and its source; fail when empty. `label-not-placeholder-only`: fail when the name comes only from `placeholder`, `title` or `aria-label` with no visible text node associated. `label-inside-field`: flag a label whose box overlaps the control's box at rest or whose font size changes on focus (float label). False positives: a search field with a visible, named search button; a single-field form whose heading is linked with `aria-labelledby`; table cell editors named by their column header.
- Severity: blocker when a control has no accessible name at all, otherwise major
- Sources: FORMS-01, NNG-40, KRUG-55, COPY-29, LUKEW-14, MICRO-28, TIDWELL-58, LAWS-08, FORMS-04
- Notes: Contested: FORMS rejects float labels and Material-style filled fields outright (no room for a hint or error, small low-contrast type, looks like a value). They are in wide use and keep the label visible, so report a float label as minor unless it also fails contrast, hides the hint or is mistaken for a value. KRUG and TIDWELL's sources allow in-field prompts under strict conditions; the firm "never the only label" position is current accessibility practice rather than those authors' wording.

### FORM-12 Put the label above its field, closer to it than to the previous one
- Rule: Labels sit directly above their control, left-aligned with it, and the gap from label to its own control is smaller than the gap to the field before.
- Why: A top label and its field are read in one fixation, survive zoom, narrow screens and long translations, and stay visible above an on-screen keyboard.
- By eye: Is each label unambiguously attached to one field? Equal spacing above and below a label fails. With side labels, look for a wide gap between the end of a short label and its field.
- By tool: `label-position-proximity`: for each label and control compare bounding boxes: label bottom at or above control top, left edges within 2px, and label-to-control gap less than previous-control-to-label gap. False positives: checkbox and radio labels (beside the control by convention), dense settings and data-entry screens using side labels on purpose.
- Severity: minor
- Sources: FORMS-02, LUKEW-11, LUKEW-12, LUKEW-13, NNG-40, TIDWELL-55
- Notes: LUKEW allows two alternatives. Left-aligned side labels are the slowest to complete but the easiest to scan, so they suit unfamiliar or optional data that should be considered (advanced settings); right-aligned side labels save vertical space but fail when label lengths vary or the product is translated. FORMS states top labels without exception. Default to top; accept side labels only on wide, single-locale, scan-heavy screens.

### FORM-13 Write labels short, plain and one question each
- Rule: A label is a few words in the person's vocabulary, in one consistent case and grammatical form across the form, asks exactly one thing, and uses no internal or database terms. A full-sentence question is used only where a short label would be ambiguous.
- Why: An unclear label produces wrong answers, and a double question cannot be answered or validated cleanly.
- By eye: Could a first-time visitor answer each label without help text? Look for "and/or" in a label, mixed casing, colons on some labels and not others.
- By tool: `label-length`: flag labels over 4 words (reviewer threshold), labels containing " and/or ", " and " or " or ", and forms mixing sentence case with title case or mixing trailing colons. False positives: legends phrased as questions, consent checkboxes, labels such as "Terms and conditions".
- Severity: major
- Sources: LUKEW-15, FORMS-12, HALL-38

### FORM-14 Name every option group and make each control's state unambiguous
- Rule: A set of radios or checkboxes sits in a `fieldset` whose `legend` is the question (or a named `group` or `radiogroup`), its options are parallel in form and do not overlap, and each checkbox, switch or toggle reads clearly as name plus state. Negative labels ("Don't show tips") and a single button whose caption alternates between state and action fail.
- Why: The group name is what gives each option its question, and a label that could be either the current state or the result of clicking is guessed wrong.
- By eye: Say "[label]: on" and "[label]: off" for each toggle; flag any that needs thought. Look for a radio set whose question is a plain paragraph, and for mixed option forms ("Daily", "Once a week", "I'd prefer monthly").
- By tool: `group-has-legend`: inputs of type radio or checkbox sharing a `name` have an ancestor `fieldset` with non-empty `legend`, or `role="group"` or `radiogroup` with an accessible name; count `fieldset fieldset` and flag nesting. `toggle-name-state`: every `checkbox`, `switch`, `radio`, `slider` and `combobox` in the accessibility tree has a name and exposes state; flag names starting with "Don't", "Do not", "Disable", "Hide", "No ", "Never"; flag buttons whose text changes on click without `aria-pressed`, `aria-checked` or `role="switch"`. False positives: a single consent checkbox; Play/Pause icon buttons with a correct `aria-pressed` or changing accessible name by design.
- Severity: major
- Sources: FORMS-26, COPY-27, COPY-28, COOPER-49, TIDWELL-55
- Notes: FORMS says not to wrap ordinary groups of self-explanatory fields (an address) in a fieldset and not to nest fieldsets, except a date inside a conditional reveal.

## Hints, help and placeholders

### FORM-15 State every rule, format and limit before the person types
- Rule: Any constraint on an answer (password rules, date or number format, units, character limit, allowed range, where to find a code, the meaning of a term of art) is visible at the field before the first attempt and stays visible while typing; a rule that can be learned only by failing fails. Arbitrary rules are dropped instead of explained.
- Why: An error an instruction would have prevented is the product's error.
- By eye: Does any field reveal its rules only through an error message? Are units missing beside numeric fields? Walk the form as a newcomer and mark each place you would have to leave the page to answer.
- By tool: `constraint-has-hint`: for inputs with `pattern`, `minlength`, `maxlength`, `min`, `max`, `accept`, `inputmode` or `type=password` with `autocomplete="new-password"`, assert `aria-describedby` (or the label) resolves to non-empty visible text present before any validation runs; then submit the form empty and invalid and diff new text against what was visible before, flagging rules that appear only in error text. False positives: `maxlength` set far above any plausible answer, sign-in password fields (no rules needed), `min=0` on quantities.
- Severity: major
- Sources: COOPER-39, NNG-43, NNG-18, COPY-30, FORMS-07, FORMS-42, LAWS-35, MICRO-14, MICRO-42, MICRO-44, LUKEW-35, TIDWELL-58, NORMAN-25

### FORM-16 Put help at the field, short, linked and visible without hover
- Rule: Help that most people need to answer is plain text at the field, in the same position on every field, quieter than the label and linked with `aria-describedby`; it is not on another page, in a paragraph above the form, or behind a hover tooltip or icon. Longer or rarely needed help opens on click or focus next to the field without covering it. Help is the exception: a form where most fields carry help text, or a control that needs an instruction sentence to operate, should be redesigned first.
- Why: People do not go looking for help or read blocks of it, and hover help fails on touch, keyboard and magnification.
- By eye: For each hard field, is there a short hint adjacent, visible without a click? Look for question-mark and info icons beside labels; trigger each one and check the field is still visible and typable. Count fields with help and try rewriting the label instead.
- By tool: `hint-linked-describedby`: text elements adjacent to a control that look like help (small text sibling inside the field wrapper) are referenced by that control's `aria-describedby` or contained in its label. `help-hover-only`: inside forms flag `title` attributes on controls, `role="tooltip"` content shown only on `:hover`, and help triggers that are not focusable buttons with an accessible name. `hint-length`: flag hints over 25 words (reviewer threshold) and report the share of fields with a hint, flagging above 50 percent (reviewer threshold). False positives: error messages sharing the hint slot, character counters.
- Severity: major when needed help is hover-only or absent, otherwise minor
- Sources: KRUG-05, FORMS-07, FORMS-09, LUKEW-34, LUKEW-36, MICRO-41, NORMAN-06
- Notes: Two disagreements. Position: FORMS puts hints between the label and the control because text below is hidden by on-screen keyboards and autocomplete menus; LUKEW and TIDWELL accept beside or under the field. Default to above on forms used on phones; elsewhere accept either if consistent. Icons: FORMS rejects "?" and "i" triggers entirely in favour of inline text or a click-to-expand disclosure; MICRO allows an info icon for secondary help when keyboard and touch users can open and reopen it. Default: essential help is never behind an icon; secondary help may be, if it opens on click and focus.

### FORM-17 Let no placeholder carry anything essential
- Rule: A placeholder never holds the label, a format rule, a constraint or an instruction. If present at all it adds an example or prompt the label does not, is visibly different from an entered value and still readable, and does not repeat the label or say "Enter your ...". Labels, values, placeholders and help text are visually distinct, and the label is not weaker than the help.
- Why: Placeholder text disappears when typing starts and can make an empty field look filled, so fields are skipped and rules forgotten.
- By eye: Look for grey in-field text carrying information printed nowhere else ("DD/MM/YYYY", "At least 8 characters"). Squint: does the empty form look already filled, or are placeholders invisible? With the form half filled, can you tell label, answer and hint apart?
- By tool: `placeholder-carries-rule`: list inputs with non-empty `placeholder`; flag those whose text matches format or rule patterns (date letters, "at least", "must", "max", "required", digits with separators) and does not also appear in the label or described-by text. `placeholder-repeats-label`: flag placeholders equal to or containing the label text, or starting with "Enter", "Type", "Please enter". `placeholder-contrast`: compute `::placeholder` colour against the input background; flag below 4.5:1 (the WCAG text figure, not an author's number) and flag a placeholder colour identical to the value colour. `label-value-hint-styles-distinct`: compare computed size, weight and colour of label, value and description; flag identical triples. False positives: search fields and free-text prompts, where an example or question placeholder is the useful kind.
- Severity: major when a rule or the label lives only in the placeholder, otherwise minor
- Sources: FORMS-03, MICRO-29, MICRO-30, MICRO-31, NNG-40, TIDWELL-58, LUKEW-16
- Notes: FORMS says never use a placeholder even for an example; MICRO and TIDWELL allow one that adds an example, mostly for search and free text. Default: report an essential placeholder always, a redundant one as minor, and leave a genuine example alone when a persistent hint also exists.

## Choosing the control

### FORM-18 Offer the valid answers instead of asking people to type them
- Rule: Where the set of valid values is known and limited, the control shows them for selection or cannot produce an invalid one (radio group, select, autocomplete, stepper with bounds, picker with impossible dates disabled); free text is kept for open answers.
- Why: Recognition is faster and more reliable than recall, and a bounded control prevents the error instead of reporting it.
- By eye: Find free-text fields whose answer is one of a finite set (country, state, unit, status, an existing tag or page). Try an impossible date, a negative quantity, an end before a start.
- By tool: `enumerable-text-input`: flag `input[type=text]` without `list`, `role="combobox"` or `autocomplete` whose label matches known enumerations (country, state, province, currency, language, timezone, unit, status), and `input[type=number]` without `min`, `max` or `step`. False positives: genuinely open fields with similar labels (a "status update" text box), numbers with no natural bound.
- Severity: major
- Sources: COOPER-37, MIND-36, NORMAN-26, NORMAN-31, NNG-16, TIDWELL-56, MIND-12
- Notes: Constraining the choice is not the same as refusing keystrokes in a text field; for that see FORM-28.

### FORM-19 Show few options as radios and treat the dropdown as a last resort
- Rule: Two to five mutually exclusive options are shown as radio buttons or a segmented control, not a dropdown. A dropdown is acceptable only for many well-known options (country, timezone), and a long one offers type-ahead or search. A row of dropdowns for one answer fails.
- Why: A dropdown hides its options and takes several actions where a visible control takes one.
- By eye: Count the clicks to answer each dropdown and compare with visible options. Look for dropdowns with a handful of items and a 200-item list with no search.
- By tool: `select-option-count`: list every `select` and custom listbox with its option count (excluding a placeholder option); flag 5 or fewer, and flag more than 15 with no type-ahead or search (reviewer threshold). False positives: compact toolbars and table cells where space is the constraint; native selects, which have built-in type-ahead by first letters.
- Severity: minor
- Sources: FORMS-25, LUKEW-17, LUKEW-18, NNG-43, TIDWELL-56
- Notes: The cut-off differs by source: NNG says two or three options, LUKEW two to five; FORMS goes further and prefers radios even for fairly long lists, with an autocomplete built on a select for very long ones. The rule uses LUKEW's five; the upper figure is a reviewer threshold.

### FORM-20 Take one value in one input
- Rule: A single value (card number, phone number, sort code, reference or verification code) is one input, not several small boxes, and no field auto-advances focus to the next.
- Why: Split inputs break paste, autofill and text expansion, cannot each be labelled meaningfully, and auto-advance fires too early.
- By eye: Look for rows of small boxes for one code or number. Paste a full value into the first box and see what happens.
- By tool: `split-single-value-inputs`: flag groups of two or more adjacent inputs with `maxlength` of 1 to 4 sharing one visible label, and three adjacent `type=tel` inputs. False positives: date parts in a fieldset (see FORM-21), expiry month and year.
- Severity: major
- Sources: FORMS-12, LUKEW-20, TIDWELL-57, FORMS-35
- Notes: TIDWELL accepts a structured, segmented field where the format is fixed and known to everyone, provided paste and autofill still work. Test paste and autofill before reporting a one-time-code widget.

### FORM-21 Match the date control to the kind of date
- Rule: A date the person already knows (birth, expiry, issue) is typed, as day, month and year text inputs in a fieldset with numeric keyboards; a date that must be found (travel, appointments) uses one calendar picker that still allows typing. Three dropdowns for a date, or a calendar for date of birth, fail.
- Why: A calendar is hundreds of clicks from a birth year, dropdowns are slow and allow impossible dates, and one free-text date is ambiguous between day-first and month-first.
- By eye: Look for a calendar popup on date of birth, three selects for one date, and a picker that refuses typed entry.
- By tool: `date-control-type`: flag inputs with `autocomplete` of `bday*` or `cc-exp*`, or labels matching birth, expiry or issue, that are selects or open a calendar widget; flag groups of three selects labelled day, month, year; for calendar pickers assert the text input is not `readonly`. False positives: native `input[type=date]` on mobile, where the platform wheel is acceptable.
- Severity: major
- Sources: FORMS-27, LUKEW-17, TIDWELL-56, MIND-12, FORMS-29
- Notes: The sources lean differently: FORMS wants three text boxes for known dates and a picker only for finding a date; LUKEW and TIDWELL describe a single date picker (with typed entry) as the default. The rule splits by kind of date, which satisfies both.

### FORM-22 Make each control look and behave as its type
- Rule: Radios are round and allow one choice, checkboxes are square and allow several, a switch takes effect immediately and is not used inside a form that needs Save, buttons act and links navigate, and sliders and steppers increase upward, rightward (in left-to-right locales) and clockwise.
- Why: The shape tells people the rule before they click, and a control that borrows another's look breaks that expectation.
- By eye: Look for round checkboxes, radio-looking controls that allow several picks, switches beside a Save button, and a stepper or slider that moves the wrong way.
- By tool: `control-semantics-mismatch`: compare `type` or `role` with behaviour: a group of `type=checkbox` where checking one unchecks the others; `type=radio` groups allowing more than one checked; `role="switch"` inside a `form` that has a submit button; `border-radius` of 50 percent on checkboxes; for sliders and spinbuttons read `aria-valuenow` before and after ArrowUp and ArrowRight and assert it increases (decreases for ArrowRight under `dir="rtl"`). False positives: settings pages that deliberately batch switches under one Save and say so.
- Severity: major
- Sources: FORMS-24, LAWS-02, FORMS-13, NORMAN-13

### FORM-23 Make inputs look like inputs, readable and large enough to hit
- Rule: A text input is an empty box with a visible border on all four sides against its background; input and label text is at least 16px; inputs, buttons and the clickable area of checkboxes and radios (label included) are at least 44px tall.
- Why: An empty bordered box signals "fill me in"; small type is hard to read and makes iOS zoom the page on focus; small targets fail on touch.
- By eye: Can you tell where to click without the label? Look for bottom-line-only or tint-only fields and tiny native checkboxes with unlinked text.
- By tool: `input-border-visible`: computed `border-*-width` above 0 on all four sides and border colour against the surrounding background at 3:1 or more (the WCAG non-text contrast figure; reviewer threshold). `input-font-size-min`: computed `font-size` of inputs, selects, textareas and labels at least 16px. `target-size-min`: bounding-box height of inputs and buttons, and of label plus control for checkboxes and radios, at least 44px. False positives: filled-style fields with a strong background contrast and a clear focus state; dense desktop-only data tools, where report as minor.
- Severity: major
- Sources: FORMS-13, FORMS-14
- Notes: The 16px and 44px figures are FORMS's. The filled and underline field styles FORMS rejects are common in design systems; report them when the field cannot be told from static content.

### FORM-24 Size each field to the answer it expects
- Rule: A field's visible width reflects the expected answer: short for a postcode, security code or year, long enough to show a whole email address, a textarea for multi-sentence answers. Uniform full-width fields for the sake of tidiness fail.
- Why: Width is a clue to the answer, and a field much too long or short makes people doubt what is wanted.
- By eye: Does the postcode field look like a postcode? Is a three-digit code in a full-width box, or a paragraph expected in a one-line input?
- By tool: `field-width-vs-answer`: measure input width in `ch` at a desktop viewport; flag inputs with `autocomplete` of `postal-code`, `cc-csc`, `bday-year` or `maxlength` of 6 or less that are wider than 12ch or twice their `maxlength`, and email inputs narrower than 25ch (reviewer thresholds). False positives: mobile viewports, where full-width fields are normal.
- Severity: minor
- Sources: FORMS-16, LUKEW-19, NNG-43

## Input types, autofill and formats

### FORM-25 Accept any reasonable format and normalise it
- Rule: Fields for phone numbers, card numbers, dates, postcodes, codes, URLs and emails accept the variants people type (spaces, dashes, brackets, a country prefix, either letter case, leading and trailing whitespace, a missing protocol) and convert them; no answer is rejected for form alone, and no hint says "no spaces or dashes". Long numbers are shown back in conventional groups of three or four.
- Why: Formatting is trivial for code and tedious for people, so a format error on a correct answer is an error the system caused.
- By eye: Type a card number with spaces, a phone number with brackets and dashes, an email with a trailing space, a date three ways. Any rejection is a finding. Look for long identifiers shown as one unbroken run.
- By tool: `format-variants-accepted`: for each typed field submit a valid value in variants (spaced, dashed, bracketed, padded with whitespace, mixed case, with and without `+` prefix or protocol) and assert no validation error; flag `pattern` attributes that exclude spaces or separators and help text matching "no spaces" or "no dashes". `unbroken-digit-run`: flag visible text nodes with more than 8 consecutive digits (reviewer threshold). False positives: fields where a variant is ambiguous (a date typed 03/04 may need a format hint, not silent acceptance); ids shown inside code blocks or copy fields.
- Severity: major
- Sources: KRUG-40, COOPER-38, NNG-16, NORMAN-46, FORMS-23, TIDWELL-57, LUKEW-20, LAWS-34, LAWS-16, MIND-12

### FORM-26 Enable autofill with the right autocomplete tokens
- Rule: Fields for personal, address, credential and payment data carry the matching `autocomplete` value (`name`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `cc-exp`, `cc-csc`, `username`, `current-password`, `new-password`, `one-time-code`), and autofill is never switched off on them.
- Why: Autofill removes typing and typos on the forms with the highest drop-off, and password managers and card scanning depend on the same hints.
- By eye: Focus the address and payment fields: does the browser offer saved details? Does a password manager offer to fill sign-in?
- By tool: `autocomplete-token-present`: for inputs whose label, `name`, `id` or `type` implies a known token, fail when `autocomplete` is missing, is `off`, or is a different token. False positives: admin forms that enter another person's data, where `off` is deliberate; one-off search fields.
- Severity: major
- Sources: FORMS-20, LAWS-37, LUKEW-47, TIDWELL-39, NORMAN-30, COPY-31, MIND-31
- Notes: The token list comes from the HTML standard, not from the books; the source researchers marked it as prior knowledge.

### FORM-27 Give each field the right keyboard and text behaviour
- Rule: Email, phone, URL, search and password fields use the matching `type`; digit-only values that are not quantities (card numbers, security codes, postcodes, PINs, one-time codes) are text inputs with `inputmode="numeric"`, and `type="number"` is kept for true amounts that make sense to step; email, username, code and URL fields turn off auto-capitalisation, auto-correction and spell-check.
- Why: The right on-screen keyboard and no unwanted correction remove whole classes of touch-typing errors, while a number input silently drops leading zeros and characters and changes on scroll.
- By eye: On a phone, focus each field and look at the keyboard. Look for spinner arrows on a code or card field and a capitalised first letter in an email.
- By tool: `input-type-matches-purpose`: match label text or `autocomplete` token against `type` and `inputmode`; flag `type="text"` without `inputmode` on email, phone, URL and numeric-code fields. `number-type-misuse`: flag `input[type=number]` whose label or token is a card, code, phone, postcode, PIN or date part. `text-assist-off-for-codes`: on `type=email`, `type=url` and inputs with tokens `username` or `one-time-code` or labelled code or reference, assert `autocapitalize` is `none` or `off` and `spellcheck="false"` (and `autocorrect="off"` where set). False positives: `type=email` already disables capitalisation on most platforms, so report its absence as minor.
- Severity: major for number-type misuse, otherwise minor
- Sources: FORMS-18, FORMS-19, FORMS-21, LUKEW-22, TIDWELL-39, LAWS-37, NNG-16
- Notes: Dated: older sources used `pattern="[0-9]*"` and vendor attributes for the numeric keyboard; `inputmode` is the current form.

### FORM-28 Never truncate, block or silently alter what is typed or pasted
- Rule: Paste is never blocked, typing is not cut off silently at a limit, and a field does not change the value into something other than what was entered without showing it. A length limit is stated in the hint, a live count of remaining characters is shown for long text, and going over is an ordinary validation error.
- Why: Ignored keystrokes feel broken and go unnoticed by people watching the keyboard, and they silently crop pasted and autofilled values.
- By eye: Type past each limit and paste a long value: does anything vanish without a message? Paste into password, code and card fields.
- By tool: `paste-blocked`: dispatch a paste into each input and assert the value changes and no `paste` or `beforeinput` handler calls `preventDefault`. `maxlength-silent-truncate`: for inputs and textareas with `maxlength`, type one character past it and flag when the value is cut with no visible message or counter. `char-count-live`: for textareas with a limit, assert an element showing the remaining or used count updates on input and sits in a `role="status"` or `aria-live="polite"` region. False positives: `maxlength` far above any real answer; a consistent mask on a fixed-format field (see Notes).
- Severity: major
- Sources: FORMS-22, LAWS-34, NNG-18, NORMAN-30, LUKEW-21, NORMAN-31, FORMS-42
- Notes: Conflict on input masks. FORMS rejects any mask that inserts or refuses characters (it confuses screen readers and breaks text expansion). LUKEW accepts a mask where the format truly is fixed, if it is shown up front, stays stable while typing and drops stray characters without an error; NORMAN lists a masked input among valid constraints. Default: no mask; where one exists, pass it only if paste, autofill and separators typed by the person all still work and the displayed format never changes between focus, typing and blur.

### FORM-29 Never take control of the input away from the person
- Rule: Autosave, validation, sync and re-rendering never steal focus, drop keystrokes, move the caret or shift the layout under the pointer; selects and radios do not submit or navigate on change; the first field is not autofocused on page load.
- Why: Typing has the tightest feedback deadline of any interaction, and a control that acts by itself fires for keyboard users on the first arrow key.
- By eye: Type quickly in an autosaving field and watch for dropped characters, caret jumps and stutter. Use arrow keys on a sort or language dropdown: does the page change before you choose? Does the page jump to a field on load?
- By tool: `typing-integrity`: script rapid typing (for example 60 characters at 20 ms intervals) into each autosaving or live-validated field; assert the final value equals the typed string, the caret is at the end and `document.activeElement` is unchanged; record long tasks during input. `change-triggers-submit`: dispatch `change` on selects and radios and flag a form submit or navigation. `autofocus-on-load`: flag `[autofocus]` or an input as `document.activeElement` at load. False positives: autofocus on a single-purpose page (a search page, a sign-in page, a dialog's first field) is widely accepted; report it as minor there.
- Severity: blocker when typed characters are lost or focus is stolen, otherwise major
- Sources: MIND-62, FORMS-35, LUKEW-43
- Notes: The lost-keystroke severity comes from MIND-62, which the source researcher rated medium confidence. The stance against autofocus is FORMS's and is contested for single-field pages.

## Required, optional and defaults

### FORM-30 Mark optional fields with the word "optional"
- Rule: A form marks required versus optional in one consistent way, on the minority of fields, with the indicator in the label: when most fields are required, the few optional ones say "(optional)". An unexplained asterisk, a legend placed after the form, marking every field, or unmarked optional fields beside asterisked ones fail.
- Why: People assume every field is required, the word needs no legend, and an indicator away from the label is found only after the mistake.
- By eye: Can you tell which fields may be skipped without hunting for a legend? Look for a lone asterisk, or a mix of asterisks and "(optional)".
- By tool: `required-optional-marking`: compare `required` or `aria-required` on each control with its label text; flag non-required controls whose label lacks the localised "optional" word, forms where every label carries `*`, asterisks with no legend text before the first input in DOM order, and indicators outside the label element. False positives: single-field forms; forms validated only on the server with no `required` attributes, where the comparison cannot be made.
- Severity: major when optional and required cannot be told apart, otherwise minor
- Sources: FORMS-11, LUKEW-26, LUKEW-27, MICRO-45, MICRO-44, NNG-42, TIDWELL-55
- Notes: Conflict. FORMS says never mark required fields (no asterisk at all) and mark only optional ones, preferably replacing an optional field with a yes or no question that reveals the follow-up. LUKEW, MICRO and TIDWELL say mark whichever group is the minority, so a mostly optional form marks its few required fields. Default: FORMS's rule for ordinary forms, the minority rule for forms that are mostly optional (profiles, settings); an asterisk passes only with its explanation before the first field. LUKEW reports that adding "optional" to one phone label doubled conversion.

### FORM-31 Default to the likely answer, and never preselect on the person's behalf
- Rule: A field with a likely answer starts with it (the person's last choice, country from locale, quantity of one, today's date), with alternatives still available; but nothing that commits or binds the person (consent, marketing opt-in, paid add-ons, legally significant or sensitive personal choices) is preselected.
- Why: A good default turns a question into a glance, and because people accept defaults, a self-serving one makes a choice they did not make.
- By eye: Look for a country list starting at the first alphabetical item, an empty quantity, a required select with no value. Then ask which preselected options benefit the business more than the person.
- By tool: `prechecked-consent`: flag `input[type=checkbox][checked]` whose label matches consent, marketing, newsletter, offers, terms, share, or a priced add-on. `select-no-default`: flag required selects whose selected option is a placeholder where locale could supply a value (country, language, currency, timezone). False positives: a "remember me" or "same as billing address" checkbox; selects where a forced conscious choice is intended.
- Severity: major for a preselected consent or charge, otherwise minor
- Sources: COOPER-16, TIDWELL-59, LUKEW-46, NNG-16, COPY-31, DISCO-32

## Validation and errors

### FORM-32 Keep every answer and let the error be fixed in place
- Rule: Answers survive a failed submit, a step back, opening and closing a dialog over the form and, on a long form, a reload or session break; errors are corrected on the same form, not on a separate error page or back at step one. A form that clears on error fails outright.
- Why: Re-entry is the most punishing cost a form can impose; an error should cost one correction.
- By eye: Submit with one error, go back a step, reload. See where you land and what you must redo.
- By tool: `values-survive-error`: fill every field, force a validation error and a server error, and diff field values before and after; repeat across browser Back and across opening and closing any in-form dialog; assert the URL or step is unchanged after a failed submit and that focus returns to the dialog's trigger. False positives: password, card security code and file inputs, which are legitimately cleared for security.
- Severity: blocker
- Sources: LUKEW-10, LUKEW-39, LUKEW-49, COOPER-38
- Notes: The source researcher rated LUKEW-10 and LUKEW-39 medium confidence and LUKEW-49 (dialogs) low; the blocker rating reflects the reviewer's judgment of the cost. LUKEW accepts re-presenting only the failed fields of a long form.

### FORM-33 Never show an error before the answer is finished, then choose timing by how hard the field is
- Rule: No error appears on focus, on the first keystrokes of an unfinished answer, or on leaving an untouched empty field. By default errors are shown on submit; fields whose validity the person cannot know in advance (username availability, password rules, coupon or domain codes, character limits) also give feedback before submit, when the field is left or after a pause in typing, never on every keystroke.
- Why: Errors shown early tell people off before they have answered, while a hidden rule discovered only at submit costs a whole round trip.
- By eye: Tab through the empty form without typing; nothing should turn red. Type one letter in the email field; nothing should appear. Type a taken username or weak password: do you learn before pressing the button? Type quickly in the password field: feedback should settle, not flicker.
- By tool: `error-before-input-complete`: focus and blur each empty field, then type one character, and assert no new `aria-invalid="true"` or error node before any submit. `inline-validation-hard-fields`: for inputs with `autocomplete` of `username` or `new-password`, or labels matching coupon, promo or domain, enter an invalid value and blur; record whether feedback appears without a submit. `live-feedback-debounce`: record DOM mutations of message nodes during scripted typing; flag an update on every keystroke with no pause. False positives: passive aids that are not errors (a password requirement checklist, a character count) are allowed by every source.
- Severity: major
- Sources: FORMS-36, LUKEW-41, LUKEW-42, LUKEW-43, NNG-44, COOPER-39, NNG-18
- Notes: This is a direct conflict and both positions are high confidence. FORMS says validate on submit only: validation on blur fires when people switch windows or open a password manager, shifts the layout, cannot handle grouped fields, implies correctness it has not checked and is noisy for screen readers, and no green ticks should appear. LUKEW's study found that inline validation after the field is left, against submit-only, gave 22 percent more successes, 22 percent fewer errors, 31 percent higher satisfaction and 42 percent shorter completion time, with the gains coming from the hard fields, and that validating after the answer was 7 to 10 seconds faster than validating during; NNG and COOPER side with inline after completion. All sources agree on the first sentence of the rule. How to report: an early error is a finding under every source; submit-only validation on a hard field is a finding under LUKEW and NNG (report as minor and name the conflict); blur validation on easy fields is not a finding unless it shows FORMS's failure modes (flags an empty required field on blur, fires when focus leaves the window, moves the layout). NNG's own articles differ slightly on flagging an empty field on blur; the rule takes the stricter reading.

### FORM-34 Put each error at its field, say how to fix it, and keep it until fixed
- Rule: Every failing field is marked at the field itself with a message, rendered by the page and linked to the input, that names the problem and the remedy and uses more than colour alone; the message stays until the error is fixed, then clears, and sits beside or under the field, not inside it or in a browser bubble or alert dialog. If any field shows a success mark, every validated field does.
- Why: Only the field-level message lets the person fix the problem, colour alone is missed by many people, and a fading message is missed by anyone looking at the keyboard.
- By eye: For each error, can you fix it from the message alone? Look for red-only borders, "Invalid input", a small browser tooltip saying to fill out the field, messages that fade, and ticks on some valid fields but not others.
- By tool: `field-error-association`: submit invalid data; for each failing input assert `aria-invalid="true"`, a non-empty message referenced by `aria-describedby` or `aria-errormessage`, adjacent in the DOM and not inside the input's box, and a non-colour difference from the valid state (icon, text, border width); flag message text matching generic patterns ("invalid", "error", "required" alone). `native-validation-bubbles`: flag `form:not([novalidate])` containing `[required]`, `[pattern]` or typed inputs where an empty submit produces `:invalid` state and no rendered error nodes. `error-persists-until-fixed`: assert the error node is still present after 10 seconds, and is gone after a valid value and blur or resubmit. False positives: forms with custom validation that keep `required` for assistive technology and set `novalidate` through script.
- Severity: major
- Sources: LUKEW-38, LUKEW-44, LUKEW-45, NNG-44, COOPER-38, LAWS-35, FORMS-37, FORMS-55
- Notes: FORMS-37 (replace native browser validation with the page's own, run on the form's submit event and again on the server) is a single-source rule; native bubbles show one error at a time and cannot be worded or styled. The wording of error messages is covered in the feedback and errors topic.

### FORM-35 Announce a failed submit at the top of the form
- Rule: After a failed submit a message at the top of the form says there is a problem and how many, is the most prominent thing on the page, and the page scrolls or moves focus to it; it is added to the per-field messages, never used in their place.
- Why: An error blocks completion, so a person who misses it believes they are done or is stuck.
- By eye: Submit an invalid long form: is the problem visible without scrolling, and does it tell you where to go?
- By tool: `error-summary-on-submit`: submit invalid data; assert an element with `role="alert"` or a focused summary container is inside the viewport, has non-empty text, and that each failing field also has its own message. False positives: short forms where every field and its error fit in the viewport and focus moves to the first failing field.
- Severity: blocker when a failed submit leaves no visible sign in the viewport, otherwise major
- Sources: LUKEW-37, NNG-44
- Notes: The source researcher rated LUKEW-37 medium confidence. NNG treats the summary as optional but never a replacement for field messages.

### FORM-36 Query values that are valid but implausible
- Rule: Input that is well formed but far outside the norm (an amount or quantity orders of magnitude off, a date in the wrong year, a schedule in the past, a price of zero) is questioned before the system proceeds.
- Why: Software can run a common-sense check that catches slips a format check cannot.
- By eye: Enter 100 times a normal value, or a date in the past for a future event. Does the system ask?
- By tool: `implausible-value-warning`: fuzz numeric and date fields with extreme but valid values (100 times a typical value, a year 10 off) and record whether any warning or confirmation appears before the submit completes. False positives: fields with no meaningful norm; the tool cannot know typical values, so supply them per form.
- Severity: major
- Sources: NORMAN-40

## Buttons

### FORM-37 Give each form one obvious primary action, named for what it does
- Rule: Each form or step has exactly one primary action, visually the strongest control in it, whose label states the outcome in the person's terms ("Create account", "Place order", "Save changes"). Two buttons of equal weight fail, as do "Submit", "OK" and "Register" where no account is needed.
- Why: The primary action is the end of the path, and its label is the last line of the conversation.
- By eye: Squint at the bottom of the form: one button should stand out. Read it alone: does it say what will happen?
- By tool: `primary-button-count`: compare computed background, border and font weight of the buttons in a form; flag forms where no button differs from the others or more than one uses the strongest style. `submit-label-generic`: match the submit's accessible name against a deny-list (submit, ok, send, go, click here, continue on a final step). False positives: "Send" on a message composer and "Continue" on a mid-flow step are accurate labels.
- Severity: major
- Sources: LUKEW-28, LUKEW-31, NNG-42, FORMS-32, TIDWELL-55

### FORM-38 Keep the submit button enabled
- Rule: The submit button is enabled whenever the form is shown; pressing it with missing or invalid answers shows the errors. Where a control is disabled anyway, the reason is visible beside it.
- Why: A disabled button gives no reason, has low contrast, cannot be focused and its change to enabled is easily missed.
- By eye: Load the empty form: is the button greyed out? If so, can you tell what would enable it?
- By tool: `submit-disabled-initial`: flag `button[type=submit][disabled]`, `input[type=submit][disabled]` or `aria-disabled="true"` on first render and while fields are incomplete; when disabled, check for adjacent or described-by text explaining why. False positives: disabling for the duration of a request (FORM-39); a form the person has no permission to submit.
- Severity: major
- Sources: FORMS-33, FORMS-50, NNG-18, TIDWELL-35
- Notes: Conflict. FORMS says never disable the submit button, and applies the same to bulk action buttons (enabled, with an error when nothing is selected). NNG and TIDWELL accept a disabled control when the reason is visible or discoverable. Default: enabled; report a disabled submit with a visible reason as minor and one with no reason as major.

### FORM-39 Show that the action is in progress and block repeats
- Rule: After the primary action is pressed the button shows a working state and a second press does not send a second request until a result returns.
- Why: Without feedback people press again, which duplicates orders, payments and records.
- By eye: Press the button on a slow connection and watch it; press it twice.
- By tool: `double-submit-guard`: throttle the network, click submit twice within 300 ms, and assert exactly one request was sent and the button exposes `disabled`, `aria-disabled` or `aria-busy` with a visible change. False positives: idempotent requests deduplicated on the server, which the tool cannot see.
- Severity: major
- Sources: LUKEW-32

### FORM-40 Use real buttons, one submit per form, quiet secondaries and no reset
- Rule: Actions are `button` or `input[type=submit]` and navigation is `a[href]`; a form has one submit action that Enter triggers, and buttons that do not submit have `type="button"`. Cancel and Back are visually lighter than the primary action, there is no Reset or Clear button on a data-entry form, and no unrelated link sits between the last field and the submit.
- Why: Enter fires the first submit in source order, so a secondary action placed first hijacks the keyboard, and reset destroys work far more often than it helps.
- By eye: Press Enter in each field and see which action fires. List every button and ask how often anyone would want it. Look for a "Forgot password" link between the password field and the sign-in button.
- By tool: `submit-button-semantics`: per `form` count submit buttons (flag more than one, or a secondary one before the primary in source order); flag `button` without `type` inside a form, `a` without `href` or with `role="button"`, and clickable `div` or `span` with no role; from the last field press Tab and assert the next stop is the primary button. `reset-button-present`: flag `[type=reset]` and buttons named reset or clear inside forms. False positives: a "Clear filters" action on a filter panel; a clear button inside a search field.
- Severity: major
- Sources: FORMS-34, FORMS-32, LUKEW-29, NNG-42, LAWS-02
- Notes: FORMS gives placements for the remaining secondaries: Back as a link above the form, Cancel as a link below the primary button, "Save and exit" beside it, "Add another" just above it, bulk actions above the list they act on. In LUKEW's study people preferred designs where Cancel was clearly different from the primary action.

### FORM-41 Put the primary button under the last field, on the inputs' edge, and keep it in view
- Rule: The primary action sits directly below the last field, aligned to the left edge of the inputs in left-to-right layouts, in the same place on every form, with any secondary action after it; on touch screens the focused field, its label and the action remain visible while the keyboard is open.
- Why: The button then sits on the line the eye follows down the form and stays in view under zoom, where a far-right button is off-screen.
- By eye: Does the eye fall onto the button when it leaves the last field? Look for buttons far right, centred, in a distant header, or changing place between steps. On a phone, focus the last field and look for the button.
- By tool: `submit-aligned-with-inputs`: compare the submit button's left x with the inputs' left x (within 2px) and the vertical distance from the last control to the button; compare button position across the pages of a flow; check DOM and visual order of primary and secondary. `action-visible-with-keyboard`: emulate a mobile viewport with the visual viewport reduced to about half its height, focus each input, and assert the input and its label are inside it. False positives: dialogs following a platform convention of right-aligned actions; a search field with its button beside it; full-width buttons on mobile.
- Severity: minor
- Sources: FORMS-31, LUKEW-30, LUKEW-33, LAWS-07, FORMS-58, TIDWELL-55
- Notes: LUKEW's study found left-aligned actions fastest (buttons off the input axis cost about six seconds, and with Cancel placed first six of 23 people clicked it by mistake) but the author treats it as contested as a universal rule, and LAWS adds that mobile primary actions belong in the lower, central thumb zone. Related tension: LUKEW wants the action visible above the keyboard, while FORMS warns against sticky action bars used to compensate for an over-long page, since they cover content under zoom. Prefer a shorter page to a sticky bar.

## Passwords, sign-in and sign-up

### FORM-42 Make passwords easy to enter, check and store
- Rule: A password field offers a show and hide control with an accessible name, allows paste and password managers, is entered once (no confirm field), accepts long passphrases, and has few rules, all stated before typing. Forced composition rules, short maximum lengths, frequent forced changes and fixed security questions are flagged.
- Why: Masking with no reveal causes failed sign-ins, and memory-hostile rules push people to notes and reuse, which lowers security.
- By eye: Look for a show control at each password field, two password boxes on sign-up, rules that appear only after submit, and an unlabelled eye icon. Read the rules and the recovery path; try pasting.
- By tool: `password-reveal-control`: for each `input[type=password]` find an associated `button[type=button]` or checkbox with an accessible name that toggles the input's `type` between `password` and `text`. Also run `paste-blocked`, `duplicate-confirm-field`, `constraint-has-hint` and `autocomplete-token-present` (`current-password`, `new-password`) on the field, flag `maxlength` below 64 on a new-password input (reviewer threshold), and assert a recovery link exists on the sign-in form. False positives: browsers that add their own reveal control; organisations bound by an external password policy.
- Severity: major
- Sources: FORMS-42, LUKEW-24, LUKEW-23, MIND-31, NORMAN-30, MICRO-14, NNG-43, NNG-18
- Notes: Contested: LUKEW accepts showing the password by default on touch devices with an easy hide; the other sources assume hidden by default. Rules that tick off as they are met are a passive aid and pass under every source.

### FORM-43 Keep sign-in plain, conventional and consistently named
- Rule: Sign-in shows identifier and password with visible labels in the product's normal layout; one verb pair is used everywhere for entering and leaving ("Sign in" and "Sign out", or "Log in" and "Log out", never mixed) and is clearly different from the sign-up label; the sign-in and sign-up screens link to each other.
- Why: Nobody wants to sign in, people land on the wrong screen constantly, and every oddity is an obstacle before the real task.
- By eye: Follow a "Log in" link: does it lead to a "Sign in" heading? Does each auth screen offer the way to the other? Does the sign-in page look like the rest of the product?
- By tool: `auth-verb-consistency`: collect the text of sign-in, sign-up and sign-out links, headings, buttons and URLs across the product; flag more than one term per action, and auth pages with no link to their counterpart. False positives: third-party identity provider pages the product does not control.
- Severity: minor
- Sources: FORMS-43, MICRO-13
- Notes: Contested: FORMS asks for a failure message as specific as policy allows instead of a ritual "username and password do not match"; security practice often requires not revealing which part was wrong. Do not report a generic sign-in error by itself. FORMS also advises against challenges that ask for selected characters of a password in separate boxes.

### FORM-44 Answer the predictable doubts on the sign-up form
- Rule: A sign-up form states the value of having an account and, near the button, the reassurances that apply: free or not, whether a card is needed, when a trial starts charging, how to cancel. Where sign-in with a third-party account is offered, a line says the product will not post or act on the person's behalf, when that is true.
- Why: Sign-up is the highest-friction point of most products, and its doubts are few and cheap to answer.
- By eye: Look for a benefit in the title and short reassurance text in the button's visual group. If a trial is offered, is the charging rule stated?
- By tool: `signup-reassurance-text`: on routes with a new-password input or a "start trial" action, search text nodes inside the form container for free, no credit card, cancel, trial, charge; flag their absence on trial or paid sign-ups. False positives: wording the pattern list misses; free products with nothing to reassure about.
- Severity: major on trial or paid sign-up, otherwise minor
- Sources: MICRO-11, MICRO-12, MICRO-43

## Search, filters, settings and surveys

### FORM-45 Build filters from choices, not Boolean logic
- Rule: Search and filter controls for non-specialists do not require AND, OR, NOT reasoning or query syntax; they offer faceted choices or sentence-like constructed filters, and a search field offers suggestions.
- Why: Everyday "and" and "or" mean the reverse of their Boolean sense for many people, so Boolean filters return wrong results silently.
- By eye: Look for filter builders with AND/OR toggles, nested groups, or a query language as the only path.
- By tool: `boolean-filter-controls`: flag controls whose accessible name is exactly AND, OR or NOT, and search inputs whose placeholder or hint shows operator syntax. False positives: tools for specialists (log search, developer consoles), where a query language is expected alongside simpler filters.
- Severity: minor
- Sources: COOPER-04, NNG-16
- Notes: The source researcher rated COOPER-04 medium confidence. The bundle held little on search itself; search behaviour is covered in the navigation and flows topic.

### FORM-46 Keep settings few, readable and on one save model
- Rule: Settings live in one predictable place, in titled groups named in the person's language, show their current values without opening anything, and use one apply model throughout (all immediate, or all behind Save). A setting that only makes sense given another is hidden, disabled with a reason, or merged; changing one thing does not require scanning and saving a long form.
- Why: Settings are visited rarely, so people rely on convention and labels, and a mixed apply model leaves them unsure whether a change took effect.
- By eye: After toggling something, do you know whether it took effect? To change one setting, how much must you read, and is it clear what Save will save? Look for options shown regardless of the parent toggle that makes them irrelevant.
- By tool: `mixed-save-model`: on a settings view, flag controls that send a request on `change` coexisting with a submit button in the same form or panel; count inputs sharing one submit and flag more than 15 (reviewer threshold); flag controls that stay enabled when their parent switch is off. False positives: an immediate theme or language switch beside an otherwise saved form, if labelled as immediate.
- Severity: major for a mixed save model, otherwise minor
- Sources: TIDWELL-18, MIND-42, LUKEW-57, LAWS-02

### FORM-47 Write survey questions that everyone can answer
- Rule: Each survey question asks one thing in plain words; closed questions have options that do not overlap, cover every case (including "none" or "does not apply") and do not lean toward a favourable answer; rating scales are short, balanced and labelled at each point.
- Why: A flawed question produces bad data at scale with no sign that anything went wrong.
- By eye: Look for "and" joining two ideas, missing escape options, unlabelled scale midpoints and leading wording.
- By tool: `scale-point-count`: for radio groups whose options are numeric or ordinal, count points and flag more than 7 (reviewer threshold); flag required radio groups with no opt-out option. Also run `label-length` on the questions. False positives: the standard 0 to 10 recommendation question, which is conventional even though the source flags wide scales.
- Severity: minor
- Sources: HALL-38

## Upload and repeating groups

### FORM-48 Ask for a file only when needed, with limits stated and a native input
- Rule: The upload control is a labelled, focusable `input[type=file]` with a hint stating accepted formats and maximum size before the person chooses, and a wrong file gets a specific field-level error after selection (naming the accepted types or the size limit). The `accept` attribute alone is not relied on, and a file the organisation already holds is not asked for again.
- Why: Uploading is the most laborious form interaction, and `accept` greys files out with no explanation, ignores size and is bypassed by drag and drop.
- By eye: Look for an upload area with no stated limits, and try a wrong file: is it refused with no message, or with "invalid file"?
- By tool: `file-input-has-hint`: each `input[type=file]` has an accessible name, a described-by hint whose text mentions a format or a size, and is focusable (not `display: none` or `visibility: hidden` without a focusable label or button proxy). Then upload an oversized and a wrong-type file and assert field-level error text appears. False positives: visually hidden inputs driven by a properly labelled button.
- Severity: major
- Sources: FORMS-55, LAWS-35, MICRO-44, FORMS-29
- Notes: The stance on `accept` comes from the FORMS author's later writing, after the book.

### FORM-49 Treat drag and drop as an extra and report every file's state
- Rule: A drop zone always contains a visible, keyboard-operable file picker and changes appearance on dragover; each file shows its own progress while uploading, then its name with a Remove control, or an error in the standard error style; more files can be added over repeated picks.
- Why: Dragging is impossible on most phones and hard with a keyboard or tremor, and without per-file feedback people cannot tell slow from failed.
- By eye: Look for a dashed box that only says to drop files; upload a large file and look for progress; try to remove a wrong file.
- By tool: `upload-per-file-status`: assert the drop zone contains a focusable `input[type=file]` or its label; during a throttled upload assert one `progress` element or `role="progressbar"` per file and a `role="status"` or `aria-live="polite"` region that updates; after upload assert each item has a remove button whose accessible name includes the file name. False positives: single-file uploads that submit with the form and need no per-file list.
- Severity: major
- Sources: FORMS-56, FORMS-29

### FORM-50 Make "add another" predictable: one group, managed focus, named removes
- Rule: A repeatable group starts with one set of fields; "Add another [thing]" is a `type="button"` after the groups and above the submit, and pressing it adds a group and moves focus to its first field. Each extra group is individually labelled and has a Remove button whose name says what it removes, and after removal focus lands on a stable element.
- Why: Without focus management keyboard and screen reader users are lost when content appears or disappears, and unnumbered groups cannot be named in an error.
- By eye: Add three, remove the middle one. Do numbering, values and focus behave?
- By tool: `add-another-focus`: after clicking add, assert `document.activeElement` is the first input of the new group and that all `id`, `for` and `name` values in the form are unique; after clicking remove, assert `document.activeElement` is not `body`; assert remove buttons have distinct accessible names and that a single remaining group has none. False positives: implementations that add a row through a server round trip, where focus is set on page load instead.
- Severity: major
- Sources: FORMS-57, FORMS-29

## Quick pass

- FORM-11 Give every field a visible, persistent, linked label
- FORM-01 Ask only what the task needs now
- FORM-32 Keep every answer and let the error be fixed in place
- FORM-33 Never show an error before the answer is finished, then choose timing by how hard the field is
- FORM-34 Put each error at its field, say how to fix it, and keep it until fixed
- FORM-15 State every rule, format and limit before the person types
- FORM-25 Accept any reasonable format and normalise it
- FORM-26 Enable autofill with the right autocomplete tokens
- FORM-17 Let no placeholder carry anything essential
- FORM-37 Give each form one obvious primary action, named for what it does
- FORM-38 Keep the submit button enabled
- FORM-30 Mark optional fields with the word "optional"
- FORM-06 Use one column, in reading order
- FORM-42 Make passwords easy to enter, check and store
- FORM-02 Never ask for what the system already knows or can work out

## Checks index

| id | what it measures | threshold | rules |
| --- | --- | --- | --- |
| `form-field-count` | Visible controls per form and step; share of optional controls | More than 5 on sign-up, contact or newsletter; optional share above 50 percent (reviewer thresholds) | FORM-01 |
| `duplicate-confirm-field` | Two email or two password inputs, or a "confirm" label, in one form | Any | FORM-02, FORM-42 |
| `derivable-field` | A card-type control beside a card number input | Any | FORM-02 |
| `known-value-prefill` | Input value on opening an edit or rename dialog | Non-empty | FORM-02 |
| `sensitive-field-has-hint` | Description on phone, birth date and identity fields | Non-empty reason text | FORM-03 |
| `form-single-column` | Rows holding two or more controls at desktop width | Any unrelated pair | FORM-06 |
| `focus-order-matches-visual` | Tab sequence against box reading order; positive `tabindex` | No mismatch, no positive value | FORM-06 |
| `dependent-field-reveal` | DOM position and focusability of revealed and hidden branch inputs | Revealed follow trigger; inactive not focusable | FORM-07 |
| `layout-shift-on-reveal` | Displacement of sibling options when a branch opens | No shift above the block; score at most 0.1 (reviewer threshold) | FORM-07 |
| `inactive-branch-submitted` | Request payload values from an unselected branch | None | FORM-07 |
| `long-form-has-groups` | Fieldset, heading or step structure in long forms | Required above 10 controls (reviewer threshold) | FORM-08 |
| `step-indicator-present` | Progress element or step text on multi-page flows; review shows values | Present | FORM-09 |
| `form-has-heading` | Heading or accessible name for the form | Present | FORM-10 |
| `label-for-every-field` | Accessible name of each control | Non-empty | FORM-11 |
| `label-not-placeholder-only` | Source of the accessible name | Not only placeholder, title or aria-label | FORM-11 |
| `label-inside-field` | Label box overlapping the control at rest; size change on focus | None | FORM-11 |
| `label-position-proximity` | Label above, left edges aligned, nearer its own control | Edges within 2px; own gap smaller | FORM-12 |
| `label-length` | Word count, double questions, mixed case and colons in labels | At most 4 words (reviewer threshold) | FORM-13, FORM-47 |
| `group-has-legend` | Named fieldset or group around radio and checkbox sets; nesting | Named; no nested fieldset | FORM-14 |
| `toggle-name-state` | Name and exposed state of toggles; negative names; captions that flip | Name and state present; no negative prefix | FORM-14 |
| `constraint-has-hint` | Visible described-by text on constrained inputs before validation | Present; no rule appears only in errors | FORM-15, FORM-42 |
| `hint-linked-describedby` | Help text programmatically tied to its control | Referenced or inside label | FORM-16 |
| `help-hover-only` | Help reachable only by hover or `title` | None | FORM-16 |
| `hint-length` | Words per hint; share of fields with hints | At most 25 words; at most 50 percent (reviewer thresholds) | FORM-16 |
| `placeholder-carries-rule` | Placeholder text holding a rule absent from label and hint | None | FORM-17 |
| `placeholder-repeats-label` | Placeholder equal to label or "Enter ..." filler | None | FORM-17 |
| `placeholder-contrast` | Placeholder colour against input background and value colour | At least 4.5:1 (WCAG); differs from value | FORM-17 |
| `label-value-hint-styles-distinct` | Computed style of label, value and description | Not identical | FORM-17 |
| `enumerable-text-input` | Free-text inputs for enumerable data; unbounded number inputs | None | FORM-18 |
| `select-option-count` | Options per select or listbox | Flag 5 or fewer; flag over 15 without search (reviewer threshold) | FORM-19 |
| `split-single-value-inputs` | Adjacent short inputs under one label | None | FORM-20 |
| `date-control-type` | Control used for known dates and found dates | No selects or calendar for known dates; pickers typable | FORM-21 |
| `control-semantics-mismatch` | Type or role against behaviour, shape and direction | No mismatch | FORM-22 |
| `input-border-visible` | Border width on four sides and border contrast | Above 0; 3:1 (reviewer threshold) | FORM-23 |
| `input-font-size-min` | Computed font size of inputs and labels | At least 16px | FORM-23 |
| `target-size-min` | Height of controls and of label plus checkbox or radio | At least 44px | FORM-23 |
| `field-width-vs-answer` | Input width in ch against expected length | Short codes at most 12ch; email at least 25ch (reviewer thresholds) | FORM-24 |
| `format-variants-accepted` | Validation result for formatted variants of valid values | No error | FORM-25 |
| `unbroken-digit-run` | Visible runs of consecutive digits | At most 8 (reviewer threshold) | FORM-25 |
| `autocomplete-token-present` | `autocomplete` value on personal, credential and payment inputs | Correct token; never off | FORM-26, FORM-42 |
| `input-type-matches-purpose` | `type` and `inputmode` against the field's meaning | Match | FORM-27 |
| `number-type-misuse` | `type=number` on codes, cards, phones, postcodes | None | FORM-27 |
| `text-assist-off-for-codes` | Capitalisation, correction and spell-check on non-prose fields | Off | FORM-27 |
| `paste-blocked` | Paste changing the value; handlers preventing it | Paste works | FORM-28, FORM-42 |
| `maxlength-silent-truncate` | Value cut at a limit with no message | None | FORM-28 |
| `char-count-live` | Live count in a polite region on limited textareas | Present and updating | FORM-28 |
| `typing-integrity` | Final value, caret and focus after rapid scripted typing | Value equal; caret at end; focus unchanged | FORM-29 |
| `change-triggers-submit` | Submit or navigation on `change` of selects and radios | None | FORM-29 |
| `autofocus-on-load` | Input focused at page load | None, except single-purpose pages | FORM-29 |
| `required-optional-marking` | `required` state against label text, asterisks and legend position | Consistent; minority marked in the label | FORM-30 |
| `prechecked-consent` | Checked-by-default consent, marketing or paid options | None | FORM-31 |
| `select-no-default` | Required selects with a placeholder where locale could fill | None | FORM-31 |
| `values-survive-error` | Field values and location after error, Back and dialog close | Unchanged | FORM-32 |
| `error-before-input-complete` | Error state after focus, blur of empty field, or one character | None before submit | FORM-33 |
| `inline-validation-hard-fields` | Feedback on blur for username, new password, codes | Present (advisory; see conflict) | FORM-33 |
| `live-feedback-debounce` | Message mutations per keystroke | Not on every keystroke | FORM-33 |
| `field-error-association` | `aria-invalid`, linked message, position and non-colour cue | All present; message not generic | FORM-34 |
| `native-validation-bubbles` | Browser validation with no rendered error nodes | None | FORM-34 |
| `error-persists-until-fixed` | Error node lifetime | Present after 10 s; gone after fix | FORM-34 |
| `error-summary-on-submit` | Alert or focused summary in viewport after failed submit | Present with per-field messages | FORM-35 |
| `implausible-value-warning` | Warning on extreme but valid values | Present | FORM-36 |
| `primary-button-count` | Buttons using the strongest style per form | Exactly one | FORM-37 |
| `submit-label-generic` | Submit name against a deny-list | No match | FORM-37 |
| `submit-disabled-initial` | Disabled submit on first render; explanation if disabled | Enabled, or reason visible | FORM-38 |
| `double-submit-guard` | Requests sent on two quick clicks; busy state | One request; state exposed | FORM-39 |
| `submit-button-semantics` | Submit count, button types, link and button elements, tab stop after last field | One submit; correct elements | FORM-40 |
| `reset-button-present` | Reset or clear buttons in forms | None | FORM-40 |
| `submit-aligned-with-inputs` | Submit left edge and distance from last field; position across steps | Within 2px of inputs' edge; stable | FORM-41 |
| `action-visible-with-keyboard` | Focused input and label inside a halved mobile visual viewport | Inside | FORM-41 |
| `password-reveal-control` | Named control toggling the password input type | Present | FORM-42 |
| `auth-verb-consistency` | Terms used for sign-in, sign-up, sign-out; cross-links | One term per action; counterpart linked | FORM-43 |
| `signup-reassurance-text` | Reassurance words in trial or paid sign-up forms | Present | FORM-44 |
| `boolean-filter-controls` | Controls named AND, OR, NOT; operator syntax in search hints | None for general audiences | FORM-45 |
| `mixed-save-model` | Immediate controls beside a Save; inputs per submit; orphaned child settings | One model; at most 15 per submit (reviewer threshold) | FORM-46 |
| `scale-point-count` | Points per rating scale; opt-out on required groups | At most 7 (reviewer threshold) | FORM-47 |
| `file-input-has-hint` | Name, format and size hint, focusability and error on file inputs | All present | FORM-48 |
| `upload-per-file-status` | Picker inside drop zone; per-file progress, status and named remove | All present | FORM-49 |
| `add-another-focus` | Focus after add and remove; unique ids; distinct remove names | Focus managed; ids unique | FORM-50 |

## Handed to other topics

- FORMS-15 (strong visible focus style, with the book's 4px outline example): accessibility.
- FORMS-28 (custom components as one tab stop with full keyboard support and announced state): accessibility.
- FORMS-29 (enhance custom controls from a working native control; form still submits without scripting): accessibility; the manual-path part is used in FORM-21, FORM-48, FORM-49 and FORM-50.
- FORMS-50 (bulk selection with native checkboxes, actions above the list, click-opened overflow menu): navigation and flows; the enabled-buttons part is used in FORM-38.
- FORMS-35 (menus open on click, not hover): navigation and flows; the rest is used in FORM-20 and FORM-29.
- FORMS-58 (no decorative motion in forms): visual; the sticky-bar part is used in FORM-41.
- LUKEW-07 (remove global navigation and promotions from checkout and sign-up paths): navigation and flows.
- LUKEW-40 (confirm success clearly and point to the next step): feedback and errors.
- LUKEW-38, LAWS-35, FORMS-43 (wording of error messages): feedback and errors and copy; placement and association are used in FORM-34.
- DISCO-32 (ethical prompts on every flow, data inventory, who is left out): method; the preselected-consent part is used in FORM-31.
- LAWS-08 (a row or card clickable across its whole area): navigation and flows; the label part is used in FORM-11.
- LAWS-37 (deadlines shown to users match the real time needed): feedback and errors; the autofill part is used in FORM-26 and FORM-27.
- LAWS-16, MIND-12 (display of long numbers in chunks outside forms): copy and content; the input part is used in FORM-25.
- COOPER-15 (persisting sort, filters, panel and tab state across reloads and visits): feedback and state; the form part is used in FORM-02.
- TIDWELL-39 (strip mobile screens to what the mobile user needs): navigation and flows; the typing part is used in FORM-01, FORM-26 and FORM-27.
- LAWS-13 (reduced first-run surface for new users): navigation and flows; the form part is used in FORM-07 and FORM-08.
- MICRO-17 (success message of a contact form repeats the response time): copy and content; the form part is used in FORM-10.
