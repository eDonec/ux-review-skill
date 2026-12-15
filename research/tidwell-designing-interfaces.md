# TIDWELL: Designing Interfaces

## Resource

"Designing Interfaces: Patterns for Effective Interaction Design", 3rd edition, by Jenifer Tidwell, Charles Brewer and Aynne Valencia (O'Reilly, December 2019, about 600 pages, twelve chapters).

Thesis: good interfaces are assembled from recurring, named solutions (patterns), and each pattern is only right in a stated context. The book opens with how people actually behave with software (they explore, settle for good enough, postpone choices, build habits, forget) and then catalogues patterns for structure, navigation, layout, lists, actions, data, forms and mobile, each with a "use when" and a "why". A reviewer's job, in the book's terms, is to check that the pattern on screen matches the behaviour and context it was meant for.

## Sources read

Fetched or attempted on 2026-12-15:

- Web search results for the O'Reilly listing (https://www.oreilly.com/library/view/designing-interfaces-3rd/9781492051954/) confirmed authors, date, length, the third edition's focus on screen-based web and mobile design, and the chapter titles for chapters 1, 2, 10, 11 and 12. The preface snippet confirmed that this edition adds patterns about cognition and behaviour.
- Every attempt to read actual chapter text failed: the O'Reilly pages (index and ch01.html) returned 403, designinginterfaces.com failed on TLS, the Internet Archive is not reachable from this tool, and the TUM, TAMU, Schweitzer and Everand catalogue pages returned 403, 429, 410 or a bot wall.

So everything below the level of the chapter titles comes from prior knowledge of the book (second and third editions). Pattern names are the book's; rule wording, thresholds and checks are mine. Confidence marks reflect this: "high" means I am confident the pattern or principle is in the book as described; "medium" means the idea is in the book but the specific threshold or detail is my recollection or a reviewer-facing sharpening; "low" means I am inferring. No pattern list could be verified against the third edition's table of contents during this session.

## Core ideas

- A pattern is a solution in a context. The same accordion, wizard or carousel is correct on one screen and a defect on another; always ask what the "use when" is and whether this screen meets it.
- Users satisfice. They do not read the screen and pick the best option; they scan and take the first thing that looks good enough. Labels, order and visual weight decide what they pick.
- Exploration must be safe. People learn an interface by trying things, and they stop trying as soon as one attempt costs them work, money or embarrassment. Undo, cancel, back and non-destructive defaults are what make an interface learnable.
- People will not answer questions before they see value. Postpone every choice that is not needed now (deferred choices) and deliver a first success within seconds (instant gratification).
- Work is not linear. People change their mind midstream, build things in small increments, get interrupted and come back. State, drafts and re-entry matter as much as the happy path.
- Habit and spatial memory are real assets. Once a gesture, shortcut or control position is learned, changing it, or making the same gesture do something different elsewhere, causes errors.
- Every screen has one main job. The book sorts screens into overview (show a list or set), focus (show one thing), make (a tool for creating) and do (complete one task); mixing these without a dominant one produces clutter.
- Visual hierarchy is information. Size, position, density, contrast, whitespace and the Gestalt laws (proximity, similarity, continuity, closure) should let a user parse the page's structure before reading a word.
- Navigation is overhead. Every jump costs a context switch; keep the distance between related things short, show where the user is, and always provide a way out.
- Mobile is not a small desktop. Linearise, strip to what the mobile user needs, make targets finger-sized and avoid typing.

## Rules

### User behaviour (chapter 1)

### TIDWELL-01 Make exploration safe
- Rule: Any action a newcomer might try out of curiosity (opening a panel, switching a view, clicking an unfamiliar button, applying a filter or theme) must be reversible in one step by Back, Undo, Cancel or closing, with no data lost. Fails when trying something leaves the user in a state they cannot leave without losing work.
- Why: People learn by trial; one punished attempt stops exploration for the rest of the session (Safe Exploration).
- Applies to: flows
- Check by eye: Walk the screen clicking everything non-destructive; after each, can you get back to exactly where you were? Look for popups without close, mode switches that discard edits, pages that reset a form on Back.
- Check by tool: Script click-then-Back or click-then-Escape on each control and diff form values, scroll position and URL before and after; flag dialogs with no close control or no Escape handler.
- Severity when broken: major
- Source: ch. 1, Safe Exploration; high.

### TIDWELL-02 Deliver a first success within seconds
- Rule: A new user must be able to do the product's core action, or see a meaningful result, on the first screen or two, before registration walls, long tours, configuration or lengthy reading. Fails when the first session is all setup.
- Why: Early success builds the confidence to invest further effort (Instant Gratification).
- Applies to: onboarding
- Check by eye: Count the screens and required fields between landing and the first real outcome. Is the starting point obvious and pre-filled with something usable (a template, sample data)?
- Check by tool: Count required inputs and navigations before the first primary-action result; measure time to first interactive content.
- Severity when broken: major
- Source: ch. 1, Instant Gratification; high.

### TIDWELL-03 Design for scanning and "good enough" choices
- Rule: The correct next action must be the most visually obvious candidate and its label must be short and unambiguous, because users take the first plausible option. Fails when a wrong-but-plausible control is more prominent than the right one, or when the user must read a paragraph to choose.
- Why: Users satisfice instead of evaluating all options; parsing a complex screen is work they avoid.
- Applies to: visual hierarchy
- Check by eye: Squint test: which control draws the eye first, and is it the one most users need? Are labels action words, or vague ("Submit", "OK", "Manage")? Is the path back cheap if they guess wrong?
- Check by tool: Compare computed size, contrast and position of the primary action against other buttons; flag multiple primary-styled buttons in one view; flag button labels from a vague-word list.
- Severity when broken: major
- Source: ch. 1, Satisficing; high.

### TIDWELL-04 Let users change course midstream
- Rule: A user in the middle of one task must be able to start another, or leave, and return without losing what they entered. Avoid modes that lock the rest of the interface unless the task truly must be finished first. Fails when leaving a half-done form or flow silently discards it.
- Why: Goals shift during use; interfaces that trap users in a path are abandoned.
- Applies to: flows
- Check by eye: Start a flow, navigate elsewhere, come back. Is the work still there (draft, autosave, restored state)? Are global navigation and search still reachable mid-task?
- Check by tool: Fill a form, navigate away and back, compare values; check for an unsaved-changes guard or draft persistence; detect full-screen modals that remove navigation.
- Severity when broken: major
- Source: ch. 1, Changes in Midstream; high.

### TIDWELL-05 Defer every choice that is not needed now
- Rule: Ask only for what the current step needs. Optional fields, preferences, profile details and account creation are postponed, skippable or given a default, and it is clear that they can be set later and where. Fails when the user must decide something they cannot yet judge.
- Why: People want the task done and do not have the knowledge to answer setup questions up front (Deferred Choices).
- Applies to: forms
- Check by eye: For each field or question ask "what breaks if this is asked later?" Look for required marks on things that are really optional, forced sign-up before value, and no "skip" or "do this later".
- Check by tool: Count required versus optional fields per step; flag flows where registration precedes the first primary action; look for skip controls.
- Severity when broken: major
- Source: ch. 1, Deferred Choices; high.

### TIDWELL-06 Support building in small steps
- Rule: In any creation tool (editor, builder, form designer, query builder) the user can make a small change, see the result at once, and continue, with work kept consistent and saved along the way. Fails when the result is visible only after a separate compile, publish or page reload, or when a partial artefact is rejected as invalid.
- Why: Makers work incrementally and iterate on feedback; long edit-to-result loops break flow (Incremental Construction).
- Applies to: feedback and state
- Check by eye: Change one property; how long until the canvas or preview reflects it? Can an incomplete artefact be saved?
- Check by tool: Measure the time from an input event to the preview DOM change; check that save is accepted with empty optional parts.
- Severity when broken: major
- Source: ch. 1, Incremental Construction; high.

### TIDWELL-07 Never make a habitual gesture mean two things
- Rule: The same shortcut, gesture, button position or label does the same thing everywhere in the product, and matches platform convention. Confirmation dialogs are not used for frequent actions. Fails when a key or position that is harmless in one context is destructive in another, or when the primary and cancel buttons swap sides between dialogs.
- Why: Repeated actions become reflexes performed without reading; inconsistency turns a reflex into an error, and users click through routine confirmations without seeing them (Habituation).
- Applies to: flows
- Check by eye: Compare button order and labels across all dialogs; compare what Enter, Escape, Ctrl/Cmd+S, Ctrl/Cmd+Z do in each context; note any confirm dialog that appears on an everyday action.
- Check by tool: Collect every dialog's button order, labels and default; diff across the app. List keyboard handlers per view and flag the same key bound to different commands.
- Severity when broken: major
- Source: ch. 1, Habituation; high.

### TIDWELL-08 Keep things where users left them
- Rule: Controls, menu items and navigation entries keep a stable position and order between visits and between states; lists the user arranged stay arranged. Do not reorder menus adaptively, and do not move a button when its label or state changes. Fails when an element's place depends on recency, personalisation or content length.
- Why: People find things by remembered location more than by reading (Spatial Memory).
- Applies to: layout
- Check by eye: Compare the same screen in two states (empty versus full, logged-in roles, after an action). Did any persistent control move? Are "smart" menus reshuffling?
- Check by tool: Record bounding boxes of persistent controls across states and viewports of the same breakpoint; flag shifts. Flag layout shift after load (CLS).
- Severity when broken: minor
- Source: ch. 1, Spatial Memory; high.

### TIDWELL-09 Let users leave reminders for their future selves
- Rule: Where work spans sessions, the product offers at least one way to mark something for later: drafts, unread or flagged states, bookmarks or favourites, windows or tabs left open, notes, a resumable "continue where you left off". It never clears such markers on its own. Fails when returning users cannot tell what they were in the middle of.
- Why: People plan to do things later and rely on artefacts in the environment to remember (Prospective Memory).
- Applies to: feedback and state
- Check by eye: Leave an unfinished item, sign out and in. Does anything show it is unfinished? Are drafts, unpublished changes and pending items distinguishable in lists?
- Check by tool: Look for draft or status indicators in list rows; check that state survives reload (URL, storage or server).
- Severity when broken: minor
- Source: ch. 1, Prospective Memory; high.

### TIDWELL-10 Streamline anything done repeatedly
- Rule: An operation a user will perform many times in a row (adding rows, tagging, approving, editing a set of similar items) costs one click or keystroke per repetition, or can be applied in bulk. Fails when each repetition needs a dialog, a page load, or re-entering the same values.
- Why: Repetitive work is tedious and error-prone; small per-item costs multiply (Streamlined Repetition).
- Applies to: flows
- Check by eye: Do the same task ten times. Count clicks per item. Is there multi-select, bulk action, duplicate, "save and add another", find-and-replace, remembered last values?
- Check by tool: Detect multi-select checkboxes and bulk-action bars on list views; count interactions per repeated item in a scripted run.
- Severity when broken: major
- Source: ch. 1, Streamlined Repetition; high.

### TIDWELL-11 Make everything work from the keyboard
- Rule: Every function is reachable and operable with the keyboard alone, with a logical tab order, visible focus, standard keys (Tab, arrows, Enter, Space, Escape) and Enter submitting the default action in forms and dialogs. Fails when any control needs a pointer.
- Why: Expert users are faster on the keyboard, and some users cannot use a pointer at all (Keyboard Only).
- Applies to: accessibility
- Check by eye: Unplug the mouse and complete the main task. Is focus always visible? Does Tab follow reading order? Can drag-and-drop be done another way?
- Check by tool: Tab through the page and record focus order versus DOM and visual order; flag clickable elements that are not focusable, missing focus styles, positive tabindex values, focus traps without Escape.
- Severity when broken: blocker
- Source: ch. 1, Keyboard Only; ch. 8 keyboard actions; high.

### Information architecture and application structure (chapter 2)

### TIDWELL-12 Give every screen one dominant job
- Rule: A reviewer can name each screen as one of: an overview of many things, a focus on one thing, a tool for making something, or a place to complete one task. The layout gives most of its area and weight to that job. Fails when a screen cannot be classified or gives equal weight to several jobs.
- Why: The book's system of screen types (overview, focus, make, do) is what lets users predict what a page is for.
- Applies to: layout
- Check by eye: State the screen's job in five words. Does the largest region serve it? Is anything unrelated competing?
- Check by tool: Compute the share of viewport area held by the main region versus side regions; flag pages with no single region above roughly half the content area.
- Severity when broken: major
- Source: ch. 2, screen types; high for the idea, medium for the area threshold.

### TIDWELL-13 Organise content by a scheme the user would recognise, with no overlaps and no gaps
- Rule: Categories in navigation, settings and lists follow one visible ordering principle (alphabetical, numeric, time, location, hierarchy, or category/facet), are mutually exclusive and together cover everything. Fails when an item could plausibly live in two sections, when a "Misc", "Other" or "More" bucket holds important things, or when order is arbitrary.
- Why: Users predict where something is from the scheme; overlapping or leaky categories force guessing.
- Applies to: navigation
- Check by eye: For five tasks, predict which section holds them before looking. Read the section labels as a set: same grammatical form, same level of abstraction? Any item duplicated or orphaned?
- Check by tool: Extract nav and settings labels; flag duplicates, catch-all names, and sibling lists with mixed sort order.
- Severity when broken: major
- Source: ch. 2, organising information, MECE; high.

### TIDWELL-14 Offer feature, search and browse on content-heavy entry pages
- Rule: A home or landing page over a large body of content (a library, catalogue, template gallery, help centre) presents three things together: one or a few featured items, a search box, and a browsable list of categories. Misused when the collection is small (search over twelve items is noise) or when the featured slot is a rotating banner nobody controls.
- Why: Different visitors arrive knowing exactly what they want, roughly what they want, or nothing; the three parts serve each.
- Applies to: navigation
- Check by eye: On the entry page of any collection with more than a screenful of items, is there a search field, a category list and something highlighted?
- Check by tool: Detect a search input (role search or type search), a category nav and a hero region on collection index pages; count items to judge whether search is warranted.
- Severity when broken: minor
- Source: ch. 2, Feature, Search, and Browse; high.

### TIDWELL-15 Use a dashboard only for monitoring, and make it scannable
- Rule: A dashboard shows a small set of current, related, decision-relevant measures on one screen without scrolling where possible, most important top-left, each widget titled and linking to its detail. Misused when it is a dumping ground of every available metric, a decorative landing page, or a set of charts nobody acts on.
- Why: The pattern exists for users who need to see status at a glance on a regular basis; anything that needs reading defeats it.
- Applies to: layout
- Check by eye: Can you say what is going well and what needs attention within five seconds? Does each tile answer a question the user actually has? Are there empty or zero-state widgets for new accounts?
- Check by tool: Count widgets and total page height against viewport; check each widget has a heading and a link to detail.
- Severity when broken: minor
- Source: ch. 2, Dashboard; high.

### TIDWELL-16 Build creation tools as canvas plus palette
- Rule: A visual editor puts the work on a large central canvas and the things to add or apply in a palette beside it, with items recognisable by icon and label, addable by click and by drag, and the result visible immediately. Misused when the palette covers the canvas, when palette icons are unlabelled and not standard, or when adding an item needs a dialog first.
- Why: It mirrors the familiar drawing-tool model and supports incremental construction with direct manipulation.
- Applies to: layout
- Check by eye: Is the canvas the largest region? Is the palette always available without hiding the work? Can an item be added without dragging?
- Check by tool: Compare canvas area to total viewport; check palette items have accessible names and a non-drag activation path.
- Severity when broken: major
- Source: ch. 2, Canvas Plus Palette; high.

### TIDWELL-17 Use a wizard only for long, unfamiliar, branching tasks
- Rule: A step-by-step flow fits when the task is done rarely, the user lacks the knowledge to order it themselves, and later steps depend on earlier answers. Each step has one topic, steps are few, Back keeps data, and progress is shown. Misused for tasks experts repeat (it slows them and hides context), for a short form split into pages for looks, or when the user cannot see or change earlier answers.
- Why: A wizard trades user control for guidance; that trade only pays off for novices on complex tasks.
- Applies to: flows
- Check by eye: Would a single well-grouped page do? Is there a step indicator, a working Back, and a review before the irreversible step? Can an expert skip or jump?
- Check by tool: Count steps and fields per step; test Back preserves values; detect a progress indicator.
- Severity when broken: major
- Source: ch. 2, Wizard; high.

### TIDWELL-18 Make settings findable, grouped and safe to change
- Rule: Settings live in one predictable place, are grouped into titled categories of manageable size in user language, show their current value without opening anything, and make it obvious whether a change applies immediately or needs Save (one model throughout). Misused when settings are scattered across screens, grouped by internal system structure, or mixed apply models are used on the same page.
- Why: Settings are visited rarely, so users rely on convention and labels, not memory.
- Applies to: forms
- Check by eye: Is the settings entry where convention puts it (account menu, gear)? Do group names match user tasks? After toggling something, do you know whether it took effect?
- Check by tool: Detect mixed patterns on one page (autosaving toggles beside a Save button); count controls per group; check for save confirmation feedback.
- Severity when broken: major
- Source: ch. 2, Settings Editor; high.

### TIDWELL-19 Put help where the question arises, in layers
- Rule: Help is layered from light to heavy: self-explanatory labels first, then inline hints and tooltips, then contextual help links or panels, then full documentation and human support. A confused user never has to leave the screen to learn what a control does. Misused when a tour or manual is used to patch an unclear interface.
- Why: Users rarely go looking for help; the nearer and smaller it is, the more likely it gets used.
- Applies to: content
- Check by eye: For the three least obvious controls on the screen, is there an explanation within the control's vicinity? Is there a route to full help from every screen?
- Check by tool: Look for descriptions tied to inputs (aria-describedby, title, help text nodes) and a help link in global chrome.
- Severity when broken: minor
- Source: ch. 2, Help Systems; high.

### Navigation and wayfinding (chapter 3)

### TIDWELL-20 Show where the user is, always
- Rule: Every page carries signposts: a page title that matches the link that led there, the current item highlighted in global and local navigation, and breadcrumbs when the hierarchy is three or more levels deep. Fails when a user dropped onto the page from a search engine or shared link could not say where in the product they are.
- Why: Wayfinding depends on signposts; without them every navigation step needs re-orientation.
- Applies to: navigation
- Check by eye: Cover the URL bar. Can you name the section and the page? Does the heading repeat the words of the link you clicked?
- Check by tool: Check for exactly one h1, a nav item with aria-current, a breadcrumb nav on deep pages, and compare link text to destination h1 and title.
- Severity when broken: major
- Source: ch. 3, signposts, Breadcrumbs; high.

### TIDWELL-21 Keep navigational distance short
- Rule: The things users do most often are reachable in one or two steps from where they usually are, and pairs of pages commonly used together link directly to each other. Fails when a frequent task requires going up to a hub and back down each time (pogo-sticking), or when routine actions sit three or more levels deep.
- Why: Each jump is a context switch with a cognitive and time cost; the book treats navigation as pure overhead to be minimised.
- Applies to: navigation
- Check by eye: List the top five tasks and count clicks from the home screen and from each other. Are there next and previous links between siblings?
- Check by tool: Crawl internal links and compute click depth to key pages; flag key pages deeper than three.
- Severity when broken: major
- Source: ch. 3, design considerations (keep distances short), Pyramid; high for the principle, medium for the depth threshold.

### TIDWELL-22 Match the navigation model to the content's shape
- Rule: The structure used fits the task: hub and spoke for separate self-contained tools (common on mobile), fully connected global navigation for a handful of peer sections, a multi-level tree for large sites, step by step for sequences, pyramid (hub plus next, previous and up links) for browsing a set of sibling items. Fails when, for example, sibling items in a sequence can only be reached by returning to the list, or a deep tree is forced into a flat tab bar.
- Why: Each model has a known cost profile; a mismatch shows up as dead ends or excessive back-and-forth.
- Applies to: navigation
- Check by eye: Sketch the site map from the UI alone. Does it look like one of the models, or an accident? In a gallery, article series or record detail, are there next and previous?
- Check by tool: Detect rel next/prev or sibling links on detail pages; count top-level nav items and levels.
- Severity when broken: major
- Source: ch. 3, navigational models, Pyramid; high.

### TIDWELL-23 Give first-time and occasional visitors a few clear entry points
- Rule: The first screen of a product or section offers a small number of prominent, task-worded doors (roughly two to five) covering what most people come to do, with everything else visually secondary. Misused when the entry screen offers dozens of equal links, or a single vague "Get started" that hides what will happen.
- Why: Newcomers do not know the product's vocabulary; a few obvious starts prevent paralysis.
- Applies to: onboarding
- Check by eye: On the first screen and on empty states, are the main starting actions obvious within three seconds and phrased as user goals?
- Check by tool: Count primary-styled calls to action above the fold; flag zero or more than about five.
- Severity when broken: major
- Source: ch. 3, Clear Entry Points; high, the count is my sharpening (medium).

### TIDWELL-24 Reserve modal panels for decisions that must block
- Rule: A modal is used only when the product cannot proceed without the user's answer or when a short, self-contained sub-task benefits from focus. It has one clear way forward, one clear way out (close, Cancel, Escape), and is never stacked on another modal. Misused for information that could be inline, for marketing interruptions, for long multi-section forms, or when the user needs to consult the page beneath.
- Why: Modals cut off all other navigation; that cost is justified only when attention must be forced.
- Applies to: flows
- Check by eye: For each dialog ask "could this have been inline or a side panel?" Does it block content the user needs to answer it? Are there modals on page load?
- Check by tool: Detect role dialog elements, count them per flow, check each has a labelled close, Escape handling, focus trap and focus return; flag nested dialogs and dialogs opened without user action.
- Severity when broken: major
- Source: ch. 3, Modal Panel; high.

### TIDWELL-25 Provide an escape hatch from every constrained place
- Rule: Any page or state with reduced navigation (a wizard, checkout, full-screen editor, error page, modal, embedded or deep-linked view) shows an obvious, always-present control that returns the user to a known place. Fails when the only way out is the browser's Back button or closing the tab.
- Why: A guaranteed exit is what lets users enter limited-navigation areas without fear.
- Applies to: navigation
- Check by eye: On each stripped-down screen, find the exit in under two seconds. Do error and 404 pages link home? Does the logo link home?
- Check by tool: Check that pages without global nav contain a link to a root or parent route; check 404 and error templates for links.
- Severity when broken: major
- Source: ch. 3, Escape Hatch; high.

### TIDWELL-26 Make important states addressable by URL
- Rule: A specific state the user would want to return to or share (a selected item, a tab, a filter set, a position in a document, a step that is safe to resume) is captured in the URL and restored on load. Fails when the URL stays the same while the meaningful content changes, or a shared link opens the default view.
- Why: Deep links let users bookmark, share and resume; they also make Back behave.
- Applies to: navigation
- Check by eye: Change tab, filter or selection, copy the URL into a new window. Same state? Does Back undo the last view change?
- Check by tool: Record URL before and after state-changing interactions; reload and diff the rendered state.
- Severity when broken: major
- Source: ch. 3, Deep Links; high.

### TIDWELL-27 Show progress through any multi-step process
- Rule: A sequence of pages shows all the steps, which one is current, and which are done, with step names not just numbers; completed steps can be revisited where that is safe. Misused when the number of steps shown changes midway, or the indicator is shown for a two-step task where it only adds noise.
- Why: Knowing how much remains lets users decide to continue and reduces abandonment.
- Applies to: feedback and state
- Check by eye: In step two of any flow, can you tell how many remain and what they are?
- Check by tool: Detect a step list with aria-current="step"; check step count is stable across the flow.
- Severity when broken: minor
- Source: ch. 3, Progress Indicator; high.

### TIDWELL-28 Use fat menus and sitemap footers for breadth, not as a substitute for structure
- Rule: A large multi-column menu fits a site with many well-categorised pages whose users benefit from seeing the range at once; items are grouped under headings, the panel fits the viewport, and it works by keyboard and touch (click or tap to open, not hover only). A sitemap footer fits when the page has room and users reach the bottom still looking. Misused when the menu is an ungrouped wall of links or opens on accidental hover.
- Why: Exposing more of the structure shortens navigation, but only if the exposed set is organised.
- Applies to: navigation
- Check by eye: Open the menu: are there group headings, fewer than a screenful of links, and no flicker when the pointer moves diagonally?
- Check by tool: Count links per menu panel and check group headings; test open by keyboard and by touch emulation; check panel height against viewport.
- Severity when broken: minor
- Source: ch. 3, Fat Menus, Sitemap Footer; high.

### TIDWELL-29 Animate transitions only to explain a change
- Rule: When a view changes position, scale or content abruptly (a panel opening, an item moving, zooming, navigating between levels), a short animation connects the before and after states; it is fast (a few hundred milliseconds at most), interruptible and honours the reduced-motion preference. Misused when animation is decorative, slow, or delays the next action.
- Why: A brief transition preserves the user's sense of place; a long one wastes time on every repetition.
- Applies to: feedback and state
- Check by eye: Does each motion show where something came from or went? Does any animation make you wait?
- Check by tool: Read computed transition and animation durations; flag those above about 400 ms on frequent interactions and any not disabled under prefers-reduced-motion.
- Severity when broken: minor
- Source: ch. 3, Animated Transition; high for the pattern, medium for the duration figure.

### Layout (chapter 4)

### TIDWELL-30 Make importance visible through size, position, contrast and space
- Rule: The most important content is largest or heaviest, placed top-left or centre (for left-to-right languages), and set off by whitespace; secondary content is visibly smaller or lighter. Headings outrank body, and no more than about three levels of emphasis compete in one region. Fails when everything has the same weight or when a minor element is the most prominent thing.
- Why: Visual hierarchy tells the reader what to look at first; flat or inverted hierarchy forces reading everything.
- Applies to: visual hierarchy
- Check by eye: Blur or squint at the screenshot. What stands out first, second, third? Is that the right order?
- Check by tool: Rank text nodes by computed font size, weight and contrast; compare with heading levels and with the primary action; flag pages where body and headings differ by less than a clear step, or with many distinct font sizes.
- Severity when broken: major
- Source: ch. 4, visual hierarchy; high.

### TIDWELL-31 Group by proximity and similarity, and align to a grid
- Rule: Related items sit closer to each other than to unrelated ones, share a visual treatment, and align on common edges; the space between groups is clearly larger than the space within them. A label is nearer to its own field than to the neighbouring one. Fails when spacing is uniform everywhere or elements almost-but-not-quite align.
- Why: Gestalt proximity, similarity, continuity and closure are how the eye infers structure without boxes and rules.
- Applies to: layout
- Check by eye: Can you see the groups without reading? Do you need the borders, or would whitespace alone do? Trace left edges down the page for stray offsets.
- Check by tool: Compare gap sizes within and between sibling groups; cluster left-edge x-coordinates and flag near-misses of a few pixels; measure label-to-own-field versus label-to-other-field distance.
- Severity when broken: major
- Source: ch. 4, Gestalt principles; high.

### TIDWELL-32 Keep one visual framework across all pages
- Rule: Every page of a product shares the same placement of navigation, titles and actions, the same grid, type scale, colours and component styling, so that only content changes between pages. Fails when the same kind of element looks or sits differently on different screens.
- Why: A consistent frame lets users learn the layout once and then attend to content; it also supports spatial memory.
- Applies to: layout
- Check by eye: Flip between five screens quickly. Do the header, title position and primary action stay put? Are there two styles of table, card or button for the same purpose?
- Check by tool: Compare bounding boxes of header, nav, page title and primary action across routes; count distinct font sizes, colours, radii and button styles across the app.
- Severity when broken: major
- Source: ch. 4, Visual Framework; ch. 11 on UI systems; high.

### TIDWELL-33 Give the main content centre stage
- Rule: The primary content or work area takes the largest share of the screen and the central position, with tools and secondary panels at the edges and visibly subordinate. Fails when side panels, banners or chrome take more area than the thing the user came for.
- Why: The eye is drawn to the dominant region; it should be the one that matters.
- Applies to: layout
- Check by eye: What proportion of the viewport is the actual document, list or canvas at a common laptop size?
- Check by tool: Measure the main landmark's area as a share of the viewport at 1280 and 1440 wide; flag under roughly half.
- Severity when broken: major
- Source: ch. 4, Center Stage; high, threshold medium.

### TIDWELL-34 Choose the sectioning pattern by how the content is read
- Rule: Titled sections for content that should all be visible and scanned; a grid of equals for peer items of the same kind and importance; module tabs when there are a few (about two to seven) parallel groups of which the user needs one at a time; an accordion when groups are more numerous or users may want more than one open, and the page may scroll; collapsible panels for secondary detail that most users can ignore. Misused: tabs for content users must compare, tabs that wrap to two rows, accordions hiding content everyone needs, a grid of equals for items of unequal importance.
- Why: Each pattern makes a different trade between visibility and space; hiding needed content costs more than scrolling.
- Applies to: layout
- Check by eye: For each tab set or accordion ask whether users need to see two sections at once and whether the hidden content is needed by most. Count the tabs. Are the section titles meaningful on their own?
- Check by tool: Count tabs per tablist and detect wrapping; detect accordions where all panels are closed by default on a page with little other content; check ARIA tab and disclosure semantics and that collapsed state is exposed.
- Severity when broken: major
- Source: ch. 4, Titled Sections, Grid of Equals, Module Tabs, Accordion, Collapsible Panels; high, the tab count range is medium.

### TIDWELL-35 Disclose progressively and enable responsively
- Rule: Controls that are irrelevant until an earlier choice is made are either hidden until then (progressive disclosure) or shown disabled with the reason discoverable (responsive enabling), and they appear next to the control that triggers them without shifting the rest of the page. Fails when the full complexity is shown at once, or when a control is disabled with no hint as to why.
- Why: Showing only what is currently usable guides the user through the task and keeps the screen simple.
- Applies to: forms
- Check by eye: Are advanced options tucked behind a clearly labelled "more"? For each disabled control, can you tell what would enable it?
- Check by tool: List disabled controls and check each has an associated explanation (tooltip, describedby, adjacent text); detect layout shift when dependent fields appear.
- Severity when broken: minor
- Source: ch. 4, dynamic displays (responsive enabling, progressive disclosure); high.

### Visual style (chapter 5)

### TIDWELL-36 Keep text readable and colour meaningful
- Rule: Body text has sufficient contrast against its background (WCAG AA as the floor), a comfortable size and line length, and uses a restrained number of typefaces; colour is used consistently as a signal and is never the only carrier of meaning. Fails on low-contrast grey text, long unbroken lines, more than two or three type families, or status shown by hue alone.
- Why: Readability is the basis of usability, and a share of users cannot distinguish some hues.
- Applies to: typography
- Check by eye: Read the smallest text at arm's length. Convert the screenshot to greyscale: is every state still distinguishable?
- Check by tool: Compute contrast ratios for text; measure characters per line (aim about 45 to 90); count font families; flag status elements differing only in colour.
- Severity when broken: major
- Source: ch. 5, colour, typography, readability, accessibility; high for the principles; the numeric line length is general typographic guidance, medium.

### Mobile (chapter 6)

### TIDWELL-37 Linearise content into a vertical stack on small screens
- Rule: On narrow viewports the page is a single scrolling column in priority order, with text wrapping and no horizontal scrolling of the page; side-by-side panels become stacked sections or separate screens. Fails when a desktop layout is merely shrunk, or when the most important content ends up below secondary chrome.
- Why: Width is the scarce dimension on a phone; vertical scrolling is cheap.
- Applies to: layout
- Check by eye: At 360 to 390 wide, is there one column? What is in the first screen? Anything cut off at the right?
- Check by tool: At a 375 px viewport, check document scrollWidth equals clientWidth, a viewport meta tag exists, and no fixed-width element exceeds the viewport.
- Severity when broken: blocker
- Source: ch. 6, Vertical Stack, linearise your content; high.

### TIDWELL-38 Size and space touch targets for fingers
- Rule: Every tappable element on touch layouts is about 44 to 48 CSS px in its smaller dimension (roughly 7 to 10 mm), with clear space between adjacent targets; small visual icons get a larger invisible hit area. Fails when links are packed in lines of text, or destructive actions sit next to common ones.
- Why: Fingertips are imprecise; mis-taps are errors the user pays for.
- Applies to: accessibility
- Check by eye: Could you hit each control with a thumb while walking? Are close and delete icons tiny or adjacent?
- Check by tool: Measure bounding boxes of interactive elements at a mobile viewport; flag under 44 px in either dimension or with less than about 8 px between neighbours.
- Severity when broken: major
- Source: ch. 6, Generous Borders and touch-screen challenges; high for the pattern, medium for the exact numbers (platform guidelines supply them).

### TIDWELL-39 Strip mobile screens to what the mobile user needs, and minimise typing
- Rule: The mobile version leads with the tasks people do on the move, removes or defers the rest, and replaces free text entry with choices, defaults, device capabilities (location, camera, autofill) and the correct keyboard type per field. Fails when a long desktop form is presented unchanged, or inputs lack type, inputmode and autocomplete hints.
- Why: Attention is limited and typing is slow and error-prone on phones.
- Applies to: forms
- Check by eye: Count text fields on mobile flows. Does a phone-number field open a numeric keypad?
- Check by tool: Audit inputs for type, inputmode and autocomplete attributes; count text inputs per mobile step.
- Severity when broken: major
- Source: ch. 6, approach to mobile design; high.

### TIDWELL-40 Load long lists on demand, but keep the user's place
- Rule: Long feeds or lists load an initial screenful fast and fetch more as needed (infinite list or "load more"), show a loading indicator while doing so, and keep scroll position on return from a detail view. Misused when users need to reach a footer, jump to a known position, or compare and return to specific items; then use pagination.
- Why: Loading everything is slow, yet losing one's place in a long list is costly.
- Applies to: content
- Check by eye: Scroll three screens, open an item, go back: same place? Is there unreachable content below an endless list?
- Check by tool: Record scrollY before navigation and after Back; detect a footer beneath an infinitely loading list.
- Severity when broken: minor
- Source: ch. 6, Infinite List; ch. 7, Pagination; high.

### Lists (chapter 7)

### TIDWELL-41 Pick the list-and-detail pattern by screen space and task
- Rule: Use a two-panel selector (list beside detail) when space allows and users move quickly between items; one-window drilldown (list replaced by detail, with a clear Back) on small screens or when the detail needs full attention; a list inlay (detail expanding in place) when users need to see an item's detail in the context of its neighbours or compare a few. Misused: drilldown on a wide desktop for items users flick between; two panels squeezed onto a phone; inlays holding long forms.
- Why: The patterns differ in how much context is kept and how costly it is to move to the next item.
- Applies to: layout
- Check by eye: How many clicks to view item A then item B? Is the selected row marked while its detail is open? On drilldown, does Back return to the same scroll position?
- Check by tool: Count interactions to view consecutive items; check selected row state (aria-selected or aria-current); test scroll restoration.
- Severity when broken: major
- Source: ch. 7, Two-Panel Selector/Split View, One-Window Drilldown, List Inlay; high.

### TIDWELL-42 Match the item presentation to what distinguishes items
- Rule: Use cards when each item has a mix of image, text and its own actions and items are browsed; a thumbnail grid when items are recognised by their picture; a plain row list or table when items are compared on text attributes or scanned by name. Every card in a set has the same structure and action placement. Misused: cards for dense text-comparable data (they waste space and prevent scanning columns), thumbnails for items that look alike.
- Why: Users identify items by their most distinctive attribute; presentation should foreground it.
- Applies to: layout
- Check by eye: What do users look at to tell items apart, and is that the most prominent thing in each item? How many items fit on one screen?
- Check by tool: Count items visible per viewport; check structural consistency of sibling cards (same child order, same action positions).
- Severity when broken: minor
- Source: ch. 7, Cards, Thumbnail Grid; ch. 6, Collections and Cards; high.

### TIDWELL-43 Use carousels only for browsable sets of visual items, under user control
- Rule: A carousel fits a strip of interesting, visually distinct items where seeing all at once is not required. It shows that more exists (a partially visible next item or clear arrows and a position indicator), moves only when the user asks, and is operable by keyboard and swipe. Misused for essential content or primary navigation, with auto-rotation, or when users need to find a specific item.
- Why: Items off-screen are seen by few; hiding anything important there loses it.
- Applies to: content
- Check by eye: Is anything a user must see behind slide two? Does it move on its own? Is there a cue that more exists?
- Check by tool: Detect timers or autoplay on carousels and absence of a pause control; check arrow buttons have names and are focusable; check scroll-snap containers expose off-screen items to the accessibility tree.
- Severity when broken: minor
- Source: ch. 7, Carousel; ch. 6, Filmstrip; high for the pattern, medium on the auto-rotation stance (stronger in other sources).

### TIDWELL-44 Give long lists ways to find, sort, filter and jump
- Rule: Any list that can exceed a couple of screens offers at least search or filter, a visible and changeable sort order, and for very long ordered lists a jump mechanism (type-ahead, an alphabet or date scroller). The active sort and filters are always displayed and clearable. Fails when the only way to find an item is to scroll and read.
- Why: The book's list use cases (overview, browse, find a specific item, sort and filter) each need explicit support as size grows.
- Applies to: navigation
- Check by eye: Imagine 500 items. How do you find one you know by name? Can you tell what order the list is in and what is filtered out?
- Check by tool: Count rows; if above a threshold (say 30), check for a search input, sort controls with aria-sort, and visible filter chips with a clear control.
- Severity when broken: major
- Source: ch. 7, list use cases, Jump to Item, Alpha/Numeric Scroller, Pagination; high, threshold mine.

### TIDWELL-45 Let users add an item where the items are
- Rule: Creating a new list entry happens in or directly beside the list (a new-item row, an inline "add" at the end, or a clearly placed add button), and the new item appears in place, visible and focused, without a full page change for simple items. Fails when the add control is far from the list or the new item lands off-screen with no indication.
- Why: Creating in context supports incremental construction and streamlined repetition.
- Applies to: flows
- Check by eye: Where is "add"? After adding, do you see the new item without scrolling or hunting? Can you add several in a row quickly?
- Check by tool: After the add action, check the new row is in the viewport and has focus.
- Severity when broken: minor
- Source: ch. 7, New-Item Row; high.

### Actions and commands (chapter 8)

### TIDWELL-46 Make actions look like actions, and say what they do
- Rule: Everything clickable looks clickable (button shape, link styling, pointer and hover or focus response), nothing non-interactive looks clickable, and each control is labelled with a specific verb or a universally known icon with a text label or tooltip. Fails on flat text that is secretly a button, icon-only controls with obscure glyphs, or actions available only through an undiscoverable gesture, hover or right-click.
- Why: Affordance: users act on what looks actionable; hidden actions do not exist for most of them.
- Applies to: visual hierarchy
- Check by eye: Point to everything you think is clickable, then check. List actions that appear only on hover; are they reachable on touch and keyboard?
- Check by tool: Find elements with click handlers that are not button or anchor or lack a role and name; find icon-only buttons without accessible names; find content revealed only by :hover with no focus or touch equivalent.
- Severity when broken: major
- Source: ch. 8, affordance, Hover or Pop-Up Tools; high.

### TIDWELL-47 Group related actions and keep the set small
- Rule: Actions that apply to the same object or scope are placed together in one group, styled alike, ordered consistently, and located next to what they act on; a group has roughly two to five visible buttons, with the rest in a "more" menu. Actions with different scope (item versus page versus app) are not mixed in one group. Fails when buttons are scattered or a toolbar mixes scopes.
- Why: Grouping by proximity tells users which actions belong together and what they apply to.
- Applies to: layout
- Check by eye: For each button, is it obvious what it acts on? Are item actions on or beside the item, page actions at the page's top or bottom?
- Check by tool: Count buttons per toolbar or group; check consistent order of the same actions across views.
- Severity when broken: minor
- Source: ch. 8, Button Groups, Action Panel; high, the count is mine (medium).

### TIDWELL-48 Make the finishing action the most prominent control
- Rule: Each task screen has exactly one visually dominant button for the step that completes or advances it, labelled with the outcome ("Publish", "Send invite", not "OK"), placed at the end of the visual flow and in the same place on every screen; secondary and cancel actions are visibly quieter. Fails with two equal-weight buttons, a primary button that scrolls out of reach on long pages without a sticky alternative, or a destructive action styled as the default.
- Why: Satisficing users hit the most prominent button; it must be the safe, intended next step.
- Applies to: visual hierarchy
- Check by eye: Where does your eye land when you finish the form? Is that the done button? Could you confuse it with Cancel or Delete?
- Check by tool: Count primary-variant buttons per view (expect one); check it follows the last field in DOM order; check Enter triggers it; flag destructive actions carrying primary styling or default focus.
- Severity when broken: major
- Source: ch. 8, Prominent "Done" Button or Assumed Next Step; high.

### TIDWELL-49 Prefer undo to confirmation; reserve confirmation for the irreversible
- Rule: Reversible actions (delete to trash, archive, move, edit, bulk change) happen at once and offer Undo; edit surfaces support multi-level undo and redo through the standard shortcuts, covering every content-changing operation. A confirmation dialog is used only when the action cannot be reversed, and then it names the object and the consequence. Fails when a destructive action has neither undo nor a specific confirmation, or when routine actions ask "Are you sure?".
- Why: Undo makes exploration safe without interrupting; confirmations on frequent actions are dismissed by habit and protect nothing.
- Applies to: errors
- Check by eye: Delete something. Can you get it back, and for how long? In the editor, press undo ten times: does each step reverse one sensible unit of work?
- Check by tool: Trigger destructive actions and look for an undo affordance or a dialog whose text names the item; send Ctrl/Cmd+Z and Shift+Z and diff state; flag generic confirm text.
- Severity when broken: blocker
- Source: ch. 8, Multilevel Undo; ch. 1, Safe Exploration, Habituation; high.

### TIDWELL-50 Show a preview before a costly or hard-to-reverse action
- Rule: Before an action that is slow, expensive, public or hard to undo (publish, send, print, import, bulk apply, payment, applying a theme), the user can see what the result will be, and for lightweight choices (fonts, colours, templates) the preview is live as they browse options. Fails when the only way to see the outcome is to commit.
- Why: Preview lets people catch mistakes and compare options without paying for them.
- Applies to: feedback and state
- Check by eye: Before each commit point, is there a faithful representation of the outcome? Do option pickers show their effect before selection is confirmed?
- Check by tool: none
- Severity when broken: major
- Source: ch. 8, Preview; high.

### TIDWELL-51 Acknowledge every action immediately, and show progress for anything slow
- Rule: A control responds visibly within about a tenth of a second (pressed state, change in place). An operation taking more than about a second shows a busy indicator at the point of action; beyond a few seconds it shows determinate progress or a statement of what is happening, without freezing the rest of the interface where possible. The triggering button is protected against double submission. Fails on silent waits or a spinner with no end.
- Why: Without feedback users assume the click failed and repeat it or leave.
- Applies to: feedback and state
- Check by eye: Click each action on a throttled connection. Is there an instant acknowledgement? For long waits, any estimate, step name or percentage?
- Check by tool: Throttle the network and measure the time from click to first DOM or style change; detect aria-busy, progressbar roles or spinner elements during pending requests; test double-click produces one request.
- Severity when broken: major
- Source: ch. 8, Spinners and Loading Indicators; ch. 6, Loading or Progress Indicators; high for the pattern, medium for the exact thresholds.

### TIDWELL-52 Make long operations cancellable
- Rule: Any operation that runs longer than a couple of seconds (upload, import, generation, publish, long search) offers a Cancel or Stop control next to its progress indicator that takes effect promptly and leaves data in a consistent prior state. Fails when the only way to stop is to reload or close.
- Why: Users start things by mistake or change their mind; being trapped in a wait breaks safe exploration.
- Applies to: feedback and state
- Check by eye: Start each long operation and look for Stop. Press it: does it stop, and is the state clean?
- Check by tool: During pending long requests, look for a cancel control; trigger it and check the request is aborted and UI state restored.
- Severity when broken: major
- Source: ch. 8, Cancelability; high.

### Data display (chapter 9)

### TIDWELL-53 Let users interrogate data in place
- Rule: Charts, maps and dense tables give exact values on hover, focus or tap (datatips), highlight a series or subset on demand while dimming the rest (data spotlight), and where users explore, offer filter controls that update the display immediately as they are adjusted (dynamic queries). Fails when a chart is a static picture from which values must be estimated, or filtering needs a submit and reload.
- Why: An overview shows shape; people then need details on demand and fast what-if filtering to answer real questions.
- Applies to: content
- Check by eye: Hover a data point: exact value and label? Can one series be isolated? Do filters respond as you move them?
- Check by tool: Hover and focus chart marks and check a tooltip appears with text; time filter input to display update; check charts have a text alternative or data table.
- Severity when broken: minor
- Source: ch. 9, Datatips, Data Spotlight, Dynamic Queries; high.

### TIDWELL-54 Encode with the right visual variable and compare like with like
- Rule: The attribute that matters most is carried by position or length, with colour, size and shape for secondary attributes and a small number of distinct colours; to compare many series or categories, use small multiples with identical axes instead of one crowded chart; tables are sortable by their meaningful columns. Fails on overloaded charts, inconsistent scales between adjacent charts, or decoration that carries no data.
- Why: Preattentive features let patterns pop out without reading, but only a few can be used at once and position is the most accurately judged.
- Applies to: visual hierarchy
- Check by eye: What is the first thing you notice in the chart, and is it the message? Do side-by-side charts share axis ranges? Count the colours in the legend.
- Check by tool: Count series and legend colours per chart; compare axis domains across sibling charts; check sortable headers on data tables.
- Severity when broken: minor
- Source: ch. 9, preattentive variables, Small Multiples, sorting and rearranging; high.

### Forms and controls (chapter 10)

### TIDWELL-55 Keep forms short, titled, grouped and in one clear flow
- Rule: A form states its purpose, asks only what is needed, groups related fields under section titles, runs in a single column in a logical order, marks the minority case (optional or required) consistently, and ends with the prominent done button. Labels sit close to their fields (above the field as the safe default). Fails on multi-column zigzag forms, unlabelled groups, unnecessary fields or unmarked required fields.
- Why: Every field is a cost; clear grouping and flow reduce both time and errors.
- Applies to: forms
- Check by eye: Could any field be removed, defaulted or deferred? Does the eye travel straight down? Is each label unambiguously attached to one field?
- Check by tool: Count fields; detect side-by-side unrelated inputs; check every input has a programmatic label, required fields carry required or aria-required, and groups use fieldset and legend or headed sections.
- Severity when broken: major
- Source: ch. 10, basics of form design; high.

### TIDWELL-56 Choose the control that fits the data
- Rule: The control type matches the kind and number of choices: checkbox or switch for one binary setting, radio buttons or a segmented control for one of a few visible options, a drop-down or combo box for one of many, a list with checkboxes or a list builder for several of many, a slider or stepper for a bounded number where precision is loose, a date picker plus typed entry for dates, and free text only when the input is truly open. Fails when a drop-down holds two options, radios hold twenty, or free text is used for a constrained value.
- Why: The control communicates the shape of a valid answer and prevents invalid ones.
- Applies to: forms
- Check by eye: For each field, how many valid answers exist and are they visible at the right cost? Would a user have to type something the system already knows?
- Check by tool: Count options per select (flag fewer than about four or more than about fifteen without search), radio group sizes, and text inputs whose validation pattern implies an enumerable set.
- Severity when broken: minor
- Source: ch. 10, control choice guidance, Drop-down Chooser, List Builder; high for the principle, thresholds mine (medium).

### TIDWELL-57 Accept input in any reasonable format
- Rule: Fields for dates, phone numbers, card numbers, postcodes, URLs, amounts and names accept the variants people naturally type (spaces, dashes, case, leading or trailing whitespace, with or without protocol) and normalise them, instead of rejecting. Where a format is fixed and well known to all users, the field's shape may show it (structured format), provided paste and autofill still work. Fails when valid data is rejected over punctuation or when a split field breaks pasting.
- Why: The computer can parse variations cheaply; making the human match a format produces errors and resentment (Forgiving Format).
- Applies to: forms
- Check by eye: Type a phone number three ways, a date three ways, paste a value with a trailing space. Any rejection is a finding.
- Check by tool: Fuzz inputs with common format variants and check for validation errors; test paste into segmented inputs; check autocomplete attributes.
- Severity when broken: major
- Source: ch. 10, Forgiving Format, Structured Format; high.

### TIDWELL-58 Put hints outside the field and never rely on placeholder text as the label
- Rule: Anything the user needs in order to answer correctly (format, constraints, why it is asked, an example) is shown as persistent text beside or beneath the field before they type (input hints). In-field prompt text is used only as a supplementary example, has adequate contrast, and is never the sole label. Fails when requirements are revealed only after an error, or the label disappears on input.
- Why: Hints at the point of entry prevent errors; a vanishing prompt taxes memory and is missed by assistive technology.
- Applies to: forms
- Check by eye: Fill a field and look away: can you still tell what it was for? Are password rules visible before the first attempt?
- Check by tool: Flag inputs with placeholder but no label; check hint text is linked with aria-describedby; compute placeholder contrast.
- Severity when broken: major
- Source: ch. 10, Input Hints, Input Prompt; high for the patterns. The book presents Input Prompt as a usable pattern with cautions; the firm "never as sole label" stance is the current accessibility consensus, medium as an attribution.

### TIDWELL-59 Prefill and default wherever the answer can be reasonably guessed
- Rule: Fields start with the most likely or safest value, drawn from what the system already knows (previous entries, account data, locale, context), and options that most users should accept are preselected. A default is not used where a guess could cause harm or be mistaken for the user's deliberate choice (consent, payment, gender, anything legally significant). Fails when users retype known information, or when a default commits them to something they did not choose.
- Why: Good defaults save effort and teach what a valid answer looks like; satisficing users accept them, which makes bad defaults dangerous.
- Applies to: forms
- Check by eye: Which fields could the system have filled? Which preselected options benefit the business more than the user?
- Check by tool: List empty inputs that have autocomplete-able meaning; flag pre-checked consent or marketing checkboxes.
- Severity when broken: major
- Source: ch. 10, Good Defaults and Smart Prefills; ch. 1, Deferred Choices; high.

### TIDWELL-60 Report errors beside the field, in plain words, with the fix
- Rule: Validation messages appear next to the offending field as well as (for long forms) in a summary at the top, say what is wrong and how to correct it in the user's language, keep everything the user entered, and move focus or scroll to the first problem. Validation runs when the user leaves a field or submits, not on the first keystroke. Fails on generic banners ("Invalid input"), codes, blame, cleared fields, or errors signalled by colour alone.
- Why: The user must locate, understand and fix the problem; each missing piece adds a round trip.
- Applies to: errors
- Check by eye: Submit an empty and a malformed form. For each error: is it next to the field, specific, and does it tell you what to do? Is your other input intact?
- Check by tool: Submit invalid data; check aria-invalid and an associated message per failing field, a live region or focus move, preserved values, and that message text is not a generic string.
- Severity when broken: major
- Source: ch. 10, Error Messages; high.

### Pattern fit summary

A quick reference for the patterns above, for use when a reviewer meets one on a screen.

| Pattern | Fits when | Misused when |
| --- | --- | --- |
| Wizard | rare, complex, branching task; novice users | frequent task; short form split for looks; no Back or review |
| Dashboard | regular at-a-glance monitoring of a few measures | every metric shown; nothing actionable; long scroll |
| Canvas plus palette | creating or arranging visual objects | palette covers canvas; add requires dialogs |
| Settings editor | many independent preferences visited rarely | grouped by system internals; mixed autosave and Save |
| Alternative views | one content set, distinctly different uses | cosmetic difference only; state lost on switch |
| Feature, search, browse | large collection with mixed-intent visitors | tiny collection; uncurated feature slot |
| Clear entry points | first-run, home, empty states | too many equal doors; vague single door |
| Modal panel | a blocking decision or a short focused sub-task | info that could be inline; long forms; stacked; on page load |
| Escape hatch | any reduced-navigation screen | absent, or hidden behind the logo only |
| Breadcrumbs | hierarchy of three or more levels | flat sites; showing history instead of location |
| Fat menu | many well-categorised pages | ungrouped link wall; hover-only |
| Progress indicator | three or more ordered steps | step count changes; two-step tasks |
| Module tabs | two to about seven parallel groups, one needed at a time | content to compare; too many tabs; nested tabs |
| Accordion | many sections, some users need several open, page may scroll | hides content everyone needs; single section |
| Collapsible panels | secondary detail most can skip | primary content collapsed by default |
| Grid of equals | peers of equal importance | items of unequal importance or irregular content |
| Two-panel selector | wide screen, rapid movement between items | phones; detail needs full width |
| One-window drilldown | small screen or deep hierarchy | wide screen with rapid item switching |
| List inlay | detail in the context of neighbours | long or form-heavy detail |
| Cards | heterogeneous items with image, text and actions | dense comparable text data |
| Thumbnail grid | items recognised visually | look-alike items; text-identified items |
| Carousel | optional, browsable visual items | essential content; auto-rotation; finding a specific item |
| Infinite list | open-ended feeds read in order | footer needed; users must return to a position |
| Pagination | users need position, totals or to return | short lists; continuous reading |
| Hover or pop-up tools | per-item actions that would clutter a dense list | touch contexts with no alternative; the only route to a key action |
| Prominent done button | any task with a completion step | several equal primaries; destructive default |
| Preview | costly, public or irreversible outcome | preview unfaithful to the result |
| Multilevel undo | any editing surface | undo that skips some operations or resets on save |
| Cancelability | operations over a couple of seconds | cancel leaves partial state |
| Forgiving format | data with many natural written forms | ambiguous parses accepted silently (show the interpretation) |
| Structured format | fixed, universally known format | varying international formats; breaks paste |
| Input prompt | supplementary example | used as the only label |
| Good defaults | a likely or safe answer exists | consent, payments, sensitive attributes |
| Autocompletion | large known answer set | slow, intrusive or overriding suggestions |
| Datatips, data spotlight | charts where exact values or one series matter | the only access to values (no table or labels) |
| Dynamic queries | exploratory filtering of a data set | slow back ends where each change reloads |
| Small multiples | comparing many series on the same measure | differing scales between panels |
| Vertical stack | all phone layouts | priority order wrong after stacking |
| Bottom navigation | three to five top-level mobile destinations | actions instead of destinations; icon-only |

## Review questions

1. What is this screen's one job: overview, focus, make or do? Does the layout give that job centre stage?
2. If I click around out of curiosity, can I always get back with nothing lost?
3. How many seconds and decisions stand between a new user and their first real result?
4. Which control will a hurried, scanning user hit first, and is it the right one?
5. Which questions on this screen could be asked later, defaulted or dropped?
6. If I am interrupted halfway, what will I find when I come back, and how will I know it is unfinished?
7. Does any key, gesture, button position or label mean something different elsewhere in the product?
8. What will users do here fifty times, and what does each repetition cost?
9. Can the whole task be done with the keyboard alone?
10. Can I tell where I am, how I got here and how to get out, without the URL bar?
11. How many jumps separate the things people use together?
12. Is every hidden section (tab, accordion, collapsed panel, carousel slide, hover menu) something most users can afford to miss?
13. Does each modal truly need to block, and can I escape it?
14. Squinting, do I see the groups and the order of importance before reading anything?
15. With 500 items in this list, how would I find one, and would I keep my place after opening it?
16. For each destructive or public action: is there undo, a preview, or a specific confirmation?
17. Does every action respond at once, show progress when slow, and offer Cancel when long?
18. Does each field use the control that fits its data, accept what people naturally type, and explain itself before an error occurs?
19. Do error messages sit by the field, say what to do, and keep my input?
20. On a phone, is it one column in the right order, with finger-sized targets and almost no typing?

## Anti-patterns

- Punished exploration: a curious click costs data or leaves no way back.
- Setup wall: registration, tours and configuration before any value.
- Premature questions: required choices the user cannot yet judge.
- Trapping mode: a flow or modal that locks out the rest of the product and loses work on exit.
- Split-personality shortcut: the same key or position doing different things in different contexts.
- Cry-wolf confirmation: "Are you sure?" on routine actions, dismissed by reflex.
- Wandering controls: adaptive menus and buttons that move between states.
- Click-heavy repetition: a dialog or page load per item in a bulk task.
- Mouse-only function: features unreachable by keyboard.
- Unclassifiable screen: overview, detail and editing given equal weight in one view.
- Junk-drawer category: "Other", "Misc", "More" holding important items.
- Metric dump dashboard: everything measurable, nothing actionable.
- Wizard for experts: a frequent task chopped into forced steps.
- Scattered settings with mixed save models.
- Lost in place: no title, no current-item highlight, no breadcrumbs.
- Pogo-sticking: returning to a hub between every sibling.
- Dead end: a reduced-navigation page with no exit but the browser.
- Stateless URL: views that cannot be linked, bookmarked or reached by Back.
- Flat page: no visible hierarchy; everything the same weight.
- Uniform spacing: groups indistinguishable; labels floating between fields.
- Hidden essentials: needed content inside closed accordions, later tabs or carousel slides.
- Shrunken desktop on mobile: multi-column layout, tiny targets, heavy typing.
- Mystery meat actions: unlabelled icons, hover-only tools, clickable things that do not look clickable.
- Twin primaries: two equally prominent buttons, or a destructive default.
- Silent wait: no acknowledgement, endless spinner, no cancel.
- Commit to see: no preview before publish, send or bulk apply.
- Format police: rejecting valid input over spaces, dashes or case.
- Disappearing label: placeholder used as the only label or hint.
- Self-serving defaults: preselected options that favour the business.
- Vague error: generic banner far from the field, with input cleared.
- Static chart: values that can only be estimated by eye.

## Dated or contested

- Hover-dependent patterns (hover tools, hover-opened fat menus, datatips on hover only). The book acknowledges touch, but many examples assume a pointer. Today require a focus and tap equivalent for anything revealed on hover, and prefer click-to-open menus.
- Carousels. The book documents Carousel and Filmstrip as legitimate patterns. Later evidence (NN/g, Baymard) shows low engagement beyond the first item and harm from auto-rotation. Keep the pattern only for optional, user-driven browsing.
- Input Prompt (placeholder text). Presented as a pattern in the book; accessibility guidance now treats placeholder-as-label as a failure. Use a persistent visible label plus an input hint.
- Password Strength Meter. Still in the book; current guidance (NIST SP 800-63B) favours length, breach-list checks and showing the rules up front over composition meters. Keep live feedback but do not treat a coloured bar as sufficient.
- Infinite list. The book presents it mainly as a mobile convenience; other sources stress its costs (unreachable footer, lost position, no sense of completion, accessibility). Prefer "load more" or pagination for goal-directed lists.
- Annotated Scroll Bar, Movable Panels, Command History and Macros come from desktop-application heritage and rarely apply to web products outside professional tools. Do not flag their absence.
- Skeuomorphic, flat and minimal style descriptions in chapter 5 are a 2019 snapshot. Use them as vocabulary, not as rules; judge style by contrast, hierarchy and affordance. Flat design's weak signifiers are a known problem the book only touches on.
- Social media, Sign-In Tools and Sitemap Footer placement advice reflects 2010s web convention. Still broadly valid, but collapse under mobile layouts, where the account menu often moves into a profile tab or drawer.
- Accessibility is treated briefly and as a visual-design topic. The book is not a substitute for WCAG 2.2; pair any rule above with the specific success criterion when reporting (contrast, target size 2.5.8, focus visible, error identification).
- Numeric thresholds in this file (tab counts, target sizes, timings, area shares, list lengths) are mostly my sharpening of the book's qualitative guidance or come from platform guidelines the book cites. Treat them as review heuristics, not as figures the authors state.
- Chapter 12 (smart systems, voice, ambient and connected devices) is outside the scope of reviewing web UIs and was left out.
