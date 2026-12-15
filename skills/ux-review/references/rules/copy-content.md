# Interface copy and content rules

This file covers the words of an interface: vocabulary, voice and tone, titles, buttons, links, labels, descriptions, hints, confirmations, notifications, message wording, trust text and how text is shaped for scanning and translation. The mental model is a conversation with a smart, busy person who scans instead of reading: every string must use their words, say one thing once, and tell them what will happen before they act. In tool mode most checks run over the page's text inventory (every visible string with its role, accessible name, component and rendered box); in chat mode the reviewer reads the strings out of context and aloud. An id of the form `COPY-src-nn` cites the source rule set from Strategic Writing for UX, while `COPY-nn` is a rule of this file.

Thresholds marked "(reviewer threshold)" are working limits set by the source researchers or by this file, not figures from the cited authors.

## Vocabulary and terms

### COPY-01 Use the words the audience uses
- Rule: Navigation, buttons, headings, labels and messages use the everyday term the target users use for the thing, not an internal, branded, coined, legal or developer term. An acronym is spelled out at first use.
- Why: A house-specific word makes the user stop to translate it, and a user scanning for their own word does not recognise the feature under another name.
- By eye: Read every label as a first-time customer and list each word they would have to ask about (code names, "entity", "instance", "record", "payload", "slug", coined feature names). For each task, write the word a newcomer would look for and check that it, or an obvious synonym, is visible on the path. Without user research, tag each finding as inferred.
- By tool: `jargon-list-match`: tokenise all visible text and accessible names and match against a supplied list of internal terms (product glossary, codebase type and table names, feature code names); pass is zero matches in navigation, buttons, headings and messages. `acronym-unexpanded`: all-caps tokens of two to six letters with no expansion in the same view at first occurrence; pass is zero outside an allowlist (PDF, URL, FAQ, units, the user's own data). False positives: professional audiences who use the term themselves, user-entered content, brand names the audience knows.
- Severity: major
- Sources: HALL-29, KRUG-02, ROCKET-46, NNG-09, MIND-23, MICRO-04, COPY-src-43, LAWS-04, NORMAN-09, COPY-src-06
- Notes: A term of art is correct when the audience is the profession that uses it (COPY-src-43). ROCKET-46's attribution to its book is medium confidence; the rule rests on the other sources.

### COPY-02 Keep identifiers and raw system values out of visible text
- Rule: No visible string shows a UUID or record id as a primary label, a snake_case or camelCase token, a raw enum or status code, an HTTP status code without a plain explanation, a stack trace, `null`, `undefined`, `NaN`, object notation or an unformatted machine timestamp.
- Why: These expose the implementation model; the user has to learn the system's storage and states to read the screen.
- By eye: Look at status chips, table cells, error messages and empty or loading values for anything that looks copied from a database or a log.
- By tool: `leaked-internals`: regex over rendered text nodes and accessible names for UUIDs, `[a-z]+_[a-z_]+`, `[a-z]+[A-Z][a-zA-Z]+`, `[A-Z]+_[A-Z_]+`, three-digit HTTP codes beside "error" or "status", "at <function> (<file>:<line>)" traces, the literals `null`, `undefined`, `NaN`, `[object`, and ISO 8601 timestamps; pass is zero matches. False positives: code samples and developer tools, file names, URLs, email addresses, user-entered content, product names written in camel case.
- Severity: major
- Sources: COOPER-02, MIND-23, NNG-09, LAWS-04, MICRO-04, COPY-src-26

### COPY-03 One term per concept, one concept per term
- Rule: Each object and each action has exactly one name across navigation, headings, buttons, confirmations, messages, help and emails, and no word is used for two different things. A reviewer can state the product's objects and their relations in two sentences and find no screen that contradicts it.
- Why: A second word makes users assume a second thing, and a shared word merges two things; either way they must test what each means.
- By eye: Follow one object through list, detail, dialog and message and note every name it gets ("site", "website", "project"; "page", "document", "entry"). Do the same for the core verbs ("delete", "remove", "trash"). Check the button's verb against the confirmation that follows it.
- By tool: `term-synonym-clusters`: build a term frequency table from all visible strings (or the i18n dictionary) and report every known synonym set with two or more members present: delete/remove/trash/discard/archive, edit/modify/change/update, sign in/log in, save/apply/update, settings/preferences/options, plus each domain noun set supplied; also report one label attached to controls with different targets or handlers. Pass is one member per set. False positives: members that map to really different behaviours (archive keeps, delete destroys), which the reviewer confirms by exercising each.
- Severity: major
- Sources: MIND-43, COPY-src-06, MICRO-53, NORMAN-09, NORMAN-07
- Notes: NORMAN-07 rates an incoherent object model a blocker when screens imply conflicting models (a "Save" that sometimes publishes); raise the severity when the naming conflict hides a behaviour difference. NORMAN-09 and MICRO-53 are medium confidence; MIND-43 and COPY-src-06 are high.

### COPY-04 Name things by the task, not the implementation
- Rule: Concepts, options and choices are worded as what the user is trying to do or decide, never as how the system stores or processes it.
- Why: A task-worded choice maps onto a goal the user already has; an implementation word must be translated on every use.
- By eye: Look for choices such as local or remote, sync, cache, instance or schema where the user's real question is who can see this, is it live, or will I lose it. Look for options ordered or named after back-end operations.
- By tool: none
- Severity: major
- Sources: MIND-44, COOPER-02, LAWS-04

### COPY-05 Text built from data reads correctly for every value
- Rule: Strings assembled from counts, dates, names and statuses are grammatical for zero, one and many, for short and long values, and for every state the value can take.
- Why: A label is read together with its value; "1 items" or an unfilled placeholder reads as a broken product.
- By eye: Find counters, "last updated" lines and status text; try an empty list, a single item and a very long name.
- By tool: `dynamic-text-defects`: regex over rendered text for `\b1 [a-z]+s\b` (excluding words that end in s in the singular), "(s)", unfilled placeholders (`{name}`, `{{`, `%s`, `%d`), and a label ending in a colon followed by an empty value; pass is zero. Run `leaked-internals` on the same nodes. False positives: units that are legitimately plural after 1 in some phrasing ("1 of 3 pages").
- Severity: major
- Sources: COPY-src-26
- Notes: The principle is the source author's; the pluralisation patterns are the source researcher's examples.

### COPY-06 Write copy that survives translation
- Rule: Strings avoid idioms, culture-bound jokes and wordplay, use simple tenses and one clause where possible, and their containers leave room for longer translations instead of fitting the English text exactly.
- Why: Idioms fail in translation and for non-native readers, and simple structures are cheaper to translate.
- By eye: Look for sayings ("hit the ground running"), puns in titles and buttons, and buttons or tabs with no spare width. Where a second locale exists, switch to it and look for clipped or wrapped labels.
- By tool: `idiom-list-match`: match visible strings against a common-idiom list; pass is zero. `text-clipped`: for buttons, tabs, labels and table headers, flag `scrollWidth > clientWidth` with `overflow` hidden or `text-overflow: ellipsis`, and element height above one line height where a single line is intended; run it in each available locale. False positives: deliberate truncation of user data with a full-value tooltip.
- Severity: minor
- Sources: COPY-src-43, COPY-src-08, COPY-src-20

## Buttons, links and titles

### COPY-07 Buttons name the specific action, verb first
- Rule: A button or command names what will happen or what the user gets, with a specific verb and its object where needed ("Create account", "Publish page", "Pay"). "OK", "Submit", "Yes", "No", "Done", "Go" and "Send" alone fail when a specific verb exists.
- Why: The button is the moment of decision; users scan for the word that matches their intent and a generic label gives no certainty about the result.
- By eye: Read each button on its own, away from the screen: is the result clear? Dialog pairs such as "Yes/No" or "OK/Cancel" under a question fail.
- By tool: `generic-label-stoplist`: collect accessible names of `button`, `[role=button]`, `input[type=submit]` and `a`; flag a case-insensitive exact match with: OK, Okay, Submit, Yes, No, Done, Go, Send, Confirm, Continue, Next, Click here, Here, More, Read more, Learn more. Pass is zero matches on primary actions. False positives: "Next" and "Continue" inside a multi-step flow (see Notes), "OK" on a pure acknowledgement with no alternative.
- Severity: major
- Sources: COPY-src-16, MICRO-32, FORMS-30, COOPER-47, NNG-36
- Notes: Sources disagree on "Continue" and "Next". COPY-src-16 and MICRO-32 list them as generic; FORMS-30 prescribes "Continue" for the intermediate steps of a linear flow, with the final step naming the commitment. Default: accept "Continue" or "Next" on intermediate steps of a stepped flow, fail them on a final or single step. FORMS-30 and COOPER-47 rate the fault minor, COPY-src-16 and MICRO-32 major; use major for primary actions.

### COPY-08 Link labels stand alone and keep their promise
- Rule: A link read out of context tells the user what they will get, repeated generic labels ("Learn more", "Read more", "Click here", "More", "Get started") do not appear several times on one page, and the destination delivers exactly what the label promised.
- Why: Users judge where to go from the label alone; a vague label gives nothing to judge and a broken promise lowers trust in every later link.
- By eye: Read only the links and buttons on the page; predict each destination, then follow it. A "Book now" that opens a contact form fails.
- By tool: `generic-label-stoplist` on link text. `duplicate-label-different-target`: group links and buttons on one page by normalised accessible name and flag any name that points to two or more different URLs or handlers; pass is zero. False positives: repeated row actions ("Edit") whose accessible name includes the row's object, and a generic link whose accessible name is extended with `aria-label` or `aria-labelledby`.
- Severity: major
- Sources: NNG-36, COPY-src-16

### COPY-09 Paired actions have clearly different, predictable results
- Rule: Before clicking, the user can tell what each action does and whether it can be undone: the label separates "Save" from "Save and publish" and "Remove from page" from "Delete permanently", and no dialog offers a "Cancel" button when the action being confirmed is itself a cancellation.
- Why: A user who cannot tell two buttons apart picks one by guess, and on a destructive or paid action the guess is costly.
- By eye: Look for "Cancel" beside "Discard" beside "Close"; a cancel-subscription dialog whose buttons are "Cancel" and "OK"; two buttons with the same name on one screen that do different things.
- By tool: `dialog-verb-collision`: in each `[role=dialog]` or `[role=alertdialog]`, flag a dismiss button whose name shares its verb stem with the dialog heading or the confirming button (cancel/cancel). `duplicate-label-different-target` on the buttons of one screen. Pass is zero for both.
- Severity: blocker for destructive or paid actions, otherwise major
- Sources: COPY-src-18, MICRO-35

### COPY-10 Trigger, title and primary button share the same words
- Rule: The words on a trigger reappear in the heading of the screen or dialog it opens, and on a single-task screen the primary button repeats the title's verb and object ("Add member" opens "Add member" with the button "Add member", not "Invite people" and "Send").
- Why: Matching words confirm the user arrived where they meant to go and that the button completes that intent.
- By eye: Click each main action and compare the trigger, the title and the primary button.
- By tool: `trigger-title-button-match`: for each control that opens a dialog or single-task page, compare the content-word stems of the trigger's accessible name, the dialog heading (`aria-labelledby` target or first heading) and the primary button name; flag when any pair shares no verb or no noun. False positives: triggers that are icons with a different but equivalent accessible name, multi-purpose screens such as "Settings".
- Severity: major
- Sources: COPY-src-15, MICRO-54
- Notes: COPY-src-15 (high confidence) rates this major, MICRO-54 (medium) minor; use major when the mismatch changes the apparent action, minor when the words are near synonyms.

### COPY-11 Titles name the task or the object
- Rule: A title is the content's own name, a verb-first phrase for the one thing to do on a single-task screen ("Create an account"), or a noun for a screen where several things can be done ("Settings"); the brand name is a title only at the top level. A dialog title names its function or its object, never "Confirm", "Warning", "Are you sure?", "Error", "Success" or "Info".
- Why: The title tells the user which room they are in and sets the expectation of what the screen is for.
- By eye: Look for untitled or generically titled dialogs, a wizard step titled with the product name, a single-task screen under a vague noun and a multi-purpose screen under a single-task title.
- By tool: `generic-dialog-title`: for each `[role=dialog]` or `[role=alertdialog]`, resolve the accessible name; flag an empty name or an exact match with Confirm, Confirmation, Warning, Alert, Are you sure?, Error, Success, Info, Notice. Pass is zero.
- Severity: minor; major for destructive confirmations
- Sources: COPY-src-14, COOPER-47
- Notes: The four title kinds are medium confidence in COPY-src-14.

### COPY-12 Keep button labels to three words or fewer
- Rule: A button label is one or two words where that is unambiguous and never more than three unless the object is needed to tell two actions apart; it does not wrap or truncate.
- Why: Buttons are recognised at a glance, and a sentence-like button is read slowly or cut off.
- By eye: Look for buttons that wrap to two lines, end in an ellipsis or read as a sentence.
- By tool: `button-word-count`: word count of each button's accessible name; flag above 3. `text-clipped` on buttons. False positives: buttons that include a necessary object name ("Delete 3 selected pages").
- Severity: minor
- Sources: COPY-src-17, NNG-36, MICRO-32
- Notes: COPY-src-17's three-word limit is medium confidence (recalled by the source researcher). NNG-36 pulls the other way and flags link labels under two meaningful words as too thin. Default: verb plus object in two or three words; a single verb only when the object is evident from the title beside it (see COPY-10).

### COPY-13 Passive labels are short noun or adjective phrases, never verbs
- Rule: Text that names a value, section, status or field is a noun or adjective phrase of one to three words, not a sentence, and a status never uses the action's verb form ("Published", not "Publish").
- Why: A verb label looks like a button and invites dead clicks, and a state confused with an action misreports the object.
- By eye: Read status chips and badges: does each say what the thing is now, or what could be done to it? Look for labels with trailing explanations.
- By tool: `status-label-form`: for non-interactive elements rendered as badges, chips or key-value labels (no button or link role, no click handler), flag text over 4 words and text that exactly matches the accessible name of a button on the same screen. False positives: words that are both state and action in English ("Open", "Draft" is not).
- Severity: minor; major when state and action are confused
- Sources: COPY-src-25
- Notes: Medium confidence in the source.

### COPY-14 Use sentence case consistently, and no all caps
- Rule: Labels, legends, hints, messages, headings and buttons use sentence case ("Email address") with the same capitalisation style across the product, and no running text is set in capitals.
- Why: Sentence case reads faster and lets proper nouns stand out; mixed styles make users wonder whether two things differ.
- By eye: Look for Title Case Labels, UPPERCASE labels and mixed styles on one screen or between screens.
- By tool: `capitalisation-style`: classify each button, label and heading string as sentence case, title case (more than one capitalised non-initial word that is not in a proper-noun allowlist) or upper case; pass is one style for at least 95 per cent of strings per element type (reviewer threshold). `all-caps-text`: flag text nodes of two or more words that are upper case in the source or have computed `text-transform: uppercase`. False positives: proper nouns, product names, acronyms, short overline labels set in small capitals by design.
- Severity: minor
- Sources: FORMS-05, MICRO-01, COOPER-03

### COPY-15 A field label names the task in its context
- Rule: A label says what to do here, not only the data type: "Choose password" on sign-up against "Password" on sign-in, "Search products" when search covers only products.
- Why: Identical labels on different tasks let users mistake one form for another, and a generic label hides the scope of the field.
- By eye: Compare sign-up with sign-in, and check each search box label against what it really searches.
- By tool: none
- Severity: minor
- Sources: FORMS-06

### COPY-16 Parallel items share one grammatical form
- Rule: The items of one menu, tab set, option list or button group all take the same form (all nouns, or all verb phrases), not a mix such as "Profile", "Manage billing", "Notifications".
- Why: A parallel set is scanned as a set; a change of form reads as a change of kind.
- By eye: Read each menu and list of options top to bottom and listen for the odd one out.
- By tool: `sibling-form-mismatch`: for the children of each `nav`, `[role=menu]`, `[role=tablist]`, `ul` of links and `select`, tag the first word's part of speech and flag sets where the minority form is at least one item and under half of the set. False positives: English words that are both noun and verb ("Share", "Export"), and menus that deliberately mix destinations with one action set apart.
- Severity: minor
- Sources: COPY-src-08

## Confirmations, notifications and messages

### COPY-17 A confirmation names the action, the object and the consequence
- Rule: A warranted confirmation states what will be done, to which named thing, and what follows from it, and its buttons are the action and its alternative ("Delete page", "Cancel" or "Keep page"), not "Yes/No" or "OK/Cancel".
- Why: People read the buttons and not the body, and they attend to the action more than to the object; the check only works if both are salient.
- By eye: Trigger delete, discard, unpublish and cancel-subscription. Read only the buttons, then read the dialog without the screen behind it: do you know exactly what is affected and whether it can be undone?
- By tool: `generic-label-stoplist` scoped to dialog buttons (sets equal to Yes/No, OK/Cancel or Confirm/Cancel fail). `confirm-missing-object-or-consequence`: in `[role=alertdialog]` and dialogs opened by destructive controls, flag text that contains none of the object's name as shown on the originating screen, and text with no consequence phrase (permanently, cannot be undone, will be removed, will lose, will stop). False positives: bulk actions that state a count instead of a name.
- Severity: major
- Sources: NORMAN-39, MICRO-35, COPY-src-14, COOPER-47
- Notes: NORMAN-39 accepts "Cancel" as the opposite button; MICRO-35 prefers naming the alternative ("Keep page"). Default: "Cancel" is acceptable, and a named alternative is required when the action is itself a cancellation or when "Cancel" could be read as the action (COPY-09). MICRO-35 is medium confidence.

### COPY-18 Progress and success text reuse the button's verb
- Rule: The waiting text and the success message repeat the verb and noun of the control that started them: "Publish", then "Publishing...", then "Page published".
- Why: The three strings are one exchange; a new word ("Save" followed by "Your changes have been applied") makes the user wonder whether something else happened.
- By eye: Click each main action and compare the button, the in-progress text and the result text.
- By tool: `action-status-stem-match`: after clicking a button, capture text that appears in `[role=status]`, `[aria-live]` regions, toasts and the button's own changed label; flag when no content-word stem is shared with the clicked button's name. False positives: results that correctly report a different outcome (a validation failure, a queued state).
- Severity: minor
- Sources: COPY-src-34, MICRO-54
- Notes: Both sources are medium confidence.

### COPY-19 Messages never blame or alarm the user
- Rule: No error, validation message, empty state or warning accuses the user or shouts: "invalid", "illegal", "forbidden", "bad", "wrong", "failed to", "you must" and "you cannot" aimed at the user fail, as do exclamation marks and capitals in such messages.
- Why: People who are repeatedly told they are wrong come to dislike the product; not feeling stupid is a near-universal goal.
- By eye: Read every error, empty state and validation message aloud as if a colleague had said it. Is it accusatory, cryptic or alarmed?
- By tool: `blame-words`: match visible text in `[role=alert]`, `[aria-invalid]` descriptions, error and empty-state components against: invalid, illegal, forbidden, bad, wrong, failed to, you must, you cannot, you didn't, you forgot; pass is zero. `exclamation-count` and `all-caps-text` on the same nodes. False positives: "invalid" inside a quoted server term, and required legal wording.
- Severity: major
- Sources: COOPER-03, MICRO-05

### COPY-20 A failure message gives the cause and the next step
- Rule: A message about something that went wrong says, in plain words, what happened, why where it is known, and what the user can do next; it never leaves the user to diagnose a bare symptom.
- Why: Working out why something failed is slow, off-task problem solving that the system can do faster.
- By eye: For each error, ask: do I know what to do now? Messages that only name a symptom ("Upload failed", "Something went wrong") with no cause, remedy or action fail.
- By tool: `error-without-action`: for each `[role=alert]`, inline field error and error component, flag text with no link or button inside or adjacent and no imperative verb from a remedy list (try, check, enter, choose, use, contact, reload, sign in); also flag text under four words. False positives: errors whose remedy is the adjacent field itself with a specific message ("Enter a date after 1 May").
- Severity: major
- Sources: MIND-40, COOPER-03

### COPY-21 One request per message
- Rule: A dialog, banner, notification, email or empty state asks for one thing, with a single primary action; competing requests are split or ranked.
- Why: Several simultaneous requests exceed attention; users act on one and forget the rest.
- By eye: Count the things each message asks the user to do and the equal-weight buttons it offers.
- By tool: `primary-button-count`: count buttons with the primary style (the design system's primary class, or the filled style of the page's most prominent button) per dialog, banner, toast and empty-state container; pass is at most one.
- Severity: minor
- Sources: MIND-30
- Notes: Medium confidence in the source.

### COPY-22 A notification earns its interruption and leads with what to do
- Rule: Anything that interrupts or pulls the user back (push, email subject, in-app banner, toast) concerns something they care about now, shows its point in the first few words, and names or links the first step ("Update your card to keep your plan"). A pure announcement dressed as a notification fails.
- Why: A notification is often read only as a truncated title, at a moment chosen by the product and not by the user.
- By eye: Read only the first five words of each notification: is it clear what it is about and what to do? Follow it: does it land on the place to do it?
- By tool: `notification-title-length`: for toast, banner and notification-list components and notification templates, flag titles over 40 characters (reviewer threshold). `notification-no-action`: flag those with no link or button and no imperative first word. False positives: pure success toasts that confirm the user's own action, which need no further action.
- Severity: major
- Sources: COPY-src-35
- Notes: High confidence for the purpose, medium for the verb-first structure.

### COPY-23 A notification makes sense away from its screen
- Rule: A notification names its object and situation fully enough to be understood on a lock screen, in an inbox or in a list of old notifications.
- Why: Notifications are read out of context and often much later.
- By eye: Read each one cold: "Your export is ready" (which export?), "Action required", "Something needs your attention".
- By tool: `notification-generic`: flag notification strings that exactly match a stoplist (Action required, Update available, Reminder, New message, Something needs your attention) or that contain no proper noun, quoted name or number identifying the object. False positives: products with a single possible object.
- Severity: minor
- Sources: COPY-src-36
- Notes: Medium confidence in the source.

## Voice and tone

### COPY-24 The product speaks in one voice
- Rule: Across a flow, and between marketing, onboarding, settings, errors, billing and emails, the text keeps the same formality, the same way of addressing the user and the same name for itself. No screen jumps from plain to jokey, from warm to legalistic, or from "you" to "the user".
- Why: A consistent voice is how people recognise and trust the product; a shift reads as several products stitched together, or as carelessness.
- By eye: Read all titles and buttons of a flow in sequence, then compare them with settings, errors, billing and system dialogs, which are the usual outliers.
- By tool: `address-form-mix`: over all strings, flag more than one form of address for the user (you, the user, users, customers) and more than one for the product (we, the system, the company name). `voice-metrics-outlier`: per screen, compute the share of second-person pronouns, exclamation marks per 100 words, contraction rate and mean sentence length; flag screens beyond two standard deviations from the product mean (reviewer threshold). False positives: legal pages, and screens with very little text.
- Severity: minor; major when the outlier is an error, payment or security screen
- Sources: COPY-src-04, MICRO-01
- Notes: MICRO-01 rates this major outright, COPY-src-04 minor with the escalation used here.

### COPY-25 Tone follows the user's situation
- Rule: Errors, destructive confirmations, payment, security and data-loss messages are plain and calm, with no jokes, mascots, interjections or exclamation marks; warmer wording appears only at success and low-stakes moments.
- Why: The voice stays constant but the tone must answer the user's state; cheerfulness at a failure reads as mockery.
- By eye: Read each error, destructive confirmation and payment message and ask whether anything in it is playing.
- By tool: `playful-in-serious`: in error, delete, billing and security components (alerts, alertdialogs, checkout and account-security routes), flag exclamation marks and the interjections oops, whoops, uh-oh, yay, hooray, oh no, yikes; pass is zero. False positives: none of note.
- Severity: major
- Sources: MICRO-02, MICRO-03

### COPY-26 Strings pass the say-it-aloud test
- Rule: Each string is something a helpful person could say to the user face to face: everyday words in place of formal ones (buy, need, start; not purchase, require, commence), contractions where the language allows, and no machine phrasing ("Operation completed successfully", "Please be advised").
- Why: Users apply social norms to interface text; formal or machine phrasing feels cold and is read more slowly.
- By eye: Read strings aloud. Mark any you would not say to a customer across a counter.
- By tool: `formal-word-list`: match UI strings against: please be advised, in order to, utilize, prior to, successfully, operation, request has been, kindly, commence, purchase, terminate, authentication failed, select desired; report as candidates. False positives: "purchase" as the product's own noun, regulated wording.
- Severity: minor
- Sources: MICRO-05, MICRO-07, COPY-src-43

### COPY-27 Address the user directly, in simple active sentences
- Rule: Sentences speak to "you", name who does what, use the imperative for instructions and simple tenses, and carry one idea each; passive, impersonal and stacked-clause constructions are rewritten.
- Why: Direct active sentences make the required action unambiguous and are faster to scan, easier for low-proficiency readers and cheaper to translate.
- By eye: Scan for "the user", "customers", "one must" and sentences with no actor ("The form was not submitted", "Your file has been uploaded by the system").
- By tool: `passive-candidates`: regex in UI strings for "the user", "users must", "has been", "have been", "was not", "must be", "will be able to", "was .* by"; report as candidates. `sentence-length`: flag UI sentences over 20 words and strings with more than one comma-separated clause. False positives: correct passives where the actor is unknown or irrelevant ("Last edited 2 hours ago").
- Severity: minor
- Sources: MICRO-06, COPY-src-08, MICRO-07

### COPY-28 In a working tool, recurring text is short, literal and neutral
- Rule: In dashboards, editors and tools used daily, the strings a user meets most (toolbars, menus, table headers, save toasts) carry no marketing language, jokes, repeated reassurance or long friendly sentences, and explanations are brief and never condescending.
- Why: The user is a smart person at work with no time who meets each string hundreds of times; respect shows in helpfulness, not wit.
- By eye: Look at the most frequent strings for chattiness, cute filler and reassurance repeated on every step.
- By tool: `recurring-ui-word-count`: flag menu items over 4 words, column headers over 3 words and toasts over 15 words (reviewer thresholds), and `exclamation-count` above zero in toasts and menus.
- Severity: minor
- Sources: MICRO-52, COOPER-10
- Notes: MICRO-52 is medium confidence.

### COPY-29 Humour and celebration are rare and placed at peaks
- Rule: A joke or playful string appears only if it fits the brand, still reads well on the hundredth viewing, does not hide or delay the functional message and is not shown at a stressful moment. Celebration is reserved for the moments of highest value or relief (a first publish, a sent campaign, a completed payment) and stays out of routine steps.
- Why: Forced cleverness tires quickly, while a marked peak shapes how the whole experience is remembered.
- By eye: For each playful string, check the plain message is still stated in the same view and that the string is not one met repeatedly (a save toast, a daily loader). Then ask whether the product's biggest achievement is marked at all.
- By tool: none
- Severity: minor
- Sources: MICRO-03, LAWS-50, MICRO-52
- Notes: The sources pull in different directions: MICRO-03 and MICRO-52 restrain personality, LAWS-50 asks for delight at peaks. They agree once placement is the test: none in recurring or stressful UI, some at rare high points.

### COPY-30 No happy talk, marketese or faux sincerity
- Rule: Screens carry no welcome filler, self-congratulation, promotional superlatives or claims of care that the page does not back up ("Your feedback is important to us" beside a dead end).
- Why: Such text carries no information, trains users to skip the text near it, and insincerity is noticed.
- By eye: Read the first paragraph of each page or section: does it say anything a user could act on? Read reassurance copy against what the page actually lets you do.
- By tool: `filler-openers`: match block-opening sentences against: Welcome to, We are proud, We are passionate, Our mission, We believe, Committed to, Here you will find, In this section you will. `marketese-terms`: match against: best-in-class, world-leading, world-class, seamless, revolutionary, cutting-edge, next-generation, unparalleled. Pass is zero in application screens. False positives: a first-run greeting that is one short line and is followed by the task.
- Severity: minor
- Sources: KRUG-20, KRUG-42, NNG-33, COPY-src-01
- Notes: NN/g measured objective language at 27 per cent better usability than promotional language (NNG-33, high confidence).

### COPY-31 Address is inclusive and gender-neutral
- Rule: Copy does not assume the user's gender or family status; in gendered languages the sentence is rephrased to a neutral form that is still direct.
- Why: A wrong assumption excludes the reader at the moment the product asks them to act.
- By eye: In French and other gendered locales, look for masculine-only participles and adjectives addressed to the user ("Vous êtes connecté"); in English, "he/she" and "his".
- By tool: `gendered-address`: in English strings flag he/she, his/her, him, guys; in French strings flag a past participle or adjective after "vous êtes" and "bienvenu" without a neutral rephrase. Candidates need review by a speaker of the language.
- Severity: minor
- Sources: MICRO-08
- Notes: Medium confidence in the source.

## Concision and scanning

### COPY-32 Every string earns its place
- Rule: Each sentence on a screen carries something the user needs there, serves the user's goal or the organisation's without undermining the other, and is said once; anything that can be struck without loss is removed. Sibling screens of the same kind carry similar amounts of text.
- Why: Fewer words lower noise and make the useful words prominent, while a screen that is too terse blocks people just as a padded one does.
- By eye: Strike each sentence in turn and ask what is lost. Look for intro paragraphs before the first action, instructions for what the UI already makes obvious, and the one settings page with three paragraphs among one-liners or the one bare icon among explained peers.
- By tool: `word-count-per-block`: words per screen and per text block; flag a text block before the first interactive element over 40 words (reviewer threshold). `duplicate-sentences`: flag a sentence that appears more than once in one view. `pattern-length-outlier`: for instances of one pattern (empty states, settings rows, dialogs), flag word counts over twice or under a quarter of the pattern's median (reviewer threshold). False positives: articles, documentation and legal pages.
- Severity: major
- Sources: KRUG-19, COPY-src-01, MIND-26, NNG-33, COPY-src-07, KRUG-12
- Notes: NN/g measured concise text at 58 per cent better usability and recommends about half the word count of a print-style draft (NNG-33, high). KRUG-19 says cut; COPY-src-07 adds that verbosity is a decision and too few words also block, so judge against sibling screens, not against zero.

### COPY-33 Break text so it can be scanned
- Rule: Any text longer than a few lines is broken into headed sections, short paragraphs with one idea each, lists for anything list-like or sequential, and bold on a few key phrases; headings are informative, not clever, and repeated words down a list are factored out.
- Why: People look for structure before content and scan headings to find the one fact they need; a wall of text is skipped.
- By eye: Blur the page: are headings and chunks visible? Read only the headings and bold terms: do they outline the content and let you find a given fact?
- By tool: `paragraph-length`: flag paragraphs over 80 words or 5 rendered lines on application screens (reviewer threshold). `heading-density`: flag more than 300 words of body text with no heading (reviewer threshold). `bold-share`: flag more than 10 per cent of a block's text in bold (reviewer threshold). `list-in-prose`: flag a sentence with four or more comma-separated items. `list-same-opening`: flag lists of three or more items that all begin with the same two words. False positives: long-form articles for the paragraph limit, legal text.
- Severity: major
- Sources: KRUG-16, NNG-32, MIND-10, LAWS-15
- Notes: NN/g measured a scannable layout at 47 per cent better usability, and 124 per cent when combined with concise and objective writing (NNG-32, NNG-33, high). The numeric limits come from the source researchers: KRUG-16 and LAWS-15 use about 80 words, MIND-10 about 100; 80 is used here.

### COPY-34 Put the most informative words first
- Rule: The main point comes first on the page and in each section, and headings, link text, list items, descriptions and paragraph openings start with the words that carry their meaning. An instructional description opens with the user's goal or condition ("To publish, ...", "If you cancel, ..."), not with the system ("This feature allows you to...").
- Why: The first lines and the first words of each line get most of the attention, and a reader who stops anywhere should already have the point.
- By eye: Read only the first two paragraphs and the first two words of every heading, bullet and description: is the message intact?
- By tool: `weak-openers`: flag headings, list items and descriptions that start with: Welcome to, Introduction, The, Our, This, Here you can, Please note, In order to, You can use this. `list-same-opening` on headings and bullets. False positives: titles that are proper names beginning with "The".
- Severity: major
- Sources: NNG-31, COPY-src-21
- Notes: NNG-31 also lists "How to" as a weak opener for headings in a scanned list; a verb-first task title (COPY-11) and a "To [goal], [action]" description (COPY-src-21, medium) are fine. Flag "How to" only when it repeats down a list.

### COPY-35 Sentences are plain and readable
- Rule: General-audience text reads at about school grade 6 to 8 (10 to 12 at most for specialist audiences) with sentences of about 15 to 20 words.
- Why: Plain text is faster for everyone, including experts; nobody complains that text was too easy to understand.
- By eye: Mark sentences you had to read twice, nested clauses and rare words.
- By tool: `reading-grade`: Flesch-Kincaid grade per text block of at least 30 words; pass is 8 or below for a general audience, 12 or below for specialists. `sentence-length`: mean sentence length per block; pass is 20 words or fewer. False positives: blocks dominated by product names or numbers, non-English text (use a formula for that language).
- Severity: minor
- Sources: NNG-33, COPY-src-08, MICRO-07
- Notes: The grade and sentence figures are NN/g's (NNG-33, high).

### COPY-36 Descriptions fit in three short lines
- Rule: Body text under a title or beside a control runs to about three lines of roughly 50 characters, each sentence useful at this moment, and does not restate its title.
- Why: People rarely read descriptions and skip them entirely beyond about three lines; short lines also leave room for translation.
- By eye: Look for blocks of grey text under headings, descriptions that repeat the title and text nobody would miss.
- By tool: `description-lines`: for paragraph elements in application UI (not articles), compute rendered lines as height divided by line height and mean characters per line; flag over 4 lines, or over 3 lines with more than 50 characters per line. `text-restates-neighbour`: flag a description whose content words overlap its heading by 70 per cent or more (reviewer threshold). False positives: marketing pages and long-form content, where normal reading measure applies.
- Severity: minor
- Sources: COPY-src-20, MICRO-07
- Notes: COPY-src-20 is medium confidence and its own sources disagree: about 40 characters and three lines in one place, about 50 characters and under four lines in another. 50 characters by 3 lines is the working limit, with 4 lines as the hard flag.

### COPY-37 Instructions are a short phrase at the point of use
- Rule: A task that needs a paragraph of instructions is redesigned; any instruction that stays is short enough to take in at a glance and sits beside the control it concerns, and nothing essential is buried in a paragraph.
- Why: Nobody reads instructions until they have already failed, and then only short ones.
- By eye: Find blocks of instruction above forms or wizards. Cover the text: if the task becomes impossible, the essential part must move into a label, a default or the control itself.
- By tool: `instruction-block-length`: flag text blocks over 30 words inside or directly above a `form` (reviewer threshold).
- Severity: minor; major when the hidden instruction is needed to complete the task
- Sources: KRUG-21, MIND-26
- Notes: KRUG-21 rates this minor and MIND-26 major; the split above follows whether the task fails without the text.

### COPY-38 Helper text appears only where and when a question exists
- Rule: Hints sit where users predictably hesitate or err and are absent where the label is self-explanatory; a hint that restates its label, a hint on every field, advice about a later step and a warning about a case that does not apply to this user all fail. A hint runs to about two short lines at most.
- Why: Every extra word taxes all users, and over-explaining hides the hints that matter.
- By eye: For each hint ask what question it answers now; delete candidates that answer none. Look for upfront walls of terms and warnings about limits the user is nowhere near.
- By tool: `text-restates-neighbour`: flag hints whose content words overlap their label by 70 per cent or more (reviewer threshold). `hint-coverage-ratio`: share of fields with a hint; flag above 80 per cent on forms of five or more fields (reviewer threshold). `helper-text-length`: flag hints and tooltips over 25 words (reviewer threshold). False positives: forms made only of unusual fields that each need a format hint.
- Severity: minor
- Sources: MICRO-40, COPY-src-42, MIND-26, MICRO-07

### COPY-39 Explain a non-obvious setting by its effect
- Rule: A setting, toggle or advanced option whose effect is not evident from its label carries a short description of what changes when it is on, written as an outcome and not as a restatement of the label.
- Why: Users are afraid to touch options they cannot predict; describing the effect removes the fear.
- By eye: On settings screens, look for toggles with a bare noun label ("Indexing", "Strict mode") and no description.
- By tool: `setting-without-description`: on settings routes, flag `[role=switch]` and checkboxes with a label of one or two words and no `aria-describedby` target or adjacent description text. False positives: self-evident settings ("Dark mode").
- Severity: minor
- Sources: MICRO-55, TIDWELL-19
- Notes: MICRO-55 is medium confidence.

### COPY-40 Fold the label into the value where the value explains itself
- Rule: Data is not laid out as a column of "label: value" pairs when its format or context identifies it (an email, a phone number, a price, a job title under a name); where a label is needed it is merged into the value where possible ("12 left in stock", "3 bedrooms").
- Why: A label on every datum gives all data equal weight and makes the screen read like a database dump.
- By eye: Look at detail cards and record pages: which labels could be removed with nothing lost?
- By tool: `label-value-colon`: detect repeated `dt`/`dd` pairs or text nodes ending in a colon whose value matches an email, phone, currency or date pattern; report as candidates. False positives: forms, and dense records where several values share a format (two dates, two prices) and need telling apart.
- Severity: minor
- Sources: RUI-07

### COPY-41 Show quantities as computed results with units and context
- Rule: The interface never leaves the user to add, subtract, convert or compare by arithmetic: it shows the result and the difference (used against limit, time remaining, the total), every number has its unit and period, times are in the viewer's zone or a relative form, and a quantity is not reduced to "High" or "Low" alone.
- Why: Calculation is slow, error-prone, off-task work, and a number without unit or reference cannot be judged.
- By eye: Look for raw quantities the user must combine (usage and limit in separate places, two dates to subtract, UTC times), totals with no period and ratings with no figure.
- By tool: `number-without-unit`: flag standalone numeric text nodes in cards, stats and table cells with no unit, currency or period in the node, its label or its column header. `leaked-internals` for raw timestamps. False positives: counts whose heading is the unit ("Pages" above "12"), ids, years.
- Severity: major
- Sources: MIND-40, COOPER-55
- Notes: COOPER-55 is medium confidence and rates it minor; the side-by-side layout of compared data is handed to the visual topic.

## Trust, reassurance and honesty

### COPY-42 Prices, limits and a way to get help are findable before commitment
- Rule: Prices, fees, shipping or plan costs, limits and a route to support are easy to find from the page where the decision is made, and the total appears before the final confirm step, not at or after it.
- Why: Hiding information users want is read as bad faith and drains goodwill faster than almost anything.
- By eye: From the decision page, try to find the price, the total cost and a contact route.
- By tool: `total-before-confirm`: in a checkout or upgrade flow, check that a currency amount labelled as the total is present on a step before the one with the final commit button. `commitment-help-links`: check for links whose name or target matches pricing, contact, help or support in the header or footer of decision pages. False positives: free products with no price.
- Severity: major
- Sources: KRUG-39, COPY-src-47

### COPY-43 Choices are worded straight and persuasion is truthful
- Rule: A decline option is neutral ("No thanks", "Not now") and never makes the user say something shameful about themselves; no choice uses a double negative or trick wording; and any urgency, scarcity or social-proof claim is factually true.
- Why: Persuasion with accurate content is legitimate; it becomes deception once it misleads, pressures or shames, and the most vulnerable users notice least.
- By eye: Read each choice on pop-ups, upsells and cancel flows as a rushed reader with low literacy: could you misread it, or feel guilty declining?
- By tool: `confirmshaming-decline`: flag secondary-action strings that start with "No" followed by a first-person clause of more than three words ("No, I don't want to save money"). `negative-optout-label`: flag checkbox labels that contain "not", "don't" or "unless" with an opt-out meaning, and labels with two negations. False positives: a plain "No, keep my plan".
- Severity: blocker for trick wording and false claims, major for guilt wording
- Sources: NNG-56, MICRO-34
- Notes: NNG-56 (high) rates the cluster a blocker; MICRO-34 (medium, passage not verified by its researcher) rates guilt wording major. The visual weight of accept against decline and resetting countdown timers are handed to other topics.

### COPY-44 No asterisk or fine print takes back the main text
- Rule: Conditions and exceptions are stated in the main text or not at all; an asterisk, footnote or tiny "terms apply" line that qualifies a price or claim fails.
- Why: Fine print makes people distrust everything else on the screen.
- By eye: Look for "*" after prices and claims and for small grey lines under offers.
- By tool: `asterisk-fine-print`: find "*" or "†" in text nodes outside form labels, and text set below the page's smallest body size that contains terms, conditions, excluding, subject to or restrictions; pass is zero on pricing and plan screens. False positives: required-field asterisks, which belong to the forms topic, and footnote markers in articles.
- Severity: major on pricing and plan screens, otherwise minor
- Sources: COPY-src-22
- Notes: Medium confidence in the source.

### COPY-45 The answer to a predictable question is on the screen where it arises
- Rule: Where users predictably ask how this works, what it costs, whether it can be undone, what happens to their data or what will change, a short answer or a link is within reach on that screen, and adjacent facts a helpful colleague would mention (a plan limit nearly reached, an item in use elsewhere, the price effect) are shown without being asked. Help is layered: clear labels first, then inline hints, then a contextual link, then full documentation and support. Help content answers real, frequent questions candidly.
- Why: Users rarely go looking for help and abandon when they cannot verify a commitment.
- By eye: On pricing, payment, delete, publish, permission and data-sharing screens, look for the answer or a link to it. For the three least obvious controls on a screen, is there an explanation nearby? Read the FAQ: would a support agent recognise these questions, or are they sales pitches phrased as questions?
- By tool: `commitment-help-links`: on commitment routes, check for links whose name or target matches help, docs, pricing, terms, privacy, refund or contact; and for a help link in the global chrome of every screen. False positives: answers given inline with no link.
- Severity: major on commitment screens, otherwise minor
- Sources: COPY-src-47, TIDWELL-19, COOPER-18, KRUG-46
- Notes: COPY-src-47 is medium confidence. Layered help must not be used to patch an unclear interface (TIDWELL-19); see COPY-37 and COPY-38 for the limit on helper text.

### COPY-46 Reassurance sits beside the commit button
- Rule: Where an action carries cost or commitment (pay, start trial, subscribe, book), the short line that answers the last-second doubt (free, cancel any time, no card needed, you can edit this later) is next to the button and before it in reading and focus order.
- Why: The doubt arises at the button; reassurance elsewhere on the page is not seen at that moment.
- By eye: Look at the immediate surroundings of the button on checkout, upgrade and trial screens.
- By tool: `reassurance-near-commit`: for the primary button on checkout, upgrade, trial and booking routes, check for a text node of 12 words or fewer (reviewer threshold) inside the button's parent group that precedes the button in DOM order. False positives: flows where the reassurance is the price summary directly above.
- Severity: minor
- Sources: MICRO-33

### COPY-47 A call to action states what the user gets
- Rule: The text that asks for an action (sign up, subscribe, share, complete a profile, upgrade) says what the user gains, not what the system does or the company needs; a heading that only names the form ("Registration", "Subscribe to our newsletter") fails.
- Why: People act for their own reasons; "Help us improve" or "Register" gives them none.
- By eye: For each call to action, find the sentence that answers "what is in it for me".
- By tool: `generic-form-heading`: flag headings directly above a form that exactly match Sign up, Register, Registration, Subscribe, Newsletter or Contact with no adjacent descriptive text node. False positives: sign-in forms and forms reached from a page that already made the case.
- Severity: major
- Sources: MICRO-09

### COPY-48 A permission or sensitive-data request comes with its reason
- Rule: Any request for a permission (notifications, camera, location, cookies) or for sensitive data (phone, birth date, address, identity number) is preceded or accompanied by one line saying why it is needed or what the user gains.
- Why: An unexplained request triggers suspicion and a reflexive refusal that is hard to undo.
- By eye: Trigger each permission prompt and find each sensitive field; look for a reason shown before or beside it.
- By tool: `sensitive-field-without-reason`: for `input[type=tel]` and inputs whose `autocomplete` or name marks them as birth date, address or national id, check that an `aria-describedby` target or adjacent hint text exists; pass is all such fields described. False positives: an address field in a shipping form, where the reason is evident.
- Severity: major
- Sources: MICRO-10

### COPY-49 Options to choose between are described on the same terms
- Rule: Where the user must choose (a plan, a template, a setting with consequences), all options are visible together with the same attributes in the same order, prices in the same period and currency, and totals and differences computed.
- Why: People decide on whatever is vivid and available; comparable data supplies what a quick judgment leaves out.
- By eye: On a plan or option picker, check that alternatives sit side by side on the same attributes and that nothing has to be worked out.
- By tool: `option-attribute-parity`: for sibling option cards or comparison-table columns, compare the set and order of attribute rows and the period and currency text beside each price; pass is identical sets and one period and currency. False positives: a tier that lists only what it adds to the previous one, if it says so.
- Severity: major
- Sources: MIND-47, COOPER-55

## First impressions and questions

### COPY-50 The first screen says what this is and what you can do here
- Rule: The home page, landing page or first-run screen lets a first-time visitor answer, without scrolling far or reading much: what is this, what can I do here, what do they have, and why here and not elsewhere. The most prominent area carries a terse concrete description, not a mission statement, and a tagline beside the site identity names what the product does in about six to eight words that a competitor could not reuse unchanged.
- Why: Everything after is interpreted through the first impression; a visitor who starts with the wrong idea misreads the rest.
- By eye: Look at the first viewport for a few seconds as a stranger and ask the four questions. Cover the logo: does the tagline alone say what the product does? Is the hero text a description or an aspiration?
- By tool: `first-viewport-h1-cta`: at the default viewport and scroll position zero, check that an `h1` or tagline and one primary call to action are inside the viewport. `hero-word-count`: flag a hero text block over 40 words (reviewer threshold) and run `filler-openers` on it. `tagline-word-count`: text adjacent to the logo on the home page is 4 to 12 words (reviewer threshold). These are proxies; the four questions need a human or model judgment.
- Severity: blocker when a newcomer cannot tell what the product is, otherwise major
- Sources: KRUG-34, KRUG-35, KRUG-36
- Notes: Six to eight words is Krug's guidance for a tagline; the 4 to 12 tool range is the source researcher's. Krug's "welcome blurb" means a short description of the site, not a greeting; "Welcome to..." filler still fails COPY-30.

### COPY-51 Ask only questions people can answer truthfully
- Rule: In-product survey and feedback questions ask about concrete, recent, countable facts or what just happened. Questions that ask users to predict their behaviour, recall beyond the last few days, explain their motives or rate an abstract quality fail.
- Why: People cannot forecast or introspect reliably, so the answers are noise that looks like data.
- By eye: Read each question and ask whether you could answer it accurately yourself.
- By tool: `survey-question-patterns`: flag form labels and question text that match: how likely, would you, will you, in the past (year|month), how satisfied, rate our. False positives: none of note; every match needs rewording or a reason.
- Severity: major
- Sources: HALL-37

## Quick pass

- COPY-01 Use the words the audience uses
- COPY-02 Keep identifiers and raw system values out of visible text
- COPY-03 One term per concept, one concept per term
- COPY-07 Buttons name the specific action, verb first
- COPY-08 Link labels stand alone and keep their promise
- COPY-09 Paired actions have clearly different, predictable results
- COPY-17 A confirmation names the action, the object and the consequence
- COPY-19 Messages never blame or alarm the user
- COPY-20 A failure message gives the cause and the next step
- COPY-25 Tone follows the user's situation
- COPY-32 Every string earns its place
- COPY-33 Break text so it can be scanned
- COPY-42 Prices, limits and a way to get help are findable before commitment
- COPY-43 Choices are worded straight and persuasion is truthful
- COPY-50 The first screen says what this is and what you can do here

## Checks index

| id | what it measures | threshold | rules |
| --- | --- | --- | --- |
| `jargon-list-match` | Visible text and accessible names matched against a supplied list of internal terms | 0 matches | COPY-01 |
| `acronym-unexpanded` | All-caps tokens with no expansion at first occurrence in the view | 0 outside the allowlist | COPY-01 |
| `leaked-internals` | UUIDs, snake_case, camelCase, raw enums, HTTP codes, stack traces, null, undefined, NaN, object notation, ISO timestamps in rendered text | 0 matches | COPY-02, COPY-05, COPY-41 |
| `term-synonym-clusters` | Members of known synonym sets present across all strings; one label on controls with different targets | 1 member per set | COPY-03 |
| `dynamic-text-defects` | Singular and plural errors, "(s)", unfilled placeholders, empty values after a label | 0 matches | COPY-05 |
| `idiom-list-match` | Visible strings matched against a common-idiom list | 0 matches | COPY-06 |
| `text-clipped` | Labels and buttons with clipped overflow, ellipsis or unintended wrapping, per locale | 0 clipped | COPY-06, COPY-12 |
| `generic-label-stoplist` | Accessible names of buttons and links equal to a generic stoplist | 0 on primary actions and dialog buttons | COPY-07, COPY-08, COPY-17 |
| `duplicate-label-different-target` | One accessible name pointing to different URLs or handlers on one page | 0 | COPY-08, COPY-09 |
| `dialog-verb-collision` | Dismiss button sharing a verb stem with the dialog heading or confirming button | 0 | COPY-09 |
| `trigger-title-button-match` | Shared verb and noun stems among trigger name, dialog heading and primary button | at least one shared verb and noun per pair | COPY-10 |
| `generic-dialog-title` | Dialog accessible name empty or in a generic stoplist | 0 | COPY-11 |
| `button-word-count` | Words in each button's accessible name | 3 or fewer | COPY-12 |
| `status-label-form` | Non-interactive badge or label text over 4 words or equal to a button name on the screen | 0 | COPY-13 |
| `capitalisation-style` | Share of strings per element type in one capitalisation style | 95 per cent or more (reviewer threshold) | COPY-14 |
| `all-caps-text` | Multi-word text in capitals, in source or by `text-transform` | 0 outside acronyms and overlines | COPY-14, COPY-19 |
| `sibling-form-mismatch` | First-word part of speech across sibling menu, tab and option items | one form per set | COPY-16 |
| `confirm-missing-object-or-consequence` | Destructive confirmation text lacking the object's name or a consequence phrase | both present | COPY-17 |
| `action-status-stem-match` | Shared stem between a clicked button's name and the status text that follows | at least one shared stem | COPY-18 |
| `blame-words` | Blame words in error, validation and empty-state text | 0 matches | COPY-19 |
| `exclamation-count` | Exclamation marks in messages, toasts and menus | 0 in errors, toasts and menus | COPY-19, COPY-28 |
| `error-without-action` | Error text with no link, button or remedy verb, or under four words | 0 | COPY-20 |
| `primary-button-count` | Primary-styled buttons per dialog, banner, toast or empty state | 1 or fewer | COPY-21 |
| `notification-title-length` | Characters in notification, banner and toast titles | 40 or fewer (reviewer threshold) | COPY-22 |
| `notification-no-action` | Notifications with no link, button or imperative opening | 0 outside success toasts | COPY-22 |
| `notification-generic` | Notification strings in a generic stoplist or with no identifying object | 0 | COPY-23 |
| `address-form-mix` | Distinct forms of address for the user and for the product across all strings | 1 of each | COPY-24 |
| `voice-metrics-outlier` | Per-screen pronoun share, exclamation rate, contraction rate, sentence length against the product mean | within 2 standard deviations (reviewer threshold) | COPY-24 |
| `playful-in-serious` | Exclamation marks and interjections in error, delete, billing and security components | 0 | COPY-25 |
| `formal-word-list` | Formal and machine phrases in UI strings | 0, candidates for review | COPY-26 |
| `passive-candidates` | Passive and impersonal constructions in UI strings | candidates for review | COPY-27 |
| `sentence-length` | Words per sentence in UI strings and text blocks | 20 or fewer | COPY-27, COPY-35 |
| `recurring-ui-word-count` | Words in menu items, column headers and toasts | 4, 3 and 15 or fewer (reviewer thresholds) | COPY-28 |
| `filler-openers` | Block-opening sentences matching welcome and mission filler | 0 in application screens | COPY-30, COPY-50 |
| `marketese-terms` | Promotional superlatives in visible text | 0 in application screens | COPY-30 |
| `gendered-address` | Gendered pronouns in English, gendered participles addressed to the user in French | 0, candidates for review | COPY-31 |
| `word-count-per-block` | Words per screen and block; words before the first interactive element | 40 or fewer before the first action (reviewer threshold) | COPY-32 |
| `duplicate-sentences` | A sentence repeated in one view | 0 | COPY-32 |
| `pattern-length-outlier` | Word count of a pattern instance against the pattern's median | between a quarter and twice the median (reviewer threshold) | COPY-32 |
| `paragraph-length` | Words and rendered lines per paragraph on application screens | 80 words or 5 lines (reviewer threshold) | COPY-33 |
| `heading-density` | Words of body text between headings | 300 or fewer (reviewer threshold) | COPY-33 |
| `bold-share` | Share of a block's text in bold | 10 per cent or less (reviewer threshold) | COPY-33 |
| `list-in-prose` | Sentences with four or more comma-separated items | 0 | COPY-33 |
| `list-same-opening` | Lists or heading sets where every item starts with the same two words | 0 | COPY-33, COPY-34 |
| `weak-openers` | Headings, list items and descriptions starting with filler or system-first words | 0 | COPY-34 |
| `reading-grade` | Flesch-Kincaid grade per block of 30 words or more | 8 or below general, 12 or below specialist | COPY-35 |
| `description-lines` | Rendered lines and characters per line of UI descriptions | 3 lines of 50 characters; flag over 4 lines | COPY-36 |
| `text-restates-neighbour` | Content-word overlap between a description or hint and its heading or label | under 70 per cent (reviewer threshold) | COPY-36, COPY-38 |
| `instruction-block-length` | Words in text blocks inside or directly above a form | 30 or fewer (reviewer threshold) | COPY-37 |
| `hint-coverage-ratio` | Share of fields with a hint on forms of five or more fields | 80 per cent or less (reviewer threshold) | COPY-38 |
| `helper-text-length` | Words in hints and tooltips | 25 or fewer (reviewer threshold) | COPY-38 |
| `setting-without-description` | Switches and checkboxes on settings routes with a short label and no description | 0 | COPY-39 |
| `label-value-colon` | Label and value pairs whose value is self-identifying | candidates for review | COPY-40 |
| `number-without-unit` | Standalone numbers with no unit, currency or period nearby | 0 | COPY-41 |
| `total-before-confirm` | A labelled total present on a step before the final commit | present | COPY-42 |
| `commitment-help-links` | Links to pricing, help, terms, privacy, refund or contact on decision and commitment screens | at least one relevant link | COPY-42, COPY-45 |
| `confirmshaming-decline` | Decline labels with a first-person self-deprecating clause | 0 | COPY-43 |
| `negative-optout-label` | Checkbox labels with negated or double-negated opt-out wording | 0 | COPY-43 |
| `asterisk-fine-print` | Asterisks or daggers outside form labels; sub-body-size text with qualifying terms | 0 on pricing and plan screens | COPY-44 |
| `reassurance-near-commit` | A short text node before the commit button in its group | present on paid or committing actions | COPY-46 |
| `generic-form-heading` | Form headings equal to a generic label with no descriptive text beside them | 0 | COPY-47 |
| `sensitive-field-without-reason` | Phone, birth date, address and id inputs without a description | 0 | COPY-48 |
| `option-attribute-parity` | Attribute rows, price period and currency across sibling options | identical sets, one period and currency | COPY-49 |
| `first-viewport-h1-cta` | An h1 or tagline and one primary call to action inside the first viewport | both present | COPY-50 |
| `hero-word-count` | Words in the hero text block | 40 or fewer (reviewer threshold) | COPY-50 |
| `tagline-word-count` | Words in the text beside the logo on the home page | 4 to 12 (reviewer threshold) | COPY-50 |
| `survey-question-patterns` | Question text matching prediction, long-recall and abstract-rating patterns | 0 | COPY-51 |

## Handed to other topics

- RUI-40, RUI-42: asset sizing and photo quality, to visual.
- COOPER-55 (side-by-side layout of compared data, on-data chart labels), TIDWELL-53 (datatips, data spotlight, dynamic queries): to visual; the wording part of COOPER-55 is kept in COPY-41 and COPY-49.
- TIDWELL-40 (loading long lists, keeping scroll position), TIDWELL-43 (carousels): to navigation-flows.
- LAWS-04 and COOPER-02 (navigation groups and step order that mirror the data model or the team), NORMAN-07 (behaviour that contradicts the conceptual model): to navigation-flows; the vocabulary parts are kept in COPY-01 to COPY-04.
- COOPER-10 (skippable tours, no "are you sure" on trivial actions), KRUG-42 (splash screens, interstitials and forced tours in the path): to navigation-flows; the wording parts are kept in COPY-28 and COPY-30.
- COOPER-47 (primary and cancel positions consistent across dialogs, modal against modeless appearance, single-row tabs, a caption that changes mid-use): to feedback-errors and visual; the title and button wording is kept in COPY-07, COPY-11 and COPY-17.
- NNG-56 (comparable visual weight of accept and decline, expected position of the close control, countdown timers that reset): to visual and navigation-flows; the wording is kept in COPY-43.
- LAWS-15 (section headings in long forms, grouping of dense tables, heading level order), NNG-32 (heading size and weight against body text): to forms, visual and accessibility; the text-chunking part is kept in COPY-33.
- MICRO-10 and MICRO-55 (programmatic association of a hint through `aria-describedby`), COOPER-47 (dialogs lacking `aria-labelledby`): to accessibility; the wording is kept in COPY-39, COPY-48 and COPY-11.
- COPY-src-22 (required-field asterisk with no legend): to forms.
- COOPER-03 and MIND-40 (error prevention, placement and recovery beyond wording): to feedback-errors; the wording is kept in COPY-19 and COPY-20.
- KRUG-12 (justifying every element, not only every string): to visual; the text part is kept in COPY-32.
