# Wroblewski: Web Form Design

## Resource

"Web Form Design: Filling in the Blanks", Luke Wroblewski, Rosenfeld Media, first (only) edition, May 2008, with his later articles and talks at lukew.com and A List Apart (2005 to 2015) and the input chapter of "Mobile First" (2011).

Thesis: nobody wants to fill in a form; people want what lies behind it (the purchase, the account, the saved setting). A form is a conversation between a person and an organisation, so every question, label, control and message should be judged by whether it gets the person to completion quickly, without errors and without doubt. Most advice is backed by eye tracking and usability studies run with Etre, and by live conversion data.

Book chapters: 1 The Design of Forms, 2 Form Organization, 3 Path to Completion, 4 Labels, 5 Fields, 6 Actions, 7 Help Text, 8 Errors and Success, 9 Inline Validation, 10 Unnecessary Inputs, 11 Additional Inputs, 12 Selection-Dependent Inputs, 13 Gradual Engagement, 14 What's Next.

## Sources read

Fetched in this session:

- https://www.lukew.com/resources/web_form_design.asp (book page; no table of contents on it)
- https://alistapart.com/article/inline-validation-in-web-forms/ (inline validation study, 22 participants)
- https://www.lukew.com/ff/entry.asp?504 (top, right or left aligned labels)
- https://www.lukew.com/ff/entry.asp?571 (primary and secondary actions study, 23 participants)
- https://www.lukew.com/ff/entry.asp?1502 (Web Application Form Design, 2005)
- https://alistapart.com/article/signupforms/ (Sign Up Forms Must Die)
- https://www.lukew.com/ff/entry.asp?1128 (gradual engagement at Twitter, 29%)
- https://www.lukew.com/ff/entry.asp?1007 (Mad Libs form, 25 to 40%)
- https://www.lukew.com/ff/entry.asp?725 (required versus optional)
- https://www.lukew.com/ff/entry.asp?1416 (What Impacts Web Form Conversion)
- https://www.lukew.com/ff/entry.asp?687 (labels within inputs)
- https://www.lukew.com/ff/entry.asp?974 (mutually exclusive input groups)
- https://www.lukew.com/ff/entry.asp?1950 (dropdowns as the UI of last resort)
- https://www.lukew.com/ff/entry.asp?1653 (hide and show passwords)
- https://www.lukew.com/ff/entry.asp?941 (email entry)
- https://www.lukew.com/ff/entry.asp?1015 (flexible credit card inputs)
- https://www.lukew.com/ff/entry.asp?1190 (accordion forms; pointer only, no results on the page)
- https://lukew.com/mobilefirst/08-chapter-6/index.html (Mobile First, input chapter)
- https://lukew.com/ff?tag=forms (index of his forms articles)

Not reachable: the Rosenfeld Media page (HTTP 403) and the best-practices slide deck PDF (too large). The chapter list was confirmed through search results only.

From prior knowledge, not re-read here: the body of the book chapters (form organisation, path to completion, field lengths, help text, errors and success, additional inputs, the eight selection-dependent options) and Matteo Penzo's eye tracking timings. Rules that rest on this are marked medium or low confidence.

## Core ideas

- A form is a conversation. Order, wording and tone should follow how a helpful person would ask, not how the database stores the answers.
- Every question costs completion. Each one must earn its place: keep, cut, postpone or explain (Caroline Jarrett's test, which he adopts).
- One clear path to completion: a single strong vertical line from the title through the inputs to the primary action, with nothing pulling the eye or the click off it.
- Minimum visual noise. Labels and inputs are the content; rules, boxes, backgrounds, help and secondary actions must be quieter than them.
- Choose label position by the data: top for speed and familiar data, left when people must scan and think, right as a space compromise.
- Controls communicate. Field type and field length tell people what kind of answer and how much of it is expected.
- Prevent errors first (flexible inputs, smart defaults, fewer questions), then make any remaining error impossible to miss and easy to fix where it happened.
- Feedback in real time helps most where the answer is hard (username, password), and it must be timed after the person has answered, never before.
- The best form is often no form: let people use the product first and collect data through use (gradual engagement).
- Measure. Completion rate, error rate, time and drop-off per field decide between options; his own results are from small studies and should be treated as indicative.

## Rules

### Form organisation

### LUKEW-01 Ask only what is needed now
- Rule: Every field on the form is needed to complete this task at this moment. A field that could be cut, inferred, or asked later after the person has value is a failure.
- Why: Fewer questions raise completion; an 11-field contact form cut to 4 fields raised submissions by 160% and conversion by 120% with no drop in quality.
- Applies to: forms
- Check by eye: For each field ask "what breaks if this is missing?"; look for title, fax, company, second phone, "how did you hear about us", birthday on a sign-up.
- Check by tool: Count visible inputs per form and per step; flag forms above a threshold (for example more than 5 on sign-up or contact) and list fields whose name matches a marketing pattern.
- Severity when broken: major
- Source: ch. 2 Form Organization, ch. 10 Unnecessary Inputs, "What Impacts Web Form Conversion"; high.

### LUKEW-02 Order questions as a conversation
- Rule: Fields follow the order a person would expect to be asked: easy and familiar first, related questions together, sensitive or costly questions late and only after their reason is clear.
- Why: A form is a dialogue; an order that follows the database schema breaks the person's train of thought and raises abandonment.
- Applies to: forms
- Check by eye: Read the labels aloud top to bottom; does it sound like a sensible interview, or does it jump between topics?
- Check by tool: none
- Severity when broken: major
- Source: ch. 1 and ch. 2; medium.

### LUKEW-03 Group related fields with the lightest possible means
- Rule: Related fields form visible groups with a short heading, separated by whitespace, a thin rule or a faint background. Heavy boxes, strong colours and nested fieldset borders fail.
- Why: Groups let people process the form in chunks, but any decoration louder than the labels competes with them for attention.
- Applies to: forms, layout, visual hierarchy
- Check by eye: Squint; the labels and inputs should be the darkest things in the form, and group boundaries should be barely visible.
- Check by tool: Count fieldsets or section headings for forms above about 6 fields; compare border and background contrast of group containers with label text contrast.
- Severity when broken: minor
- Source: ch. 2; "Web Application Form Design" (2005); high.

### LUKEW-04 Split long forms by topic, not by field
- Rule: A long form is divided into pages or sections where each holds one coherent topic. Putting each field or two on its own page purely to look short fails, as does one endless undivided page.
- Why: Topic breaks help people orient; needless pagination adds page loads and hides the total effort, and his tests found the page structure mattered far less than which questions were asked.
- Applies to: forms, flows
- Check by eye: Name each step in two words; if you cannot, the split is arbitrary.
- Check by tool: Count steps and fields per step; flag steps with one trivial field in a flow that is not a mobile single-question pattern.
- Severity when broken: minor
- Source: ch. 2; "Sign Up Forms Must Die" (Fidelity example); "What Impacts Web Form Conversion"; medium. See Dated or contested.

### LUKEW-05 Say what the form is for and what happens next
- Rule: The form has a title that names the task, and where commitment is involved a line that states what submitting does (charge, publish, send, create).
- Why: People complete forms to get something; a form with no stated outcome leaves them unsure whether to commit.
- Applies to: forms, copy
- Check by eye: Cover everything but the title and the button; can you tell what will happen?
- Check by tool: Check for a heading inside or immediately before the form and that it is associated (aria-labelledby or a heading in the same region).
- Severity when broken: minor
- Source: ch. 2 and ch. 3; medium.

### Path to completion

### LUKEW-06 Keep one strong vertical axis
- Rule: Labels, inputs and the primary action share one left edge down the page in a single column. Fields placed side by side fail unless they are parts of one answer (first and last name, city and postcode, expiry month and year).
- Why: Eye tracking shows people scan a single straight line fastest; multi-column forms cause skipped fields and uncertain reading order.
- Applies to: forms, layout
- Check by eye: Draw a line down the left edge of the inputs; anything off the line needs a reason.
- Check by tool: Compare the left x-coordinate of all inputs and the submit button; flag more than one column of unrelated inputs at desktop widths.
- Severity when broken: major
- Source: ch. 3 Path to Completion; primary and secondary actions study; high.

### LUKEW-07 Remove distractions from the path
- Rule: On a form whose completion matters (checkout, sign-up, payment), global navigation, promotions and unrelated links are removed or strongly subdued.
- Why: Every exit on the page is a way not to finish; an illuminated path means nothing competes with the next input.
- Applies to: forms, flows, navigation
- Check by eye: Count the links and banners visible beside the form that lead away from the task.
- Check by tool: Count anchors outside the form in the viewport on checkout and sign-up routes.
- Severity when broken: major
- Source: ch. 3; medium.

### LUKEW-08 Show scope and position in multi-step forms
- Rule: A multi-step form shows how many steps there are, which one the person is on and what they are called. When the number of steps depends on answers, it shows overall position without a fixed count rather than a count that changes.
- Why: People decide whether to go on from the effort they can see; hidden or shifting scope produces abandonment.
- Applies to: forms, flows, feedback and state
- Check by eye: On step two, can you say how many steps remain and what they cover?
- Check by tool: Look for a progress element (ol with aria-current="step", progressbar role) on multi-page flows.
- Severity when broken: major
- Source: ch. 3 (progress indicators); medium.

### LUKEW-09 Make tab order follow the visual order
- Rule: Pressing Tab moves through fields in the order they read on screen and reaches the primary action before any secondary one where layout allows; nothing interactive is skipped.
- Why: Many people fill forms by keyboard; a jump in focus breaks the path and causes answers in the wrong field.
- Applies to: forms, accessibility
- Check by eye: Tab through the whole form and watch the focus ring.
- Check by tool: Walk focus with the Tab key and compare the sequence with bounding-box reading order; flag positive tabindex values.
- Severity when broken: major
- Source: ch. 3 (tabbing); medium.

### LUKEW-10 Do not lose a person's answers
- Rule: Answers survive a validation failure, a step back, and where the form is long, a session break (save for later or autosave). A form that clears on error fails outright.
- Why: Re-entry is the most punishing cost a form can impose and the usual point of abandonment.
- Applies to: forms, feedback and state, errors
- Check by eye: Submit with one error, go back a step, reload; see what remains.
- Check by tool: Fill, trigger a server error, and diff field values before and after; do the same across Back.
- Severity when broken: blocker
- Source: ch. 3 and ch. 8; medium.

### Labels

### LUKEW-11 Default to top-aligned labels
- Rule: For forms with familiar data and for any form that must work on narrow screens or in several languages, labels sit directly above their inputs, left aligned with them.
- Why: Label and field are taken in with one fixation, giving the fastest completion; top labels also leave room for long translations (German and French labels can be twice the English length) and stay visible above a virtual keyboard.
- Applies to: forms, layout
- Check by eye: Is each label immediately above its field, closer to its own field than to the one above?
- Check by tool: For each label and its control compare bounding boxes: label bottom above input top, left edges equal, and gap to own input smaller than gap to the previous input.
- Severity when broken: minor
- Source: ch. 4 Labels; "Top, Right or Left Aligned Form Labels"; Mobile First ch. 6; high.

### LUKEW-12 Use left-aligned labels only to slow people down
- Rule: Labels in a left column with left-justified text are acceptable for unfamiliar or optional data that must be scanned and considered (advanced settings, preferences). They fail on short familiar forms and wherever long labels push fields far from their labels.
- Why: Left-aligned labels are the slowest to complete because the eye must jump from label to field, but the label column is the easiest to scan.
- Applies to: forms, layout
- Check by eye: Measure the gap between the end of the shortest label and its field; a wide gap forces the eye to track across.
- Check by tool: Compute horizontal distance from label text end to input start; flag large and variable gaps.
- Severity when broken: minor
- Source: ch. 4; entry 504; high.

### LUKEW-13 Treat right-aligned labels as a space compromise
- Rule: Right-aligned labels in a left column are used only when vertical space is tight and the label set is short and stable in length; they fail in localised products.
- Why: They keep label and field close and complete faster than left-aligned, but the ragged left edge is hard to scan and layout breaks when label length changes.
- Applies to: forms, layout
- Check by eye: Scan the label column quickly; can you find a given field by its label?
- Check by tool: Detect text-align right on labels and check whether the product ships more than one locale.
- Severity when broken: minor
- Source: ch. 4; entry 504; high.

### LUKEW-14 Never use the placeholder as the only label
- Rule: Every input has a label that stays visible while the field has focus and after it is filled. Text inside the field that disappears on focus or on typing does not count as a label.
- Why: Once the label is gone the person cannot check what was asked or review the answers, in-field text is mistaken for a filled answer, and a script slip can leave the label inside the submitted value.
- Applies to: forms, accessibility
- Check by eye: Fill every field, then try to tell what each one is.
- Check by tool: For each input require a label element, aria-label or aria-labelledby with visible text outside the input; flag inputs whose only text is the placeholder attribute.
- Severity when broken: major
- Source: "Labels Within Inputs"; Mobile First ch. 6; high.

### LUKEW-15 Write labels in plain, short, consistent language
- Rule: Labels are a few words in the person's vocabulary, in one consistent case and grammatical form across the form; internal or database terms fail. A question in full sentence form is used only where a short label would be ambiguous.
- Why: A label is the organisation's side of the conversation; an unclear one produces wrong answers, as when an optional "Company" field on a payment form was read as the bank's name and caused card failures.
- Applies to: forms, copy
- Check by eye: Could a first-time visitor answer each label without help text?
- Check by tool: Flag labels over about 4 words, labels ending in a colon in some places and not others, and mixed casing styles.
- Severity when broken: major
- Source: ch. 4; "What Impacts Web Form Conversion"; high.

### LUKEW-16 Make labels distinct from answers and from help
- Rule: Labels, entered values, placeholder hints and help text are visually different from one another, and the label is not weaker than the help text.
- Why: When they look alike the form reads as a wall of text and hints are mistaken for answers.
- Applies to: forms, typography, visual hierarchy
- Check by eye: With the form half filled, can you tell at a glance what is label, what is answer and what is hint?
- Check by tool: Compare computed font weight, size and colour of label, input value, placeholder and description text; flag identical styles.
- Severity when broken: minor
- Source: ch. 4; 2005 article (his original advice was bold labels); medium.

### Fields: types and lengths

### LUKEW-17 Pick the control that fits the question
- Rule: Mutually exclusive choices of a few options use radio buttons or a segmented control, independent yes/no choices use checkboxes or switches, small counts use a stepper, ranges use a slider, dates use one date picker; free text is used only when the answers cannot be listed.
- Why: The control tells the person what kind of answer is expected and the right one removes steps and errors.
- Applies to: forms
- Check by eye: For each control ask whether a simpler one would show the options at once.
- Check by tool: Flag select elements with 5 or fewer options, groups of three selects forming a date, and checkbox groups whose options exclude each other.
- Severity when broken: minor
- Source: ch. 5 Fields; "Dropdowns Should be the UI of Last Resort"; high.

### LUKEW-18 Use a dropdown as the last resort
- Rule: A dropdown is used only when the options are many, well known and not worth showing (country, timezone). A dropdown for 2 to 5 options, or a row of dropdowns for one answer, fails.
- Why: A dropdown hides its options and takes several actions (open, scroll, find, select) where a visible control takes one; his flight-search example went from six date dropdowns to one picker.
- Applies to: forms
- Check by eye: Count the taps needed to answer each dropdown and compare with visible options.
- Check by tool: List every select with its option count; flag counts of 5 or fewer and long lists with no type-ahead or search.
- Severity when broken: minor
- Source: entry 1950; Mobile First ch. 6; high.

### LUKEW-19 Size each field to its expected answer
- Rule: A field's visible width matches the length of the answer where that length is known (postcode, CVV, phone, year) and is consistent for open answers (name, email, address). A short field for a long answer, or uniform full-width fields for a 3-digit code, fails.
- Why: Field length is an affordance; in his testing, fields whose size did not match the answer made people doubt what was wanted.
- Applies to: forms, layout
- Check by eye: Does the postcode field look like a postcode and the email field show a whole address?
- Check by tool: Compare input width with maxlength or autocomplete type; flag email inputs narrower than about 25 characters and fixed-length codes wider than about twice their length.
- Severity when broken: minor
- Source: ch. 5 (field lengths); "Email Entry in Web Forms"; medium.

### LUKEW-20 Accept answers in the person's format
- Rule: One field takes phone numbers, card numbers, dates and postcodes with or without spaces, dashes, brackets or a country prefix, and the system normalises them. A rejection or a "no dashes or spaces" instruction fails, as does a single answer split across several small boxes.
- Why: Formatting is trivial for code and tedious for people; moving it to the person creates errors that never needed to exist.
- Applies to: forms, errors
- Check by eye: Type a card number with spaces and a phone number with brackets; see whether it is accepted.
- Check by tool: Submit variants (spaces, dashes, leading or trailing whitespace) and assert no validation error; search help text for "no spaces" or "no dashes"; flag three adjacent tel inputs.
- Severity when broken: major
- Source: "Flexible Credit Card Inputs"; ch. 5; Mad Libs article (three phone fields merged into one); high.

### LUKEW-21 Show a strict format while typing
- Rule: Where a format truly is fixed, the field shows it up front and keeps it visible during entry with a consistent input mask that inserts separators and ignores characters that do not belong. A mask that appears only after entry or changes as the person types fails.
- Why: A stable mask answers the format question before it is asked and prevents the error rather than reporting it.
- Applies to: forms, errors
- Check by eye: Type letters into a numeric field and separators into a masked field; nothing odd should happen.
- Check by tool: Type invalid characters and assert they are dropped without an error state; check that the displayed format does not change between focus, typing and blur.
- Severity when broken: minor
- Source: Mobile First ch. 6 (input masks); medium.

### LUKEW-22 Give each field the right keyboard and text behaviour
- Rule: Email, URL, phone and numeric fields declare the matching input type or inputmode; autocapitalise and autocorrect are off for email, username, password and URL fields and on for names and free text; entered values are trimmed of trailing spaces.
- Why: The right virtual keyboard and no unwanted correction remove whole classes of touch-typing errors at no design cost.
- Applies to: forms, accessibility
- Check by eye: On a phone, focus each field and look at the keyboard that appears.
- Check by tool: Inspect type, inputmode, autocapitalize, autocorrect, spellcheck and autocomplete attributes against the label's meaning.
- Severity when broken: minor
- Source: Mobile First ch. 6; high for the principle, attribute names updated (see Dated or contested).

### LUKEW-23 Do not ask for the same thing twice
- Rule: No "confirm email" field. The email field is wide enough to read, and where a mistake is costly the address is echoed back for checking. A password is entered once with a way to see it.
- Why: People resent repeating themselves and copy the same mistake into the second field, so the duplicate adds effort without catching the error.
- Applies to: forms
- Check by eye: Look for pairs of identical fields.
- Check by tool: Flag two inputs of type email or two of type password in one sign-up form.
- Severity when broken: minor
- Source: "Email Entry in Web Forms"; "Hide/Show Passwords"; medium.

### LUKEW-24 Let people see the password they type
- Rule: A password field offers a show and hide control next to it; on touch devices showing by default with an easy hide is acceptable. A masked field with no way to reveal fails.
- Why: Masking gives no way to check the entry and causes failed log-ins, while the on-screen keyboard already reveals each key; about 82% of people have forgotten a password and recovery during checkout loses most of them.
- Applies to: forms, errors
- Check by eye: Look for a show or eye control at the password field.
- Check by tool: Find a button associated with each password input that toggles its type between password and text and has an accessible name.
- Severity when broken: major
- Source: entry 1653; high for the toggle, contested for show-by-default.

### Required versus optional

### LUKEW-25 Remove optional fields before marking them
- Rule: An optional field must have a stated benefit to the person; otherwise it is removed or moved to a later moment. A form where optional fields outnumber required ones fails.
- Why: Optional fields still cost reading and deciding, and one unmarked optional phone field showed a 37% drop-off.
- Applies to: forms
- Check by eye: For each optional field ask what the person gains by answering.
- Check by tool: Count inputs without required or aria-required against those with; flag a high optional share.
- Severity when broken: major
- Source: ch. 5 (required fields); "What Impacts Web Form Conversion"; high.

### LUKEW-26 Mark the minority and spell out "optional"
- Rule: If most fields are required, the few optional ones carry the word "optional" in or beside the label; if most are optional, the few required ones are marked. Marking every field, or leaving optional fields unmarked beside asterisked ones, fails.
- Why: The word is understood without a legend; adding "optional" to one phone label doubled conversion, and a small prototype test found the word beat a symbol.
- Applies to: forms, copy
- Check by eye: Can you tell which fields may be skipped without hunting for a legend?
- Check by tool: Compare required attributes with label text; flag non-required inputs whose label lacks the localised "optional" word, and forms where every label has an asterisk.
- Severity when broken: major
- Source: ch. 5; entries 725 and 1416; high.

### LUKEW-27 Put the indicator where the eye already is
- Rule: The required or optional indicator sits with the label text, in the same place on every field, and any symbol used is explained before the first field, not at the bottom.
- Why: An indicator placed away from the label, or a legend after the form, is found only after the mistake.
- Applies to: forms, accessibility
- Check by eye: Scan the label column only; the indicators should all be in it.
- Check by tool: Check that the indicator is inside the label element and that a legend, if any, precedes the first input in DOM order; check aria-required matches.
- Severity when broken: minor
- Source: ch. 5; medium.

### Actions

### LUKEW-28 Make one primary action obvious
- Rule: Each form or step has exactly one primary action, visually the strongest control in the form. Two or more buttons of equal weight fail.
- Why: The primary action is the end of the path; when nothing marks it, people hesitate or pick the wrong one. Participants with two identical buttons said they could easily click the wrong one.
- Applies to: forms, visual hierarchy
- Check by eye: Squint at the bottom of the form; one button should stand out.
- Check by tool: Compare background colour, border and font weight of the buttons in a form; flag forms where no button differs or more than one uses the primary style.
- Severity when broken: major
- Source: ch. 6 Actions; primary and secondary actions study; high.

### LUKEW-29 Cut or quieten secondary actions
- Rule: Cancel, Reset, Clear and Back are removed where they are not truly needed; any that remain are visually lighter (a link or a low-emphasis button) than the primary action. A Reset or Clear button on a data-entry form fails outright.
- Why: Secondary actions are rarely used and an accidental click destroys work; in his study people preferred the designs where Cancel was clearly different, valuing safety over speed.
- Applies to: forms, errors
- Check by eye: List every button; ask how often anyone would want each.
- Check by tool: Flag input type reset and buttons labelled reset or clear inside forms; compare emphasis of secondary with primary.
- Severity when broken: major
- Source: ch. 6; entry 571; high.

### LUKEW-30 Align the primary action with the inputs
- Rule: The primary action sits directly under the last field, on the left edge of the inputs in left-to-right layouts, with the secondary action after it. Actions pushed to the far right or centred under a left-aligned form fail.
- Why: In the study the left-aligned options were fastest; moving buttons off the input axis cost about six seconds and, with Cancel placed first, six of 23 people clicked Cancel by mistake.
- Applies to: forms, layout
- Check by eye: Does the eye fall onto the button when it leaves the last field?
- Check by tool: Compare the submit button's left x with the inputs' left x; check DOM and visual order of primary and secondary.
- Severity when broken: minor
- Source: entry 571; ch. 6; high for the finding, contested as a universal rule.

### LUKEW-31 Name the action for what it does
- Rule: The primary button states the outcome in the person's terms ("Create account", "Place order", "Save changes"). "Submit", "OK", "Send" and "Register" where no account is needed fail.
- Why: The button label is the last line of the conversation; changing one checkout button from "Register" to "Continue", with a note that no account was required, is reported to have raised paying customers by 45%.
- Applies to: forms, copy
- Check by eye: Read the button alone; does it say what will happen?
- Check by tool: Match button text against a deny-list (submit, ok, send, go, click here).
- Severity when broken: minor
- Source: ch. 6; "What Impacts Web Form Conversion"; medium.

### LUKEW-32 Show that the action is in progress and block repeats
- Rule: After the primary action is pressed, the button shows a working state and cannot be pressed again until a result returns.
- Why: Without feedback people press again, which duplicates orders, payments and records.
- Applies to: forms, feedback and state
- Check by eye: Press the button on a slow connection and watch it.
- Check by tool: Throttle the network, click submit twice, assert one request and a disabled or aria-busy state.
- Severity when broken: major
- Source: ch. 6 (actions in progress); medium.

### LUKEW-33 Keep actions and the current field visible above the keyboard
- Rule: On touch screens the focused input, its label and the primary action remain visible while the virtual keyboard is open.
- Why: The keyboard takes about half the screen; if the label or the action is under it the person answers blind.
- Applies to: forms, layout
- Check by eye: On a phone, focus the last field of each form and look for the button.
- Check by tool: Emulate a mobile viewport with a reduced visual viewport and assert the focused input and submit button are within it.
- Severity when broken: minor
- Source: Mobile First ch. 6; medium.

### Help text

### LUKEW-34 Fix the question before adding help
- Rule: Help text exists only where a clear label, a better control or removal of the field cannot do the job. A form where most fields carry help text fails.
- Why: Help is a sign the form is not self-explanatory; a lot of it makes the form look hard and goes unread.
- Applies to: forms, copy
- Check by eye: Count fields with help; for each, try rewriting the label instead.
- Check by tool: Ratio of inputs with aria-describedby or adjacent hint text to all inputs.
- Severity when broken: minor
- Source: ch. 7 Help Text; medium.

### LUKEW-35 Use help for unfamiliar data, formats and reasons
- Rule: Help appears where the data is unfamiliar (where to find a security code), where a rule applies (password requirements stated before entry), or where the person may ask why it is asked or how it will be used (phone, date of birth).
- Why: These are the three questions a label cannot answer, and an unexplained sensitive question reads as a reason to leave.
- Applies to: forms, copy
- Check by eye: Find the sensitive and rule-bound fields; is the reason or rule stated before the person types?
- Check by tool: Check password, phone, birth date and identity-number inputs for an associated description.
- Severity when broken: major
- Source: ch. 7; medium.

### LUKEW-36 Place help next to its field, visible when short
- Rule: Short help sits directly beside or under its input in a consistent position, quieter than the label. Longer or rarely needed help is revealed on demand next to the field (on focus or from a visible trigger) and never covers the field or the next one.
- Why: Help read at the point of need is used; help in a separate page or a covering popup breaks the path.
- Applies to: forms, layout
- Check by eye: Trigger each help item; is the field still visible and can you keep typing?
- Check by tool: Assert the help element is adjacent in the DOM, referenced by aria-describedby, and that its box does not intersect the input when shown.
- Severity when broken: minor
- Source: ch. 7 (inline, user-activated and automatic help); medium.

### Errors and success

### LUKEW-37 Make an error the most prominent thing on the page
- Rule: After a failed submit, a message at the top of the form says that there is a problem and how many, in a treatment stronger than anything else on the page, and the page scrolls or moves focus to it.
- Why: An error blocks completion entirely, so missing it means the person believes they are done or is stuck.
- Applies to: forms, errors, feedback and state
- Check by eye: Submit an invalid long form; is the problem visible without scrolling?
- Check by tool: Submit invalid data; assert an element with role alert or a focused summary is in the viewport.
- Severity when broken: blocker
- Source: ch. 8 Errors and Success; medium.

### LUKEW-38 Mark each failing field twice and say how to fix it
- Rule: Every field in error is marked at the field itself with a message that names the problem and the remedy, using more than colour alone (text plus icon or border change). "Invalid input" and red-only marking fail.
- Why: The top message says something is wrong; only the field-level message lets the person fix it, and colour alone is missed by many people.
- Applies to: forms, errors, accessibility, copy
- Check by eye: For each error, can you fix it from the message alone?
- Check by tool: Assert aria-invalid on failing inputs, an associated message through aria-describedby or aria-errormessage, non-empty text, and a non-colour difference (icon, text, border width).
- Severity when broken: major
- Source: ch. 8; "Adobe's Error Messages"; medium.

### LUKEW-39 Let the error be fixed where it is shown
- Rule: Errors are resolved on the same form with all other answers intact. Where only a few fields failed on a long form, re-presenting just those fields is acceptable. Sending the person to a separate error page or back to step one fails.
- Why: The cost of an error should be the cost of one correction, not of starting again.
- Applies to: forms, errors, flows
- Check by eye: Trigger an error and see where you land and what you must redo.
- Check by tool: After a failed submit assert the URL or step is unchanged and field values persist.
- Severity when broken: blocker
- Source: ch. 8; medium.

### LUKEW-40 Confirm success clearly and point to the next step
- Rule: A completed form produces an unmistakable confirmation that says what was done and offers the next thing to do; where the task continues in the same view, the confirmation is in context and does not block.
- Why: Without confirmation people resubmit or leave unsure; a confirmation with no next step is a dead end.
- Applies to: forms, feedback and state, flows
- Check by eye: After submitting, do you know it worked and what to do now?
- Check by tool: Assert a status or alert region with text appears after a successful submit and that it contains or sits beside a link or action.
- Severity when broken: major
- Source: ch. 8; medium.

### Inline validation

### LUKEW-41 Validate inline where the answer is hard
- Rule: Fields whose validity the person cannot know in advance (username availability, password rules, coupon codes, domain names) give feedback before submit. Fields with obvious answers (name, country) do not need success marks.
- Why: Against submit-only validation, the best inline version gave 22% more successes, 22% fewer errors, 31% higher satisfaction and 42% shorter completion time, and the gains came from the hard fields.
- Applies to: forms, feedback and state, errors
- Check by eye: Type a taken username or weak password; do you learn before pressing the button?
- Check by tool: Enter invalid values and blur; assert an error appears without a submit for fields with server-side or rule constraints.
- Severity when broken: major
- Source: ch. 9; A List Apart inline validation study; high.

### LUKEW-42 Validate after the answer, never before
- Rule: Validation fires when the person leaves the field (blur). An error shown on focus or on the first keystroke of an unfinished answer fails.
- Why: Validating after was 7 to 10 seconds faster than validating during; validating before and during had the most errors and the lowest satisfaction because people were told off before they had answered.
- Applies to: forms, errors, feedback and state
- Check by eye: Click into an email field and type one letter; no error should appear yet.
- Check by tool: Focus a field, type one character, assert no aria-invalid or error text; blur with invalid content and assert it appears.
- Severity when broken: major
- Source: A List Apart study; high.

### LUKEW-43 Use delayed live feedback only for strict rules
- Rule: Feedback while typing is reserved for fields with strict boundaries (password strength, username availability, character limits) and waits for a pause in typing.
- Why: Per-keystroke feedback made people type a character and wait, lengthening completion, but for rule-bound fields early guidance is worth it.
- Applies to: forms, feedback and state
- Check by eye: Type quickly into the password field; the feedback should settle, not flicker.
- Check by tool: Record DOM mutations of the message during typing; flag an update on every keystroke with no debounce.
- Severity when broken: minor
- Source: A List Apart study; high.

### LUKEW-44 Keep messages visible and beside the field
- Rule: Inline error messages stay until the error is fixed and then clear at once; success indicators persist rather than fade; messages sit beside or under the field, not inside it.
- Why: Fading messages were missed by people looking at the keyboard and made them fear they had broken the field; in-field messages were no easier to notice.
- Applies to: forms, feedback and state
- Check by eye: Cause an error, wait ten seconds, then fix it; watch the message.
- Check by tool: Assert the error node is still present after a delay, disappears after a valid value and blur, and is not rendered inside the input's box.
- Severity when broken: minor
- Source: A List Apart study; high.

### LUKEW-45 Be consistent and unambiguous with success marks
- Rule: If any field shows a success mark, every validated field does, and the mark means "accepted", with a word where the meaning could be read as "correct".
- Why: Participants stopped to ask whether a green tick meant correct or merely valid, and unmarked valid fields beside marked ones looked wrong.
- Applies to: forms, feedback and state
- Check by eye: Fill the form validly; do some fields get a tick and others nothing?
- Check by tool: After valid input in all fields, count fields with a success indicator against fields validated.
- Severity when broken: minor
- Source: A List Apart study; high.

### Unnecessary and additional inputs

### LUKEW-46 Set smart defaults
- Rule: Where most people give the same answer, or the answer can be worked out (country from locale, city from postcode, card type from number, quantity of one, today's date), the field is pre-filled or removed. Defaults that serve the business against the person (pre-ticked marketing consent) fail.
- Why: A correct default turns a question into a glance; the Mobile First chapter cites pre-filled forms as roughly four times faster.
- Applies to: forms
- Check by eye: Look for a card-type selector, a country list starting at "Afghanistan", an empty quantity.
- Check by tool: Flag a card-type select beside a card number input, selects with no selected option where one option dominates, and pre-checked consent checkboxes.
- Severity when broken: minor
- Source: ch. 10 Unnecessary Inputs; "Smart Defaults in Registration Forms"; Mobile First ch. 6; medium.

### LUKEW-47 Reuse what is already known
- Rule: The form never asks for something the system holds or the device can give (saved address, signed-in email, current location with permission), and fields support browser autofill.
- Why: Personalised defaults remove input entirely for returning people, which is the cheapest gain available.
- Applies to: forms
- Check by eye: As a signed-in user, look for fields asking what your profile already holds.
- Check by tool: Check autocomplete attributes on name, email, address, phone and card inputs; flag autocomplete="off" on them.
- Severity when broken: minor
- Source: ch. 10 (personalised defaults); medium.

### LUKEW-48 Reveal extra inputs only when they are wanted
- Rule: Fields that only some people need (gift message, second address line, promo code, advanced options) stay behind a clear inline control that reveals them in place without moving the person elsewhere.
- Why: Progressive disclosure keeps the common path short; in the Mad Libs test the comments box became a "personalise this message" link as part of a version that converted 25 to 40% better.
- Applies to: forms, layout
- Check by eye: Which visible fields does the typical person leave empty? Those should be collapsed.
- Check by tool: Flag always-visible optional textareas and coupon inputs; check disclosure controls use aria-expanded.
- Severity when broken: minor
- Source: ch. 11 Additional Inputs; entry 1007; medium.

### LUKEW-49 Use overlays for additional input sparingly
- Rule: A dialog over the form is used only for a short, self-contained extra input; it never hides the field it relates to, and closing it returns focus to where the person was with the form's answers intact.
- Why: An overlay breaks the path and its context; done badly it loses answers.
- Applies to: forms, flows
- Check by eye: Open and close each dialog from a part-filled form; check nothing was lost.
- Check by tool: Open dialog, close, assert form values unchanged and focus returned to the trigger.
- Severity when broken: minor
- Source: ch. 11; "Overlays in Web Forms"; low.

### Selection-dependent inputs

### LUKEW-50 Keep dependent inputs next to the choice that reveals them
- Rule: When a choice determines which further fields apply, those fields appear directly beside or under the selected option, and the fields of unselected options are hidden, not shown disabled in a crowd.
- Why: Showing every branch at once made forms look long and performed worst in his tests, while a change far from the control goes unnoticed.
- Applies to: forms, layout
- Check by eye: Change the choice; do the new fields appear where you are looking?
- Check by tool: Toggle each option and assert revealed inputs follow the control in DOM order and hidden ones are removed from the tab order.
- Severity when broken: major
- Source: ch. 12 Selection-Dependent Inputs; medium.

### LUKEW-51 Make mutual exclusivity explicit
- Rule: When only one branch will be submitted (pay by card or by invoice), the control makes that plain: a radio group or tabs with a clear selected state, and no leftover answers from another branch visible or sent.
- Why: Tabs tested well overall but left people unsure whether every tab's answers would be processed; he proposes "or" separators or an active mark as untested remedies.
- Applies to: forms, feedback and state
- Check by eye: Fill one branch, switch, fill another; is it obvious which will count?
- Check by tool: Fill two branches, submit, and inspect the payload for the inactive branch's values.
- Severity when broken: major
- Source: ch. 12; "Mutually Exclusive Input Groups"; high for the problem, low for the remedies.

### LUKEW-52 Do not let revealed inputs make the page jump
- Rule: Revealing dependent fields does not shift the selected option or the other options away from the pointer or reorder them, and the transition is short enough to follow.
- Why: In testing, radio options that expanded in place caused disorienting jumps and mis-clicks as options moved under the cursor.
- Applies to: forms, layout
- Check by eye: Click through each option in turn and watch whether the list moves under your pointer.
- Check by tool: Record bounding boxes of the option controls before and after each selection; flag vertical displacement of unselected options above the viewport fold or layout shift scores.
- Severity when broken: minor
- Source: ch. 12 (expose below and expose within radio buttons); low to medium.

### Gradual engagement and sign-up

### LUKEW-53 Let people use the product before asking them to sign up
- Rule: A first-time visitor can do something of real value in the first one or two interactions without creating an account; the account is asked for at the moment it is needed to save, publish or share, and the work done so far is kept.
- Why: A sign-up form up front asks for commitment before any value is shown; adding a step that let new Twitter users pick topics raised sign-up completion by 29% even though the flow got longer.
- Applies to: onboarding, flows, forms
- Check by eye: Open the product signed out; how many screens until you do something real?
- Check by tool: Count steps and required inputs between landing and the first core action; assert state created before sign-up is present after it.
- Severity when broken: major
- Source: ch. 13 Gradual Engagement; "Sign Up Forms Must Die"; entry 1128; high.

### LUKEW-54 Gradual engagement is not a form cut into pages
- Rule: Each step before sign-up either teaches how the product works or produces something the person keeps. A sequence that only spreads the registration fields over several screens fails.
- Why: Splitting the same questions across pages reduces efficiency without giving value in exchange.
- Applies to: onboarding, flows
- Check by eye: For each onboarding step ask what the person has gained by the end of it.
- Check by tool: none
- Severity when broken: minor
- Source: "Sign Up Forms Must Die" (Fidelity example); high.

### LUKEW-55 Make a silently created account findable
- Rule: When an account is created behind the scenes or with deferred credentials, the product says so on screen, tells the person how to get back in, and offers to set a password; it does not rely on one email.
- Why: People miss the email or do not realise they have an account, and an unexpected message feels like spam.
- Applies to: onboarding, flows, feedback and state
- Check by eye: Complete the lazy sign-up, close the browser, and try to return.
- Check by tool: none
- Severity when broken: major
- Source: "Sign Up Forms Must Die"; high.

### LUKEW-56 Do not force an account where a guest path will do
- Rule: A one-off transaction (purchase, booking, enquiry) can be completed without registering, and the page says so in plain words at the choice point.
- Why: A retailer's unclear "Login or Register" gate hid the fact that no account was needed; clarifying it is reported to have raised purchasers by 45%.
- Applies to: flows, forms, copy
- Check by eye: At checkout, is there a visible way to continue without an account?
- Check by tool: Search the checkout entry page text for a guest or continue-without-account option.
- Severity when broken: major
- Source: "What Impacts Web Form Conversion"; "Impact of Removing Registration"; high.

### LUKEW-57 Edit settings as a list, not as a long form
- Rule: Non-sequential updates (profile, account, settings) show current values in a readable list and open one item or one small group for editing at a time, with its own save, rather than one long form with a single save at the bottom.
- Why: People come to change one thing; a full form makes them scan everything and risks saving unintended changes.
- Applies to: forms, layout, flows
- Check by eye: To change one setting, how much must you read and scroll, and is it clear what Save will save?
- Check by tool: Count inputs on settings pages sharing one submit; flag large counts.
- Severity when broken: minor
- Source: Mobile First ch. 6 (non-linear forms); medium.

## Review questions

1. What does the person want that this form stands in front of, and does the form say so?
2. Could any field be cut, inferred, defaulted, or asked later after the person has value?
3. Read aloud, do the labels sound like a sensible conversation in a sensible order?
4. Is there one straight line from the first field to the primary action, with nothing off it?
5. What on this page could take the person away from finishing?
6. In a multi-step flow, does the person know how much is left?
7. Is every label visible after its field is filled?
8. Is the label position right for this data: top for familiar, left only where slowing down helps?
9. Does each control show its options with the fewest actions, and is every dropdown justified?
10. Does each field's size and keyboard match its answer?
11. Will the form accept the answer in whatever reasonable format the person types?
12. Can the person tell required from optional without a legend, and should the optional fields exist at all?
13. Is there exactly one obvious primary action, labelled with its outcome, and is every secondary action needed?
14. Where help text exists, why could the label not do the job?
15. After a failed submit, is the problem impossible to miss, located at the field, fixable in place, with every other answer kept?
16. Is validation timed after the answer, and used where the answer is hard?
17. Do success and error messages stay put until they are no longer true?
18. When a choice reveals more fields, do they appear where the eye is, and is it clear which branch counts?
19. How far can a new visitor get before being asked to register, and is the work kept afterwards?
20. What do completion rate, error rate and drop-off per field say, and has any of this been tested?

## Anti-patterns

- Database-driven form: fields in schema order with schema names.
- Sign-up wall: account creation demanded before any value is shown.
- Paginated sign-up posing as onboarding: the same fields spread over screens.
- Disappearing label: placeholder text used as the only label.
- Asterisk soup: every field starred, or optional fields left unmarked beside starred ones.
- Unexplained optional field: one that people read as required and abandon at.
- Equal-weight buttons: Submit and Cancel identical, or Cancel placed first.
- Reset button: a one-click way to destroy all input.
- "No dashes or spaces": format rules pushed onto the person, or one answer split over several boxes.
- Dropdown for everything: selects for two options, three selects for a date, a card-type select.
- Confirm-email field: asking twice for what could be shown once.
- Masked password with no reveal.
- Premature validation: errors on focus or first keystroke.
- Fading feedback: success or error messages that vanish on a timer.
- Inconsistent ticks: success marks on some valid fields only.
- Error page: validation failures reported on a separate page or with answers cleared.
- Help everywhere: every field carrying help text instead of a clear label.
- Everything exposed: all branches of a choice shown at once, disabled.
- Ambiguous tabs: mutually exclusive groups with no sign of which will be submitted.
- Silent account: one created behind the scenes that the person cannot find again.
- Decorated form: boxes, rules and backgrounds louder than the labels.
- Multi-column form: unrelated fields side by side.

## Dated or contested

- Labels inside inputs. The 2008 article allowed in-field labels for very short forms with care. Since the HTML placeholder attribute and later research (Nielsen Norman Group, Baymard) the consensus, which Wroblewski himself moved to in Mobile First, is that a placeholder is never the label. Floating labels are a later compromise he did not study. Today: always a visible persistent label; placeholder only for an example, if at all.
- Primary action on the left. His study favours left-aligned actions under a left-aligned form. Platform conventions (macOS and many design systems place the primary action on the right of a dialog footer) and later tests show consistency within a product matters more than the side. Today: align with the inputs in page forms; follow the platform or design system in dialogs; always keep primary and secondary visually distinct. The study had 23 participants and he notes a possible order effect.
- Top-aligned labels and the Penzo timings. The often-quoted saccade times (about 50 ms for top labels, a few hundred for left) come from a small eye tracking study of very short forms; later work (Das, McEwan and Douglas 2008; Seckler and others 2014) broadly supports top labels, but the precise numbers should not be quoted as fact. The recommendation itself has held up and is stronger on mobile.
- Bold labels. His 2005 advice to bold top-aligned labels predates today's type systems; the lasting point is that label, value and help must be distinguishable, by whatever means.
- Inline validation numbers. The 22%, 31%, 42% figures are from 22 participants on one registration form and are indicative only. The timing finding (validate on blur) is widely confirmed, with one common refinement he did not test: once a field is in error, revalidate on each keystroke so the error clears the moment it is fixed. He also notes that assistive technology was not tested; today inline messages need aria-describedby and a polite live region.
- Success ticks. He found them confusing and asked for consistency; many current systems show success only on hard fields (username, password). That is a deliberate break from "all or none" and is acceptable if unmarked fields are plainly not in error.
- Marking optional versus required. His position is to mark the minority and prefer the word "optional". Baymard's later e-commerce testing argues for marking both explicitly, and accessibility guidance requires the required state to be exposed programmatically. Today: remove optional fields first, write "optional" on those that stay, and set required or aria-required regardless of the visual choice.
- Show password by default. Proposed in 2012 for mobile; it remains contested because of screen sharing, recording and shoulder surfing on desktop. Today: mask by default on desktop with a reveal toggle; never block paste or password managers; passkeys and single sign-on reduce the problem further.
- One page versus many, and accordion forms. The book treats pagination as a neutral structural choice and his later accordion test suggested small speed gains. One-question-per-screen patterns (GOV.UK "one thing per page") have since tested well for complex or mobile forms because each page is a real question with its own validation and saved state. This does not contradict LUKEW-54, which is about cosmetic splitting with no gain.
- Mad Libs forms. The 25 to 40% lift came from one vendor's test of one contact form with other changes mixed in, and he calls the data early. Sentence forms localise badly (word order and agreement differ by language), are hard to label for assistive technology and scale poorly beyond a few fields. Do not recommend them for a multilingual product; keep the underlying lessons (conversational wording, merged flexible inputs, hidden optional extras).
- Progress indicators. The book recommends showing scope and position; later evidence is mixed for long surveys, where an early slow-moving bar can discourage. Keep them for short, fixed flows and prefer named steps over a percentage.
- HTML attributes. Mobile First refers to autocapitalize and autocorrect as Apple-only attributes and to input type number for any digits. Today: use inputmode and autocomplete tokens, type tel for phone, and inputmode numeric rather than type number for codes, card numbers and postcodes (type number adds spinners and drops leading zeros).
- Technology references. Ajax as novelty, OpenID, CAPTCHA images, webmail contact import and the 2008 example sites are history. Social and single sign-on, passkeys, autofill and address lookup now do much of what he asked forms to do; a review should check that they are supported rather than repeat the 2008 workarounds.
- Help in hover tooltips. The book lists user-activated help on hover as an option; hover does not exist on touch and fails keyboard users. Use always-visible short help or a focusable disclosure.
- Conversion anecdotes. The $12 million, $300 million, 160% and 2x figures are single-company stories relayed second hand (several from other authors). Use them as illustrations of the mechanism, not as expected effect sizes.
- Accessibility generally. The book predates WCAG 2.x practice and says little on programmatic labelling, error identification, target size or focus management. Pair its rules with WCAG 1.3.1, 1.3.5, 3.3.1 to 3.3.4, 3.3.7 and 3.3.8 when reviewing.
