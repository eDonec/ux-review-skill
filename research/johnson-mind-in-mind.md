# Designing with the Mind in Mind: review ruleset (slug MIND)

## Resource

"Designing with the Mind in Mind: Simple Guide to Understanding User Interface Design Guidelines", Jeff Johnson, 3rd edition, Morgan Kaufmann / Elsevier, 2020 (ISBN 978-0-12-818202-4). Fourteen chapters.

Thesis: the familiar UI guidelines (Nielsen, Shneiderman and others) are not arbitrary; each follows from how human perception, attention, memory, learning, decision making and motor control work. A designer or reviewer who knows the psychology can tell which guideline applies in a given case, can trade guidelines off against each other, and can defend the call. The book ends with hard numbers: the time constants of human perception and the response-time deadlines that follow from them.

Chapter list (3rd edition, confirmed from the publisher page):

1. Our Perception is Biased
2. Our Vision is Optimized to See Structure
3. We Seek and Use Visual Structure
4. Our Color Vision is Limited
5. Our Peripheral Vision is Poor
6. Reading is Unnatural
7. Our Attention is Limited; Our Memory is Imperfect
8. Limits on Attention Shape Our Thought and Action
9. Recognition is Easy; Recall is Hard
10. Learning from Experience and Performing Learned Actions are Easy; Problem Solving and Calculation are Hard
11. Many Factors Affect Learning
12. Human Decision-Making is Rarely Rational
13. Our Hand-Eye Coordination Follows Laws
14. We Have Time Requirements

## Sources read

Fetched:

- https://shop.elsevier.com/books/designing-with-the-mind-in-mind/johnson/978-0-12-818202-4 (3rd edition table of contents and feature list).
- https://www.scattered-thoughts.net/blog/2017/09/23/notes-on-designing-with-the-mind-in-mind/ (a reader's chapter-by-chapter notes on the 2nd edition, including the time constants and deadlines).
- https://sobrief-staging.onrender.com/books/designing-with-the-mind-in-mind (a secondary summary; general, used only to cross-check).
- https://www.slideshare.net/slideshow/designing-with-the-mind-in-mind-the-psychological-basis-of-ui-design-rules/62664850 (Johnson's own talk deck: colour-blindness rates, memory capacity, Fitts and steering formulas, attention-getting order).
- Search result snippets for the O'Reilly chapter pages (the pages themselves returned 403 and were not read).

Not fetched: the book's full text. The chapter 14 deadline table, the five colour guidelines, the progress-indicator guidelines, and the chapter 10 to 12 guideline lists are written from prior knowledge of the book, cross-checked against the notes above where they overlap. Confidence is marked per rule. Content new in the 3rd edition (emotions, trust, habit formation, persuasion, speech UIs) could not be checked against any fetched source and is marked low or medium.

## Core ideas

- Perception is not a camera. What people see is shaped by what they saw before (priming, habituation), by what surrounds it (context), and by what they are trying to do (goals). People look where they expect a thing to be and miss what they are not looking for, including large on-screen changes (change blindness, inattentional blindness).
- Vision extracts structure before content. Gestalt grouping (proximity, similarity, continuity, closure, symmetry, figure/ground, common fate) happens automatically, so a layout always asserts relationships, intended or not.
- Sharp vision is tiny. The fovea is about 1 percent of the retina yet takes about half the visual cortex; at arm's length it covers one or two centimetres of screen. Everything else is low-resolution and is good only for detecting motion and guiding the next eye movement. A message a few centimetres from the point of gaze can go unseen.
- Colour vision detects edges and differences, not absolute values, and it varies between people, displays and lighting. About 8 percent of men and 0.5 percent of women have a colour-vision deficiency.
- Reading is a learned, fragile skill; feature-driven, automatic reading is fast and context-driven reading is slow. Poor typography, unfamiliar words and noisy backgrounds push even skilled readers into the slow mode. Most UI text is scanned, not read.
- Working memory is attention, not storage: about 4 plus or minus 1 unrelated items, lost within seconds when attention shifts. Long-term memory is large but lossy and easily rewritten. So recognition (see and choose) beats recall (remember and type).
- People pursue goals through a cycle of goal, execute, evaluate, and attention tracks the goal only. Tools get almost no attention, familiar paths win over efficient ones, and cleanup steps after the goal is met are forgotten.
- Two minds: an automatic, fast, parallel one that runs learned routines, and a controlled, slow, serial one that solves problems and calculates. An interface should let people work in the automatic mode and should do the calculating and diagnosing itself.
- Choices are not rational: loss aversion, framing, anchoring and vividness shift decisions. An interface either supports good decisions or exploits these biases; the reviewer should know which it is doing.
- Pointing obeys Fitts's law (time grows with the log of distance over width) and the steering law (time grows with path length over path width). Responsiveness is judged against fixed human deadlines: about 0.1 s, 1 s, 10 s. Responsive does not mean fast; it means keeping the user informed on time.

## Rules

### Perception and expectation (chapter 1)

### MIND-01 Keep controls and data in the same place on every screen
- Rule: A control or piece of information that recurs across screens or dialog steps occupies the same position, with the same label and appearance, each time.
- Why: People perceive what they expect; they click where the button was last time without reading it, so a moved or swapped control is misread or mis-hit.
- Applies to: navigation
- Check by eye: Flip between sibling pages and wizard steps; primary, secondary and back actions should not jump or swap order.
- Check by tool: Compare bounding boxes and DOM order of same-named buttons and nav items across routes or steps; flag position or order differences.
- Severity when broken: major
- Source: Ch. 1, bias from experience (the swapped Back/Next example); confidence high.

### MIND-02 Make a changed screen look changed
- Rule: When an action replaces content with something that looks like the previous screen, something salient near the point of gaze (heading, step indicator, the changed region itself) visibly differs.
- Why: Change blindness and expectation make users believe nothing happened when two successive screens look alike.
- Applies to: feedback and state
- Check by eye: After each submit or step, ask whether a glance tells you the state moved on; near-identical before and after screenshots fail.
- Check by tool: Diff screenshots before and after an action; flag when the changed area is small and far from the activated control, or when the heading text is unchanged between steps.
- Severity when broken: major
- Source: Ch. 1 and ch. 8, change blindness; confidence high.

### MIND-03 Do not train users to dismiss warnings
- Rule: Confirmations and warnings appear only when there is real, uncommon risk; routine actions do not trigger a dialog that users will learn to click through.
- Why: Habituation: a stimulus repeated without consequence stops being perceived, so the one important warning is dismissed unread.
- Applies to: errors
- Check by eye: Count confirm dialogs and banner warnings in a normal task; any that appears on most runs is a failure.
- Check by tool: In an automated walkthrough, count dialogs with role alertdialog or dialog per completed task; flag confirmations on reversible actions.
- Severity when broken: major
- Source: Ch. 1, habituation; confidence high.

### MIND-04 Remove ambiguity from what is shown
- Rule: Every element has one plausible reading: a label cannot be taken for a button, a state for an action, or a decorative item for a control.
- Why: Perception resolves ambiguity from context and expectation without the user noticing, so different users will silently resolve it differently.
- Applies to: visual hierarchy
- Check by eye: Look for toggles whose label could describe either the current state or the result of clicking, and for text styled like links or buttons that is not interactive.
- Check by tool: Flag non-interactive elements sharing the computed style (colour, underline, border, cursor) of links or buttons, and interactive elements without button or link semantics.
- Severity when broken: major
- Source: Ch. 1, design implications (avoid ambiguity); confidence high.

### MIND-05 Put what the user wants where the goal makes them look
- Rule: For each top user goal on a screen, the element that advances it sits in the region users inspect for that goal and carries a word that matches the goal.
- Why: Goals filter perception; people scan for features of what they seek and do not see items outside that template.
- Applies to: layout
- Check by eye: Name the three main goals of the screen and find each one's entry point within a few seconds without reading everything.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 1, bias from goals; confidence high.

### Gestalt and visual structure (chapters 2 and 3)

### MIND-06 Group by proximity, and only what belongs together
- Rule: Related items sit closer to each other than to unrelated items; the gap between groups is clearly larger than the gap within a group, and each label is nearer its own control than any other.
- Why: Proximity grouping is automatic, so equal spacing hides structure and a wrong gap asserts a false relationship.
- Applies to: layout
- Check by eye: Squint: the groups that emerge should match the logical groups. Check each label's nearest field.
- Check by tool: Measure gaps between sibling boxes; flag forms where label-to-own-field distance is not smaller than label-to-neighbour distance, and lists where inter-group and intra-group gaps are equal.
- Severity when broken: major
- Source: Ch. 2, proximity; confidence high.

### MIND-07 Same function, same look; different function, different look
- Rule: Elements that do the same kind of thing share shape, colour and size; elements that differ in function differ visibly.
- Why: Similarity grouping makes like-looking items read as one category.
- Applies to: visual hierarchy
- Check by eye: Find two things that look identical but behave differently (a tag versus a button, a destructive action styled like a neutral one).
- Check by tool: Cluster interactive elements by computed style; flag clusters mixing roles, and same-role elements with several unrelated styles.
- Severity when broken: major
- Source: Ch. 2, similarity; confidence high.

### MIND-08 Audit for accidental Gestalt relationships
- Rule: No alignment, enclosure, shared border, shared background or simultaneous motion links elements that are unrelated, and no element that belongs to a group is visually cut off from it.
- Why: Continuity, closure, symmetry, figure/ground and common fate operate together and unconsciously; the author's instruction is to check a finished design against each principle for unintended groupings.
- Applies to: layout
- Check by eye: Walk the seven principles one by one over the screenshot; look for a control that appears to belong to the wrong panel, or a button outside the box it acts on.
- Check by tool: Flag action buttons whose nearest enclosing bordered or filled container does not contain the fields they act on.
- Severity when broken: minor
- Source: Ch. 2, closing advice; confidence high.

### MIND-09 Keep overlays readable as figure over ground
- Rule: A dialog, popover or drawer is clearly in front of the page (dimming, shadow or border), and background imagery never competes with the foreground content.
- Why: Figure/ground assignment decides what gets attention; an unclear split makes users attend to the wrong layer.
- Applies to: visual hierarchy
- Check by eye: With an overlay open, check that the page behind recedes and the overlay edge is unmistakable.
- Check by tool: Check for a backdrop or a box-shadow or border on elements with role dialog; measure contrast between overlay surface and the page beneath.
- Severity when broken: minor
- Source: Ch. 2, figure/ground; confidence high.

### MIND-10 Structure information so it can be scanned
- Rule: Any block of information longer than a few lines is broken into headed sections, lists or tables, with repetition removed, so a user can find one fact without reading the whole.
- Why: Structured, terse displays are scanned far faster than prose; people look for structure before content.
- Applies to: content
- Check by eye: Find a wall of text or a repeated phrase heading every row; ask what could be a heading, a column or a bullet.
- Check by tool: Flag paragraphs above roughly 100 words in application chrome, sections without headings, and lists where every item begins with the same words.
- Severity when broken: major
- Source: Ch. 3, structure enhances scanning; confidence high.

### MIND-11 Make hierarchy visible at a glance
- Rule: Headings are visibly stronger than body, levels are distinguishable from each other, and the most important item on the screen is the most prominent.
- Why: A visual hierarchy lets users go straight to the relevant part and skip the rest.
- Applies to: visual hierarchy
- Check by eye: Blur the screenshot; the order in which things stand out should match their importance.
- Check by tool: Compare computed font size and weight across heading levels and body; flag heading levels with identical styles and screens with more than one element at the top emphasis level.
- Severity when broken: major
- Source: Ch. 3, visual hierarchy; confidence high.

### MIND-12 Segment long numbers and use data-specific controls
- Rule: Long numbers (card, phone, account, reference codes) are displayed and accepted in chunks, and structured values (dates, times, quantities) use a control built for that data type instead of a free text box.
- Why: Chunks are easier to scan, check and hold in working memory, and a typed control shows the expected format instead of making the user guess it.
- Applies to: forms
- Check by eye: Look for an unbroken 16-digit string or a bare text box for a date with a format hint beside it.
- Check by tool: Flag text nodes with more than about 8 consecutive digits; flag inputs of type text whose label or placeholder mentions date, time or phone; check that inputs accept spaces and separators without error.
- Severity when broken: minor
- Source: Ch. 3, structured data; confidence high.

### Colour (chapter 4)

### MIND-13 Never signal with hue alone
- Rule: Every state, category or status shown in colour also has a second cue: icon, text, shape, pattern, position or weight.
- Why: About 8 percent of men and 0.5 percent of women cannot tell some hues apart, and displays, lighting and angle shift colours for everyone.
- Applies to: colour
- Check by eye: View the screen in greyscale; every distinction must survive.
- Check by tool: Render with a greyscale filter and with deuteranopia and protanopia simulation; flag status elements whose only differing computed property is colour, and required-field or error states lacking text or an icon.
- Severity when broken: major
- Source: Ch. 4, guideline on redundant cues; confidence high.

### MIND-14 Separate meaningful colours by lightness and saturation, not hue only
- Rule: Colours that must be told apart differ in brightness and saturation as well as hue, and favour the distinctive set the eye separates best: red, green, yellow, blue, black, white.
- Why: Vision works on three opponent channels (red-green, yellow-blue, black-white); a strong difference on at least one channel is what makes two colours distinguishable.
- Applies to: colour
- Check by eye: Find pairs of subtly different tints carrying meaning (two pale blues for selected and hover, visited and unvisited link colours that almost match).
- Check by tool: Convert meaningful colour pairs to a perceptual space and flag pairs with small lightness difference or small overall colour distance.
- Severity when broken: major
- Source: Ch. 4, guidelines; confidence high.

### MIND-15 Avoid the pairs that colour-deficient users confuse
- Rule: Do not rely on dark red versus black, dark red versus dark green, blue versus purple, or light green versus white to carry a distinction.
- Why: These are the pairs that collapse for the common red-green deficiencies.
- Applies to: colour
- Check by eye: Look for red error text in a block of black text with no other marker, and red/green status dots.
- Check by tool: Run colour-blindness simulation on the palette and flag meaningful pairs whose simulated contrast drops below a visible threshold.
- Severity when broken: major
- Source: Ch. 4, guidelines; confidence medium (the pair list is from memory).

### MIND-16 Do not colour-code small, thin or pale things
- Rule: Colour differences that carry meaning are applied to areas large enough and saturated enough to judge: not hairlines, thin text, tiny dots or pale tints, and not patches far apart on the screen.
- Why: The ability to discriminate colours falls with paleness, with small patch size and with distance between the patches.
- Applies to: colour
- Check by eye: Check legend swatches, chart lines and status dots for size, and whether the two colours to compare are near each other.
- Check by tool: Flag colour-coded elements under roughly 8 CSS px in their smaller dimension, 1 px coloured lines carrying category, and legends far from the marks they explain.
- Severity when broken: minor
- Source: Ch. 4, factors affecting discrimination; confidence high.

### MIND-17 Do not set strong opponent colours against each other
- Rule: Saturated red on green or blue, blue on yellow, and similar opponent pairs are not used as text on background or as adjacent fills.
- Why: Edges between opponent colours shimmer and are tiring or unreadable.
- Applies to: colour
- Check by eye: Look for vibrating edges in banners, badges and marketing blocks.
- Check by tool: Flag text and background pairs that are both highly saturated with opposing hues; check contrast ratio as well.
- Severity when broken: minor
- Source: Ch. 4, guidelines; confidence high.

### Peripheral vision and visual search (chapter 5)

### MIND-18 Put the message where the user is looking
- Rule: An error or result message appears next to the control that caused it or the field it concerns, not in a distant corner, a page-top banner out of view, or a status bar.
- Why: Outside the roughly 1 to 2 cm foveal spot, a static low-contrast message is effectively invisible; users report that nothing happened.
- Applies to: errors
- Check by eye: Trigger each error; note the distance from the clicked control to the message and whether it is inside the viewport.
- Check by tool: Measure pixel distance between the activated element and any newly inserted or changed text; flag messages outside the viewport or more than a few hundred px away, and field errors not adjacent to their field.
- Severity when broken: blocker
- Source: Ch. 5, making messages visible; confidence high.

### MIND-19 Mark errors with a symbol and reserve red for them
- Rule: Error messages carry a conventional error symbol, and red is used for errors and danger only, not for decoration, ordinary emphasis or normal states.
- Why: A familiar symbol and a reserved colour let low-resolution peripheral vision flag a problem and pull the eyes to it.
- Applies to: errors
- Check by eye: Count uses of red on a healthy screen; check that each error has an icon beside the text.
- Check by tool: List elements using the error colour token outside error contexts; check error containers for an icon and role alert or aria-invalid.
- Severity when broken: major
- Source: Ch. 5; confidence high. Note that a red brand colour makes this impossible as written; see Dated or contested.

### MIND-20 Escalate attention-getting in order, and keep the heavy tools rare
- Rule: Use placement, symbol and colour first; use a modal dialog, sound, flashing or wiggling only for messages the user must not miss, briefly (about a quarter to half a second of motion), and never continuously.
- Why: Motion and pop-ups do capture peripheral attention, but they annoy and habituate, so overuse destroys the one channel that works for emergencies.
- Applies to: feedback and state
- Check by eye: Look for looping animation, blinking badges, auto-playing motion near content, and modals for non-critical news.
- Check by tool: Flag CSS animations with infinite iteration count on non-loading elements, and animations longer than about 500 ms used to attract attention; count modals opened without user action.
- Severity when broken: major
- Source: Ch. 5, heavy artillery; confidence high for the ordering, medium for the exact duration.

### MIND-21 Give the search target a pop-out feature
- Rule: The thing users must find among many (the primary action, the current item, the changed row, the error) differs from its neighbours in a single strong feature: colour, weight, size, shape or motion.
- Why: Search for a target that differs by one simple feature is parallel and near-instant; otherwise it is a linear, item-by-item scan whose time grows with the number of items.
- Applies to: visual hierarchy
- Check by eye: Ask how long it takes to find the current selection or primary button; if you must read labels in turn, it fails.
- Check by tool: Check that exactly one button per view uses the primary style, and that selected or current items differ from siblings in at least one of background, weight or border.
- Severity when broken: major
- Source: Ch. 5, visual search; confidence high.

### MIND-22 Do not move things between visits or while in use
- Rule: Items in menus, toolbars and lists keep their positions; the interface does not reorder by recency or relevance under the user, and content does not shift after load.
- Why: Peripheral vision and memory guide the eyes to where a thing was; moving it turns a learned jump into a fresh linear search.
- Applies to: navigation
- Check by eye: Reload and revisit; compare menu and toolbar order, and watch for layout shift as late content arrives.
- Check by tool: Measure cumulative layout shift; diff nav and toolbar item order across sessions and states.
- Severity when broken: major
- Source: Ch. 5 and ch. 1 (consistency of placement); confidence medium.

### Reading (chapter 6)

### MIND-23 Use the user's words, not the system's
- Rule: Labels, messages and instructions use vocabulary the audience already knows; no internal identifiers, error codes without explanation, developer terms or invented jargon.
- Why: Unfamiliar words break automatic, feature-driven reading and force slow, conscious decoding.
- Applies to: copy
- Check by eye: Read every string as a new customer; mark words that only the product team would know.
- Check by tool: Scan visible text for patterns of leaked internals: snake_case, camelCase, stack-trace fragments, HTTP status codes, null, undefined, object notation.
- Severity when broken: major
- Source: Ch. 6, poor design disrupts reading; ch. 11, vocabulary; confidence high.

### MIND-24 Set text so it can be read automatically
- Rule: Body text is in a plain typeface at a comfortable size, in sentence or title case (no long all-caps passages), with strong contrast against a plain, unpatterned background.
- Why: Hard typefaces, capitals, tiny type, low contrast and busy backgrounds each degrade letter-feature recognition, which is the fast path of reading.
- Applies to: typography
- Check by eye: Look for paragraphs in capitals, text over photographs or textures, grey-on-grey captions and tiny legal text that still matters.
- Check by tool: Compute contrast ratios; flag font size under about 12 px for content text, text-transform uppercase on elements with more than a few words, and text over background images without a solid scrim.
- Severity when broken: major
- Source: Ch. 6; confidence high for the factors, the 12 px figure is a common threshold and not the author's.

### MIND-25 Left-align running text; do not centre multi-line text
- Rule: Text of more than two lines is aligned to the reading-start edge, so every line begins at the same position.
- Why: The eye's return sweep is a learned ballistic jump to a fixed margin; centred or ragged starts make each line's start a search.
- Applies to: typography
- Check by eye: Look for centred paragraphs, especially in marketing sections, empty states and dialogs.
- Check by tool: Flag elements with text-align center whose rendered height exceeds two line heights.
- Severity when broken: minor
- Source: Ch. 6, centred text; confidence high.

### MIND-26 Cut the reading the interface demands
- Rule: Instructions are short enough to be taken in at a glance, each screen says a thing once, and nothing essential is buried in a paragraph that users will skip.
- Why: Users of software scan for goal-related words and do not read; text that requires reading is text that is not read.
- Applies to: copy
- Check by eye: Cover the long text; if the task is no longer possible, the essential part must move into a label, a default or the control itself.
- Check by tool: Count words per screen in instructions and helper text; flag duplicated sentences and helper text longer than about two lines.
- Severity when broken: major
- Source: Ch. 6, minimise the need for reading; confidence high.

### Attention and memory (chapter 7)

### MIND-27 Never ask the user to carry information between screens
- Rule: Anything shown on one screen that is needed on a later one (a code, a selection, an instruction, a search query, a total) is shown again where it is needed.
- Why: Working memory holds about 4 plus or minus 1 unrelated items and loses them within seconds once attention shifts to a new screen.
- Applies to: flows
- Check by eye: At every step ask what the user must remember from the previous one. Search results must show the query; a confirmation step must show what is being confirmed.
- Check by tool: Check that results pages echo the query in an input or heading; flag instructions shown only in a dialog that closes before the action they describe.
- Severity when broken: major
- Source: Ch. 7, implications of short-term memory; confidence high.

### MIND-28 Keep instructions visible while they are being followed
- Rule: Multi-step instructions stay on screen during the steps; they do not vanish when the user starts step one.
- Why: Each action displaces the instruction from attention, so steps beyond the first are forgotten.
- Applies to: onboarding
- Check by eye: Start following a guided tip or setup instruction and see whether it is still readable at step three.
- Check by tool: Flag instructional toasts or tooltips that auto-dismiss on a timer or on first interaction.
- Severity when broken: major
- Source: Ch. 7; confidence high.

### MIND-29 Avoid modes, or make the mode impossible to miss
- Rule: The same action has the same effect everywhere; where a mode is unavoidable, the active mode is signalled strongly at the point of work, and temporary modes revert on their own.
- Why: Users do not keep the current mode in working memory, so they act for the wrong mode (mode errors).
- Applies to: feedback and state
- Check by eye: Find states where a click or key does something different (edit versus preview, select versus draw, draft versus live) and check the indicator is near the cursor and unmistakable.
- Check by tool: Check for a persistent, visible state indicator (aria-pressed, aria-current, a labelled badge) whenever a mode toggle is on.
- Severity when broken: major
- Source: Ch. 7, modes; ch. 8 for automatic revert; confidence high.

### MIND-30 One call to action per message
- Rule: A dialog, notification, email or empty state asks for one thing; competing requests are split or ranked with a single primary action.
- Why: Several simultaneous requests exceed attention; users act on one and forget the rest.
- Applies to: copy
- Check by eye: Count the things each message asks the user to do and the equal-weight buttons it offers.
- Check by tool: Count primary-styled buttons per dialog or banner; flag more than one.
- Severity when broken: minor
- Source: Ch. 7; confidence medium.

### MIND-31 Do not burden long-term memory with secrets and codes
- Rule: The system does not force password rules that make passwords unmemorable, lets users choose their own security prompts, and supports recovery and non-memory sign-in options.
- Why: Long-term memory is error-prone and weighted toward gist, so arbitrary strings are forgotten and then written down or reset.
- Applies to: forms
- Check by eye: Read the password rules and recovery path; look for forced composition rules, short maximum lengths and fixed security questions.
- Check by tool: Check password fields allow paste and password managers (autocomplete attributes), accept long passphrases, and that a recovery link exists.
- Severity when broken: major
- Source: Ch. 7, implications of long-term memory; confidence high.

### Goal-directed action (chapter 8)

### MIND-32 Carry the scent of the goal in every link and button
- Rule: The label on the path to a goal contains the words the user has in mind for that goal; clever, branded or indirect labels are not used for navigation or actions.
- Why: Users follow information scent literally: they scan for words matching the goal and overlook anything that does not.
- Applies to: navigation
- Check by eye: For each top task, write the user's phrase for it and look for that word on screen.
- Check by tool: Flag vague link and button text (click here, learn more, submit, OK, go) and duplicate accessible names pointing to different destinations.
- Severity when broken: major
- Source: Ch. 8, following information scent; confidence high.

### MIND-33 Give progress and a clear end for multi-step tasks
- Rule: In a flow of several steps the user can see where they are, how much remains and, at the end, an unambiguous signal that the goal is achieved.
- Why: Each cycle of goal, execute, evaluate needs evidence for the evaluate stage; without it users repeat, abandon or assume success.
- Applies to: flows
- Check by eye: Check for a step indicator and for a distinct completion state after the last step.
- Check by tool: Look for a step indicator with aria-current step and a success message with role status after the final submit.
- Severity when broken: major
- Source: Ch. 8, the action cycle; confidence high.

### MIND-34 Finish the loose ends for the user
- Rule: Cleanup that follows the achieved goal (saving, signing out of a temporary mode, closing a session, removing a temporary item, switching a setting back) is done by the system, or the user is reminded before the goal is marked achieved.
- Why: Once the main goal is met, attention moves on and the trailing subgoals fall out of working memory.
- Applies to: flows
- Check by eye: After the main task completes, list what is still left for the user to tidy; each item is a likely slip.
- Check by tool: Check for unsaved-change guards on navigation and for automatic reset of temporary modes after use.
- Severity when broken: major
- Source: Ch. 8, cleanup after goal achievement; confidence high.

### MIND-35 Guide rare tasks, shorten frequent ones
- Rule: A task done rarely or once is a guided, constrained path with few choices per step; a task done often also has a fast path (shortcut, bulk action, default).
- Why: People choose a familiar path over a shorter unfamiliar one and avoid thinking when they can; rare tasks never become familiar, frequent ones become automatic.
- Applies to: flows
- Check by eye: Classify each flow by frequency; a setup wizard for a daily task, or an expert console for a once-a-year task, both fail.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 8, familiar paths; ch. 10; confidence medium.

### Recognition over recall (chapter 9)

### MIND-36 See and choose instead of recall and type
- Rule: Where the set of valid values or commands is known, the interface shows them for selection (menu, list, picker, autocomplete, recent items) instead of requiring the user to remember and type them.
- Why: Recognition is driven by perceptual cues and is fast and reliable; recall has no cue and fails often.
- Applies to: forms
- Check by eye: Find free-text inputs whose answer is one of a finite set (country, role, status, an existing tag or page).
- Check by tool: Flag text inputs without list, datalist or combobox semantics whose label matches known enumerations; check command-style inputs offer suggestions.
- Severity when broken: major
- Source: Ch. 9; confidence high.

### MIND-37 Use pictures, and thumbnails, for things users have seen
- Rule: Functions with an established pictorial convention use that icon, and visual items (pages, images, templates, documents) are listed with thumbnails, not names only. An unfamiliar icon carries a text label.
- Why: People recognise pictures faster than words and recognise them at reduced size; but an icon with no learned meaning must be recalled, which defeats the purpose.
- Applies to: visual hierarchy
- Check by eye: Check each icon-only button: would a new user name its function? Check lists of visual assets for thumbnails.
- Check by tool: Flag icon-only buttons without visible text or tooltip and without an accessible name; flag media or template lists with no img elements.
- Severity when broken: major
- Source: Ch. 9, pictures and thumbnails; confidence high.

### MIND-38 Make common functions visible, rare ones findable
- Rule: The functions most users need most often are on the surface as visible controls; less common ones may sit one level down but under a label that predicts them.
- Why: A hidden function must be recalled before it can be used; a visible one need only be recognised.
- Applies to: navigation
- Check by eye: List the five most frequent actions on a screen and count clicks and hovers needed to reveal each.
- Check by tool: Flag primary actions reachable only through hover-revealed controls, context menus or overflow menus.
- Severity when broken: major
- Source: Ch. 9; confidence high.

### MIND-39 Show where the user is and where they have been
- Rule: The current location is marked in navigation, deep hierarchies show a path back, and visited or already-handled items are distinguishable from untouched ones.
- Why: Recognising a place is easy, recalling a route is hard; location and history cues replace recall.
- Applies to: navigation
- Check by eye: On any deep page, can you tell which section you are in and which sibling items you have already opened or completed?
- Check by tool: Check for aria-current on the active nav item, a breadcrumb landmark on pages three or more levels deep, and a distinct computed style for visited links where lists of links are browsed.
- Severity when broken: minor
- Source: Ch. 9, cues for location; ch. 7 for breadcrumbs; confidence high.

### Automatic versus controlled thought, and learning (chapters 10 and 11)

### MIND-40 Do the calculation and the diagnosis for the user
- Rule: The interface never leaves the user to add, convert, compare by arithmetic or work out why something failed; it shows the result, the difference and the cause with a next step.
- Why: Calculation and problem solving are slow, serial, working-memory-heavy controlled processes that are off-task for the user.
- Applies to: content
- Check by eye: Look for raw quantities the user must combine (usage against limit, two dates to subtract, UTC times) and errors that name a symptom without a cause or remedy.
- Check by tool: Flag error messages lacking an actionable element or instruction, and timestamps rendered without the viewer's timezone or a relative form.
- Severity when broken: major
- Source: Ch. 10, design implications; confidence high.

### MIND-41 Let people use perception instead of calculation
- Rule: Where a quantity or relationship can be shown graphically (a bar against a limit, a slider, an alignment guide, a preview), it is, instead of asking the user to reason over numbers or coordinates.
- Why: Perceptual judgement is automatic and parallel; numeric reasoning is controlled and slow.
- Applies to: visual hierarchy
- Check by eye: Find numeric inputs for visual properties with no live preview, and quotas shown as two numbers with no meter.
- Check by tool: Check quota or progress displays use progress or meter semantics; check visual settings have a live preview region that updates on input.
- Severity when broken: minor
- Source: Ch. 10; confidence high.

### MIND-42 Keep settings few and simple
- Rule: The number of settings and the interactions between them are kept to what users need; settings whose effect depends on other settings are merged, defaulted or removed.
- Why: Each setting is a small problem to solve, and difficulty grows faster than linearly as features interact.
- Applies to: forms
- Check by eye: Count options per settings screen and look for options that only make sense given another option's value but are shown regardless.
- Check by tool: Count form controls per settings view; flag controls that stay enabled when a parent toggle makes them irrelevant.
- Severity when broken: minor
- Source: Ch. 10 and ch. 11 (simplicity of the conceptual model); confidence medium.

### MIND-43 One name per concept, one concept per name
- Rule: The same thing is called by the same word everywhere (UI, messages, help, emails), and no word is used for two different things. A product lexicon exists and is followed.
- Why: Consistent vocabulary lets terms become automatic; a second word makes users assume a second concept, and a shared word merges two concepts.
- Applies to: copy
- Check by eye: List the nouns and verbs for the core objects and actions across screens; look for synonyms (page, document, entry; delete, remove, trash) and overloaded terms.
- Check by tool: Extract UI strings and report synonym clusters for core objects and actions, and the same label attached to controls with different behaviour.
- Severity when broken: major
- Source: Ch. 11, vocabulary; confidence high.

### MIND-44 Name things by the task, not the implementation
- Rule: Concepts, labels and choices are expressed in terms of what the user is trying to do, never in terms of how the system stores or processes it.
- Why: A task-focused conceptual model maps onto goals the user already has; implementation terms must be learned and translated on every use.
- Applies to: copy
- Check by eye: Look for choices such as local versus remote, sync, cache, instance, schema, where the user's question is who can see this or is it live.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 11, task-focused conceptual model and object/action analysis; confidence high.

### MIND-45 Same action, same gesture, everywhere
- Rule: An operation that exists in several places (delete, rename, reorder, save, cancel, undo) is invoked the same way, with the same key, position and confirmation behaviour, in all of them.
- Why: Consistency at the level of keystrokes and clicks is what allows an action to become automatic, and automatic habits fire regardless of context.
- Applies to: flows
- Check by eye: Perform the same operation on two object types and compare the steps.
- Check by tool: Compare keyboard shortcuts, button order and confirm-dialog presence for like-named actions across views.
- Severity when broken: major
- Source: Ch. 11, consistency; confidence high.

### MIND-46 Make exploring safe
- Rule: Mistakes are hard to make, are shown clearly when made, and can be undone; destructive actions are either reversible or guarded in proportion to the loss.
- Why: People learn an interface by trying things only when the risk is low; in a risky interface they keep to the few paths they know.
- Applies to: errors
- Check by eye: For each destructive or far-reaching action, find the undo, the trash or the specific confirmation.
- Check by tool: Check that delete actions are followed by an undo affordance or a recoverable state, and that irreversible ones open a confirmation naming the object.
- Severity when broken: blocker
- Source: Ch. 11, low-risk environment; confidence high.

### Decision making (chapter 12)

### MIND-47 Support the decision: show the options, the data and the comparison
- Rule: Where the user must choose (a plan, a template, a setting with consequences), all options are visible together, with unbiased comparable data, with the comparison and arithmetic done for them.
- Why: People decide by the automatic system on whatever is vivid and available; a decision aid supplies what that system leaves out.
- Applies to: content
- Check by eye: On a plan or option picker, check that alternatives sit side by side on the same attributes and that totals and differences are computed.
- Check by tool: Check that option cards share the same attribute rows and that prices show the same period and currency.
- Severity when broken: major
- Source: Ch. 12, decision support; confidence high.

### MIND-48 Do not exploit framing, anchoring or loss aversion against the user
- Rule: Defaults, pre-selected options, urgency, scarcity cues, struck-through anchors and loss-framed copy are used only where they serve the user's own stated goal, and declining is as easy and as neutrally worded as accepting.
- Why: Framing, anchoring and loss aversion reliably shift choices without the user's awareness; the book treats persuasion as legitimate only when it is honest and aligned with the user's interest.
- Applies to: flows
- Check by eye: Look for pre-ticked paid add-ons, shaming decline links, fake countdowns, and a visually buried cancel path.
- Check by tool: Flag checkboxes checked by default in purchase or consent forms, countdown timers, and decline controls with markedly lower contrast or size than accept controls.
- Severity when broken: major
- Source: Ch. 12, exploiting strengths and weaknesses of human cognition, persuasive systems; confidence medium for the ethical framing.

### MIND-49 State consequences in concrete terms
- Rule: A message about risk or consequence says specifically what will happen to what (which items, how many, whether recoverable), not an abstract caution.
- Why: Vivid, specific information drives judgement far more than abstract statements or statistics.
- Applies to: errors
- Check by eye: Read each confirmation: does it name the object and the result, or just ask if the user is sure?
- Check by tool: Flag confirmation dialogs whose text matches generic patterns (are you sure, this cannot be undone) without an interpolated object name or count.
- Severity when broken: minor
- Source: Ch. 12, vividness; confidence medium.

### Hand-eye coordination (chapter 13)

### MIND-50 Make click targets big, and at least as big as they look
- Rule: Every interactive target is large enough to hit without slowing down, and its active area covers the whole visible shape, including the label of a checkbox or radio and the full width of a menu or list row.
- Why: Fitts's law: pointing time rises with the log of distance divided by target width (T = a + b log2(1 + D/W)), so small or partly dead targets cost time and cause misses.
- Applies to: accessibility
- Check by eye: Look for tiny icon buttons, text-only links as primary actions, and rows where only the text is clickable.
- Check by tool: Measure bounding boxes of interactive elements; flag under 24 by 24 CSS px (and under 44 by 44 on touch); check inputs have an associated label element; compare the clickable box with the visible box of buttons and rows.
- Severity when broken: major
- Source: Ch. 13, Fitts's law implications; confidence high for the rule. The pixel figures are from WCAG and platform guidance, not the book.

### MIND-51 Separate targets, most of all destructive from routine
- Rule: Adjacent targets have clear space between them, and a destructive or irreversible control is not placed directly beside a frequent one.
- Why: Pointing ends with a correction phase whose error grows with speed; crowded targets turn small overshoots into wrong actions.
- Applies to: layout
- Check by eye: Look at toolbars, row action clusters and dialog footers for touching buttons and for delete next to edit or save.
- Check by tool: Measure gaps between neighbouring interactive boxes; flag gaps under about 8 px, and destructive actions adjacent to the primary action without separation.
- Severity when broken: major
- Source: Ch. 13; confidence high for spacing, the 8 px figure is a working threshold and not the author's.

### MIND-52 Put frequent targets near the pointer or on an edge
- Rule: The most used controls are close to where the pointer usually is for that task (context menus, inline actions, floating toolbars) or pinned to a screen edge or corner.
- Why: Distance is the other half of Fitts's law, and a target on a screen edge behaves as if infinitely deep because the pointer stops there.
- Applies to: layout
- Check by eye: Trace the pointer travel for the commonest action sequence; long diagonal trips between the work area and its controls fail.
- Check by tool: Compute the distance between the element acted on and its action controls; flag frequent actions far from their object.
- Severity when broken: minor
- Source: Ch. 13; confidence high. The edge benefit applies to full-screen and OS chrome more than to a page inside a browser window; see Dated or contested.

### MIND-53 Do not make users steer through narrow corridors
- Rule: Cascading menus, hover-revealed panels, sliders and drag paths give a wide, short path; a submenu does not close when the pointer cuts the corner, and deep pull-right cascades are avoided.
- Why: Steering law: time to move along a constrained path rises with its length divided by its width (T = a + b L/W).
- Applies to: navigation
- Check by eye: Open each flyout and move diagonally toward a sub-item; note whether it collapses. Count cascade levels.
- Check by tool: Measure menu item height and submenu depth; test hover menus with a diagonal pointer path and a short dwell; flag menus more than two levels deep and slider tracks thinner than their thumb's hit area.
- Severity when broken: minor
- Source: Ch. 13, steering law; confidence high.

### Time requirements (chapter 14)

Time constants the chapter lists (approximate, from prior knowledge cross-checked against the fetched notes; confidence medium on individual values):

| Human constant | Duration |
| --- | --- |
| Shortest gap of silence detectable in a sound | about 1 ms |
| Shortest visual stimulus that can affect us (subliminally) | about 5 ms |
| Smallest noticeable lag in ink following a stylus | about 10 ms |
| Longest interval at which successive clicks fuse into a tone | about 20 ms |
| Longest interval at which successive images fuse into motion | about 50 ms |
| Flinch reflex | about 80 ms |
| Lag between a visual event and full perception of it; a saccade | about 100 ms |
| Longest interval between two events still perceived as cause and effect | about 140 ms |
| Skilled reader comprehending a printed word | about 150 ms |
| Subitising up to four or five items (about 50 ms per item) | about 200 ms |
| Editorial window in which the brain orders events | about 200 ms |
| Identifying a visually presented object | about 250 ms |
| Counting items beyond four, per item | about 300 to 500 ms |
| Attentional blink after recognising an object | about 500 ms |
| Visual-motor reaction to an unexpected event | about 700 ms |
| Longest comfortable gap in conversation | about 1 s |
| Unbroken attention to a single unit task | 6 to 30 s |
| Critical decision in an emergency | 1 to 5 min |

### MIND-54 Acknowledge every action within 0.1 second
- Rule: Within about 100 ms of a click, tap or keypress, the interface shows that the input was received (pressed state, selection, a busy indicator), even if the result will take longer.
- Why: About 100 to 140 ms is the limit for perceiving cause and effect; later feedback feels disconnected, and users click again.
- Applies to: feedback and state
- Check by eye: Click each button on a throttled connection; anything that sits unchanged before responding fails.
- Check by tool: Measure time from input event to next paint that changes the target or shows a busy state (Interaction to Next Paint or a performance trace); flag above 100 ms.
- Severity when broken: major
- Source: Ch. 14, the 0.1 s deadline; confidence high.

### MIND-55 Keep hand-eye feedback inside 0.1 second, ink inside 10 ms
- Rule: Dragging, resizing, scrolling, slider movement and pointer tracking update within 100 ms and animate with no more than about 100 ms between frames (smooth motion needs far less); drawing or handwriting ink lags by no more than about 10 ms.
- Why: Perceptual-motor loops break down when visual feedback lags the hand; ink lag is noticeable at about 10 ms.
- Applies to: feedback and state
- Check by eye: Drag a block, resize a panel, scroll a long list; the object should stay under the pointer.
- Check by tool: Record a performance trace during drag and scroll; flag long tasks over 50 ms and frame intervals over 100 ms.
- Severity when broken: major
- Source: Ch. 14, 0.01 s and 0.1 s deadlines; confidence medium on exact figures.

### MIND-56 Show a busy indicator for anything that blocks input past 0.1 second
- Rule: Any operation that makes the interface or a control unresponsive for more than about 100 ms shows a busy state on or beside the thing that is busy.
- Why: Without it, the user cannot tell working from broken once the causality window has passed.
- Applies to: feedback and state
- Check by eye: Submit forms and trigger loads on a slow connection; look for a disabled or spinning state at the control.
- Check by tool: Throttle the network; after a submit, check for aria-busy, a disabled attribute, or a spinner element within 100 ms and until completion.
- Severity when broken: major
- Source: Ch. 14; confidence high.

### MIND-57 Finish or show progress within 1 second
- Rule: A requested operation (open a view, apply a change, navigate) either completes within about 1 s or, by then, shows a progress indicator with some estimate of how long it will take.
- Why: About 1 s is the longest gap a conversation tolerates before the other party seems to have stopped responding; beyond it attention drifts.
- Applies to: feedback and state
- Check by eye: Time each common action; over a second with only a bare spinner fails.
- Check by tool: Measure action-to-settled time; for durations over 1 s check for a progressbar role or a step or time message, not only an indeterminate spinner.
- Severity when broken: major
- Source: Ch. 14, the 1 s deadline; confidence high.

### MIND-58 Give users at least a second with important information
- Rule: After presenting something the user must notice, the interface does not replace or follow it with something else for at least about 1 s (and half a second is too soon), and important notices do not auto-dismiss before they can be read.
- Why: The attentional blink (about 500 ms) and reaction time to unexpected events (about 700 ms) mean a second item shown too soon is not perceived.
- Applies to: feedback and state
- Check by eye: Watch for toasts that flash by, results that are instantly overwritten, and two notices arriving at once.
- Check by tool: Measure toast lifetime against its word count; flag auto-dismiss under a few seconds and messages replaced within 1 s.
- Severity when broken: minor
- Source: Ch. 14, 1 s deadline entries; confidence medium.

### MIND-59 Keep each unit task under about 10 seconds
- Rule: One step of a multi-step flow, one form page, one edit, completes (including system time) within about 10 s; anything the system does longer than that runs in the background, shows determinate progress and can be cancelled.
- Why: People attend to one unit task for roughly 6 to 30 s; a longer wait makes them switch tasks and lose the thread.
- Applies to: flows
- Check by eye: Time each step of the core flows; note any wait where you would reach for another tab, and whether you can cancel it.
- Check by tool: Measure step durations in a scripted walkthrough; for operations over 10 s check for a determinate progressbar, a cancel control and a non-blocked UI.
- Severity when broken: major
- Source: Ch. 14, the 10 s deadline; confidence high.

### MIND-60 Make progress indicators truthful and human
- Rule: A progress indicator shows work remaining over the whole operation (not per sub-step), starts slightly above empty, moves steadily, does not sit at full for long, and states time in rounded human terms (about 2 minutes, not 118 seconds).
- Why: Users judge waits by the indicator; one that restarts, stalls at 100 percent or shows false precision is read as broken or dishonest.
- Applies to: feedback and state
- Check by eye: Watch a long operation end to end; note resets, long stalls and a full bar that lingers.
- Check by tool: Sample aria-valuenow over time; flag decreases, long plateaus at the maximum and a start value of zero held for more than a second.
- Severity when broken: minor
- Source: Ch. 14, progress indicator guidelines (after McInerney and Li); confidence medium.

### MIND-61 Show the important part first and do the rest later
- Rule: A slow view renders what the user needs first (text and structure before images, the visible part before the rest), accepts input meanwhile, and does heavy or optional work in the background or during idle time.
- Why: Perceived responsiveness depends on meeting the deadlines for what the user is attending to, not on total completion time.
- Applies to: feedback and state
- Check by eye: Load on a slow connection: is there readable, usable content early, or a blank page until everything arrives?
- Check by tool: Measure first contentful paint, largest contentful paint and time to interactive; flag blocking spinners over whole pages and input blocked during background saves.
- Severity when broken: major
- Source: Ch. 14, techniques for responsiveness; confidence high.

### MIND-62 Never let background work interrupt typing or direct manipulation
- Rule: Autosave, validation, sync and re-rendering wait for a pause in input and never steal focus, block keystrokes, move the caret or shift the layout under the pointer.
- Why: Input feedback has the tightest deadlines (0.1 s); spending them on work the user did not ask for breaks the perceptual-motor loop.
- Applies to: forms
- Check by eye: Type quickly in an autosaving field and drag while a save runs; watch for dropped characters, caret jumps and stutter.
- Check by tool: Script rapid typing and assert the final value and caret position; trace for long tasks during input; check focus does not change without user action.
- Severity when broken: blocker
- Source: Ch. 14, timing of background work; confidence medium.

## Review questions

1. What does a user arriving with their most common goal expect to see here, and is it where they will look, in their words?
2. If I squint, do the groups I see match the groups that exist? Does anything look related that is not?
3. Would every distinction on this screen survive greyscale and a red-green deficiency?
4. When this action fails, where exactly is the user looking, and how far from that point does the message appear?
5. What on this screen moves, blinks or pops up, and has each earned it?
6. How much of this text must actually be read for the task to succeed? Could a label or default replace it?
7. What must the user remember from the previous screen to use this one?
8. Is there any mode here? How would a user know which one they are in without looking away from their work?
9. Which values is the user asked to type that they could have picked?
10. Is each thing called the same name everywhere, and is each name used for one thing?
11. Is any label describing the implementation instead of the task?
12. What arithmetic, conversion or diagnosis is left to the user?
13. After the user gets what they came for, what cleanup is left, and who does it?
14. What can a newcomer safely try here, and what happens if they try the wrong thing?
15. Does this choice screen help a good decision, or does it steer by default, anchor or framing? Is declining as easy as accepting?
16. Are the frequent targets large, separated and near the work? Is any dangerous control beside a routine one?
17. Is every input acknowledged within 0.1 s, every operation finished or given a progress estimate within 1 s, and every unit task done within 10 s?
18. During a long operation, can the user keep working, see how much remains, and cancel?

## Anti-patterns

- Swapped buttons: the same actions in a different order or position on a sibling screen.
- Looks-the-same next page: a result or step so similar to the previous screen that users think nothing happened.
- Cry-wolf confirmation: a dialog on every routine action, clicked through unread.
- Far-corner error: a message placed away from the control that caused it, in muted colour, unseen.
- Decorative red: the error colour spent on ordinary emphasis so it no longer signals error.
- Blink and wiggle: continuous motion used to draw the eye to non-urgent content.
- Hue-only coding: status told by colour alone, or by two near-identical tints.
- Shimmering pair: saturated opponent colours as text and background.
- Wall of text: unstructured prose where a list, table or heading set was needed.
- Shouting caps and centred paragraphs: typography that defeats automatic reading.
- Geek speak: implementation terms, codes and internal names in user-facing text.
- Memory test: a value shown on one screen and required on another where it is not shown.
- Vanishing instructions: guidance that closes as soon as the user starts following it.
- Hidden mode: the same action doing different things with no strong indicator.
- Recall and type: a text box where a list of known values could have been shown.
- Mystery icon: an unlabelled pictogram with no established meaning.
- Synonym drift: two words for one concept, or one word for two.
- User as calculator, user as debugger: sums, conversions and fault-finding left to the person.
- Forgotten loose end: a cleanup step the flow leaves to memory after the goal is achieved.
- Loaded choice: pre-ticked extras, shaming decline text, false urgency, a buried cancel.
- Postage-stamp target: a small control, or one whose label or padding is not clickable.
- Delete beside save: a destructive control touching a frequent one.
- Collapsing cascade: a pull-right menu that closes when the pointer cuts the corner.
- Dead click: no visible acknowledgement within 0.1 s, followed by a second click.
- Naked spinner: an indeterminate indicator on a wait of many seconds, with no estimate and no cancel.
- Lying progress bar: resets per phase, stalls at 100 percent, or reports false precision.
- Typing hijack: autosave or validation that drops keystrokes, moves the caret or steals focus.

## Dated or contested

- Working-memory capacity. The book replaces Miller's seven with about four plus or minus one (three to five). This is the better figure, but neither number is a rule for how many menu items or nav links to show: menus are recognition, not recall. Apply the limit only to what users must hold in mind across steps.
- System 1 and System 2. The two-system account and several priming and bias findings the chapter leans on have been weakened by replication failures (social priming most of all). Keep the practical rules (do the arithmetic for the user, support comparison) and do not treat effect sizes of specific biases as settled.
- Reserve red for errors. Sound as a principle, but red means good fortune or carries no error meaning in some cultures, and many brands are red. Where the brand is red, hold the principle by giving errors their own consistent colour, symbol and wording.
- Screen edges and corners as infinite targets. True for OS-level chrome and full-screen applications with a mouse. A web page sits inside a browser window, so its own edges are not screen edges, and the effect does not exist on touch screens. Use the Fitts guidance on size, distance and spacing; discount the edge advice for web content.
- Pie and pop-up menus over pull-down menus. Faster by Fitts's law but unconventional on the web and poorly supported for keyboard and assistive technology. Prefer a conventional menu with large rows, a forgiving hover path and full keyboard support.
- Target sizes. The book gives laws, not pixel minimums. For pass or fail thresholds use WCAG 2.2 (24 by 24 CSS px minimum, 44 by 44 for the enhanced level) and platform touch guidance (44 pt or 48 dp).
- Colour contrast. The book argues from physiology and does not give ratios. Use WCAG contrast thresholds (4.5 to 1 for body text, 3 to 1 for large text and UI components) as the measurable check.
- Response-time deadlines. The 0.1 s, 1 s, 10 s tiers trace back to Miller (1968) and Card, Moran and Newell, and are orders of magnitude, not measured cut-offs. Modern web targets are tighter in places (Interaction to Next Paint good at 200 ms or less, frames at 16 ms for smooth animation, largest contentful paint at 2.5 s). Use the book's tiers to decide what kind of feedback is owed, and the web metrics as the numbers a tool checks.
- Motion to draw attention. Flashing and wiggling conflict with accessibility requirements: honour reduced-motion preferences, never flash more than three times a second, and give any motion longer than five seconds a pause control.
- Sound as feedback and the 1 ms and 10 ms audio and ink deadlines. Rarely relevant to web dashboards and editors; apply only where the product has audio or stylus input.
- Visited-link colouring. Useful on content and documentation sites; not expected in application navigation, where current-location marking does the job.
- Passwords. The memory argument stands, and current practice goes further: passkeys, password managers and single sign-on remove the memory burden instead of easing it. Security questions, which the book tolerates if user-chosen, are now discouraged outright.
- Icons faster than words. Holds only for icons users already know. Usability testing since has consistently favoured icon plus label for anything outside a small universal set.
- Persuasion and habit formation (3rd edition additions). The book describes these techniques and urges ethical use; current consumer-protection rules in several jurisdictions treat pre-ticked boxes, confirm-shaming and obstructed cancellation as unlawful dark patterns. Treat them as failures, not as trade-offs.
