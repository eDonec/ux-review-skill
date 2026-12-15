# Podmajersky, Strategic Writing for UX: review ruleset (slug COPY)

## Resource

- Title: Strategic Writing for UX: Drive Engagement, Conversion, and Retention with Every Word.
- Author: Torrey Podmajersky. O'Reilly Media. First edition 2019 (194 pages, nine chapters); second edition 2025, updated for collaborative tooling and AI-generated UX content. This file follows the first edition's structure; nothing here depends on second-edition-only material.
- Thesis: the words in an interface (UX text) are designed, not decorated. Every string exists to move both the person and the organisation toward a goal, so it can be planned (voice chart, conversation), built from repeatable patterns (eleven text patterns), refined by a fixed editing sequence (purposeful, concise, conversational, clear) and measured (direct metrics, research and a heuristic scorecard).

Chapters of the first edition: 1 Why: meet the goals of people and the organisation; 2 Voice: they recognise you; 3 Conversation for content-first design; 4 Apply UX text patterns; 5 Edit, because they didn't go there to read; 6 Measuring UX content effectiveness; 7 Tools of the UX writing trade; 8 A 30/60/90-day plan; 9 What to do first.

## Sources read

Fetched and read:

- https://etch.co/blog/pattern-based-ux-content/ (a pattern-by-pattern digest of chapter 4: structures and examples for each pattern; the most detailed source found).
- https://sobrief.com/books/strategic-writing-for-ux (secondary summary: journey cycle, voice chart, conversational design steps, editing limits, measurement, 30/60/90 plan, the 73% scorecard example).
- https://uxpod.com/episodes/ux-writing-an-interview-with-torrey-podmajersky.html (author interview: voice chart uses, description limits, editing stages, testing caveats).
- https://ellessmedia.com/dpi/torrey-podmajersky/ (author interview: Xbox voice, context, scorecard use).
- https://uxwriting.vtex.com/docs/principles/voice-chart/ (a design system's adaptation of the voice chart; confirms the six rows and their meanings).
- https://www.uxmatters.com/mt/archives/2020/02/book-review-strategic-writing-for-ux.php and https://dev.to/wiredferret/book-review-strategic-writing-for-ux-by-torrey-podmajersky-4hcf (reviews; structure and emphasis only).
- https://sites.research.google/datacardsplaybook/activities/heuristics-scorecard.pdf (Google's adaptation of the scorecard; confirms the 0 to 10 per-criterion scoring and the "same term, same concept" criterion, but its other criteria are Google's own).
- Search-result snippets of the O'Reilly and Barnes and Noble tables of contents (chapter titles and page numbers).

Not reachable (403 or 404): the O'Reilly chapter pages, the author's book page, the Medium scorecard article, the pressbooks voice chapter PDF, Bookey.

From prior knowledge of the book, not verified against the text during this run: the exact list of scorecard criteria under each heuristic and their thresholds (reading grade 7 general, grade 10 professional; buttons three words or fewer; text under 50 characters wide and under four lines), the four title types, the three error types and the notification structure. Rules that rest on this are marked medium confidence. I searched for the scorecard wording and found no page that reproduces it, so treat the exact numbers as "as recalled".

## Core ideas

- Two goals, always. Every string must serve what the person came to do and what the organisation needs. Text that serves only one of them fails: text that serves only the organisation is a dark pattern or noise, and text that serves only the person does not sustain the product.
- People did not come to read. They scan for the word that matches their intent, so the text must work at a glance, front-load meaning and get out of the way.
- An interface is a conversation. The screen says something (title, description), the person replies (button, input), the screen acknowledges (transition, confirmation, error). A flow that would sound rude, repetitive or evasive when spoken across a counter is broken.
- Voice is a system, not a mood. A voice chart turns product principles into decisions on six dimensions (concepts, vocabulary, verbosity, grammar, punctuation, capitalisation), so the product sounds like one entity across every screen and every writer.
- Patterns before prose. Eleven text patterns each have a purpose and a default structure; a string is judged first by whether it does its pattern's job, then by its wording.
- Editing is ordered. Purposeful first (does it carry the right ideas), then concise (cut), then conversational (make it sound human again), then clear (remove ambiguity). The shortest version is not automatically the best one.
- Accessibility is the most basic usability. Text that cannot be read by a screen reader, is not in the reader's language or sits above their reading level fails before any other quality counts.
- Consistency of terms is clarity. One concept gets one word everywhere; a second word signals a second concept.
- Sometimes text is not the fix. If a screen needs a paragraph to be usable, the interaction is wrong; a reviewer should say so instead of polishing the paragraph.
- Text quality can be scored. A heuristic scorecard (0 to 10 per criterion, usability plus voice) gives a repeatable number to compare before and after, alongside behavioural metrics and research.

## Rules

### Goals and journey

### COPY-01 Every string serves the person's goal and the organisation's goal
- Rule: For each screen, a reviewer can name what the person is trying to do and what the organisation needs, and each visible string supports at least one of them without undermining the other. Strings that serve neither are removed.
- Why: UX text exists to move both parties forward; unpurposed words dilute the ones that matter.
- Applies to: copy
- Check by eye: Cover each string and ask what would be lost. Look for marketing filler in task screens, self-congratulation, and instructions for things the UI already makes obvious.
- Check by tool: none (a script can list every text node per screen to make the walk systematic).
- Severity when broken: major.
- Source: chapter 1 and the Purposeful heuristic; high.

### COPY-02 Match the text to the journey stage
- Rule: The content of a screen fits where the person is in the cycle (investigating, verifying, committing, setting up, using, fixing, recommending). Pre-commit screens answer "is this for me and can I trust it"; setup screens say what to do first; in-use screens stay quiet; failure screens show the way forward.
- Why: the organisation's cycle (attract, convert, onboard, engage, support, transform into advocates) only turns if each stage's question is answered at that stage.
- Applies to: flows
- Check by eye: Sales language inside the product after sign-up, onboarding hints shown to long-time users, or a checkout that still explains what the product is.
- Check by tool: none.
- Severity when broken: major.
- Source: chapter 1, the virtuous cycle; high.

### COPY-03 Do not use text to patch a broken interaction
- Rule: When a screen needs long instructions, warnings or a tooltip on every control to be usable, flag the interaction design as the defect, not the copy.
- Why: the author is explicit that text is not always the right solution; people do not read the patch.
- Applies to: flows
- Check by eye: Instruction paragraphs above forms, "Note:" and "Important:" blocks, asterisked caveats, tooltips that explain what a control does at all.
- Check by tool: Count words per screen outside user content; count elements with `title`, tooltip triggers and text starting with "Note", "Important", "Please note".
- Severity when broken: major.
- Source: chapter 4 introduction and chapter 5; medium.

### Voice

### COPY-04 The product speaks in one recognisable voice
- Rule: Across the screens of a flow, the text reads as written by one entity: same level of formality, same way of addressing the person, same attitude. No screen switches from plain to jokey or from warm to legalistic without a reason in the situation.
- Why: a consistent voice is how people recognise and trust the product; inconsistency reads as several products stitched together.
- Applies to: copy
- Check by eye: Read all titles and buttons of a flow in sequence. Look for one team's screens sounding different (billing, errors and emails are the usual outliers).
- Check by tool: Extract all strings and compare per screen: share of second-person pronouns, exclamation marks, contractions, average sentence length. Outlier screens are candidates.
- Severity when broken: minor (major when the outlier is an error or payment screen).
- Source: chapter 2; high.

### COPY-05 Voice decisions trace to product principles on six dimensions
- Rule: The product has (or the review can reconstruct) a voice chart: one column per product principle, and rows for concepts, vocabulary, verbosity, grammar, punctuation and capitalisation. A string that contradicts a row fails. When no chart exists, the review reports that as a finding and infers the de facto rules from the majority of screens.
- Why: the chart is the tie-breaker between acceptable drafts and the way several writers stay aligned.
- Applies to: research and process
- Check by eye: Ask for the chart or the style guide. Without one, note the dominant convention on each row and list deviations.
- Check by tool: none for the principles; rows are checked by COPY-06 to COPY-09.
- Severity when broken: minor.
- Source: chapter 2, Creating a voice chart; high.

### COPY-06 Vocabulary: one term per concept, and the person's own words
- Rule: Each concept has exactly one name across the product (not "site", "website" and "project" for the same thing; not "Delete" on the button and "Remove" in the confirmation), and the name is the word the audience uses, not an internal or technical one.
- Why: a changed word implies a changed concept; this is a scorecard criterion under Clear and a row of the voice chart.
- Applies to: copy
- Check by eye: List the nouns and verbs for the core objects and actions and look for synonyms. Check that a button's verb matches the title of the screen or dialog it opens and the confirmation that follows.
- Check by tool: Build a term frequency table from all strings (or the i18n dictionary) and flag known synonym sets: delete/remove/trash, sign in/log in, save/apply/update, settings/preferences/options, and each domain noun.
- Severity when broken: major.
- Source: chapter 2 vocabulary row; scorecard, Clear; high.

### COPY-07 Verbosity fits the principle and the moment
- Rule: The amount of text is a decision, not an accident: screens of the same kind carry similar amounts of text, and the amount matches the product's principles (a utilitarian tool is sparse; a guided product explains). Neither terse to the point of blocking the person nor padded.
- Why: verbosity is a chart row; too few words block people just as too many do.
- Applies to: copy
- Check by eye: Compare sibling screens (all settings pages, all empty states). Flag the one with three paragraphs among one-liners, and the one with a bare icon among explained ones.
- Check by tool: Word count per pattern instance; flag instances beyond about twice the median for that pattern.
- Severity when broken: minor.
- Source: chapter 2 verbosity row; high.

### COPY-08 Grammar is simple and consistent
- Rule: Sentences are simple: present or simple past and future tense, active voice, direct address, imperative for instructions. Parallel elements (menu items, list options, a set of buttons) share one grammatical form.
- Why: simple structures are faster to scan, easier for low-proficiency readers and cheaper to translate; the chart's grammar row fixes which structures are allowed.
- Applies to: copy
- Check by eye: Passive constructions ("Your file has been uploaded by the system"), stacked clauses, a menu mixing nouns and verbs ("Profile", "Manage billing", "Notifications").
- Check by tool: Flag strings with more than one comma-separated clause, "has been / was ... by", "will be able to", and sentence length above about 20 words; compare first-word part of speech across sibling items.
- Severity when broken: minor.
- Source: chapter 2 grammar row, chapter 5; high.

### COPY-09 Punctuation and capitalisation follow one scheme
- Rule: Titles, buttons, labels and menu items each use one capitalisation style (sentence case or title case) product-wide; terminal punctuation is consistent per pattern (for example no period on titles and buttons, periods on full-sentence descriptions); exclamation marks appear only where the voice chart allows.
- Why: these two rows are where inconsistency is most visible and easiest to fix; mixed casing makes the product look unfinished.
- Applies to: typography
- Check by eye: Two buttons side by side in different cases; headings that alternate; stray exclamation marks; ALL CAPS sentences.
- Check by tool: Classify each string's case per element role (heading, button, label, menuitem, link) and report minority styles; grep for "!" and for trailing periods on headings and buttons; distinguish CSS `text-transform` from source casing.
- Severity when broken: minor.
- Source: chapter 2 punctuation and capitalisation rows; high.

### Conversation

### COPY-10 The flow reads as a sane conversation when spoken aloud
- Rule: Reading the title, description and button of each step aloud as the product's turns, with the person's clicks and inputs as their turns, yields a conversation a helpful human could have. No step asks for something without saying why when it is not obvious, repeats a question, changes subject, or answers a question nobody asked.
- Why: the book's content-first method designs the conversation before the screens; a flow that fails the read-aloud test has a structural problem.
- Applies to: flows
- Check by eye: Role-play it: one voice is the product, one the person. Note where the "product" would sound rude, robotic, evasive or confused.
- Check by tool: Extract ordered (title, description, primary button) triples per step to produce a script for the read-aloud; judgment after that.
- Severity when broken: major.
- Source: chapter 3; high.

### COPY-11 Each step acknowledges the previous turn
- Rule: After the person acts, the next thing the product says responds to that action (progress, result or next question). The product never goes silent, and never asks again for something it was just told.
- Why: conversation requires acknowledgement; silence reads as failure and prompts repeat clicks.
- Applies to: feedback and state
- Check by eye: Click a primary action and watch: is there a visible change in text within a moment? Does the next screen reuse what was entered (name, choice) instead of asking again?
- Check by tool: After a click, observe DOM mutations or an `aria-live` update within about one second; detect re-requested fields across steps by matching `name`/`autocomplete` attributes.
- Severity when broken: major.
- Source: chapter 3, with the transitional and confirmation patterns in chapter 4; medium.

### COPY-12 Ask in the order the person thinks
- Rule: Questions and steps come in the order a person would naturally raise them in conversation (what do you want, then the details, then payment), and each step asks for one topic.
- Why: role-played conversations show the natural order; steps "in useful, logical order" is a Conversational scorecard criterion.
- Applies to: flows
- Check by eye: A sign-up that asks for payment or permissions before showing value; unrelated questions grouped on one step; numbered instructions whose order does not match the UI.
- Check by tool: none.
- Severity when broken: major.
- Source: chapter 3; scorecard, Conversational; medium.

### Pattern: titles

### COPY-13 Every screen, dialog and major section has a title that sets context
- Rule: Each page, modal and major section carries a visible title that tells the person where they are or what they can do here, and it is the first text they meet.
- Why: the title is the first and sometimes the only text read; its purpose is immediate context.
- Applies to: navigation
- Check by eye: Dialogs with no heading, pages whose only title is the logo, sections that start straight with controls.
- Check by tool: Each route has one `h1`; each `[role=dialog]` has `aria-labelledby` or `aria-label` pointing to visible text; `document.title` is specific to the page.
- Severity when broken: major.
- Source: chapter 4, Titles; high.

### COPY-14 Pick the right kind of title
- Rule: The title is one of four kinds, chosen by context: the brand name (top level only), the content's own name (a document, a person, an article), a single-task title in verb-first form naming the one thing to do here ("Create an account"), or an ambiguous-task title, a noun or broad category, when several things can be done ("Settings"). A single-task screen with a vague noun title, or a multi-purpose screen with a single-task title, fails.
- Why: each kind sets a different expectation of what the screen is for.
- Applies to: copy
- Check by eye: A confirmation dialog titled "Confirm" or "Are you sure?" instead of the action ("Delete this page?"); a wizard step titled with the product name.
- Check by tool: Flag dialog titles in a stoplist: "Confirm", "Confirmation", "Warning", "Alert", "Are you sure?", "Error", "Success", "Info".
- Severity when broken: minor (major for destructive confirmations).
- Source: chapter 4, Titles; medium on the exact four names.

### COPY-15 Title and primary button agree
- Rule: On a single-task screen or dialog, the primary button repeats the title's verb and object ("Create an account" / "Create account"), and both match the control that opened it.
- Why: matching words confirm the person is where they meant to be and that the button completes that intent.
- Applies to: copy
- Check by eye: "Add member" opens "Invite people" whose button says "Send".
- Check by tool: For each dialog, compare the trigger's accessible name, the dialog title and the primary button name; flag when they share no verb or no noun.
- Severity when broken: major.
- Source: chapter 4, Titles and Buttons; high.

### Pattern: buttons and other interactive text

### COPY-16 Buttons name the action in the person's words
- Rule: A button, link or command names the specific action it performs, verb first, in words the person would use to say what they want. Generic labels ("OK", "Submit", "Yes", "Continue", "Click here", "Learn more" without an object) fail when a specific verb exists.
- Why: the person scans for the word that matches their intent; the button is their line in the conversation.
- Applies to: copy
- Check by eye: Read each button out of context: is it clear what happens? Dialog pairs like "Yes/No" or "OK/Cancel" under a question fail.
- Check by tool: Collect accessible names of `button`, `[role=button]`, `a`; flag the stoplist "OK", "Okay", "Submit", "Yes", "No", "Continue", "Next" (outside wizards), "Click here", "Here", "More", "Learn more", "Go".
- Severity when broken: major.
- Source: chapter 4, Buttons and other interactive text; high.

### COPY-17 Buttons are one to two words, three at most
- Rule: Button labels are ideally one or two words and never more than three, unless the object is needed to disambiguate.
- Why: recognition at a glance; three or fewer is a Concise scorecard criterion.
- Applies to: copy
- Check by eye: Buttons that wrap to two lines or truncate; sentence-like buttons.
- Check by tool: Word count of each button's accessible name; flag above 3; detect wrapping (element height above one line height) and `text-overflow: ellipsis` with clipped content.
- Severity when broken: minor.
- Source: chapter 4; scorecard, Concise; medium (three-word limit recalled, one-to-two confirmed by secondary sources).

### COPY-18 Interactive text has an unambiguous result
- Rule: Before clicking, the person can tell what will happen and whether it can be undone: the label distinguishes "Save" from "Save and publish", "Remove from page" from "Delete permanently", and paired actions are clearly different from each other.
- Why: "actions have unambiguous results" is a Clear scorecard criterion.
- Applies to: copy
- Check by eye: Two buttons whose difference is unclear ("Cancel" beside "Discard" beside "Close"); "Cancel" in a dialog about cancelling a subscription.
- Check by tool: Flag dialogs where the action being confirmed and the dismiss button share a verb (cancel/cancel); flag duplicate button names on one screen that do different things.
- Severity when broken: blocker for destructive or paid actions, otherwise major.
- Source: scorecard, Clear; chapter 4; high.

### COPY-19 Icon-only controls carry a text name that follows the same rules
- Rule: Every icon-only button or link has an accessible name that is a specific verb-first label, the same wording a visible label would have.
- Why: every element needs text a screen reader can speak; accessibility is the first heuristic.
- Applies to: accessibility
- Check by eye: Hover or focus icon buttons for a tooltip; ask what a screen reader would announce.
- Check by tool: Accessibility-tree scan for interactive elements with an empty accessible name, or a name equal to an icon identifier ("icon", "svg", "close-x", "btn").
- Severity when broken: blocker.
- Source: scorecard, Accessible; chapter 4; high.

### Pattern: descriptions

### COPY-20 Descriptions are short, scannable and worth their space
- Rule: A description (body text under a title or beside a control) fits in roughly 40 to 50 characters per line and three lines, four at most, and each sentence tells the person something they need at this moment. If it can be deleted without loss, delete it.
- Why: people rarely read descriptions; beyond about three lines they are skipped entirely. Shorter lines also leave room for translation.
- Applies to: copy
- Check by eye: Blocks of grey text under headings; descriptions that restate the title; text nobody would miss.
- Check by tool: For paragraph elements in app UI (not articles): measure rendered lines (height / line-height) and characters per line; flag above 4 lines or above about 50 characters per line; flag descriptions sharing most words with their heading.
- Severity when broken: minor.
- Source: chapter 4 Descriptions, chapter 5 Concise, scorecard Concise; medium. The sources disagree on the number: about 40 characters and three lines in the editing chapter (secondary summary), about 50 characters and under four lines in the scorecard (recalled) and in the author's interview (50 characters, two and a half lines). Use 50 by 3 as the working limit.

### COPY-21 Descriptions use a goal-then-action structure and front-load key words
- Rule: Instructional descriptions follow one of three shapes: "To [goal], [action]"; "[Doing X] helps you [benefit]"; or "If [condition], you'll [result]". The words that carry the meaning sit at the start and end of the text, not buried in the middle.
- Why: stating the person's goal first lets them decide in two words whether to read on; skimmers catch the beginning and end.
- Applies to: copy
- Check by eye: Descriptions that begin with the system ("This feature allows you to...", "Here you can...") or with caveats.
- Check by tool: Flag descriptions starting with "This", "Here you can", "Please note", "In order to", "You can use this".
- Severity when broken: minor.
- Source: chapter 4, Descriptions; author interview; medium.

### COPY-22 No asterisks or fine print that qualifies the main text
- Rule: Conditions and exceptions are stated in the main text or not at all; an asterisk or footnote that takes back what the headline promised fails.
- Why: fine print makes people distrust everything else on the screen.
- Applies to: content
- Check by eye: "*" after prices or claims, tiny grey "terms apply" lines, required-field asterisks with no legend are a separate, lesser case.
- Check by tool: Find "*" or "†" in text nodes outside form labels; find text below the smallest body size that contains "terms", "conditions", "excluding", "subject to".
- Severity when broken: major on pricing and plan screens, otherwise minor.
- Source: chapter 4, Descriptions (via the pattern digest); medium.

### Pattern: empty states

### COPY-23 No blank regions: an empty state says why and what next
- Rule: Any list, table, canvas, search result or dashboard panel with no content shows text explaining that it is empty on purpose and, where the person can fill it, the one action that fills it (a title naming the action, a "To [see X], [do Y]" description, and a button).
- Why: an empty area looks broken or still loading; the empty state is where a new user decides whether to start.
- Applies to: onboarding
- Check by eye: Visit every list with a fresh account and with a search that matches nothing. Blank white space, a lone illustration, or "No data" all fail.
- Check by tool: With seeded-empty fixtures, check that each list container renders a non-empty text node and, when creatable, a button or link; flag strings matching "No data", "No results", "Nothing here", "Empty" with no sibling action or explanation.
- Severity when broken: major.
- Source: chapter 4, Empty states; high.

### COPY-24 Tell solvable from unsolvable empties
- Rule: When the person cannot fill the space themselves (waiting for someone else, for data to arrive, for a permission), the empty state says what will appear there and when or under what condition, and offers no fake action. When they can, it gives the action (COPY-23).
- Why: sending someone to act on something they cannot change is a dead end; setting the expectation is the whole job of that text.
- Applies to: feedback and state
- Check by eye: "No activity yet" with no hint of what creates activity; a "Create" button on a view the person has read-only access to.
- Check by tool: none.
- Severity when broken: minor.
- Source: chapter 4, Empty states (via the pattern digest); medium.

### Pattern: labels

### COPY-25 Labels are nouns or adjectives that name what the person sees
- Rule: A label (passive text that names or describes a value, a section, a status or a field) is a noun or adjective phrase of one to three words, not a sentence, and never a verb that could be mistaken for a button.
- Why: labels minimise the effort of understanding; verb labels look interactive and invite dead clicks.
- Applies to: copy
- Check by eye: Status chips reading "Publish" (action) where "Published" (state) is meant; labels with trailing explanations.
- Check by tool: For non-interactive elements styled as badges, chips or key-value labels, flag text with more than 4 words or matching a button label elsewhere on the screen.
- Severity when broken: minor (major when state and action are confused).
- Source: chapter 4, Labels; medium.

### COPY-26 Dynamic labels read correctly for every value
- Rule: Labels built from data (counts, dates, names, statuses) are grammatical for zero, one and many, for long and short values, and for every state the value can take.
- Why: a label is read together with its value; "1 items" or "Last updated: null" breaks the conversation and trust.
- Applies to: content
- Check by eye: Look for "1 pages", "0 result(s)", "undefined", raw timestamps, enum codes ("IN_PROGRESS") shown to people.
- Check by tool: Regex over rendered text: `\b1 \w+s\b`, "(s)", "undefined", "null", "NaN", "[object", ALL_CAPS_WITH_UNDERSCORES, ISO timestamps.
- Severity when broken: major.
- Source: chapter 4, Labels; medium (the pluralisation examples are mine, the principle is the book's).

### Pattern: controls

### COPY-27 A control's name and state make sense read together
- Rule: Each checkbox, radio, toggle, slider or select has a name (a noun or verb-plus-noun for what it controls) and a state, and the pair reads unambiguously: "Email notifications, on". A toggle whose label describes one state while its position shows another, or a negative label ("Don't show tips": on) fails.
- Why: screen readers announce name then state; sighted users do the same parse, and a double negative makes the result of the action unknowable.
- Applies to: forms
- Check by eye: For each toggle and checkbox, say "[label]: on/off" and "[label]: checked/unchecked". Flag any that needs thought.
- Check by tool: Accessibility tree: every `checkbox`, `switch`, `radio`, `slider`, `combobox` has a non-empty name and exposes state; flag names starting with "Don't", "Do not", "Disable", "Hide", "No ", "Never".
- Severity when broken: major.
- Source: chapter 4, Controls; high.

### COPY-28 Options in a group are parallel and mutually clear
- Rule: Radio options, select items and segmented controls in one group share a grammatical form and length class, are distinguishable without reading descriptions, and the group itself has a name.
- Why: parallel options can be compared at a glance; a group without a name gives each option no context when announced.
- Applies to: forms
- Check by eye: Mixed forms ("Daily", "Once a week", "I'd prefer monthly updates"); overlapping options; an unlabelled radio set.
- Check by tool: `radiogroup` / `fieldset` has a name or `legend`; compare word counts and first-word forms across options in a group.
- Severity when broken: minor.
- Source: chapter 4, Controls; chapter 2 grammar row; medium.

### Pattern: text input fields

### COPY-29 Every input has a persistent label naming what to enter
- Rule: Each text input has a visible label, a noun or verb-plus-noun ("First name", "Confirm password"), that stays visible while typing. A placeholder alone is not a label.
- Why: the label's purpose is to help the person enter accurate information; a placeholder disappears at the moment it is needed and is unreliable for assistive technology.
- Applies to: forms
- Check by eye: Click into each field: can you still tell what it is for?
- Check by tool: Each `input`, `textarea`, `select` has an associated `label` or `aria-labelledby` pointing to visible text; flag inputs whose only name source is `placeholder`.
- Severity when broken: blocker when no accessible name at all, otherwise major.
- Source: chapter 4, Text input fields; scorecard, Accessible; high for the label, medium for the placeholder-only prohibition (the book allows hint text inside the field; the persistence requirement is standard accessibility practice).

### COPY-30 Hints state format and constraints before the person types
- Rule: Where an input has a required format or limit (date pattern, password rules, character limit, units), a short hint beside the label or under the field says so before submission, as an example value or a verb-first instruction. Hints are used consistently across the form's fields.
- Why: telling people how to succeed up front prevents the error; it is the conversational thing to do.
- Applies to: forms
- Check by eye: Does any field reveal its rules only through an error?
- Check by tool: Inputs with `pattern`, `minlength`, `maxlength`, `min`, `max` or `type=password` should have `aria-describedby` pointing to non-empty text; submit an empty and an invalid form and diff the new text against what was visible before.
- Severity when broken: major.
- Source: chapter 4, Text input fields; medium.

### COPY-31 Prefill what is already known
- Rule: When the product knows or can reasonably guess the value (the account email, the current name of a thing being renamed, a sensible default), the field is prefilled and editable.
- Why: a conversation partner does not ask for what they were already told; prefilled text also shows the expected format.
- Applies to: forms
- Check by eye: A "Rename" dialog with an empty field; a second address form that ignores the first.
- Check by tool: In edit and rename dialogs, the input's `value` is non-empty on open; `autocomplete` attributes are set on personal-data fields.
- Severity when broken: minor.
- Source: chapter 4, Text input fields (via the pattern digest); medium.

### Pattern: transitional text

### COPY-32 Waits longer than a moment name what is happening
- Rule: When the person must wait for an action they started, the product shows text saying what is being done, in present-progressive form with the object and an ellipsis ("Saving your changes...", "Publishing site..."), not a bare spinner or a generic "Loading...".
- Why: transitional text confirms the request was heard and that the right thing is in progress; text reaches screen-reader users where animation does not.
- Applies to: feedback and state
- Check by eye: Trigger each slow action. A spinner with no words, a frozen button, or "Please wait" fails.
- Check by tool: Throttle the network; during the pending state look for a text node or `aria-live` / `role=status` content that is non-empty and not in the stoplist "Loading", "Loading...", "Please wait"; check `aria-busy`.
- Severity when broken: major for operations over a few seconds, otherwise minor.
- Source: chapter 4, Transitional text; high for purpose and structure. The book gives no duration threshold that I can confirm; pair with a response-time source (about one second) for the cut-off.

### Pattern: confirmation messages

### COPY-33 Completed actions are confirmed in the past tense when the result is not self-evident
- Rule: When an action finishes and the result is not already visible in the interface, a brief message states what was done, past tense, with the object ("Page published", "Invitation sent to ana@example.com"). When the result is plainly visible (the item appeared in the list), no extra message is needed.
- Why: the confirmation closes the conversational turn and lets the person stop checking; redundant confirmations are noise.
- Applies to: feedback and state
- Check by eye: After save, send, delete, publish, invite: can you tell it worked without navigating away to verify? Are there toasts repeating what the screen already shows?
- Check by tool: After a successful mutation, detect a `role=status` / `aria-live=polite` message or a visible state change; flag confirmations reading only "Success", "Done", "Saved" with no object when several objects were in play.
- Severity when broken: major when a consequential action ends in silence, otherwise minor.
- Source: chapter 4, Confirmation messages; high.

### COPY-34 Confirmation uses the same verb as the button
- Rule: The transition and the confirmation reuse the button's verb and noun: "Publish" then "Publishing..." then "Published".
- Why: the three patterns form one exchange; a new word makes the person wonder if something else happened.
- Applies to: copy
- Check by eye: "Save" followed by "Your changes have been applied"; "Delete" followed by "Item archived".
- Check by tool: Compare the stem of the clicked button's name with the resulting status text.
- Severity when broken: minor.
- Source: chapter 4, Transitional text and Confirmation messages, with the same-term criterion; medium.

### Pattern: notifications

### COPY-35 A notification earns its interruption and leads with the action
- Rule: Anything that interrupts or pulls the person back (push, email subject, in-app banner, badge text) concerns something they care about now, shows its value in the first few words, and names the first step: a verb-first title ("Update your card to keep your plan") and at most a short description. Pure announcements dressed as notifications fail.
- Why: a notification interrupts; its purpose is to inform or remind at a moment the person can act, and it is often read only as a truncated title.
- Applies to: content
- Check by eye: Read only the first five words of each notification: is it clear what it is about and what to do? Does tapping it land on the place to do it?
- Check by tool: For banner and toast components and notification templates, check the first word against a verb list or a goal phrase; flag titles longer than about 40 characters and notifications with no link or action.
- Severity when broken: major.
- Source: chapter 4, Notifications; high for purpose, medium for structure.

### COPY-36 Notifications make sense without the screen they came from
- Rule: A notification's text names the object and the situation fully enough to be understood on a lock screen, in an inbox or in a list of old notifications, with no reliance on the context the person was in.
- Why: notifications are read out of context and often later.
- Applies to: content
- Check by eye: "Your export is ready" (which export?), "Action required", "Something needs your attention".
- Check by tool: Flag notification strings with no interpolated object and in the stoplist "Action required", "Update available", "Reminder", "New message".
- Severity when broken: minor.
- Source: chapter 4, Notifications; medium.

### Pattern: errors

### COPY-37 Every error tells the person how to move forward, or plainly that they cannot
- Rule: An error message states what the person can do next to get what they wanted; if nothing can be done right now, it says that clearly and says when or what would change it. A message that only reports that something went wrong fails.
- Why: the purpose of an error is to help the person reach their goal despite the problem; this is a Clear scorecard criterion.
- Applies to: errors
- Check by eye: Trigger each error you can (empty submit, bad input, offline, expired session, no permission). Does each contain an instruction or a clear stop?
- Check by tool: Capture `role=alert`, `aria-invalid` descriptions and toast text during fault injection; flag the stoplist "Something went wrong", "An error occurred", "Invalid input", "Error", "Failed", "Oops", "Unknown error", "Bad request", and any message with no imperative verb and no action element.
- Severity when broken: blocker when it ends a core flow, otherwise major.
- Source: chapter 4, Errors; scorecard, Clear; high.

### COPY-38 Match the error type: inline, detour or blocking
- Rule: A fixable field problem is an inline error at the field, phrased as the instruction ("Enter your first name"). A problem that needs the person to step out of the flow gets a detour: a title naming the fix, a description of cause and remedy, and a button that goes to the fix. A problem the person cannot resolve gets a blocking error: a title naming the problem and a description of what is unavailable and until when. Using a modal for a field typo, or an inline whisper for an outage, fails.
- Why: the weight of the interruption should match what the person must do about it.
- Applies to: errors
- Check by eye: Field errors shown only in a top banner or toast; a full-page error for a recoverable problem; an outage shown as a red line under a form.
- Check by tool: On invalid submit, each invalid field has `aria-invalid=true` and an associated message adjacent to it; error dialogs contain a button other than "OK" / "Close" when a fix exists.
- Severity when broken: major.
- Source: chapter 4, Errors; medium on the three names (confirmed by the pattern digest).

### COPY-39 Errors do not blame, alarm, over-apologise or expose internals
- Rule: Error text describes the situation and the fix in the product's normal voice: no "you failed to", no "illegal" or "fatal", no exclamation marks, no codes, stack traces or field keys as the main message. "Please" and "sorry" are dropped from inline errors and kept for cases where the product really caused harm.
- Why: blame and alarm add stress at the moment the person most needs to act; apology on every typo is noise and devalues the real apology.
- Applies to: errors
- Check by eye: "Invalid", "illegal", "failed", "wrong", "forbidden", "Oops!", "Whoops", raw HTTP statuses, "Error 0x...".
- Check by tool: Regex over error strings: `invalid|illegal|fatal|forbidden|you (failed|didn't|did not|must)|oops|whoops|!|\b[45]\d\d\b|exception|null|undefined|[a-z]+_[a-z_]+`.
- Severity when broken: major.
- Source: chapter 4, Errors; chapter 2 on voice in hard moments; high for no-blame, medium for the please and sorry guidance.

### COPY-40 Error text keeps the product's voice
- Rule: Errors, legal notices and system messages are written to the same voice chart as the rest of the product; they are not left as framework defaults or backend strings.
- Why: the worst moment is where voice matters most; default strings are where products stop sounding like themselves.
- Applies to: errors
- Check by eye: Browser-native validation bubbles, English-only messages in a localised UI, messages with different casing and punctuation from the rest.
- Check by tool: Detect native validation UI (forms without `novalidate` relying on `required`/`pattern`); language-detect error strings against the document `lang`.
- Severity when broken: minor (major when untranslated).
- Source: chapter 2 and chapter 4; medium.

### Editing heuristics

### COPY-41 Text has passed the four edits, in order
- Rule: For any important string, the reviewer checks in sequence: purposeful (it carries exactly the ideas this moment needs, for person and organisation), concise (nothing removable remains), conversational (it still sounds like a person; read it aloud), clear (one possible reading). A string that is short but has lost its purpose or its humanity fails.
- Why: cutting first destroys purpose; the conversational pass repairs what the concise pass made abrupt; the clear pass catches ambiguity introduced by both.
- Applies to: research and process
- Check by eye: Signs of a skipped pass: telegraphic text ("Payment method invalid. Update."), a paragraph with one useful clause, a friendly line that does not say what to do.
- Check by tool: none.
- Severity when broken: minor.
- Source: chapter 5, Editing in four phases; high.

### COPY-42 Information appears at the moment it is needed, and only then
- Rule: Each piece of text is relevant to the decision or action at this point in the flow. Advice about a later step, or a warning about a case that does not apply to this person, is moved or removed.
- Why: relevance at this moment is a Concise scorecard criterion; early information is forgotten and late information is useless.
- Applies to: content
- Check by eye: Upfront walls of terms, feature tours before first use, warnings about limits the person is nowhere near.
- Check by tool: none.
- Severity when broken: minor.
- Source: chapter 5, Concise; scorecard, Concise; high.

### COPY-43 Words are familiar; no idioms, jargon or internal names
- Rule: Words, phrases and ideas are ones the audience already uses. Internal code names, engineering terms, legalese, idioms and culture-bound jokes are replaced by plain common words, unless the audience is a profession that uses the term.
- Why: recognisable words are processed fastest; idioms fail in translation and for non-native readers. "Familiar words" is a Conversational scorecard criterion.
- Applies to: copy
- Check by eye: "Instance", "entity", "payload", "slug", "sync conflict", "leverage", "hit the ground running".
- Check by tool: Match strings against a jargon list built from the codebase's type and table names, plus a common-idiom list; flag words outside a common-word list (for example the top 5000) for manual review.
- Severity when broken: major when it blocks understanding of an action, otherwise minor.
- Source: chapter 5, Conversational and Clear; scorecard, Conversational; high.

### COPY-44 Reading level: below grade 7 for a general audience, below grade 10 for professionals
- Rule: Running text (descriptions, errors, onboarding, notifications) scores below US grade 7 for general audiences and below grade 10 for specialist or professional audiences.
- Why: lower reading level speeds comprehension for everyone, including experts, and is essential for people reading in a second language or under stress.
- Applies to: accessibility
- Check by eye: Long sentences, multi-syllable abstractions, nominalisations ("perform the configuration of").
- Check by tool: Concatenate strings per screen into sentences and compute Flesch-Kincaid grade (or the equivalent index for the language); report screens above 7 or 10. Short UI strings score unreliably, so compute over a screen's or flow's text, not single labels.
- Severity when broken: major.
- Source: chapter 6, scorecard, Accessible; medium (thresholds recalled, not re-verified).

### COPY-45 Text is available in the languages its readers are proficient in, and survives translation
- Rule: The interface is offered in its audience's languages; every user-facing string goes through the translation system; layouts tolerate text about a third longer; strings are not built by concatenating fragments.
- Why: language availability is the first Accessible criterion; the editing chapter asks for room for translation.
- Applies to: accessibility
- Check by eye: Switch locale: untranslated islands, clipped buttons, sentences with odd word order from concatenation.
- Check by tool: Pseudo-localise (expand strings 30 to 40 percent) and detect overflow or truncation; language-detect rendered text against `html[lang]`; lint for string concatenation around translation calls.
- Severity when broken: major.
- Source: scorecard, Accessible; chapter 5 Concise; medium (the expansion percentage is common practice, not the book's number).

### COPY-46 Every element has text a screen reader can speak
- Rule: Images that carry meaning, icons, controls, charts and status changes all have a text equivalent, written with the same care and voice as visible text, and dynamic messages are announced.
- Why: third Accessible criterion; the author treats accessibility as the most essential usability.
- Applies to: accessibility
- Check by eye: Walk the screen with a screen reader or the accessibility tree: is the experience coherent in words alone?
- Check by tool: Automated a11y scan (missing accessible names, `img` without `alt`, unlabeled form controls); check that errors, transitions and confirmations render inside live regions.
- Severity when broken: blocker.
- Source: scorecard, Accessible; high.

### COPY-47 How-to and policy information is easy to find where the question arises
- Rule: At points where people predictably ask "how does this work", "what does this cost", "can I undo this" or "what happens to my data", a link or short answer is within reach on that screen.
- Why: a Clear scorecard criterion; people abandon when they cannot verify a commitment.
- Applies to: content
- Check by eye: On pricing, payment, delete, publish, permission and data-sharing screens, look for the answer or a link to it.
- Check by tool: On those routes, check for links whose names or targets match help, docs, pricing, terms, privacy, refund.
- Severity when broken: major on commitment screens, otherwise minor.
- Source: scorecard, Clear; medium.

### COPY-48 Review text in its real context, at real size
- Rule: Text is judged in the rendered screen (or a screenshot with the text edited in), on the smallest supported viewport, with realistic data lengths, never from a string list alone.
- Why: meaning comes from the pairing of title, description and button and from what is nearby; the tools chapter has writers draft directly in the design for this reason.
- Applies to: research and process
- Check by eye: Ask whether the review saw the strings in place, in each state and breakpoint.
- Check by tool: Screenshot each screen and state at the smallest breakpoint; detect truncation, wrapping buttons and overflow.
- Severity when broken: minor.
- Source: chapter 5 and chapter 7; high.

### Measurement and review process

### COPY-49 Score the text with the heuristic scorecard
- Rule: A copy review of a flow rates each criterion 0 to 10 with a comment, under five usability heuristics (accessible, purposeful, concise, conversational, clear) plus one voice criterion per product principle, and reports the total as a percentage so the next review can be compared with it.
- Why: a repeatable score turns "the words feel off" into a ranked list of fixes and a before-and-after measure. The book's worked example scores a game's onboarding at 73 percent, with unclear actions and screen-reader gaps as the weak points.
- Applies to: research and process
- Check by eye: Fill the table below for the flow under review.
- Check by tool: Many criteria map to the tool checks above (COPY-06, 17, 20, 37, 44, 45, 46); the rest are judgment.
- Severity when broken: minor.
- Source: chapter 6, heuristics scorecard; high for the structure, medium for the exact criteria wording.

Scorecard criteria, as recalled (paraphrased):

| Heuristic | Criteria |
| --- | --- |
| Accessible | Offered in the languages its users are proficient in. Reading level below grade 7 (general) or grade 10 (professional). Every element has text a screen reader can speak. |
| Purposeful | What the person should or can do to reach their goal is clear. The organisation's goals are met. |
| Concise | Buttons have three or fewer words; text is under 50 characters wide and under four lines. The information shown is relevant at this moment. |
| Conversational | Words, phrases and ideas are familiar to the people using it. Directions come in useful steps, in a logical order. |
| Clear | Actions have unambiguous results. How-to and policy information is easy to find. Errors help the person move forward or make plain that they cannot. The same term means the same concept every time. |
| Voice | One row per product principle: the text embodies that principle (concepts, vocabulary, verbosity, grammar, punctuation, capitalisation). |

### COPY-50 Tie copy changes to a measurable outcome
- Rule: A recommended copy change names the behaviour it should move (completion of the step, time to first key action, error rate, support contacts on the topic, retention, referral) and, where traffic allows, is tested against the current text with comparable groups.
- Why: UX content is justified by its effect on the person's and the organisation's goals; direct measurement is the first of the book's three methods (direct measurement, research, heuristics).
- Applies to: research and process
- Check by eye: Does the finding say what should improve and how one would know?
- Check by tool: Analytics events exist on the step in question (view, submit, error shown, abandon).
- Severity when broken: minor.
- Source: chapter 6; high.

### COPY-51 Test text inside realistic tasks, not by asking people to read it
- Rule: Research on wording places the text in a task the participant is trying to complete and observes what they do; asking "what do you think of this message" is not evidence.
- Why: in a lab people read far more carefully than in real use, so direct questions overstate how well text works.
- Applies to: research and process
- Check by eye: Check how any cited copy research was run.
- Check by tool: none.
- Severity when broken: minor.
- Source: chapter 6 and the author's interview; medium.

### COPY-52 Offer alternatives, not a single rewrite
- Rule: For an important string, a review proposes two or three candidate rewrites that differ in a deliberate way (shorter, warmer, more explicit) and picks between them using the voice chart and the four edits.
- Why: the book's method is to generate several good options and let the chart decide, instead of polishing one sentence.
- Applies to: research and process
- Check by eye: The review's suggestions section shows options and a reason for the pick.
- Check by tool: none.
- Severity when broken: minor.
- Source: chapter 5 and chapter 2 (the chart as decision tool); author interview; high.

### COPY-53 Fix first what blocks people, then what recurs
- Rule: Findings are ordered by urgent and important first: text that stops a core flow, creates liability or misleads about money and data; then systemic fixes (terminology, error set, empty states); cosmetic consistency last.
- Why: the closing chapters prioritise by urgency and importance and by finding the broken parts of the experience before polishing.
- Applies to: research and process
- Check by eye: The top findings of a review are flow-blocking copy, not capitalisation.
- Check by tool: none.
- Severity when broken: minor.
- Source: chapters 8 and 9; medium.

## Review questions

1. What is the person trying to do on this screen, what does the organisation need, and which string serves each?
2. If I read the title, description and button aloud as one side of a conversation, would a helpful human say this?
3. Does the title tell me where I am or what I can do, and does the primary button repeat its verb?
4. Can I tell from each button alone exactly what will happen and whether it can be undone?
5. Is any button longer than three words, or any description longer than three lines?
6. What does this screen show with no data, and does it tell me how to get started, or when content will appear?
7. For each toggle and checkbox, does "[label]: on" mean what I expect?
8. Does every input keep a visible label while I type, and do I learn the format before I get it wrong?
9. While I wait, do words tell me what is happening? When it finishes, do I know it worked?
10. Does each error tell me what to do next, at the place I need to do it, without blaming me?
11. Is the same thing called the same name on every screen, button, message and email?
12. Would a twelve-year-old, or a tired professional reading in a second language, understand this on the first pass?
13. What would a screen reader say here, and would that alone be enough to complete the task?
14. Is each piece of information shown at the moment I need it, and is there anything here I do not need now?
15. Does the product sound like the same entity here as on the previous screen, including in errors and emails?
16. Is there a voice chart or style guide, and does this string follow its vocabulary, verbosity, grammar, punctuation and capitalisation rows?
17. Is text being used here to explain an interaction that should be redesigned instead?
18. Would this notification make sense on a lock screen tomorrow, and does it start with what to do?
19. Will this layout survive text a third longer in another language?
20. If we change this wording, which number should move, and how would we see it?

## Anti-patterns

- Organisation-only text: copy that pushes the company's goal while hiding or working against the person's.
- The wall of words: instructions and caveats nobody reads, standing in for a better interaction.
- The blank screen: an empty list or panel with no explanation and no first action.
- The silent wait: a spinner or frozen button with no words.
- The silent success: an action that completes with no confirmation and no visible change.
- The dead-end error: "Something went wrong" with no way forward and no statement that there is none.
- Blame and alarm: "Invalid", "illegal", "you failed to", exclamation marks in errors.
- Reflexive apology: "Sorry" and "please" on every field error.
- Generic buttons: "OK", "Submit", "Yes/No", "Click here", "Continue" where a specific verb exists.
- Title and button mismatch: the dialog is called one thing and its button says another.
- Synonym drift: two or more words for one concept, or one word for two.
- Negative toggles: "Don't show", "Disable" labels whose on state means off.
- Placeholder as label: the field's only name disappears on focus.
- Asterisk distrust: fine print that qualifies the headline.
- Voice whiplash: a friendly product whose errors, billing and legal screens sound like a different company, or brand voice forced into a tense moment.
- Telegraphic text: edited for concision and never made conversational again.
- Internal vocabulary leak: code names, enum values, error codes and database terms in the interface.
- Interrupting without value: notifications that announce instead of helping the person act.
- Reviewing strings out of context: judging copy in a spreadsheet instead of the screen.
- Lab-reading bias: concluding text works because test participants read it carefully when asked.

## Dated or contested

- Character and line limits are rules of thumb, and the sources disagree (40 characters and three lines in the editing chapter per secondary summaries; 50 characters and under four lines in the scorecard as recalled; 50 characters and two and a half lines in an interview). Typography sources put comfortable line length for longer reading at 45 to 75 characters. Use the book's limits for interface descriptions only, never for articles or documentation.
- Reading-grade formulas (Flesch-Kincaid and similar) are unreliable on short UI strings, are English-centred and reward short words over familiar ones. Treat the grade 7 and grade 10 targets as a screening signal over a screen's whole text, and back them with plain-language review and testing. WCAG 3.1.5 (AAA) uses lower secondary education level, roughly grade 9, as its reference.
- Hint text inside the field: the book treats in-field hints and examples as one option for input text. Current accessibility guidance (WCAG, GOV.UK, Nielsen Norman Group) is against placeholders for anything the person needs while typing; put the label and hint outside the field.
- "Please" and "sorry": the pattern guidance drops them from routine errors. Other voice guides (and some locales, French among them) expect more courtesy; decide in the voice chart per language instead of applying an English rule everywhere.
- Capitalisation: the book leaves title case versus sentence case to the voice chart, and its examples (and some adaptations) use title case on titles and buttons. Most current design systems (Material, Polaris, Carbon, GOV.UK) standardise on sentence case, which is also easier to localise. The enforceable rule is consistency.
- Ellipsis on transitional text ("Saving...") is the book's structure; some systems reserve the ellipsis for "opens a dialog" on menu items. Pick one meaning.
- Confirmation toasts: the book's "confirm when not self-evident" is sound, but transient toasts are an accessibility risk (timing, focus, WCAG 2.2.1 and 4.1.3). Prefer inline, persistent confirmation and a live region.
- A/B testing copy needs traffic most products do not have per string; the book acknowledges research and heuristics as the alternatives. Do not demand an A/B test as proof in a low-traffic product.
- The scorecard's 0 to 10 scores are subjective; totals are comparable only when the same reviewer or rubric is used. Report the criteria-level comments, not just the percentage.
- AI-written text: the 2025 second edition adds guidance on AI-generated UX content that this file does not cover (not verified). The first edition's tests (voice chart, four edits, scorecard) apply unchanged to generated strings.
- The claim that UX writers hold the broadest view of the experience was disputed by at least one reviewer (UXmatters); it does not affect any rule here.
