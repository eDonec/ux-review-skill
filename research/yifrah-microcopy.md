# Yifrah, Microcopy: The Complete Guide

## Resource

"Microcopy: The Complete Guide", Kinneret Yifrah, 2nd edition (Nemala, 2019; first edition 2017). Microcopy is the small text attached to what a user does: before an action (motivation, calls to action), during it (labels, hints, placeholders, buttons) and after it (error, success and empty-state messages). The thesis is that these words must first have a designed voice and tone derived from the brand and its audience, then be written conversationally, so that each one either motivates an action, removes a doubt, prevents an error or tells the user what just happened and what comes next.

Structure of the 2nd edition (from the author's site): Part 1, voice and tone (designing voice and tone, humour, the voice questionnaire, conversational writing, microcopy that motivates action). Part 2, engaging users (sign-up, login and password recovery; newsletter sign-up; Contact us; error messages; success messages; empty states; placeholders; buttons; 404; loading time). Part 3, usability (basic principles; knowledge gaps; alleviating concerns; preventing errors; accessibility; the forms checklist; complex systems).

## Sources read

Fetched:

- https://www.microcopybook.com/ (author's site): the table of contents of the new edition, used for the chapter structure above.
- https://www.thecontentwrangler.com/p/the-beginner-s-guide-to-microcopy (article by Yifrah): definition of microcopy, the before, during and after model, conversational writing, the six friction points (jargon, feature names, where to find data, format, privacy, free-trial charges), motivation by user benefit, dead ends and empty states, humour and compliments, the Capital One figure.
- https://webexpo.net/blog/ux-writers-dont-try-to-be-cool/ (interview with Yifrah): voice before writing, one voice with shifting tone, the "would a service rep say this" test, "do not try to be cool", gender-neutral phrasing.
- https://www.freecodecamp.org/news/how-to-write-helpful-error-messages-to-improve-your-apps-ux/ : the five qualities of an error message it attributes to the book.
- https://dubbot.com/dubblog/2022/accessible-microcopy.html : a secondary summary that quotes the Binheim and Yifrah article "7 guidelines for writing accessible microcopy" (order before the action, live text, descriptive links, permanently available hints).
- Search result excerpts of the InVision article "7 guidelines for writing accessible microcopy" (Binheim and Yifrah, 2018): label, then hint, then field in focus order; no microcopy under the confirm button. The article itself now redirects and could not be fetched.

Could not fetch: the InVision originals (redirect), the Springer listing (login wall), a UX Planet article on her error-message steps (403), web.archive.org (blocked), an unofficial upload of the first edition (429; not used).

Everything else is from prior knowledge of the book. No chapter text was read in this session, so chapter-level detail for placeholders, buttons, 404, loading, the forms checklist and complex systems rests on memory; the confidence on each rule says so.

## Core ideas

- Microcopy is tied to an action. Every piece sits before, during or after something the user does, and its job differs in each position: motivate, guide, then confirm or recover.
- Voice comes first. The voice is designed once, from the brand (values, personality) and the audience (who they are, what they fear and hope for), and stays constant; the tone shifts with the user's situation (calm and plain in an error, warmer on success).
- Write the way a good service person would speak to the user face to face. Anything you would not say aloud to a customer does not belong on the screen.
- Words are not decoration. Add microcopy only where it answers a question the user actually has at that moment; a screen that needs a paragraph to explain itself has a design problem.
- Users arrive with knowledge gaps and concerns (what is this term, why do you need my phone number, will I be charged, will you spam me). Answer each one at the exact spot where it arises, before it stops the user.
- Preventing an error beats explaining it. Say the rule up front (format, length, required), then write a specific message for each failure that remains.
- No dead ends. Errors, empty states, 404 pages, success pages and loading screens always say what happened and offer a next step.
- Motivate with the user's benefit, never with what the product wants ("help us grow").
- Personality serves clarity. Humour is optional, depends on the brand, must survive the hundredth reading and never appears where the user is stressed or has lost something.
- Microcopy must work without sight and without layout: read alone, in focus order, by a screen reader.

## Rules

### Voice and tone

### MICRO-01 One consistent voice across the product
- Rule: Every screen of the product speaks with the same personality, form of address and level of formality; sign-up, settings, errors and emails must not read as if different companies wrote them.
- Why: A voice is a designed asset derived from brand and audience; inconsistency reads as carelessness and erodes trust.
- Applies to: copy
- Check by eye: Compare the marketing or onboarding screens with settings, errors and system dialogs; look for a jump from friendly to bureaucratic or from "you" to "the user".
- Check by tool: Extract all UI strings and flag mixed forms of address (you, the user, customers), mixed person (we, the system, the company name) and sentence-case versus title-case drift across buttons and headings.
- Severity when broken: major
- Source: Part 1, designing voice and tone; confidence high.

### MICRO-02 Tone follows the user's situation
- Rule: The tone of a message matches the user's likely emotional state: plain and calm for errors, payment and data loss; warmer and more expressive only at success or low-stakes moments.
- Why: The voice is constant but tone must respond to context; cheerfulness at a failure reads as mockery.
- Applies to: copy, errors, feedback and state
- Check by eye: Read each error, destructive confirmation and payment message and ask whether a joke, exclamation mark or mascot is present.
- Check by tool: Flag exclamation marks and playful interjections (oops, whoops, uh-oh, yay) in strings that belong to error, delete, billing or security components.
- Severity when broken: major
- Source: Part 1, voice and tone, and the error-messages chapter; confidence high.

### MICRO-03 Humour only when the brand carries it and never at a cost
- Rule: A humorous string passes only if it fits the brand voice, still reads well on the hundredth viewing, does not delay or hide the information, and is not shown in a stressful moment.
- Why: Yifrah's own stance is "do not try to be cool": forced cleverness is tiring, and most microcopy should be serious and helpful.
- Applies to: copy
- Check by eye: For each joke, check that the functional message is still stated plainly in the same view and that the string is not one a user meets repeatedly (a save toast, a daily loader).
- Check by tool: none
- Severity when broken: minor
- Source: Part 1, guidelines for using humour; WebExpo interview; confidence high.

### MICRO-04 Use the users' words, not the organisation's
- Rule: Labels, menu items and messages use the terms the audience uses for the thing, not internal names, database fields, legal terms or developer vocabulary.
- Why: The voice is built from research into how the audience actually talks (support calls, forums, interviews); an internal term is a knowledge gap the product created.
- Applies to: copy, navigation
- Check by eye: Look for words a newcomer would have to ask about: internal feature code names, "entity", "instance", "record", "payload", status enums shown raw.
- Check by tool: Search strings for snake_case or camelCase tokens, raw enum values, HTTP status names and a project-specific list of internal terms.
- Severity when broken: major
- Source: Part 1, voice research; Part 3, knowledge gaps; confidence high.

### Conversational writing

### MICRO-05 The say-it-aloud test
- Rule: Each string must be something a service representative could say to the user face to face without sounding odd; rewrite anything that fails.
- Why: Interface text sits between speech and writing, and users apply social norms to it; machine phrasing feels cold or rude.
- Applies to: copy
- Check by eye: Read strings aloud. Fail phrases such as "Authentication failed", "Select desired payment method", "Operation completed successfully", "Please be advised".
- Check by tool: Flag a list of formal and system words in UI strings: "please be advised", "in order to", "utilize", "prior to", "successfully", "invalid", "operation", "request has been", "kindly".
- Severity when broken: minor
- Source: Part 1, conversational writing; Content Wrangler article; confidence high.

### MICRO-06 Address the user directly and in the active voice
- Rule: Sentences speak to "you" and say who does what; passive, impersonal constructions ("the form was not submitted", "users must") are rewritten in the active voice.
- Why: Direct address is the mark of conversation and makes the required action unambiguous.
- Applies to: copy
- Check by eye: Scan for "the user", "customers", "one must", and sentences where no actor is named.
- Check by tool: Regex for "the user", "users must", "has been", "was not", "must be" in UI strings as candidates for review.
- Severity when broken: minor
- Source: Part 1, conversational writing; confidence high.

### MICRO-07 Everyday words, contractions and short sentences
- Rule: Prefer the common word to the formal one, use contractions where the language allows, and keep one idea per sentence; a helper text that runs past roughly two short lines is suspect.
- Why: Spoken-style text is read faster and feels human; long formal sentences are skipped.
- Applies to: copy
- Check by eye: Look for wall-of-text hints, nested clauses and formal synonyms (purchase for buy, require for need, commence for start).
- Check by tool: Measure the length in words of hints, tooltips, toasts and dialog bodies; flag outliers (for example hints over 25 words, toasts over 15).
- Severity when broken: minor
- Source: Part 1, conversational writing; the word thresholds are the reviewer's, not the author's; confidence medium.

### MICRO-08 Inclusive, gender-neutral address
- Rule: Copy does not assume the user's gender or family status; in gendered languages the sentence is rephrased to a neutral form that is still direct.
- Why: A wrong assumption excludes the reader at the moment the product is asking them to act.
- Applies to: copy, accessibility
- Check by eye: In French and other gendered locales, look for masculine-only participles and adjectives addressed to the user ("Vous etes connecte").
- Check by tool: In French strings, flag past participles and adjectives after "vous etes" or "bienvenu" without a neutral rephrase; flag "he/she", "his" in English.
- Severity when broken: minor
- Source: WebExpo interview and the book's voice chapters (the author works in Hebrew); confidence medium.

### Motivating action

### MICRO-09 Sell the benefit, not the mechanism
- Rule: The text that asks for an action (sign up, grant a permission, share, complete a profile, upgrade) states what the user gets, not what the system does or what the company needs.
- Why: People act for their own reasons; "Help us improve" or "Register" gives them none.
- Applies to: copy, onboarding
- Check by eye: For each call to action, find the sentence that answers "what is in it for me". Fail titles that only name the form ("Registration", "Subscribe to our newsletter").
- Check by tool: Flag headings above forms that equal generic labels (Sign up, Register, Subscribe, Newsletter, Contact) with no adjacent descriptive text node.
- Severity when broken: major
- Source: Part 1, microcopy that motivates action; Content Wrangler article; confidence high.

### MICRO-10 Explain a permission or data request before the request
- Rule: Any request for a permission (notifications, camera, location, cookies) or for sensitive data is preceded by one line saying what the user gains or why it is needed.
- Why: An unexplained request triggers suspicion and a reflexive refusal that is hard to undo.
- Applies to: copy, onboarding, flows
- Check by eye: Trigger each permission prompt and each field asking for phone, birth date, address or ID; check for a reason shown before or beside it.
- Check by tool: For inputs of type tel, date of birth and address fields, check that an associated description exists (aria-describedby or adjacent hint text).
- Severity when broken: major
- Source: Part 1, motivation; Part 3, alleviating concerns; confidence high.

### Sign-up, login and password recovery

### MICRO-11 The sign-up screen says why and removes the obvious doubts
- Rule: A sign-up form carries a title that states the value of having an account and, near the button, the reassurances that apply: free, no card needed, how long it takes, can cancel.
- Why: Sign-up is the highest-friction point of most products; the doubts are predictable and cheap to answer.
- Applies to: forms, onboarding, copy
- Check by eye: Look for a benefit title and for short reassurance text within the button's visual group. If a trial is offered, check that the card and charging rule is stated.
- Check by tool: Look for text nodes within the form container matching free, no credit card, cancel, minutes; flag their absence on trial or paid sign-ups.
- Severity when broken: major
- Source: Part 2, sign-up; Part 3, alleviating concerns; confidence high.

### MICRO-12 Social sign-in states what it will not do
- Rule: Where sign-in with a third-party account is offered, a short line near it says the product will not post or act on the user's behalf (when that is true).
- Why: Fear of unwanted posting is the main reason users avoid social login.
- Applies to: forms, copy
- Check by eye: Look beside the "Continue with ..." buttons for a reassurance line.
- Check by tool: none
- Severity when broken: minor
- Source: Part 2, sign-up and login; confidence medium.

### MICRO-13 Sign-up and login are told apart and cross-linked
- Rule: The login and sign-up screens are labelled with distinct, consistent verbs throughout the product, and each links to the other with a plain question ("Already have an account? Log in").
- Why: Users land on the wrong one constantly; similar labels (Sign in, Sign up) are easy to confuse.
- Applies to: forms, navigation
- Check by eye: Check that the same verb pair is used everywhere (not Log in on one page and Sign in on another) and that each screen offers the way to the other.
- Check by tool: Collect all auth-related button and link texts; flag more than one term per action; check each auth page contains a link to its counterpart.
- Severity when broken: minor
- Source: Part 2, sign-up and login; confidence medium.

### MICRO-14 Password rules are shown before the user types
- Rule: Every constraint on a password (length, character classes) is visible beside the field before the first attempt, and stays visible while typing.
- Why: Hidden rules guarantee an error that the product caused.
- Applies to: forms, errors
- Check by eye: Focus the password field on sign-up and reset; the rules should already be on screen, not appear only in an error.
- Check by tool: Check the password input has hint text linked by aria-describedby that is present in the DOM before any validation runs.
- Severity when broken: major
- Source: Part 3, preventing errors; Part 2, sign-up; confidence high.

### MICRO-15 Login failure and recovery are kind and lead somewhere
- Rule: A failed login says plainly that the details did not match, does not blame, and offers the reset link in or next to the message; the recovery flow tells the user what will be sent, where, and what to do if it does not arrive.
- Why: Forgetting a password is normal; the message is the moment a user either recovers or leaves.
- Applies to: errors, flows, copy
- Check by eye: Submit wrong credentials and walk the reset flow. Look for the reset link in the error, a confirmation naming the email destination, and a "did not get it" path.
- Check by tool: After a failed login, check that the error region contains or is adjacent to a link to the reset route; on the reset confirmation, check for the presence of resend or support links.
- Severity when broken: major
- Source: Part 2, login and password recovery; confidence medium. Note: the book favours telling the user which detail is wrong where security allows; see "Dated or contested".

### Newsletter sign-up and Contact us

### MICRO-16 A newsletter form states content, frequency and the no-spam promise
- Rule: A subscription form says what the subscriber will receive, how often, and that the address will not be shared or spammed; "Subscribe to our newsletter" alone fails.
- Why: Nobody wants more email; a specific benefit and a bounded commitment are what earn the address.
- Applies to: forms, copy
- Check by eye: Read the text around the email field for the three elements: what, how often, privacy.
- Check by tool: Find forms with a single email input; check for an adjacent text node beyond the heading and for a privacy link.
- Severity when broken: minor
- Source: Part 2, sign up for a newsletter; confidence high.

### MICRO-17 Contact forms invite, and say who answers and when
- Rule: A contact page opens with an inviting line rather than a bare "Contact us", sets an expected response time, and offers at least one alternative channel; its success message repeats when to expect an answer.
- Why: Users write when they have a problem; knowing a person will reply and when turns a form into a conversation.
- Applies to: forms, copy, feedback and state
- Check by eye: Look for a response-time statement before and after sending, and for a phone number, email address or help link beside the form.
- Check by tool: none
- Severity when broken: minor
- Source: Part 2, Contact us page; confidence high.

### Error messages

### MICRO-18 An error message says what went wrong and how to fix it
- Rule: Every error states, in plain words, that there is a problem, what the problem is, and what the user can do to continue; if nothing can be done by the user, it says where to get help.
- Why: The book's two core steps: explain the problem, then offer the way out. A message without a fix is a dead end.
- Applies to: errors
- Check by eye: Trigger each error and look for both halves. Fail "Invalid input", "Something went wrong", "Error 500", "Request failed".
- Check by tool: Extract all error strings; flag those under about four words, those matching invalid, error, failed, wrong with no following instruction, and those with no verb in the imperative or no link or button.
- Severity when broken: blocker
- Source: Part 2, error messages; freeCodeCamp summary of the book; confidence high.

### MICRO-19 One specific message per cause
- Rule: Different failures of the same field or action get different messages (empty, wrong format, too long, already taken, expired); a single generic message for all of them fails.
- Why: Only a specific message lets the user fix the problem at the first attempt.
- Applies to: errors, forms
- Check by eye: Submit the same field empty, malformed and over length and compare the messages.
- Check by tool: Drive each field through several invalid states and diff the error text; flag fields where all states return the identical string.
- Severity when broken: major
- Source: Part 2, error messages; confidence high.

### MICRO-20 No blame, no alarm, no machine words
- Rule: Error text never accuses the user ("you entered an incorrect"), never uses the words invalid, illegal, forbidden, fatal or bad, never shows codes or stack text as the message, and does not shout with capitals or exclamation marks.
- Why: The user is already frustrated; the message should make the moment as painless as possible and keep them going.
- Applies to: errors, copy
- Check by eye: Read the errors for accusation, capitals, red exclamation walls and technical tokens.
- Check by tool: Regex over error strings for invalid, illegal, forbidden, fatal, denied, exception, null, undefined, "you failed", "you have entered", all-caps words and "!".
- Severity when broken: major
- Source: Part 2, error messages; confidence high.

### MICRO-21 The error appears where the problem is
- Rule: A field error is shown next to its field and names that field's fix; a summary at the top, if used, comes in addition to, not instead of, the inline messages.
- Why: The user must connect message and cause without searching; distance creates a second problem.
- Applies to: errors, forms, layout
- Check by eye: Submit a long form with one bad field and check that the message is visible beside the field without scrolling to hunt for it.
- Check by tool: For each invalid input, check aria-invalid is true and that aria-describedby or aria-errormessage points to a visible element within the field's container.
- Severity when broken: major
- Source: Part 2, error messages; Part 3, forms checklist; confidence medium.

### MICRO-22 System failures own the fault and say what was saved
- Rule: When the product fails (server, network, timeout) the message says the problem is on the product's side, whether the user's work is safe, and what to do now (retry, wait, contact support).
- Why: Without it the user assumes they did something wrong, or repeats an action that may have half-completed.
- Applies to: errors, feedback and state
- Check by eye: Force a network failure during save and read the message for fault, data status and next step.
- Check by tool: Block or fail API requests and capture the rendered message; flag raw status codes, empty toasts or no rendered feedback at all.
- Severity when broken: blocker
- Source: Part 2, error messages; confidence medium.

### Success messages

### MICRO-23 Every completed action is confirmed
- Rule: After any action whose result is not self-evident on screen (save, send, publish, pay, delete, invite) the product shows a confirmation that names what was done.
- Why: Silence leaves the user unsure and prompts repeat submissions.
- Applies to: feedback and state
- Check by eye: Perform each action and look for a message or a visible state change that names the result ("Page published", not "Success").
- Check by tool: After each submit, check that a status region (role status or alert, or a toast container) gains text within a short delay; flag strings equal to Success, Done or OK alone.
- Severity when broken: major
- Source: Part 2, success messages; confidence high.

### MICRO-24 A success message says what happens next
- Rule: Where the action starts something (an order, a request, a verification email, a publication) the confirmation says what will happen, when, and what the user should do, and offers a next step.
- Why: The user's next question is always "and now?"; success is also the best moment to move them forward.
- Applies to: feedback and state, flows
- Check by eye: On each confirmation page or dialog, look for timing ("within two working days"), a place to check status, and a forward button or link.
- Check by tool: Check confirmation views contain at least one link or button other than close.
- Severity when broken: major
- Source: Part 2, success messages; confidence high.

### Empty states

### MICRO-25 No blank screens
- Rule: Every list, table, dashboard, inbox, cart and search result has a designed empty state; a bare header with nothing under it, or "No data", fails.
- Why: The empty state is often a new user's first view of a feature; an empty one reads as broken and is a dead end.
- Applies to: feedback and state, onboarding
- Check by eye: Open each collection view with a fresh account and with filters that match nothing.
- Check by tool: Render each list route with zero items; flag containers with no text content or with text matching "No data", "No results", "Nothing here", "0 items" and no link or button.
- Severity when broken: major
- Source: Part 2, empty states; confidence high.

### MICRO-26 A first-use empty state explains and offers the first action
- Rule: A first-use empty state says what will appear here, why it is worth having, and gives a button or instruction for creating the first item.
- Why: It turns a void into the start of the task and teaches the feature at the moment of interest.
- Applies to: onboarding, feedback and state
- Check by eye: Look for three parts: what this place is, the benefit, the call to action.
- Check by tool: Check the empty container holds a primary button or link whose target is the create flow.
- Severity when broken: major
- Source: Part 2, empty states; confidence high.

### MICRO-27 Distinguish the kinds of empty
- Rule: First use, "no results for this search or filter", "you cleared or finished everything" and "failed to load" each get their own text; a no-results state repeats the query and suggests a way on (check spelling, clear filters, browse).
- Why: Each has a different cause and a different next step; one shared message is wrong for most of them.
- Applies to: feedback and state, errors
- Check by eye: Produce each of the four situations in one list and compare the messages.
- Check by tool: Compare rendered empty text across zero-items, filtered-to-zero and request-failed states; flag identical strings; check the no-results state exposes a clear-filters control.
- Severity when broken: major
- Source: Part 2, empty states; confidence medium (the three-way split of first use, no results and cleared is the book's; "failed to load" is added by the reviewer).

### Placeholders

### MICRO-28 A placeholder never replaces the label
- Rule: Every field has a persistent visible label outside the input; placeholder text is never the only statement of what the field is.
- Why: The placeholder vanishes on input, so the user cannot check what a filled field was for, and assistive technology support is unreliable.
- Applies to: forms, accessibility
- Check by eye: Type into each field and check the field's name is still readable.
- Check by tool: For every input, select and textarea, check for an associated label element or aria-label or aria-labelledby, and flag inputs whose only name source is the placeholder attribute.
- Severity when broken: major
- Source: Part 2, smart placeholders; Part 3, accessibility; confidence high.

### MICRO-29 Nothing essential lives in a placeholder
- Rule: Format rules, constraints and instructions the user needs while typing or correcting are in a persistent hint, not in the placeholder.
- Why: The information disappears at the moment it is needed.
- Applies to: forms
- Check by eye: Look for placeholders that hold rules ("At least 8 characters", "DD/MM/YYYY") with no matching hint outside the field.
- Check by tool: Flag placeholder attributes containing digits with format letters, "at least", "must", "max", "required" where the field has no aria-describedby hint.
- Severity when broken: major
- Source: Part 2, smart placeholders; confidence high.

### MICRO-30 A placeholder is used only when it adds something
- Rule: A placeholder is present only when it gives an example, a prompt or an idea the label does not; one that repeats the label ("Email" in a field labelled Email) or says "Enter your ..." is removed.
- Why: Filler text adds noise and can make an empty field look filled, which causes skipped fields.
- Applies to: forms, copy
- Check by eye: Compare each placeholder with its label; check that example values are clearly examples.
- Check by tool: Flag placeholders equal to, or containing, the label text, and those matching "Enter", "Type", "Please enter".
- Severity when broken: minor
- Source: Part 2, smart placeholders (the book lists useful kinds: a question, an example, a category, a guiding or encouraging sentence, mostly for search and free-text fields); confidence medium.

### MICRO-31 Placeholder text is distinguishable but readable
- Rule: Placeholder text is visibly different from entered text and still meets contrast for readability.
- Why: Too dark and it looks like a value; too light and it cannot be read.
- Applies to: forms, accessibility, colour
- Check by eye: Squint test: does the empty form look already filled, or are the placeholders invisible?
- Check by tool: Compute the contrast ratio of the ::placeholder colour against the input background; flag below 4.5:1, and flag a placeholder colour identical to the value colour.
- Severity when broken: minor
- Source: Part 2, placeholders, and Part 3, accessibility; the 4.5:1 figure is WCAG, not the author's; confidence medium.

### Buttons

### MICRO-32 A button names its outcome
- Rule: Button text says what will happen or what the user gets when it is pressed, with a specific verb (and object where needed): "Create account", "Send message", "Publish page". Submit, OK, Send, Continue and Click here fail when a specific label is possible.
- Why: The button is the moment of decision; a generic label carries no motivation and no certainty about the result.
- Applies to: copy, forms
- Check by eye: Read each button out of context and ask whether its result is clear.
- Check by tool: Collect all button and submit-input texts; flag Submit, OK, Send, Go, Click here, Continue, Yes, No, Next used on primary actions.
- Severity when broken: major
- Source: Part 2, buttons that users want to click; confidence high.

### MICRO-33 Click triggers sit beside the commit button
- Rule: Where an action carries cost or commitment (pay, start trial, subscribe, book), the short reassurance that answers the last-second doubt (free, cancel any time, no card, secure payment, you can edit this later) is placed right next to the button, and before it in reading and focus order.
- Why: The doubt arises at the button; a reassurance elsewhere on the page is not seen at that moment.
- Applies to: copy, forms, layout
- Check by eye: Look at the button's immediate surroundings on checkout, upgrade and trial screens.
- Check by tool: Check for a short text node inside the button's parent group; check that it precedes the button in DOM order.
- Severity when broken: minor
- Source: Part 2, buttons (the "click trigger" concept); placement before the button from the accessibility chapter; confidence high.

### MICRO-34 The decline option is neutral
- Rule: The secondary or opt-out choice is worded neutrally ("No thanks", "Not now"); it never makes the user state something shameful about themselves ("No, I do not want to save money").
- Why: Guilt wording is manipulation; it damages the trust the voice is built to earn.
- Applies to: copy
- Check by eye: Read the decline links on pop-ups, upsells and cancel flows.
- Check by tool: Flag secondary-action strings starting with "No," followed by "I" and a clause longer than three words.
- Severity when broken: major
- Source: Part 2, buttons; confidence medium (I recall confirmshaming discussed in the 2nd edition but could not verify the passage).

### MICRO-35 Confirmation dialogs use the action as the button
- Rule: A confirmation for a destructive or irreversible action states the consequence in plain words and labels its buttons with the actions ("Delete page", "Keep page"), not Yes and No or OK and Cancel; where the action is "cancel", the buttons avoid a second "Cancel".
- Why: Users read buttons, not dialog bodies; action labels prevent the wrong click.
- Applies to: copy, errors, flows
- Check by eye: Trigger delete, discard, unpublish and cancel-subscription and read only the buttons.
- Check by tool: In elements with role dialog or alertdialog, flag button sets equal to Yes/No or OK/Cancel, and a body that does not mention the consequence (permanently, cannot be undone, will be removed).
- Severity when broken: major
- Source: Part 3, preventing errors; Part 2, buttons; confidence medium.

### 404 pages

### MICRO-36 A 404 page explains and offers ways on
- Rule: The not-found page says in plain language that the page does not exist or has moved, does not blame the user, keeps the site navigation, and offers at least two exits (home, search, popular or related pages, contact).
- Why: The user did nothing wrong and still wants what they came for; a bare "404 Not Found" ends the visit.
- Applies to: errors, navigation
- Check by eye: Load a nonsense URL; look for a human sentence, the normal header, and exits.
- Check by tool: Request a random path; check status 404, that the body contains the site navigation, at least two internal links or a search input, and text beyond "404" and "Not found".
- Severity when broken: major
- Source: Part 2, 404 error; confidence high.

### MICRO-37 Personality on a 404 comes after the help
- Rule: A joke or illustration on the 404 page is acceptable only if the explanation and the exits are just as prominent and come first or alongside.
- Why: The 404 page is a classic place for brand voice, but a user who is lost needs the way out more than the joke.
- Applies to: errors, copy
- Check by eye: Check what dominates the page: the gag or the links.
- Check by tool: none
- Severity when broken: minor
- Source: Part 2, 404 error; confidence medium.

### Waiting time

### MICRO-38 A wait says what is happening
- Rule: Any wait long enough to notice (more than about a second) shows text stating what the system is doing ("Publishing your site", "Uploading 3 of 12"), not a bare spinner or "Loading...".
- Why: Explained waits feel shorter and assure the user that nothing is stuck.
- Applies to: feedback and state
- Check by eye: Throttle the network and watch each long operation for a specific message.
- Check by tool: During pending requests, check for a role status or progressbar element with non-generic text; flag "Loading" alone on operations that take longer than a few seconds.
- Severity when broken: minor
- Source: Part 2, loading time; the one-second figure is general response-time guidance, not the author's; confidence medium.

### MICRO-39 Long waits set expectations and say whether the user may leave
- Rule: For operations of many seconds or more, the text gives an estimate or progress, says whether the user must stay on the page or can carry on, and how they will know it is done.
- Why: Uncertainty about duration and about closing the tab is the main anxiety of a long wait.
- Applies to: feedback and state, flows
- Check by eye: Start imports, exports, builds and publishes and look for duration, "do not close" or "you can leave" and a completion notice.
- Check by tool: none
- Severity when broken: major
- Source: Part 2, loading time; confidence medium.

### Usability: knowledge gaps, concerns, preventing errors

### MICRO-40 Microcopy only where a question exists
- Rule: Helper text is present where users predictably hesitate or err, and absent where the label is self-explanatory; hints that restate the label, or a hint on every field, fail.
- Why: Every extra word taxes all users; over-explaining hides the hints that matter.
- Applies to: copy, forms
- Check by eye: For each hint ask what question it answers; delete candidates that answer none.
- Check by tool: Flag hints whose words largely overlap their label; report the ratio of fields with hints (near 100 percent suggests noise).
- Severity when broken: minor
- Source: Part 3, UX writing and usability basic principles; confidence high.

### MICRO-41 Essential help is always visible; secondary help is on demand
- Rule: Information most users need to complete the field is shown permanently beside it; information only some need sits behind an info icon or "What is this?" link that keyboard and touch users can open and reopen.
- Why: Hiding needed help causes errors; showing rare help to all causes clutter.
- Applies to: forms, layout, accessibility
- Check by eye: Check that no must-know rule is hidden in a hover tooltip, and that tooltips open on tap and focus.
- Check by tool: Check tooltip triggers are focusable buttons with an accessible name and that the tooltip content is reachable (aria-describedby or a disclosure pattern), not title attributes alone.
- Severity when broken: major
- Source: Part 3, basic principles; accessibility article (hints permanently available or in a tooltip the user can return to); confidence high.

### MICRO-42 Bridge every knowledge gap at the field
- Rule: Wherever a field uses a term of art, asks for data the user must look up (a product number, an IBAN, a DNS record, a tax ID) or expects a format, the screen defines the term, says where to find the value and shows the format.
- Why: These three gaps (meaning, source, format) are the standard reasons a user stops and calls support; Capital One's assistive form copy is the author's cited case for the size of the effect.
- Applies to: forms, copy
- Check by eye: Walk the form as a newcomer and mark every place you would need to leave the page to answer.
- Check by tool: Flag inputs with a pattern, inputmode or maxlength attribute and no associated hint text.
- Severity when broken: major
- Source: Part 3, identifying and bridging knowledge gaps; Content Wrangler article; confidence high.

### MICRO-43 Answer the standard concerns where they arise
- Rule: The product states, at the relevant field or button: why a personal detail is needed, that an email address will not be spammed or shared, that payment is secure, whether and when a trial will charge, and how to cancel or undo.
- Why: Unanswered suspicion is a silent abandonment cause; the list of concerns is short and predictable.
- Applies to: forms, copy, flows
- Check by eye: On sign-up, checkout, trial and profile forms, tick off each concern against a visible answer near its trigger.
- Check by tool: none
- Severity when broken: major
- Source: Part 3, alleviating concerns and suspicions; confidence high.

### MICRO-44 Constraints are stated before input, not discovered by error
- Rule: Required or optional status, character limits (with a counter), accepted file types and sizes, allowed characters and date or number formats are visible before the user acts.
- Why: An error that an instruction would have prevented is the product's error.
- Applies to: forms, errors
- Check by eye: Look for fields whose rule can only be learned by failing: uploads without a size note, limited text areas without a counter, unmarked required fields.
- Check by tool: Flag inputs with required, maxlength, minlength, accept, min, max or pattern attributes whose constraint is not echoed in the label or hint text; check file inputs for a visible type and size note.
- Severity when broken: major
- Source: Part 3, preventing errors and other setbacks; confidence high.

### MICRO-45 Mark the minority of fields, consistently
- Rule: A form marks required versus optional in one consistent way, labels optional fields with the word "optional" rather than relying on an unexplained asterisk, and explains any symbol it uses.
- Why: Users should not have to decode a convention or submit to find out.
- Applies to: forms
- Check by eye: Look for a lone asterisk with no legend, or a mix of asterisks and "(optional)".
- Check by tool: Compare the required attribute or aria-required on each input with the label text; flag asterisks with no legend text in the form.
- Severity when broken: minor
- Source: Part 3, the complete checklist for forms; confidence medium.

### MICRO-46 Warn before the irreversible, and prefer undo
- Rule: An action that destroys data, sends something to other people, charges money or cannot be undone states its consequence before the commit; where possible the product offers undo instead of a warning.
- Why: Preventing a setback is cheaper than apologising for it.
- Applies to: flows, errors, feedback and state
- Check by eye: Try delete, bulk actions, send, publish and plan changes; look for a consequence statement or an undo.
- Check by tool: Click destructive controls (text matching delete, remove, discard, reset) and check that either a dialog opens or an undo control appears afterwards.
- Severity when broken: blocker
- Source: Part 3, preventing errors and other setbacks; confidence medium.

### Accessibility of microcopy

### MICRO-47 Help comes before the control it helps
- Rule: In reading and focus order the sequence is label, then hint, then field; no instruction, condition or reassurance appears only after the field or below the submit button.
- Why: Screen reader and keyboard users meet elements one at a time in order; text after the button is heard after the decision.
- Applies to: accessibility, forms, layout
- Check by eye: Look for fine print, format rules or terms placed under the primary button or under the field.
- Check by tool: For each input, compare DOM order of label, description and input; check hints are linked with aria-describedby; flag text nodes following the submit button inside the form.
- Severity when broken: major
- Source: Part 3, microcopy and accessibility; Binheim and Yifrah, "7 guidelines for writing accessible microcopy"; confidence high.

### MICRO-48 Every string makes sense on its own
- Rule: Link and button text describes its target or action without the surrounding sentence; "Click here", "Read more", "Learn more" and bare URLs fail unless an accessible name completes them.
- Why: Assistive technology lists links and buttons out of context.
- Applies to: accessibility, copy, navigation
- Check by eye: Read only the links and buttons on the page as a list.
- Check by tool: Collect accessible names of all links and buttons; flag generic names, duplicates with different targets and names that are raw URLs.
- Severity when broken: major
- Source: Part 3, microcopy and accessibility; confidence high.

### MICRO-49 Microcopy is live text, and icons have names
- Rule: No instruction, label or message exists only as text inside an image; icon-only buttons and meaningful icons carry an accessible name that says what they do.
- Why: Text in an image and unnamed icons are silent to a screen reader and do not translate or scale.
- Applies to: accessibility
- Check by eye: Look for banners, badges and buttons whose words are part of a picture, and for icon buttons without tooltips.
- Check by tool: Flag img elements without alt, buttons and links with an empty accessible name, and svg icons in interactive elements lacking aria-label or visually hidden text.
- Severity when broken: major
- Source: Part 3, microcopy and accessibility; confidence high.

### MICRO-50 Errors and status changes are announced
- Rule: An error or success message that appears without a page load is exposed to assistive technology (a live region or moved focus) and is tied to its field; it is never conveyed by colour or an icon alone.
- Why: A message nobody hears has not been delivered.
- Applies to: accessibility, errors, feedback and state
- Check by eye: Check each error has text, not just a red border.
- Check by tool: Check dynamic messages render in elements with role alert or status or aria-live, that invalid fields set aria-invalid, and that an error state changes more than border colour.
- Severity when broken: major
- Source: Part 3, microcopy and accessibility; confidence medium (the principle is in the chapter; the ARIA specifics are the reviewer's).

### MICRO-51 Instructions do not depend on sight
- Rule: Copy does not refer to things only by position, colour or shape ("the green button on the right", "see below"); it names the control.
- Why: Position and colour are meaningless in a linear, non-visual reading and change with layout and locale.
- Applies to: accessibility, copy
- Check by eye: Scan instructions for directional and colour references.
- Check by tool: Regex UI strings for left, right, above, below, the red, the green, the blue used as references to controls.
- Severity when broken: minor
- Source: Part 3, microcopy and accessibility; confidence medium.

### Complex systems

### MICRO-52 In a working tool, clarity and speed outrank personality
- Rule: In dashboards, editors and professional tools used daily, labels and messages are short, literal and neutral; marketing language, jokes and long friendly sentences are absent from recurring UI.
- Why: The user is at work and meets each string hundreds of times; the voice shows in respect and helpfulness, not in wit.
- Applies to: copy
- Check by eye: Look at the strings a daily user sees most (toolbars, save toasts, table headers) for chattiness.
- Check by tool: Measure word counts of menu items, column headers and toasts; flag menu items over three or four words and toasts with exclamation marks.
- Severity when broken: minor
- Source: Part 3, UX writing for complex systems; confidence medium.

### MICRO-53 One term per concept, everywhere
- Rule: Each object and action has exactly one name across menus, buttons, headings, messages, help and emails (not page, document and entry for the same thing; not delete, remove and trash for the same action), ideally held in a glossary.
- Why: In a complex system a second word implies a second thing; inconsistency forces the user to test what each means.
- Applies to: copy, navigation
- Check by eye: Follow one object through list, detail, dialog and message and note every name it is given.
- Check by tool: Build a term frequency list from all UI strings and flag synonym clusters (delete, remove, trash, discard; edit, modify, change, update; site, website, project).
- Severity when broken: major
- Source: Part 3, UX writing for complex systems; confidence medium.

### MICRO-54 The button, the title and the message match
- Rule: The words on a trigger reappear in the heading of the screen or dialog it opens and in the resulting confirmation ("Publish" opens "Publish page" and ends in "Page published").
- Why: Matching words confirm to the user that they are where they meant to go and that the thing they asked for happened.
- Applies to: copy, navigation, feedback and state
- Check by eye: Click each main action and compare trigger, title and success text.
- Check by tool: For each button that opens a dialog, compare the button's accessible name with the dialog's heading and flag pairs with no shared content word.
- Severity when broken: minor
- Source: Part 3, complex systems and basic usability principles; confidence medium.

### MICRO-55 Explain settings by their effect
- Rule: A setting, toggle or advanced option whose effect is not obvious from its label carries a short description of what changes when it is on, written as an outcome rather than a restatement of the label.
- Why: Expert tools are full of options users are afraid to touch; describing the effect removes the fear.
- Applies to: copy, forms
- Check by eye: On settings screens, look for toggles with a bare noun label ("Indexing", "Strict mode") and no description.
- Check by tool: Flag switches and checkboxes in settings routes with no aria-describedby and a label of one or two words.
- Severity when broken: minor
- Source: Part 3, complex systems and knowledge gaps; confidence medium.

## Review questions

1. Could a service representative say every string on this screen aloud to a customer without sounding like a machine?
2. Does this screen sound like the same company as the last one, and does its tone fit what the user is feeling here?
3. What does the user get from doing this, and do the words say so before asking them to act?
4. What is the user most likely worried about at this button (cost, commitment, spam, privacy, irreversibility), and is the answer within eyeshot of the button?
5. Which words here would a newcomer have to ask about, and are they explained in place?
6. Does the user know the format, the limits and where to find the value before typing, or only after failing?
7. For each possible error: does the message say what went wrong, without blame, and how to continue?
8. If the product itself failed, does the message say so, and say whether the user's work is safe?
9. After the action completes, how does the user know it worked and what happens next?
10. What does this view show when it has no content, when a search finds nothing, and when everything is done; does each say why and offer a next step?
11. Does every field keep a visible label once it is filled, and is anything important hidden in a placeholder?
12. Does each button say what will happen, and do the dialog buttons name their actions?
13. What does the user see while waiting, and do they know how long and whether they can leave?
14. Where does the user land on a wrong URL, and how many ways out are there?
15. Read in DOM order by a screen reader, does the help arrive before the field and the conditions before the button?
16. Does every link, button and icon make sense when read alone?
17. Is each concept called by one name on every screen?
18. Is there text here that answers no question and could go?
19. Is any joke still acceptable on the hundredth reading, and is it kept away from errors and losses?
20. Is the decline option worded without guilt?

## Anti-patterns

- Robot voice: "Authentication failed", "Operation completed successfully", "Invalid input".
- Generic error: one catch-all message for every failure of a field or action.
- Blaming error: "You entered a wrong value".
- Dead end: an error, empty state, 404 or success screen with no next step.
- Bare 404: status text with no explanation, navigation or links.
- Blank slate: an empty list showing nothing or "No data".
- Label-in-placeholder: the field's name disappears on first keystroke.
- Rule-in-placeholder: format or constraints vanish while typing.
- Echo placeholder: placeholder repeats the label or says "Enter your ...".
- Submit button: a generic verb where a specific outcome could be named.
- Yes/No dialog: confirmation buttons that require reading the body; "Cancel / Cancel" on a cancel action.
- Hidden rule: password or format requirements revealed only by an error.
- Unexplained ask: phone number, birth date or permission requested with no reason.
- Company-centred motivation: "Help us improve", "Subscribe to our newsletter".
- Fine print after the button: conditions or reassurance placed below the commit control.
- Click here: links and buttons meaningless out of context.
- Text in an image: instructions or labels a screen reader cannot read.
- Forced cool: jokes in errors, cute loaders shown daily, cleverness that hides the message.
- Confirmshaming: an opt-out that makes the user insult themselves.
- Synonym drift: several names for one object or action across the product.
- Internal language: code names, enum values and developer terms in the interface.
- Silent success: an action completes with no confirmation.
- Bare spinner: a long wait with no statement of what is happening or how long.

## Dated or contested

- Telling the user which login detail is wrong. The book leans towards the helpful, specific message. Current security practice (OWASP) prefers a generic "email or password is incorrect" to avoid account enumeration. Do instead: keep the message generic on login and reset, but stay kind and put the reset link in it.
- Social login reassurance ("we will never post to Facebook"). Written for the era of Facebook login. Still valid where social sign-in exists, but the concern today is more about data shared than posting; state which data is read.
- Placeholders as a creative space. The book treats well-written placeholders as an opportunity (questions, examples, encouragement). Usability research (NN/g, Baymard) and WCAG practice are stricter: placeholders hurt recall, contrast and screen-reader reliability. Do instead: default to no placeholder; allow one only as an example on search and free-text fields, always with a visible label and persistent hint.
- First-person and clever button labels ("Start my free trial", "Yes, I want in"). The conversion evidence comes from individual A/B tests and does not generalise; design systems now favour plain verb plus object. Do instead: specific, plain, consistent labels; test anything more persuasive.
- Compliments and delight ("You look great today"). The book notes that flattery works even when insincere. In a tool used daily this wears thin and translates poorly. Do instead: reserve warmth for real milestones.
- Humour on 404 and loading screens. Presented as a prime spot for personality; many products now keep these plain because jokes localise badly and age fast. Do instead: help first, and drop the joke if the product ships in several languages.
- "No spam" promises and consent wording. The book's reassurance lines predate widespread enforcement of GDPR and similar laws; a friendly line does not replace explicit consent, a privacy link and an unchecked opt-in. Do both.
- Accessibility specifics. The chapter gives writing-side guidance (order, standalone text, alt text). It does not replace WCAG 2.2 for names, roles, live regions, contrast and target size; use it together with a WCAG check.
- Conversational length. "Write as you speak" can lengthen strings. Later UX-writing practice (Podmajersky, Metts and Welfle) adds an explicit concision pass after the conversational draft; apply both.
- Language quality. The author insists microcopy be written by a native speaker of the target language. For a multilingual product this means each locale is written or reviewed natively, not machine-translated from the source strings; idioms, humour and gendered forms do not carry over.
