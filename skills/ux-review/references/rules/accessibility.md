# Accessibility and inclusive markup rules

This file covers what makes a web UI usable by keyboard, screen reader, voice, magnifier and touch users: document language and title, headings, landmarks, names and roles, keyboard operation, focus, the common widgets (toggles, tabs, disclosures, menus, dialogs, tooltips), live regions, tables, images, contrast and colour, zoom, motion and target size. The mental model: use the native element that already carries the role, name, state and keyboard behaviour; when a custom widget replaces it, the widget owes the user all four, and every change on screen has to reach people who cannot see it. Any usability problem that confuses sighted mouse users is also an accessibility finding and is worse through assistive technology, so raise its priority (KRUG-53).

An axe-core run covers part of this file. It reliably finds static markup faults: missing names (A11Y-02), missing alt (A11Y-36), `lang` (A11Y-19), an empty title (part of A11Y-18), heading order (part of A11Y-16), landmark structure (A11Y-17 and A11Y-20, structure only), list and table markup (A11Y-07, A11Y-37), invalid ARIA roles and children (parts of A11Y-27 and A11Y-30), positive `tabindex` (part of A11Y-11), focusable content inside `aria-hidden` (part of A11Y-13), nested interactive elements (part of A11Y-06), plain text contrast (A11Y-40, not over images or gradients), links in text blocks (A11Y-42), the viewport meta (A11Y-47), the 24 px target floor (part of A11Y-46) and unfocusable scroll regions (part of A11Y-39). It does not cover anything that needs interaction, timing, several pages or judgment: A11Y-01 for click handlers on non-interactive elements, A11Y-03 to A11Y-05, A11Y-08 to A11Y-10, A11Y-12, A11Y-14, A11Y-15, the uniqueness half of A11Y-18, A11Y-21 to A11Y-26, A11Y-28, A11Y-29, A11Y-31 to A11Y-35, A11Y-38, A11Y-41, A11Y-43 to A11Y-45 and A11Y-48 to A11Y-50, nor the behaviour halves of the rules listed as partly covered. A clean axe report therefore proves little about keyboard use, focus management, announcements, colour-only state, motion or reflow.

Source ids: the source bundle has its own set named A11Y (Pickering's Inclusive Design Patterns and Inclusive Components). To keep those apart from this file's canonical ids, Sources lines write them as `A11Y-src-nn`. Every other source id is written as given. A number marked "(reviewer threshold)" is a working value chosen for review, not a figure from an author or from WCAG.

## Names, roles and the right element

### A11Y-01 Use links to navigate and buttons to act
- Rule: Anything that changes location is an `<a href>` and anything that changes state or submits is a `<button>`; there is no `div` or `span` with a click handler, no `<a>` without `href`, and no `href="#"` or `javascript:` link acting as a button. A button inside a form that does not submit it carries `type="button"`.
- Why: Role, focusability and key handling (Enter for links, Enter and Space for buttons) come free only with the native element (WCAG 2.1.1, 4.1.2).
- By eye: Tab through the screen; every clickable thing takes focus and responds to Enter or Space. In a screenshot, note controls that look clickable and ask what element they are.
- By tool: `native-interactive-element`: select `a:not([href])`, `a[href="#"]`, `a[href^="javascript:"]`, `[role=button]:not(button)`, and elements other than `a, button, input, select, textarea, summary, label` that carry a click listener (read listeners through the browser debugging protocol, or flag `cursor: pointer` with no interactive ancestor); also `form button:not([type])` that is not the form's submit. Pass is zero matches. False positives: delegated listeners on a container, a `label` wrapping its input, a card with a redundant click handler over a real link (A11Y-06).
- Severity: blocker
- Sources: A11Y-src-11

### A11Y-02 Give every control an accessible name
- Rule: Every button, link and form control has a non-empty accessible name; an icon-only control is named through visually hidden text or `aria-label`, with the same specific, verb-first wording a visible label would have, never an icon identifier.
- Why: An unnamed control is announced as "button" or as a file name, and voice users cannot address it (WCAG 4.1.2, 1.1.1).
- By eye: List the icon-only buttons (close crosses, hamburger, row actions, social icons) and ask what a screen reader would say for each.
- By tool: `accessible-name-present`: compute the accessible name of every `a[href], button, input, select, textarea, [role=button], [role=link], [role=switch], [role=tab], [role=menuitem]` from the accessibility tree; fail on an empty name or a name matching an icon identifier (`icon`, `svg`, `btn`, `close-x`, a file name). Also flag an `svg` inside a control that has neither `aria-hidden="true"` nor a name of its own. False positives: `input[type=hidden]`, controls inside a closed dialog or `hidden` subtree.
- Severity: blocker
- Sources: A11Y-src-32, COPY-19, COPY-46, MICRO-49, COOPER-13

### A11Y-03 Write link and button names that make sense alone
- Rule: No link or button has "click here", "read more", "learn more", "more" or a bare URL as its whole accessible name; two links with the same name go to the same place; a repeated action names its object ("Delete invoice 12"); and the accessible name contains the visible text.
- Why: Screen reader users list links and buttons out of context, and voice users speak the visible label (WCAG 2.4.4, 2.4.6, 2.5.3).
- By eye: Read only the link and button labels as a list; each should say where it goes or what it does.
- By tool: `generic-link-name`: collect accessible names of all links and buttons; fail on a match with a per-language denylist of generic names, on a name that is a raw URL, and on identical names with different `href`. `label-in-name`: for each control with visible text, the normalised accessible name contains the normalised visible text. False positives: repeated "Edit" buttons already completed by `aria-labelledby` or hidden text, and logo links that repeat a home link.
- Severity: major
- Sources: A11Y-src-09, MICRO-48

### A11Y-04 Prefer a visible label to an icon alone, and never rely on title
- Rule: A control shows a text label wherever space allows, and always on transient or rarely seen surfaces; an icon-only control is acceptable for a familiar icon on a frequently used surface if it has an accessible name and a tooltip that appears on hover and on focus. The `title` attribute is never the only source of a name or of help text.
- Why: Icons are idioms that must be learned, and `title` does not reach keyboard or touch users and is read inconsistently by screen readers (WCAG 1.1.1, 3.3.2, 2.1.1).
- By eye: Look for toolbars of unlabelled icons and for ambiguous icons on screens used rarely; hover and then Tab to an icon button and see whether a name appears both times.
- By tool: `name-from-title-only`: interactive elements whose accessible name or description resolves only from `title`; pass is zero. Also report the count of icon-only controls per view as context for the judgment. False positives: an `iframe` title, an `abbr` title.
- Severity: major
- Sources: A11Y-src-46, COOPER-13
- Notes: The sources differ in emphasis. COOPER-13 accepts icon-only controls as long as each has a tooltip (with its shortcut) and reserves visible labels for transient surfaces; A11Y-src-46 wants visible labels by default and treats tooltips as a fallback. The rule takes visible labels as the default and Cooper's tooltip as the condition for the exception. A tooltip that only repeats a visible label is noise.

### A11Y-05 Expose toggle state, and change the label or the state, not both
- Rule: A toggle is a `<button>` with an explicit `aria-pressed="true|false"`, a `role="switch"` with `aria-checked`, or a labelled checkbox; it either keeps a constant label and flips that state, or changes its label ("Play" to "Pause") and carries no pressed state. The label names the thing toggled, never just "on" or "off".
- Why: Without the state a screen reader says only "button", and "Pause, pressed" is ambiguous (WCAG 4.1.2, 2.5.3).
- By eye: Find toggles that only change colour or position; read each toggle's label in both states and check it still makes sense.
- By tool: `toggle-state-exposed`: click each candidate (a button whose class list or `data-state` changes on click) and fail when no `aria-pressed`, `aria-checked`, `aria-expanded` or native `checked` changes, or when one of those attributes is present with an empty value. `toggle-label-state`: record accessible name and pressed or checked state before and after the click; fail when both change, or when the name is "on", "off", "yes" or "no". False positives: buttons that restyle for a ripple or loading effect, and buttons that open a dialog.
- Severity: major
- Sources: A11Y-src-22, A11Y-src-23

### A11Y-06 Give each card one primary link, in its heading
- Rule: A card is not wrapped whole in an `<a>`; its primary link sits in its heading with text that names the destination, and the card surface may be made clickable by stretching that link. Secondary links are few, a "read more" is not a second link to the same place, and no interactive element is nested inside a link.
- Why: A block link reads the whole card as one long link name and hides what is nested in it; duplicate links double the tab stops (WCAG 2.4.4, 4.1.2).
- By eye: Tab through a card grid; expect one stop per card, plus any real secondary action.
- By tool: `block-link`: `a` elements that contain a heading together with a paragraph or image, or whose accessible name exceeds 100 characters (reviewer threshold); and two or more `a` with the same `href` inside one card container. `nested-interactive`: `a` or `button` with an interactive descendant. Pass is zero for each. False positives: a deliberately short card whose only content is a title and thumbnail.
- Severity: minor (major when interactive elements are nested in a link)
- Sources: A11Y-src-31

### A11Y-07 Mark up groups of like items as lists
- Rule: Cards, products, search results, items in a feed, slides and groups of related buttons are `<ul>` or `<ol>` with `<li>` (ordered only when order matters), and styling does not strip the list role from the accessibility tree.
- Why: Screen readers announce the item count and offer item-by-item shortcuts (WCAG 1.3.1).
- By eye: None in a screenshot; in a walkthrough, note repeated items and check their markup.
- By tool: `list-semantics`: three or more sibling elements with the same tag, class and child structure whose parent is not `ul, ol, dl, table, tbody, [role=list], [role=listbox], [role=tablist], [role=menu]`; and `ul, ol` whose accessibility-tree role is not `list`. False positives: grid layout wrappers, repeated form rows, table-like layouts handled by A11Y-37.
- Severity: minor
- Sources: A11Y-src-30

### A11Y-08 Warn before a link opens a new tab or leaves the site
- Rule: A link that opens a new window or tab says so in its text or carries an icon with a text alternative.
- Why: An unannounced change of context disorients screen reader and cognitive-disability users and breaks the back button (WCAG 3.2.5, technique G201).
- By eye: Look for an external-link icon or "(opens in new tab)" beside such links.
- By tool: `new-tab-warning`: `a[target=_blank]` whose accessible name contains no new-tab or external hint in the page language and which holds no named icon; pass is zero. False positives: a hint given once for a clearly labelled group of external links.
- Severity: minor
- Sources: A11Y-src-10

## Keyboard and focus

### A11Y-09 Make every function work from the keyboard
- Rule: Every function on the key path can be reached and operated with the keyboard alone, using standard keys (Tab, arrows, Enter, Space, Escape), with Enter triggering the default action in forms and dialogs, an alternative to drag-and-drop, and no place where focus gets stuck.
- Why: Some users cannot use a pointer at all, and expert users are faster without one (WCAG 2.1.1, 2.1.2).
- By eye: Put the mouse aside and complete the main task. Note every control that could not be reached, could not be activated, or trapped focus.
- By tool: `keyboard-reachable`: press Tab from the top of the document until focus returns to the start, recording each `document.activeElement`; fail when an interactive element (from `native-interactive-element` plus the accessibility tree's interactive roles) is never focused, when focus stays inside one container for more than its count of tabbable elements outside an open dialog, or when Enter or Space on a focused custom control fires no state change. False positives: items behind a single composite tab stop (tabs, menus, radio groups), controls inside collapsed regions.
- Severity: blocker
- Sources: TIDWELL-11, COOPER-58, KRUG-54

### A11Y-10 Show a clear focus indicator on every focusable element
- Rule: No element removes its outline without a replacement; the indicator is visible on every background the element sits on, does not shift layout, is not clipped by `overflow: hidden` or covered by a sticky bar, and every hover affordance has a matching focus style.
- Why: The focus ring is the keyboard user's cursor (WCAG 2.4.7, 2.4.11, 2.4.13, 1.4.11).
- By eye: Tab through the whole screen; at every stop you must be able to say where focus is within a second.
- By tool: `focus-visible-indicator`: for each tabbable element, focus it by keyboard and diff computed `outline`, `box-shadow`, `border` and `background` against the unfocused state; fail on no change, on an indicator thinner than 2 CSS px, or on indicator contrast under 3:1 against the adjacent colours (both thresholds are WCAG 2.2's). `focus-not-obscured`: the focused element's rectangle is not fully covered by a `position: fixed` or `sticky` element and is not clipped by an ancestor. `hover-without-focus`: stylesheet rules with `:hover` whose selector has no `:focus`, `:focus-visible` or `:focus-within` twin. False positives: indicators drawn on a wrapper through `:focus-within`, text inputs where the caret plus a border change is the indicator.
- Severity: blocker
- Sources: A11Y-src-53, A11Y-src-33, TIDWELL-11

### A11Y-11 Keep focus order in reading order and navigation in the same place
- Rule: DOM order matches visual reading order, there is no positive `tabindex`, and global navigation and global controls sit in the same place and order on every page.
- Why: Reordering with CSS makes focus jump about, and predictable placement is itself an accessibility feature (WCAG 2.4.3, 1.3.2, 3.2.3).
- By eye: Tab through and watch the focus ring; it should move in reading order without jumping. Compare the header and nav across two or three pages.
- By tool: `tabindex-positive`: `[tabindex]` with a value above 0; pass is zero. `focus-order-matches-visual`: compare the sequence of tabbable elements with their bounding boxes sorted by row then inline position; fail on a backward jump across regions. `nav-order-consistent`: diff the ordered accessible names of primary-nav items across the crawled pages. False positives: multi-column layouts read column by column, right-to-left locales, an intentional skip link.
- Severity: major
- Sources: A11Y-src-17, TIDWELL-11

### A11Y-12 Never drop focus when the focused element disappears
- Rule: When an action removes or hides the element that has focus (delete a row, dismiss a notification, close a panel), script moves focus to a sensible neighbour: the next or first remaining item, or the section heading with `tabindex="-1"` when the list is now empty.
- Why: The browser otherwise resets focus to the top of the document, sending keyboard users back to the start (WCAG 2.4.3).
- By eye: Delete or dismiss something by keyboard, then press Tab; focus should continue from the same area.
- By tool: `focus-lost-after-action`: activate each destructive or dismissing control by keyboard; fail when `document.activeElement` is `body` or a node no longer connected to the document once the DOM settles. False positives: actions that navigate to a new page.
- Severity: major
- Sources: A11Y-src-55

### A11Y-13 Make only interactive, visible elements tab stops
- Rule: `tabindex="0"` appears only on elements that do something (a custom control, an overflowing scroll region); elements that receive focus by script use `tabindex="-1"`; nothing focusable sits inside `aria-hidden="true"`, a collapsed panel or an off-screen slide.
- Why: A tab stop where nothing can be done makes users hunt for the action, and focusable hidden content produces silent, invisible stops (WCAG 2.4.3, 4.1.2).
- By eye: Tab through; any stop where nothing is highlighted or nothing can be done is a failure.
- By tool: `tab-stop-non-interactive`: `[tabindex="0"]` on elements with no interactive role and no key listener that are not overflowing scroll containers. `focusable-in-hidden`: tabbable descendants of `[aria-hidden=true]`, of zero-size or clipped containers, and of elements positioned outside the viewport of their scroller. Pass is zero for each. False positives: a visually hidden skip link that appears on focus.
- Severity: major
- Sources: A11Y-src-54

### A11Y-14 Move focus only when the user asked for a new context
- Rule: Focus and scroll position change only as the result of an explicit user choice (opening a dialog, following a link, changing view); they never move on input, on focus, on a timer or when a notification arrives.
- Why: An unrequested change of context disorients everyone and is far worse under magnification or a screen reader (WCAG 3.2.1, 3.2.2).
- By eye: Watch for focus or scroll jumps while idle, while typing, and when a toast appears.
- By tool: `unrequested-focus-change`: log `focusin` and programmatic scroll events during an idle period and during typing; fail on any not preceded by a pointer or key event within 100 ms (reviewer threshold), and on a `select` or input whose change event navigates. False positives: initial autofocus on a single-purpose page such as search or sign-in, focus moved after a route change (A11Y-28).
- Severity: major
- Sources: A11Y-src-56, A11Y-src-15

### A11Y-15 Put revealed content right after its trigger
- Rule: Content opened by a button (a nav list, a disclosure panel, a popover) is the next thing in DOM and tab order after that button; the page does not depend on `aria-controls` to connect them.
- Why: The next Tab should land in what was just opened, and `aria-controls` has almost no assistive-technology support (WCAG 2.4.3).
- By eye: Open the menu or panel and press Tab; focus goes into it, not past it.
- By tool: `revealed-follows-trigger`: click each `[aria-expanded]` trigger, find the container that became visible, and check the next tabbable element after the trigger is inside it. False positives: dialogs, which move focus themselves (A11Y-24), and popovers that script focuses on open.
- Severity: major
- Sources: A11Y-src-20

## Document, headings and landmarks

### A11Y-16 Use headings to describe structure, not size
- Rule: The page has one `<h1>` naming it; levels descend without skipping; sibling items share one level; bold text or a tagline is not a heading, and a real section title is not a styled paragraph.
- Why: Headings are the main way screen reader users scan and jump through a page (WCAG 1.3.1, 2.4.6, 2.4.10).
- By eye: Read the headings alone; they should work as a table of contents for the screen. Flag visual titles and compare with the outline when the DOM is available.
- By tool: `heading-outline`: extract `h1` to `h6` and `[role=heading]` in order; fail on zero or several `h1`, a downward jump of more than one level, an empty heading, and on a `p`, `div` or `span` that is bold, at least 1.3 times the body font size and under 80 characters on its own line (reviewer thresholds) directly before a block of content. False positives: several `h1` inside separate `article` elements in a feed, pull quotes, prices.
- Severity: major
- Sources: A11Y-src-12, KRUG-54

### A11Y-17 Provide one main landmark and a skip link as the first tab stop
- Rule: Each page has exactly one `<main>`, and the first Tab stop is a skip link that becomes visible on focus and moves focus into the main content.
- Why: Without it keyboard users tab through the whole header on every page (WCAG 2.4.1, 1.3.1).
- By eye: Press Tab once after load; a skip link appears. Activate it and press Tab again; focus is inside the content.
- By tool: `main-landmark-single`: `document.querySelectorAll('main, [role=main]').length === 1` counting only visible ones. `skip-link-first`: the first tabbable element is an `a[href^="#"]` whose target exists and is inside or is `main`, and whose focused bounding box is non-zero and inside the viewport. False positives: a cookie banner that legitimately takes first focus, a page with no repeated header.
- Severity: major
- Sources: A11Y-src-04, KRUG-54

### A11Y-18 Give each page and view a unique, front-loaded title
- Rule: `<title>` names the page or view first and the site second, is unique per page, and is updated on every client-side view change.
- Why: The title is the first thing a screen reader announces and what tabs, history and bookmarks show (WCAG 2.4.2).
- By eye: Compare the browser tab text between screens; each names the current one.
- By tool: `page-title-unique`: collect `document.title` across the crawled routes; fail on an empty title, on duplicates between different routes, on a title that does not change after a client-side route change, and on titles that all start with the same site name. False positives: paginated list pages that differ only by page number.
- Severity: major
- Sources: A11Y-src-03

### A11Y-19 Declare the page language
- Rule: The `<html>` element carries a valid `lang` matching the page's main language, and a passage in another language carries its own `lang`; a translated page is not still marked as the source language.
- Why: Screen readers pick voice and pronunciation from `lang`, and browsers use it for hyphenation and translation (WCAG 3.1.1, 3.1.2).
- By eye: None in a screenshot; in a multilingual product, switch locale and check the attribute.
- By tool: `html-lang`: `document.documentElement.lang` is non-empty, a valid BCP 47 tag, and its primary subtag matches the language detected from the visible text. False positives: short pages with too little text to detect, pages dominated by proper nouns or code.
- Severity: major
- Sources: A11Y-src-01, COPY-45

### A11Y-20 Frame the page with landmarks and label the repeated ones
- Rule: Page chrome uses `<header>`, `<nav>`, `<main>`, `<footer>` and `<aside>` where apt; when two landmarks of one kind exist, each has a distinct name through `aria-labelledby` (preferred, since it points at visible, translated text) or `aria-label`; and a `<section>` or `role="region"` is named by the heading that opens it.
- Why: Landmark navigation helps only if landmarks exist and can be told apart, and an unnamed section is not exposed as a region (WCAG 1.3.1, 2.4.1).
- By eye: Each significant panel or widget has a visible title; the rest needs the accessibility tree.
- By tool: `landmark-inventory`: list landmarks from the accessibility tree; fail on visible content outside any landmark, on two landmarks of one role with missing or identical names, and on `section, [role=region]` with no `aria-labelledby` or `aria-label`. Also flag a card whose `img` precedes its heading in DOM order. False positives: skip links and toasts outside landmarks.
- Severity: major
- Sources: A11Y-src-14, A11Y-src-13

### A11Y-21 Mark the current page in the navigation by more than colour
- Rule: The current page's nav item is identified programmatically (`aria-current="page"`, or the item is plain text with hidden "current page" wording) and visually by something other than a colour change.
- Why: Users need to know where they are; colour alone is invisible to some and silent to screen readers (WCAG 1.4.1, 2.4.8).
- By eye: In a greyscale screenshot, can you still tell which nav item is current?
- By tool: `aria-current-page`: exactly one `[aria-current=page]` in the primary nav and its `href` resolves to the current location; its computed style differs from its siblings in a non-colour property (font weight, border, text decoration, an added icon). False positives: section-level nav where the parent section is marked with `aria-current="true"`.
- Severity: major
- Sources: A11Y-src-16
- Notes: Dated point. The source book predates wide support for `aria-current` and uses hidden text or removes the link; `aria-current="page"` is now the default and the older technique remains acceptable.

### A11Y-22 Build navigation as a list of links inside nav
- Rule: A navigation region is a `<nav>` holding a `<ul>` of `<a>` elements, with sub-navigation as a nested list; site navigation carries no `role="menu"`, `menuitem` or `aria-haspopup`, and no `<select>` navigates on change.
- Why: A list announces its item count, ARIA menu roles promise application key behaviour and strip link semantics, and navigating on select changes context without consent (WCAG 3.2.2, 4.1.2).
- By eye: Look for a dropdown select used as a page jumper.
- By tool: `nav-list-of-links`: `nav` with links that are not inside `ul > li`; `nav [role=menu], nav [role=menubar], nav [role=menuitem]`; a `select` whose change event alters `location`. Pass is zero for each. False positives: a `nav` with one or two links, breadcrumb `ol`.
- Severity: major
- Sources: A11Y-src-15

### A11Y-23 Keep core content usable before the script runs
- Rule: Core content and navigation are present in the HTML and usable with CSS alone; script enhances after feature detection, and a control for an unsupported or unloaded feature is not rendered.
- Why: Scripts fail or arrive late, and a control that does nothing is worse than none.
- By eye: With JavaScript disabled, the page still shows its content and working links.
- By tool: `no-js-content`: load the page with JavaScript disabled and compare visible text length and link count with the scripted load; fail when either falls below half (reviewer threshold) or when `main` is empty. False positives: authenticated application shells that cannot work without script by design.
- Severity: major on marketing and published pages, minor on authenticated app shells
- Sources: A11Y-src-05

## Widgets

### A11Y-24 Build a modal as a real dialog, and only when the task must interrupt
- Rule: A modal is a `<dialog>` opened with `showModal()` or a `role="dialog"` with `aria-modal="true"`, named by its heading; focus moves into it on open, the page behind is inert, Escape and a visible named close button dismiss it, and focus returns to the control that opened it. Its actions are named with verbs, not "OK".
- Why: Without containment keyboard and screen reader users wander into the dimmed page behind, and without focus return they lose their place (WCAG 2.4.3, 2.1.2, 4.1.2, 2.4.11).
- By eye: Open a modal, press Tab repeatedly, then Escape; watch where focus goes at each step. Ask whether the interruption was needed at all.
- By tool: `dialog-focus-contained`: after the opening click, `document.activeElement` is inside an element with role `dialog` or `alertdialog` that has a non-empty accessible name; a full cycle of Tab presses never focuses an element outside it; Escape closes it; after closing, `document.activeElement` is the opener. False positives: non-modal popovers and drawers, which should not trap focus.
- Severity: blocker
- Sources: A11Y-src-52
- Notes: The source researcher worked from memory of a book-only chapter and marked the specifics low confidence; the behaviour listed here is the standard dialog pattern and carries no author-specific number.

### A11Y-25 Make the navigation toggle a labelled button with aria-expanded
- Rule: The menu or hamburger control is a `<button>` inside the `<nav>` with a text name (a visible "Menu" is better than an icon alone) and `aria-expanded` that flips only on click; the collapsed list is hidden with `hidden` or `display: none`.
- Why: The state must be announced, a nav holding only hidden content looks empty to landmark navigation, and a bare three-bar icon is not understood by everyone (WCAG 4.1.2, 1.1.1).
- By eye: The toggle shows a word, not only an icon; with the menu collapsed, Tab does not enter its links.
- By tool: `nav-toggle-expanded`: the toggle is a `button[aria-expanded]` descendant of `nav` with a non-empty name; the value flips on click and not on focus or hover; while collapsed the list has no nodes in the accessibility tree and no tabbable descendants. False positives: desktop widths where the toggle is not rendered.
- Severity: major
- Sources: A11Y-src-19

### A11Y-26 Build a disclosure as a button inside the heading
- Rule: A collapsible section header is a heading containing a `<button aria-expanded>`, or a native `<details>` with `<summary>`; the heading itself is not given `role="button"`, there is no `aria-haspopup`, and the collapsed panel is hidden with `hidden` or `display: none`.
- Why: The section stays reachable by heading navigation while the button supplies keyboard operation and state, and hidden content leaves the tab order (WCAG 1.3.1, 4.1.2, 2.1.1).
- By eye: Accordion headers respond to Enter and Space and show an expanded or collapsed cue.
- By tool: `disclosure-button`: each accordion trigger is `button[aria-expanded]` or `summary`; its parent is `h1` to `h6` (not required for `summary`); the collapsed panel has no tabbable descendants and no accessibility-tree nodes; `[role=button]` on a heading element is a failure. False positives: disclosures inside toolbars or forms that are not section headers.
- Severity: major
- Sources: A11Y-src-28

### A11Y-27 If it looks like tabs, build it as tabs
- Rule: A tab interface has `role="tablist"` holding `role="tab"` elements with `aria-selected`, each paired with a `role="tabpanel"` labelled by its tab, with inactive panels hidden; the list is one tab stop, Left and Right arrows switch tabs, and Tab moves into the open panel. Tabs are not morphed into an accordion at a breakpoint.
- Why: Sighted keyboard users infer the behaviour from the look and screen reader users from the announced role (WCAG 4.1.2, 2.1.1, 1.4.10).
- By eye: On tab-shaped controls, arrow keys switch tabs and Tab goes to the panel content, not to the next tab. At 320 px or 400 percent zoom, no tab is cut off without a cue.
- By tool: `tabs-roles`: every `[role=tablist]` has only `[role=tab]` children; exactly one `aria-selected="true"`; exactly one tab without `tabindex="-1"`; each `[role=tabpanel]` has `aria-labelledby` resolving to a tab; hidden panels are absent from the accessibility tree; ArrowRight moves `document.activeElement` to the next tab. `tablist-overflow`: at a 320 px viewport, a tablist with `scrollWidth > clientWidth` and no visible scroll affordance, or a tablist whose roles change between breakpoints. False positives: tab-shaped navigation links, which fall under A11Y-28.
- Severity: major
- Sources: A11Y-src-25, A11Y-src-27
- Notes: The source's version does not wrap from last tab to first; wrapping is also a common and acceptable variant. With many or an unknown number of sections, use an accordion or a table of contents at every width instead of tabs.

### A11Y-28 Do not dress navigation as tabs, and manage focus on a route change
- Rule: Controls that load a new page or route are links in a `nav` with current-page marking and no tab roles. After a client-side route change, focus moves to the new view's `<h1>` or labelled container (`tabindex="-1"`) and the title updates; nothing is focused by script on first load.
- Why: Tab semantics promise in-page panel switching, and a route change without focus management leaves screen reader users on stale content (WCAG 2.4.3, 4.1.2).
- By eye: After clicking a nav item in a single-page app, press Tab once and see where focus is.
- By tool: `tab-changes-location`: a `[role=tab]` whose activation changes `location.pathname`. `route-change-focus`: after a client-side navigation settles, fail when `document.activeElement` is `body`, a detached node, or still the clicked link while `main` content has been replaced. False positives: tabs that mirror their state in a query string or fragment without changing the view.
- Severity: major
- Sources: A11Y-src-26, A11Y-src-03

### A11Y-29 Show tooltips on focus as well as hover, and build click-to-reveal help as a button
- Rule: A custom tooltip has `role="tooltip"`, is referenced by `aria-labelledby` (when it is the name) or `aria-describedby` (when it adds detail), appears on keyboard focus as well as hover, closes on Escape and holds no interactive content. A help icon that reveals text on click is a named `<button>` that writes the text into an adjacent `role="status"` region; rich or interactive help uses a disclosure or dialog.
- Why: Hover-only help excludes keyboard and touch users, and links inside a tooltip cannot be reached (WCAG 1.4.13, 2.1.1, 4.1.2, 4.1.3).
- By eye: Tab to icon buttons and help icons; the tip shows, and tapping a help icon works on a touch layout.
- By tool: `tooltip-hover-only`: for each element that reveals a tip on `hover`, focus it by keyboard and fail when the tip stays hidden; fail on `[role=tooltip]` not referenced by any `aria-labelledby` or `aria-describedby`, on tabbable descendants inside `[role=tooltip]`, when Escape leaves it visible, and on a click-to-reveal help trigger that is not a `button` or whose revealed text is neither in a live region nor focused. False positives: native `title` tips, covered by A11Y-04.
- Severity: major (minor for a toggletip that works but is not announced)
- Sources: A11Y-src-47, A11Y-src-48
- Notes: Escape to dismiss and the tooltip staying open while hovered come from WCAG 1.4.13, added by the source researcher, not from Pickering.

### A11Y-30 Use ARIA menu roles only for action menus, with the full keyboard behaviour
- Rule: `role="menu"` appears only on application-style menus of actions or settings, opened by a trigger with `aria-haspopup` and `aria-expanded`, with `menuitem` or `menuitemradio` children at `tabindex="-1"`. Enter, Space or Down on the trigger opens it and focuses the first item; Up and Down move and wrap; Escape closes and returns focus to the trigger; Tab leaves; choosing an item closes it.
- Why: The menu role tells screen reader users to expect exactly this behaviour, and a partial implementation is worse than a plain list (WCAG 2.1.1, 4.1.2).
- By eye: Operate each dropdown menu with the keyboard alone.
- By tool: `menu-keyboard`: for each `[role=menu]`: children have valid menu item roles; the menu is a single tab stop; ArrowDown and ArrowUp move `document.activeElement` among items; Escape closes it and focuses the trigger; the trigger's `aria-expanded` matches visibility. False positives: none known beyond site navigation wrongly given menu roles, which A11Y-22 reports.
- Severity: major
- Sources: A11Y-src-21

### A11Y-31 Do not hide site structure in hover-only dropdowns
- Rule: A navigation submenu can be opened by click or keyboard and on touch, not by hover alone, and a top-level item that has a submenu still works as a link or has a separate toggle button. On content-heavy sites, prefer a landing page with a table of contents or visible section navigation to multi-level dropdowns.
- Why: Hover dropdowns fail on touch, demand fine motor control and hide the information architecture.
- By eye: Look for menus that open on hover and parents that cannot be clicked through.
- By tool: `hover-only-submenu`: nav submenus made visible only by a `:hover` rule, with no `:focus-within` rule and no click handler that reveals them; also report nested `ul` depth above 2 inside `nav` (reviewer threshold). False positives: mega menus that also open on click.
- Severity: minor (major when submenu items cannot be reached by keyboard or touch)
- Sources: A11Y-src-18

### A11Y-32 Label disclosures by their content and let deep links open them
- Rule: Each collapsible header states what is inside, not "Section 1" or "More"; a URL fragment pointing into a collapsed section opens it; and "expand all" and "collapse all" are two buttons, not one toggle.
- Why: The user decides whether to open from the label alone, and collapsed content must not break linking.
- By eye: Read the collapsed headers alone and predict the content of each.
- By tool: `fragment-opens-disclosure`: load the page with the `#id` of an element inside a collapsed panel and check the controlling trigger has `aria-expanded="true"` (or `details[open]`) and the target is visible. Generic header names are a judgment, helped by the `generic-link-name` denylist. False positives: panels whose content has no ids.
- Severity: minor
- Sources: A11Y-src-29

## Live regions and notifications

### A11Y-33 Announce status changes through a live region, without moving focus
- Rule: Toasts, saved confirmations, error and success messages, and the result of filtering, sorting or loading ("12 results", "sorted by price") are written into a container with `role="status"` or `aria-live="polite"` that already exists in the DOM, and focus stays where the user was. `role="alert"` is kept for urgent errors, and focus moves only to a message that requires action, such as a dialog.
- Why: A change elsewhere on the page is invisible to screen reader and magnifier users, and moving focus throws them out of their task (WCAG 4.1.3, 3.2.2).
- By eye: After saving or filtering, a confirmation or a changed result count appears and typing can continue uninterrupted. In a screenshot, ask how each visible status would be heard.
- By tool: `live-region-on-update`: trigger a save, a filter change and a failed submit; fail when no text mutation occurs inside `[role=status], [role=alert], [role=log], [aria-live]` and focus has not moved to the message, or when the live container was inserted in the same task as its text. `toast-steals-focus`: `document.activeElement` changes when a toast appears. Also report the count of assertive regions. False positives: full page reloads, messages rendered inside an opened dialog.
- Severity: major
- Sources: A11Y-src-43, A11Y-src-36, MICRO-50, COPY-46
- Notes: MICRO-50 allows either a live region or moved focus for errors; the default here is a live region, with moved focus reserved for a failed form submit (focus to the error summary or first invalid field), which the forms topic covers. The ARIA specifics in MICRO-50 are the source researcher's, not the book's.

### A11Y-34 Say a notification's type in text and give it time
- Rule: Each message is prefixed or labelled with its kind (error, warning, success, info), stays long enough to read or persists, and an error never dismisses itself; anything important in a toast is also available elsewhere in the interface.
- Why: Transient, colour-coded toasts are missed by magnifier users and slow readers (WCAG 1.4.1, 2.2.1, 2.2.3).
- By eye: Look for an error shown only as a red toast that disappears.
- By tool: `toast-lifetime`: measure the time between a toast's insertion and removal; fail under 5 seconds (reviewer threshold) and on any auto-dismissed message with `role="alert"` or an error class. Also flag toast text with no type word whose variants differ only by class or colour. False positives: toasts that pause on hover or focus, which should be measured without pointer contact.
- Severity: major for auto-dismissing errors, minor otherwise
- Sources: A11Y-src-45
- Notes: Pickering's example keeps a notification for 10 seconds; the source researcher rated the timing figures medium confidence, so 10 seconds is a good target and 5 seconds the failure line. Letting users turn off non-essential notification types is a further improvement.

### A11Y-35 Do not over-announce
- Rule: Live regions cover only changes the user needs: no whole list or `main` marked `aria-live`, no `aria-atomic="true"` on a region that holds several messages, and no announcement of auto-rotating content or of every item in a busy feed.
- Why: Constant interruption makes a screen reader unusable.
- By eye: None in a screenshot; with a screen reader, note chatter during normal use.
- By tool: `live-region-noise`: count text mutations inside live regions during one minute of normal use and fail above 6 (reviewer threshold); fail on `[aria-live], [role=status]` containers holding more than 500 characters or more than one message with `aria-atomic="true"` (reviewer threshold). False positives: chat logs with `role="log"` that the user has chosen to follow.
- Severity: minor
- Sources: A11Y-src-44

## Images and text alternatives

### A11Y-36 Give every image a deliberate text alternative
- Rule: No `<img>` lacks `alt`; a decorative image has `alt=""`; a meaningful image describes its content or function without "image of"; an icon beside its text label is hidden with `aria-hidden="true"`. No instruction, label or message exists only as text inside an image or as a CSS background.
- Why: With `alt` missing a screen reader reads the file name, and text baked into pixels is silent and does not translate or scale (WCAG 1.1.1, 1.4.5).
- By eye: Find photos, charts and banners that carry information and ask what replaces them in words; look for badges and buttons whose wording is part of a picture.
- By tool: `img-alt`: `img:not([alt])`, `[role=img]` with no name, `alt` equal to the file name or starting with "image of", "picture of" or "photo of", and `alt` over 150 characters (reviewer threshold). Pass is zero. Text inside images and the quality of a description are judgments made by eye. False positives: tracking pixels with `alt=""`, an image whose adjacent caption already describes it.
- Severity: major (blocker when the image is the only content of a control, see A11Y-02)
- Sources: A11Y-src-32, KRUG-54, COPY-46, MICRO-49

## Tables

### A11Y-37 Mark up tabular data as a real table with scoped headers and a caption
- Rule: A data grid is a `<table>` with `<th scope="col">` and, where a row has an identifying cell, `<th scope="row">`, and it has a `<caption>` or a labelling heading. Tables are not used for layout, and `role="grid"` appears only when cells are interactive with arrow-key navigation.
- Why: Screen readers announce the row and column header of each cell only when these exist (WCAG 1.3.1).
- By eye: A grid of data with a bold first row: is it titled, and are its headers real headers?
- By tool: `table-headers`: `table` without `th`; `th` without `scope` in a table with both row and column headers; no `caption`, `aria-labelledby`, `aria-label` or immediately preceding heading; `[role=grid]` whose cells do not respond to arrow keys; and `div` structures of three or more aligned rows and columns with no table roles. False positives: `table[role=presentation]` layout tables in email-style markup, simple two-column key and value tables.
- Severity: major
- Sources: A11Y-src-49

### A11Y-38 Give sortable columns a sort button and aria-sort
- Rule: Each sortable column header contains a `<button>` named for the column, the sorted `th` carries `aria-sort="ascending"` or `"descending"`, and the icon shows three distinct states (unsorted, ascending, descending).
- Why: A clickable `th` is not keyboard operable, and the sort state is otherwise visual only (WCAG 2.1.1, 4.1.2, 1.4.11).
- By eye: Sort arrows are visible on every sortable column, with the active one distinct.
- By tool: `table-sort-state`: a `th` with a click listener and no inner `button`; after clicking a sort button, exactly one `th[aria-sort]` has a value other than `none` and it changes on the next click. False positives: tables sorted by a separate control outside the header.
- Severity: major
- Sources: A11Y-src-50

### A11Y-39 Let wide tables scroll inside a focusable, labelled region
- Rule: A table wider than its container sits in an `overflow-x: auto` wrapper that, when it actually overflows, is focusable (`tabindex="0"`), has a group or region role and a name, and shows a cue that more exists. Table parts are not switched to `display: block` to reflow rows.
- Why: Keyboard users cannot scroll an unfocusable overflow container, and changing the display of table parts destroys the header relationships (WCAG 2.1.1, 1.4.10, 1.3.1).
- By eye: At 320 px, can the table be scrolled sideways by keyboard, and is there a sign that more columns exist?
- By tool: `scroll-region-focusable`: elements with `scrollWidth > clientWidth` and computed `overflow-x` of `auto` or `scroll` that are neither focusable nor contain a focusable child; and `tabindex="0"` wrappers that do not overflow. `table-display-intact`: `table, thead, tbody, tr, th, td` whose computed `display` is not the matching table value while the accessibility tree no longer reports table roles. False positives: a separate list-style structure that deliberately replaces the table at very narrow widths.
- Severity: major
- Sources: A11Y-src-51

## Contrast and colour

### A11Y-40 Meet text contrast: 4.5:1, or 3:1 for large text
- Rule: Text, placeholder and helper text included, has at least 4.5:1 contrast against its background, or 3:1 for large text (24 CSS px, or about 19 px bold, and above).
- Why: Low contrast fails low-vision users and anyone in bright light (WCAG 1.4.3).
- By eye: Look for pale grey text, placeholder and helper text on white, and white text on yellow, light green or light blue.
- By tool: `contrast-text`: for every visible text node and `::placeholder`, compute the contrast ratio of the computed colour against the effective background (compositing alpha up the ancestor chain); fail under 4.5:1, or under 3:1 at 24 px or at 18.66 px with weight 700 and above. False positives: text over images or gradients (use `contrast-text-over-image`), disabled controls, logos.
- Severity: blocker for essential text, major otherwise
- Sources: A11Y-src-07, RUI-31, KRUG-54, LAWS-27
- Notes: RUI-31 draws the large-text line at about 18 px and A11Y-src-07 at 24 px or 19 px bold; the check uses the WCAG definition, which the second matches. For long reading, an off-black on off-white pairing avoids glare for some readers; the source rated that advice medium confidence and it is not a failure condition.

### A11Y-41 Never signal by colour alone
- Rule: Every state or distinction carried by colour (error, success, selected, on or off, required, status type, trend, chart series) also has a second cue: text, icon, shape, weight, underline or position. For chart series, a clear light-versus-dark difference is preferred to different hues.
- Why: Red-green differences vanish for colour-blind users and in high-contrast modes (WCAG 1.4.1, 1.4.11).
- By eye: View the screenshot in greyscale; errors, selections, statuses, trends and series must still be distinguishable.
- By tool: `color-only-state`: for state pairs (valid and invalid field, selected and unselected item, status variants of one component), diff computed styles and content; fail when only colour properties differ and text, icon and ARIA state are identical. Also render the screenshot through a greyscale filter and flag variant pairs whose luminance differs by less than 3:1. `contrast-non-text`: control boundaries and state indicators under 3:1 against their surroundings. False positives: a state already carried by `aria-*` plus a visible icon, decorative colour accents.
- Severity: major
- Sources: A11Y-src-24, NORMAN-20, RUI-33, LAWS-27, MICRO-50
- Notes: NORMAN-20 extends the point to sound: feedback given by audio alone needs a visual equivalent. The colour application of Norman's principle is the source researcher's own.

### A11Y-42 Make links in running text distinguishable without colour
- Rule: A link inside a paragraph or list item has a non-colour cue, normally an underline, in its resting state and not only on hover.
- Why: Colour-blind users cannot pick a link out by hue alone (WCAG 1.4.1).
- By eye: In greyscale, inline links still stand out from the text around them.
- By tool: `link-underline`: for `p a, li a` surrounded by non-link text, computed `text-decoration-line` includes `underline` or there is a bottom border; otherwise fail unless the link colour has 3:1 contrast against the surrounding text and a non-colour cue appears on hover and focus. False positives: links in navigation lists, tag lists and buttons styled as links outside prose.
- Severity: major
- Sources: A11Y-src-08

### A11Y-43 Give text over images consistent contrast
- Rule: Text placed on a photo sits on a treatment that evens out the background (an overlay, reduced image contrast, a colourised image, or a soft text shadow); no part of the text crosses both light and dark image areas untreated.
- Why: Photos have light and dark regions, so no single text colour works across them (WCAG 1.4.3).
- By eye: Check hero headlines where some words fade into the photo, and imagine the same layout with a different image.
- By tool: `contrast-text-over-image`: from a screenshot, sample the pixels behind each text bounding box whose background is an image or gradient, and compute the minimum contrast against the text colour; fail when the minimum is under 4.5:1 (3:1 for large text). False positives: sampling picks up the glyph pixels themselves unless the text is hidden for the sample; text shadows raise real contrast above the measured value.
- Severity: major
- Sources: RUI-39

### A11Y-44 Survive forced colours and high-contrast modes
- Rule: Icons use `currentColor`; state, focus and boundaries do not depend on background colour or box-shadow alone but have a border or outline that survives forced colours; meaningful imagery is not a background image.
- Why: Forced-colours modes drop backgrounds and shadows, so shadow-only focus rings and background-only states vanish (WCAG 1.4.11, 1.4.1).
- By eye: Emulate `forced-colors: active`; icons, focus rings, toggles and field borders are still visible.
- By tool: `forced-colors-diff`: under forced-colours emulation, re-run `focus-visible-indicator` and compare screenshots of each control state; fail when a state pair becomes identical. Also flag `svg` inside controls with a hard-coded `fill` or `stroke` colour, and focus styles that use `box-shadow` with `outline: none`. False positives: brand logos that should keep their colours.
- Severity: minor
- Sources: A11Y-src-58
- Notes: Keeping `outline: 2px solid transparent` under a box-shadow ring is the source researcher's suggested remedy, not Pickering's.

### A11Y-45 Do not refer to controls by position, colour or shape alone
- Rule: Instructions name the control they mean; they do not rely on "the green button", "on the right" or "see below" as the only reference.
- Why: Position and colour mean nothing in a linear, non-visual reading and change with layout and locale (WCAG 1.3.3).
- By eye: Scan instructions and help text for directional and colour references.
- By tool: `sensory-instruction-text`: match visible UI strings against a per-language pattern for directional and colour references to controls (left, right, above, below, "the red", "the green", "round button"); each hit is a candidate for review, not a failure by itself. False positives: content that is about direction or colour, such as "align left".
- Severity: minor
- Sources: MICRO-51

## Zoom, motion and target size

### A11Y-46 Make targets big enough, spaced apart and active over their whole shape
- Rule: No interactive target is under 24 by 24 CSS px anywhere; on touch layouts targets are at least 44 by 44 CSS px (48 where the product follows Material), with clear space between neighbours. The active area covers the whole visible shape: the label of a checkbox or radio, the full width of a menu or list row.
- Why: Pointing time and error rate rise as a target shrinks, and mis-taps hit hardest for people with tremor and for everyone on a phone (WCAG 2.5.8, 2.5.5).
- By eye: On a phone-width view check close crosses, icon rows, pagination, table row actions, swatches and inline links in dense lists; check that a destructive action does not sit tight against a common one; click the padding of rows and the labels of checkboxes.
- By tool: `target-size-min`: `getBoundingClientRect()` of every `a, button, input, select, textarea, summary, [role=button], [role=link], [tabindex]`, extended by a larger hit area from padding or a pseudo-element; fail under 24 px in either dimension at any viewport and under 44 px at a touch viewport. `target-spacing`: neighbouring targets closer than 8 px at a touch viewport (reviewer threshold), and overlapping hit areas. `hit-area-covers-visual`: checkbox and radio inputs with no associated `label` element, and rows or buttons whose clickable box is smaller than the visible box that carries the hover style. False positives: links inside a sentence, which WCAG 2.5.8 exempts, and native controls sized by the browser.
- Severity: major (blocker for a primary action on mobile)
- Sources: MIND-50, NNG-58, TIDWELL-38, LAWS-05, A11Y-src-57
- Notes: The sources give different numbers for the same aim. NN/g states a physical size, 1 cm by 1 cm with about 2 mm between targets, and adds that spacing never makes up for a target that is too small; LAWS-05 cites Apple at 44 pt and Material at 48 dp; TIDWELL-38 gives 44 to 48 px as platform guidance; 24 px is the WCAG 2.2 level AA floor and 44 px its level AAA figure. The CSS px equivalent of 1 cm and the 8 px gap are the source researchers' mappings. Pickering asks only for generous targets.

### A11Y-47 Never block zoom
- Rule: The viewport meta has no `user-scalable=no` and no `maximum-scale` below 2, and text sizes use relative units so the user's default font size is honoured.
- Why: People with low vision pinch-zoom or raise the default font size; disabling either removes their way to read (WCAG 1.4.4).
- By eye: Pinch-zoom on a phone and raise the browser's font size; the text grows.
- By tool: `viewport-zoom`: parse `meta[name=viewport]`; fail on `user-scalable=no` or `0` and on `maximum-scale` below 2; report `maximum-scale` below 5 as advisory. `root-font-size-px`: `html` or `body` with a `font-size` declared in `px` in the stylesheet, checked by changing the browser default font size and seeing no change in computed body text size. False positives: map and canvas applications that handle zoom themselves.
- Severity: blocker
- Sources: A11Y-src-02, KRUG-50, COOPER-58
- Notes: A11Y-src-02 states no `maximum-scale` below 5 in its rule and flags below 2 in its check; KRUG-50 flags `maximum-scale=1`. The failure line here is 2, matching the 200 percent of WCAG 1.4.4, with 5 kept as the advisory target.

### A11Y-48 Keep content intact at 200 percent zoom and 320 px width
- Rule: At 200 percent zoom and at a 320 CSS px viewport, text is not clipped or overlapped, nothing needs two-direction scrolling except data tables and similar wide content, and components tolerate long titles and odd image ratios.
- Why: Zoomed desktop users meet the same breakpoints as phones, and brittle layouts also fail under translation (WCAG 1.4.4, 1.4.10).
- By eye: Zoom to 200 percent or resize to 320 px; look for cut-off text, overlapping blocks and a horizontal scrollbar on the page. Stress cards with long titles.
- By tool: `reflow-320`: at a 320 px viewport, fail when `document.documentElement.scrollWidth > clientWidth`, and on elements with `overflow: hidden` whose `scrollHeight > clientHeight` or `scrollWidth > clientWidth` while containing text; repeat at 200 percent zoom on a 1280 px viewport. False positives: intentionally truncated single-line text with a full version available, carousels, tables in a scroll region (A11Y-39).
- Severity: major
- Sources: A11Y-src-33, A11Y-src-27, COOPER-58

### A11Y-49 Use motion sparingly, never autoplay, and honour reduced motion
- Rule: Motion draws attention only to something that needs it; nothing auto-advances, autoplays, flashes or loops beside content being read without a way to pause it; and animation is removed or reduced under `prefers-reduced-motion`.
- Why: Motion is the strongest attention signal and can harm users with vestibular or motion sensitivity (WCAG 2.2.2, 2.3.1, 2.3.3).
- By eye: Look for pulsing badges, auto-rotating carousels, parallax and anything still moving five seconds after load.
- By tool: `infinite-animation`: elements with computed `animation-iteration-count: infinite` that are not loading indicators, and carousel or slide state that changes with no user input during a 10 second idle period. `reduced-motion-respected`: emulate `prefers-reduced-motion: reduce` and fail when computed `animation-duration` and `transition-duration` of animated elements are unchanged. False positives: spinners and progress indicators, short opacity transitions that are harmless under reduced motion.
- Severity: major
- Sources: LAWS-28, A11Y-src-56, COOPER-58
- Notes: The five second line is WCAG 2.2.2's; the 10 second idle window is only the observation period of the check (reviewer threshold).

### A11Y-50 Respect the user's settings and never impose a time limit they cannot extend
- Rule: The interface follows system settings it can detect (font size, contrast, colour scheme, motion) and does not override them, and any session or task time limit warns the user and can be extended.
- Why: Overridden settings and silent timeouts are where people with disabilities are failed first (WCAG 2.2.1, 1.4.4).
- By eye: Ask whether any flow expires (checkout holds, sign-in sessions, one-time codes) and whether a warning with an extend action appears first.
- By tool: none
- Severity: major
- Sources: COOPER-58
- Notes: The source rated its list of concerns high confidence but not complete. Supporting `prefers-color-scheme` is a quality signal, not a failure condition, for a product with a single deliberate theme.

## Quick pass

- A11Y-09 Make every function work from the keyboard
- A11Y-10 Show a clear focus indicator on every focusable element
- A11Y-01 Use links to navigate and buttons to act
- A11Y-02 Give every control an accessible name
- A11Y-40 Meet text contrast: 4.5:1, or 3:1 for large text
- A11Y-41 Never signal by colour alone
- A11Y-24 Build a modal as a real dialog, and only when the task must interrupt
- A11Y-16 Use headings to describe structure, not size
- A11Y-36 Give every image a deliberate text alternative
- A11Y-46 Make targets big enough, spaced apart and active over their whole shape
- A11Y-47 Never block zoom
- A11Y-33 Announce status changes through a live region, without moving focus
- A11Y-17 Provide one main landmark and a skip link as the first tab stop
- A11Y-03 Write link and button names that make sense alone
- A11Y-12 Never drop focus when the focused element disappears

## Checks index

| id | what it measures | threshold | rules |
| --- | --- | --- | --- |
| `native-interactive-element` | Links without a real `href`, non-interactive elements with click listeners or `role=button`, untyped non-submit buttons in forms | zero matches | A11Y-01 |
| `accessible-name-present` | Computed accessible name of every interactive element | non-empty and not an icon identifier | A11Y-02 |
| `generic-link-name` | Link and button names against a generic-name denylist, raw URLs, same name with different `href` | zero matches | A11Y-03, A11Y-32 |
| `label-in-name` | Accessible name contains the visible text | always | A11Y-03 |
| `name-from-title-only` | Controls whose name or description comes only from `title` | zero matches | A11Y-04 |
| `toggle-state-exposed` | A state attribute changes when a toggle is clicked, with an explicit value | `aria-pressed`, `aria-checked`, `aria-expanded` or `checked` changes | A11Y-05 |
| `toggle-label-state` | Name and state before and after a toggle click | not both changed; name not "on" or "off" | A11Y-05 |
| `block-link` | Links wrapping heading plus body content, long link names, duplicate `href` in one card | name at most 100 characters (reviewer threshold); zero duplicates | A11Y-06 |
| `nested-interactive` | Interactive elements inside a link or button | zero matches | A11Y-06 |
| `list-semantics` | Three or more like siblings outside a list; lists whose role was stripped | zero matches | A11Y-07 |
| `new-tab-warning` | `a[target=_blank]` with no new-tab hint in name or icon | zero matches | A11Y-08 |
| `keyboard-reachable` | Scripted Tab traversal: every interactive element focused and operable, no trap | all reached; no trap outside a dialog | A11Y-09 |
| `focus-visible-indicator` | Style difference between unfocused and keyboard-focused states | visible change, at least 2 px and 3:1 (WCAG 2.2) | A11Y-10, A11Y-44 |
| `focus-not-obscured` | Focused element covered by fixed or sticky elements, or clipped | not fully covered | A11Y-10 |
| `hover-without-focus` | `:hover` rules with no focus twin | zero matches | A11Y-10 |
| `tabindex-positive` | `tabindex` above 0 | zero matches | A11Y-11 |
| `focus-order-matches-visual` | Tab sequence against bounding-box reading order | no backward jump across regions | A11Y-11 |
| `nav-order-consistent` | Order of primary-nav item names across pages | identical order | A11Y-11 |
| `focus-lost-after-action` | Active element after a destructive or dismissing action | not `body`, not detached | A11Y-12 |
| `tab-stop-non-interactive` | `tabindex="0"` on elements that do nothing | zero matches | A11Y-13 |
| `focusable-in-hidden` | Tabbable elements in `aria-hidden`, clipped or off-screen containers | zero matches | A11Y-13 |
| `unrequested-focus-change` | Focus or scroll changes with no preceding user input | none within 100 ms of no input (reviewer threshold) | A11Y-14 |
| `revealed-follows-trigger` | Next tabbable element after an expanded trigger | inside the revealed container | A11Y-15 |
| `heading-outline` | Heading sequence, `h1` count, empty headings, heading-like styled text | one `h1`, no skipped level, no empty heading | A11Y-16 |
| `main-landmark-single` | Count of visible `main` landmarks | exactly 1 | A11Y-17 |
| `skip-link-first` | First tabbable element is an in-page link to main content, visible on focus | present and visible when focused | A11Y-17 |
| `page-title-unique` | `document.title` across routes and after route changes | non-empty, unique, updates | A11Y-18 |
| `html-lang` | `html[lang]` validity and match with detected text language | valid and matching | A11Y-19 |
| `landmark-inventory` | Landmarks, their names, content outside landmarks, unnamed regions | no orphan content, no duplicate unnamed landmark | A11Y-20 |
| `aria-current-page` | One `aria-current=page` item matching location, styled by more than colour | exactly 1, non-colour difference | A11Y-21 |
| `nav-list-of-links` | `nav` structure, menu roles in navigation, navigating selects | zero matches | A11Y-22 |
| `no-js-content` | Visible text and links with JavaScript disabled against the scripted load | at least half retained (reviewer threshold) | A11Y-23 |
| `dialog-focus-contained` | Dialog role and name, focus on open, containment, Escape, focus return | all five hold | A11Y-24 |
| `nav-toggle-expanded` | Nav toggle element, name, `aria-expanded` behaviour, hidden collapsed list | all hold | A11Y-25 |
| `disclosure-button` | Accordion trigger element, heading parent, hidden collapsed panel | all hold | A11Y-26 |
| `tabs-roles` | Tablist roles, selection, roving `tabindex`, panel labelling, arrow keys | all hold | A11Y-27 |
| `tablist-overflow` | Tablist overflow at 320 px without a cue; roles changing by breakpoint | zero matches | A11Y-27 |
| `tab-changes-location` | `role=tab` whose activation changes the path | zero matches | A11Y-28 |
| `route-change-focus` | Active element after a client-side navigation | on the new view's heading or container | A11Y-28 |
| `tooltip-hover-only` | Tips absent on keyboard focus, unreferenced or interactive tooltips, Escape, help triggers | zero matches | A11Y-29 |
| `menu-keyboard` | `role=menu` children, single tab stop, arrow keys, Escape, `aria-expanded` sync | all hold | A11Y-30 |
| `hover-only-submenu` | Nav submenus shown only by `:hover`; nav list depth | zero hover-only; depth at most 2 (reviewer threshold) | A11Y-31 |
| `fragment-opens-disclosure` | Loading a fragment inside a collapsed panel expands it | expanded and visible | A11Y-32 |
| `live-region-on-update` | Live-region mutation after save, filter, sort, load or failed submit | a mutation occurs in a pre-existing region | A11Y-33 |
| `toast-steals-focus` | Active element changes when a toast appears | unchanged | A11Y-33 |
| `toast-lifetime` | Time a toast stays visible; auto-dismissed errors | at least 5 s (reviewer threshold); errors persist | A11Y-34 |
| `live-region-noise` | Live-region mutations per minute; oversized or atomic live containers | at most 6 per minute (reviewer threshold) | A11Y-35 |
| `img-alt` | Missing, file-name, redundant-phrase or overlong `alt` | zero matches; at most 150 characters (reviewer threshold) | A11Y-36 |
| `table-headers` | `th`, `scope`, caption or label, misuse of grid role, div-built grids | all present | A11Y-37 |
| `table-sort-state` | Sort button inside `th`; `aria-sort` on one column, updating on click | all hold | A11Y-38 |
| `scroll-region-focusable` | Overflowing containers that cannot take focus; focusable wrappers that do not overflow | zero matches | A11Y-39 |
| `table-display-intact` | Table parts whose `display` change removed table roles | zero matches | A11Y-39 |
| `contrast-text` | Contrast ratio of text and placeholder against effective background | 4.5:1; 3:1 at 24 px or 18.66 px bold | A11Y-40 |
| `color-only-state` | State pairs differing only in colour properties | zero matches | A11Y-41 |
| `contrast-non-text` | Contrast of control boundaries and state indicators | 3:1 | A11Y-41 |
| `link-underline` | Underline or border on links in prose, else 3:1 against surrounding text | underline, or 3:1 plus a hover and focus cue | A11Y-42 |
| `contrast-text-over-image` | Minimum contrast of text against sampled screenshot pixels behind it | 4.5:1; 3:1 for large text | A11Y-43 |
| `forced-colors-diff` | State and focus visibility under forced-colours emulation; hard-coded icon colours | no state pair becomes identical | A11Y-44 |
| `sensory-instruction-text` | UI strings that refer to controls by direction, colour or shape | candidates for review | A11Y-45 |
| `target-size-min` | Bounding box or hit area of interactive elements | 24 by 24 px anywhere; 44 by 44 px on touch | A11Y-46 |
| `target-spacing` | Gap between neighbouring targets; overlapping hit areas | at least 8 px on touch (reviewer threshold) | A11Y-46 |
| `hit-area-covers-visual` | Clickable box against visible box; checkboxes and radios without a label element | clickable box equals visible box | A11Y-46 |
| `viewport-zoom` | Viewport meta `user-scalable` and `maximum-scale` | zoom allowed; `maximum-scale` at least 2 | A11Y-47 |
| `root-font-size-px` | Body text size responds to the browser's default font size | it scales | A11Y-47 |
| `reflow-320` | Page-level horizontal overflow and clipped text at 320 px and at 200 percent zoom | none | A11Y-48 |
| `infinite-animation` | Infinite animations outside loaders; state changing while idle | zero matches | A11Y-49 |
| `reduced-motion-respected` | Animation and transition durations under reduced-motion emulation | reduced or removed | A11Y-49 |

## Handed to other topics

- A11Y-src-38, A11Y-src-39, A11Y-src-40, A11Y-src-41, A11Y-src-42, MICRO-47: forms (field labels, grouping and required marking, hints and errors tied to fields, validation timing and the error summary, password reveal and autocomplete, help placed before the control). Only the announcement of errors is kept here, in A11Y-33.
- A11Y-src-35: forms and navigation (filters and sort controls as native form controls in a labelled group). The announcement of filter results is kept here, in A11Y-33.
- A11Y-src-37: navigation and flows (load more by button instead of infinite scroll, reachable footer).
- KRUG-50, deep-link half: navigation (a link opened on a phone lands on the equivalent page, with a route to the full site). The zoom half is A11Y-47.
- A11Y-src-06: typography and layout (line length, line height, no justified text).
- A11Y-src-34: empty states, onboarding and content (an empty list says what belongs there and how to add the first item).
- COPY-44: copy and content (reading level by audience).
- COPY-45: copy and internationalisation (languages offered, strings through translation, room for longer text, no concatenation). Its `lang` check is kept here, in A11Y-19.
- KRUG-53: review method (a finding that confuses everyone is also an accessibility finding and is prioritised); stated in this file's opening, not as a rule.
