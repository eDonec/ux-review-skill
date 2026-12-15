# Pickering: Inclusive Design Patterns and Inclusive Components

## Resource

- **Inclusive Design Patterns: Coding Accessibility Into Web Design**, Heydon Pickering, Smashing Magazine, first (only) edition, 2016, 312 pages. Chapters: Introduction, The Document, A Paragraph, A Blog Post, Evaluation By Pattern, Navigation Regions, A Menu Button, Inclusive Prototyping, A List Of Products, A Filter Widget, A Registration Form, Test-Driven Markup.
- **Inclusive Components**, Heydon Pickering, the site inclusive-components.design (2017 to 2019) and the book of the same name (2018/2019). Patterns: toggle buttons, a todo list, menus and menu buttons, tooltips and toggletips, a theme switcher, tabbed interfaces, collapsible sections, a content slider, notifications, data tables, cards, and (book only) modal dialogs.
- Thesis: inaccessible interfaces mostly come from building things the wrong way, not from lack of effort. Start from the native HTML element whose role and behaviour already match the job, enhance progressively, add ARIA only to communicate state the element cannot express, and judge every pattern across mouse, keyboard, touch, screen reader, voice control, zoom and high contrast together.

## Sources read

Fetched during this research:

- https://inclusive-components.design/toggle-button/
- https://inclusive-components.design/a-todo-list/
- https://inclusive-components.design/menus-menu-buttons/
- https://inclusive-components.design/tooltips-toggletips/
- https://inclusive-components.design/a-theme-switcher/
- https://inclusive-components.design/tabbed-interfaces/
- https://inclusive-components.design/collapsible-sections/
- https://inclusive-components.design/a-content-slider/
- https://inclusive-components.design/notifications/
- https://inclusive-components.design/data-tables/
- https://inclusive-components.design/cards/
- https://www.smashingmagazine.com/printed-books/inclusive-front-end-design-patterns/ (table of contents and chapter descriptions only)

From prior knowledge, not re-read: the body of the 2016 book (document, paragraph, blog post, navigation regions, menu button, list of products, filter widget, registration form, test-driven markup) and the book-only "Modal dialogs" chapter of Inclusive Components. Rules resting on those are marked medium or low confidence. WCAG 2.2 criterion numbers are my mapping; Pickering cites only a few himself (1.4.3, 2.2.2, 2.4.3, 3.2.2).

## Core ideas

- **Native element first.** A `<button>`, `<a href>`, `<input>` with `<label>`, `<ul>`, `<table>`, `<nav>` and `<main>` bring role, keyboard behaviour and focusability for free. A `div` with a click handler is a defect, not a style choice.
- **Links go somewhere, buttons do something.** The element must match the behaviour: navigation is `<a href>`, state change or action is `<button type="button">`.
- **ARIA communicates state, it does not create behaviour.** Use `aria-expanded`, `aria-pressed`, `aria-current`, `aria-invalid`, `aria-describedby`; never override a useful native role (a heading turned into a button loses the heading).
- **Do not use a pattern heavier than the content needs.** A table of contents beats a dropdown and often beats tabs; a visible label beats a tooltip; static content beats a carousel; no ARIA menu roles on site navigation.
- **Never differentiate by style alone.** Colour, position or shape must be backed by text or a programmatic state.
- **Focus is the user's place in the page.** Only interactive things take a tab stop; focus moves only when the user chose a change of context; focus is never lost when an element is removed; every focusable thing shows a visible focus style.
- **Announce changes that happen away from focus with live regions, sparingly.** Polite status regions rather than stealing focus; do not announce everything.
- **Headings and lists are the navigation system for screen reader users.** Each section starts with a heading; related items sit in a list; landmarks frame the page.
- **Progressive enhancement and tolerance.** The content works as plain HTML, then script enhances it; layouts tolerate long text, zoom, odd images and high contrast themes.
- **Structure can be tested mechanically.** Many of these rules reduce to selectors (`a:not([href])`, `img:not([alt])`, `[tabindex]:not([tabindex="0"]):not([tabindex="-1"])`), which is the "test-driven markup" idea.

## Rules

### The document

### A11Y-01 Declare the page language
- Rule: The `<html>` element carries a valid `lang` attribute matching the page's main language, and a passage in another language carries its own `lang`.
- Why: Screen readers choose the voice and pronunciation from `lang`, and browsers use it for hyphenation and translation (WCAG 3.1.1, 3.1.2).
- Applies to: accessibility
- Check by eye: none; in a multilingual product, check that the translated page is not still marked as the source language.
- Check by tool: `document.documentElement.lang` is non-empty, valid and matches the detected text language.
- Severity when broken: major.
- Source: IDP, The Document; confidence high.

### A11Y-02 Never block zoom
- Rule: The viewport meta is `width=device-width, initial-scale=1` with no `user-scalable=no` and no `maximum-scale` below 5; text sizes use relative units so the user's default font size is honoured.
- Why: People with low vision pinch-zoom or raise the default font size; disabling either removes their only way to read (WCAG 1.4.4).
- Applies to: accessibility, typography
- Check by eye: zoom to 200% and raise browser font size; text grows and nothing is clipped or overlaps.
- Check by tool: parse `meta[name=viewport]`; flag `user-scalable=no|0` and `maximum-scale<2`; flag `html { font-size: <px> }`.
- Severity when broken: blocker.
- Source: IDP, The Document; confidence high.

### A11Y-03 Give each page and view a unique, front-loaded title
- Rule: `<title>` names the page or view first and the site second, is unique per page, and is updated on every client-side view change.
- Why: The title is the first thing a screen reader announces and what tabs, history and bookmarks show (WCAG 2.4.2).
- Applies to: navigation, accessibility
- Check by eye: browser tab text differs between screens and names the current one.
- Check by tool: collect `document.title` across routes; flag duplicates, empties and titles unchanged after a route change.
- Severity when broken: major.
- Source: IDP, The Document; Inclusive Components, Tabbed interfaces (SPA views); confidence high.

### A11Y-04 One main landmark, and a skip link as the first focusable element
- Rule: Each page has exactly one `<main>`; the first Tab stop is a "skip to content" link that becomes visible on focus and moves focus to the main content.
- Why: Keyboard users otherwise tab through the whole header on every page, and screen reader users jump by landmark (WCAG 2.4.1, 1.3.1).
- Applies to: navigation, accessibility
- Check by eye: press Tab once on load; a skip link appears; activating it puts the next Tab inside the content.
- Check by tool: `document.querySelectorAll('main,[role=main]').length === 1`; first tabbable element is an `a[href^="#"]` whose target exists; link is visible when focused (not `display:none`).
- Severity when broken: major.
- Source: IDP, The Document and A Blog Post; confidence high.

### A11Y-05 The content works before the script does
- Rule: Core content and navigation are present in the HTML and usable with CSS only; script enhances (reveals controls, hides panels) after feature detection, and controls for unsupported features are not rendered.
- Why: Scripts fail or load late; a control that does nothing is worse than none (progressive enhancement).
- Applies to: content, flows, other
- Check by eye: with JavaScript disabled, the page still shows its content and links.
- Check by tool: load with JS disabled and compare visible text and link count; flag buttons with no handler.
- Severity when broken: major (marketing and published pages), minor (authenticated app shells).
- Source: IDP throughout; Inclusive Components, content slider, theme switcher, collapsible sections; confidence high.

### Paragraphs, text and links

### A11Y-06 Keep body text readable: measure, leading, alignment
- Rule: Running text has a line length of roughly 45 to 75 characters (cards cap at about 60ch), a unitless line-height near 1.5, left alignment (no `text-align: justify`), and paragraphs separated by space.
- Why: Long lines, tight leading and justified "rivers" hurt readers with dyslexia and low vision (relates to WCAG 1.4.8, 1.4.12).
- Applies to: typography, content
- Check by eye: count characters on a full line of body text; look for justified blocks.
- Check by tool: computed `line-height / font-size >= 1.4`; paragraph width in `ch` (or width divided by average glyph width) between 45 and 80; `text-align` is not `justify`.
- Severity when broken: minor.
- Source: IDP, A Paragraph; cards article (60ch); confidence medium on exact figures.

### A11Y-07 Meet contrast without glare
- Rule: Text, placeholder text included, meets 4.5:1 against its background (3:1 for large text); prefer an off-black on off-white pairing over pure black on pure white for long reading.
- Why: Low contrast fails low vision users; maximum contrast causes glare for some readers with scotopic sensitivity (WCAG 1.4.3).
- Applies to: colour, typography
- Check by eye: pale grey text, placeholder text, text over images.
- Check by tool: compute contrast for every text node and for `::placeholder`; flag below 4.5:1 (3:1 at 24px or 19px bold and above).
- Severity when broken: major.
- Source: IDP, A Paragraph; todo list (placeholder contrast); confidence high for the ratio, medium for the glare advice.

### A11Y-08 Links in text are distinguishable without colour
- Rule: A link inside running text has a non-colour cue (underline) in its resting state, not only on hover.
- Why: Colour-blind users cannot pick a link out by hue alone (WCAG 1.4.1).
- Applies to: colour, content
- Check by eye: view in greyscale; inline links must still stand out.
- Check by tool: for `p a, li a`, computed `text-decoration-line` includes `underline` (or there is a border-bottom); otherwise flag unless link/text contrast is 3:1 and another cue appears on hover and focus.
- Severity when broken: major.
- Source: IDP, A Paragraph; confidence high.

### A11Y-09 Link and button text makes sense out of context and is unique
- Rule: No "click here", "read more", "learn more" or bare URL as the whole accessible name; two links with the same name go to the same place; a repeated action names its object ("delete buy milk").
- Why: Screen reader users list links and buttons out of context, and voice users speak the visible label (WCAG 2.4.4, 2.4.6, 2.5.3).
- Applies to: copy, navigation, accessibility
- Check by eye: read only the link and button labels; can you tell what each does?
- Check by tool: compute accessible names; flag a denylist of generic names, duplicates with different `href`, and names that do not contain the visible text.
- Severity when broken: major.
- Source: IDP, A Blog Post and A List Of Products; todo list; cards; confidence high.

### A11Y-10 Warn before a link leaves the site or opens a new tab
- Rule: A link that opens a new window or goes to an external site says so in its text or carries an icon with a text alternative.
- Why: An unannounced context change disorients screen reader and cognitive-disability users, and the back button stops working (WCAG 3.2.5 advisory, G201).
- Applies to: navigation, copy
- Check by eye: external-link icon or "(opens in new tab)" next to such links.
- Check by tool: `a[target=_blank]` whose accessible name lacks a new-tab hint.
- Severity when broken: minor.
- Source: IDP, A Paragraph; confidence medium.

### A11Y-11 Use the right element: links navigate, buttons act
- Rule: Anything that changes location is `<a href>`; anything that changes state or submits is `<button>`; no `div`/`span` with a click handler, no `<a>` without `href`, no `href="#"` used as a button. Buttons that are not submitting a form carry `type="button"`.
- Why: Role, focusability and key handling (Enter for links, Enter and Space for buttons) come only from the native element (WCAG 2.1.1, 4.1.2).
- Applies to: accessibility, navigation, forms
- Check by eye: tab through; every clickable thing must take focus and respond to the keyboard.
- Check by tool: flag `a:not([href])`, `a[href="#"]`, `a[href^="javascript:"]`, non-interactive elements with click listeners or `role=button`, `form button:not([type])` that is not the submit.
- Severity when broken: blocker.
- Source: IDP, Introduction and Test-Driven Markup; toggle buttons; tooltips (buttons must be `<button>`); confidence high.

### Headings and sections

### A11Y-12 Headings describe structure, not size
- Rule: One `<h1>` naming the page; levels descend without skipping; sibling items (cards, sections) share one level; bold text or a tagline is not marked up as a heading and a real section title is not a styled `<p>`.
- Why: Headings are the main way screen reader users scan and jump through a page (WCAG 1.3.1, 2.4.6, 2.4.10).
- Applies to: content, visual hierarchy, accessibility
- Check by eye: does the heading outline read like a table of contents for the screen?
- Check by tool: extract the outline; flag zero or multiple `h1`, jumps of more than one level down, empty headings, and large bold `p`/`div` text that looks like a heading.
- Severity when broken: major.
- Source: IDP, A Blog Post; cards; todo list; confidence high.

### A11Y-13 Every major component starts with a heading and is labelled by it
- Rule: A significant region or widget opens with a heading; if wrapped in `<section>` or `role="region"`, it is named with `aria-labelledby` pointing at that heading. Related content follows the heading in source order (a card's image comes after its title in the DOM even if shown above).
- Why: An unlabelled section is not exposed as a region, and content before its heading is attributed to the previous section.
- Applies to: content, accessibility, layout
- Check by eye: each panel or widget has a visible title.
- Check by tool: `section, [role=region]` without `aria-labelledby`/`aria-label`; cards where `img` precedes the heading in DOM order.
- Severity when broken: minor.
- Source: todo list; cards; confidence high.

### Landmarks and navigation regions

### A11Y-14 Frame the page with landmarks and label repeated ones
- Rule: Page chrome uses `<header>`, `<nav>`, `<main>`, `<footer>` (and `<aside>` where apt); when two landmarks of the same kind exist (two `<nav>`), each has a distinct label via `aria-labelledby` (preferred, it is translatable visible text) or `aria-label`.
- Why: Landmark navigation only helps if landmarks exist and can be told apart (WCAG 1.3.1, 2.4.1).
- Applies to: navigation, accessibility, layout
- Check by eye: none.
- Check by tool: landmark inventory from the accessibility tree; flag content outside any landmark, duplicate unnamed `nav`, duplicate names.
- Severity when broken: major.
- Source: IDP, A Blog Post and Navigation Regions; menus article (table of contents `nav` labelled by its heading); confidence high.

### A11Y-15 Navigation is a list of links inside nav
- Rule: A navigation region is `<nav>` containing a `<ul>` of `<a>` elements; sub-navigation is a nested list. No `role="menu"`, `menuitem` or `aria-haspopup` on site navigation, and no `<select>` that navigates on change.
- Why: Lists announce the count of items; ARIA menu roles promise application keyboard behaviour and strip link semantics; navigating on select input changes context without consent (WCAG 3.2.2, 4.1.2).
- Applies to: navigation, accessibility
- Check by eye: a dropdown `<select>` used as a page jumper.
- Check by tool: `nav` without `ul > li > a`; `nav [role=menu], nav [role=menuitem]`; `select` with a change handler that sets `location`.
- Severity when broken: major.
- Source: IDP, Navigation Regions; menus and menu buttons; confidence high.

### A11Y-16 Mark the current page in text or state, not colour alone
- Rule: The current page's nav item is identified programmatically (`aria-current="page"`, or the item is not a link and carries hidden "current page" text) and visually by more than a colour change.
- Why: Users need to know where they are; colour alone fails WCAG 1.4.1 and is silent to screen readers.
- Applies to: navigation, colour, accessibility
- Check by eye: in greyscale, can you still see which nav item is current?
- Check by tool: exactly one `[aria-current=page]` in the primary nav matching `location`; its computed style differs from siblings in a non-colour property (weight, border, underline, icon).
- Severity when broken: major.
- Source: IDP, Navigation Regions (the book predates wide `aria-current` support and uses text or removing the link); confidence medium.

### A11Y-17 Keep navigation consistent and source order logical
- Rule: Global navigation, tables of contents and global controls (theme switch) sit in the same place and order on every page, inside a landmark; DOM order matches visual reading order; no positive `tabindex`.
- Why: Predictability is itself an accessibility feature, and reordering with CSS makes focus jump around (WCAG 3.2.3, 1.3.2, 2.4.3).
- Applies to: navigation, layout
- Check by eye: tab through and watch the focus ring; it should move left to right, top to bottom without jumping.
- Check by tool: `[tabindex]` with value above 0; compare DOM order of focusables with their bounding-box order; diff nav item order across pages.
- Severity when broken: major.
- Source: IDP, Navigation Regions; menus; theme switcher; confidence high.

### A11Y-18 Prefer exposed structure to nested dropdowns
- Rule: On content-heavy sites, do not hide the site structure inside hover/focus multi-level dropdowns; use a landing page with a table of contents or visible section navigation. A top-level link that has a submenu still works as a link.
- Why: Hover dropdowns fail on touch, demand fine motor control and hide the information architecture.
- Applies to: navigation
- Check by eye: menus that open on hover; parents that cannot be clicked through.
- Check by tool: nav submenus shown only by `:hover` rules with no click or focus path; nested `ul` depth above 2 inside `nav`.
- Severity when broken: minor (major if submenu items are unreachable by keyboard or touch).
- Source: menus and menu buttons; confidence high.

### Menu buttons and menus

### A11Y-19 A navigation toggle is a labelled button with aria-expanded, inside the nav
- Rule: The "menu"/hamburger control is a `<button>` inside the `<nav>`, with a text name (visible "Menu" preferred over an icon alone), `aria-expanded="false|true"` toggled only on click, and the list hidden with `hidden`/`display:none` when collapsed.
- Why: State must be announced; a nav that contains only hidden content looks empty to landmark navigation; an unlabelled three-bar icon is not understood by everyone (WCAG 4.1.2, 1.1.1).
- Applies to: navigation, accessibility
- Check by eye: the toggle has a word, not only an icon; the collapsed menu's links cannot be tabbed to.
- Check by tool: toggle is `button[aria-expanded]` descendant of `nav`; value flips on click and not on focus; collapsed list is not in the accessibility tree; accessible name non-empty.
- Severity when broken: major.
- Source: IDP, A Menu Button; menus and menu buttons; confidence high.

### A11Y-20 Revealed content follows its trigger in focus order
- Rule: Content opened by a button (nav list, disclosure panel) is the next thing in DOM and tab order after that button; do not rely on `aria-controls`.
- Why: The user's next Tab or arrow should land in what they just opened; `aria-controls` is supported by almost nothing (WCAG 2.4.3).
- Applies to: navigation, accessibility
- Check by eye: open the menu, press Tab; focus goes into the menu, not past it.
- Check by tool: after click, next tabbable element after the trigger is inside the revealed container.
- Severity when broken: major.
- Source: menus and menu buttons; collapsible sections; confidence high.

### A11Y-21 Use ARIA menu roles only for true action menus, with full keyboard behaviour
- Rule: `role="menu"` appears only on application-style menus of actions or settings, on a trigger with `aria-haspopup="true"` and `aria-expanded`; items are `menuitem`/`menuitemradio` with `tabindex="-1"`. Enter, Space or Down on the trigger opens and focuses the first enabled item (or the checked one); Up/Down move and wrap; Escape closes and returns focus to the trigger; Tab leaves the menu; choosing an item closes it and returns focus.
- Why: The menu role tells screen reader users to expect exactly this behaviour; partial implementations are worse than a plain list (WCAG 2.1.1, 4.1.2).
- Applies to: navigation, accessibility
- Check by eye: operate the menu with the keyboard alone.
- Check by tool: for each `[role=menu]`: children roles valid, single tab stop, arrow keys move `document.activeElement`, Escape restores focus to the trigger, `aria-expanded` in sync.
- Severity when broken: major.
- Source: menus and menu buttons; confidence high.

### Toggles and switches

### A11Y-22 Toggle state is programmatic and explicit
- Rule: A toggle is a `<button type="button">` with `aria-pressed="true|false"`, or `role="switch"` with `aria-checked="true|false"`; the attribute always carries an explicit value. A plain on/off setting saved with a form may be a labelled checkbox instead.
- Why: Without the state attribute a screen reader user hears only "button" and cannot tell whether it is on (WCAG 4.1.2).
- Applies to: forms, feedback and state, accessibility
- Check by eye: toggles that only change colour.
- Check by tool: elements whose class flips on click (`active`, `on`, `selected`) but have no `aria-pressed`/`aria-checked`/`aria-expanded`/native `checked`; attributes present with empty value.
- Severity when broken: major.
- Source: toggle buttons; confidence high.

### A11Y-23 Change the label or the state, never both
- Rule: A toggle either keeps a constant label and flips its state ("Notifications, pressed"), or changes its label and has no pressed state ("Play" becomes "Pause"). The label names the thing toggled, and visible "on/off" text is hidden from assistive technology or overridden by a real label.
- Why: "Pause, pressed" is ambiguous; a bare "on" label tells nobody what is on and cannot be targeted by voice (WCAG 2.5.3, 4.1.2).
- Applies to: copy, feedback and state, accessibility
- Check by eye: read each toggle's label in both states; does it make sense?
- Check by tool: record accessible name and `aria-pressed` before and after click; flag when both change; flag names equal to "on", "off", "yes", "no".
- Severity when broken: minor.
- Source: toggle buttons; theme switcher; confidence high.

### A11Y-24 State is never shown by colour alone
- Rule: On/off, selected, error, success and status type are each conveyed by text, icon or shape as well as colour; notification types carry a text prefix ("Error:", "Info:").
- Why: Red/green differences vanish for colour-blind users and in high contrast modes (WCAG 1.4.1, 1.4.11).
- Applies to: colour, feedback and state
- Check by eye: greyscale screenshot; can each state still be read?
- Check by tool: compare computed styles between states; flag when only colour properties differ and text content is identical.
- Severity when broken: major.
- Source: toggle buttons; notifications; todo list; confidence high.

### Tabs

### A11Y-25 If it looks like tabs it must be tabs
- Rule: A tab interface has `role="tablist"` containing `role="tab"` elements with `aria-selected`, each controlling a `role="tabpanel"` labelled by its tab; inactive panels are hidden. One tab stop on the list: Left/Right arrows switch tabs (no wrap in Pickering's version), inactive tabs have `tabindex="-1"`, and Tab (or Down) moves into the open panel.
- Why: Sighted keyboard and screen reader users both infer behaviour from the look and from the announced role (WCAG 4.1.2, 2.1.1).
- Applies to: navigation, accessibility
- Check by eye: tab-shaped controls; arrow keys switch them; Tab goes to panel content, not to the next tab.
- Check by tool: tablist children roles; exactly one `aria-selected=true`; exactly one tab with `tabindex` not `-1`; each `tabpanel` has `aria-labelledby`; hidden panels out of the accessibility tree.
- Severity when broken: major.
- Source: tabbed interfaces; confidence high.

### A11Y-26 Do not dress navigation as tabs, or tabs as navigation
- Rule: Controls that load a new page or route are links in a `nav` (with current-page marking), without tab roles; on a route change, focus moves to the new view's `<h1>` or labelled container (`tabindex="-1"`) and the title updates, but nothing is focused on first load.
- Why: Tab semantics promise in-page panel switching; route changes without focus management leave screen reader users on stale content (WCAG 2.4.3, 4.1.2).
- Applies to: navigation, flows, accessibility
- Check by eye: after clicking a nav item in a single-page app, where is focus?
- Check by tool: `[role=tab]` whose activation changes `location.pathname`; after route change `document.activeElement` is `body` or a detached node.
- Severity when broken: major.
- Source: tabbed interfaces; confidence high.

### A11Y-27 Tabs must survive narrow screens and many items
- Rule: When tabs do not fit, they stack in one column with the selected one clearly marked; do not morph tabs into an accordion at a breakpoint. With many or an unknown number of sections, use an accordion or table of contents at every width.
- Why: Hybrid widgets change semantics with the viewport; zoomed desktop users hit the same breakpoints as phones (WCAG 1.4.10).
- Applies to: layout, navigation
- Check by eye: resize to 320px or zoom to 400%; are any tabs cut off or scrolling out of view with no cue?
- Check by tool: at 320px, tablist `scrollWidth > clientWidth` with no visible scroll affordance; role changes between breakpoints.
- Severity when broken: minor.
- Source: tabbed interfaces; confidence high.

### Collapsible sections

### A11Y-28 A disclosure is a button inside the heading
- Rule: Collapsible section headers are `<hN><button aria-expanded="…">Title</button></hN>`; the heading is not given `role="button"`; the panel follows in source and is hidden with `hidden`/`display:none` when collapsed; no `aria-haspopup`. A native `<details>`/`<summary>` is an acceptable equivalent.
- Why: The section stays reachable by heading navigation while the button brings keyboard operation and state; hidden content leaves the tab order (WCAG 1.3.1, 4.1.2, 2.1.1).
- Applies to: content, navigation, accessibility
- Check by eye: accordion headers respond to Enter and Space and show an expanded/collapsed cue.
- Check by tool: accordion triggers are `button[aria-expanded]` (or `summary`); parent is a heading; collapsed panel has no tabbable descendants and is not in the accessibility tree; `[role=button]` on `h1`-`h6` is a failure.
- Severity when broken: major.
- Source: collapsible sections; confidence high.

### A11Y-29 Disclosure labels describe their content and deep links open them
- Rule: Each collapsible header states what is inside (not "Section 1" or "More"); a URL fragment pointing into a collapsed section opens it and focuses its button; "expand all" and "collapse all" are two buttons, not one toggle.
- Why: The user decides whether to open from the label alone; collapsed content must not break linking and find-in-page.
- Applies to: copy, navigation
- Check by eye: read the collapsed headers alone; can you predict the content?
- Check by tool: load `#id` of a collapsed section and check `aria-expanded=true`; flag generic header names.
- Severity when broken: minor.
- Source: collapsible sections; confidence high.

### Lists of content and cards

### A11Y-30 Groups of like items are lists
- Rule: Cards, products, search results, todo items, slides, notifications in a stream and groups of related buttons are marked up as `<ul>`/`<ol>` with `<li>` (ordered only when order matters); list semantics are not stripped by styling in a way that removes them from the accessibility tree.
- Why: Screen readers announce "list, 12 items" and offer item-by-item shortcuts (WCAG 1.3.1).
- Applies to: content, accessibility
- Check by eye: none.
- Check by tool: three or more sibling elements with the same class and structure whose parent is not `ul|ol|[role=list]|table|dl`.
- Severity when broken: minor.
- Source: IDP, A List Of Products; cards; todo list; content slider; confidence high.

### A11Y-31 One primary link per card, in the heading
- Rule: A card is not wrapped whole in an `<a>`; its primary link sits inside its heading with text describing the destination; the whole card may be made clickable by stretching that link's pseudo-element or a redundant click handler. Secondary links are kept to a minimum and raised above the stretched link; a "read more" call to action is not a second link to the same place (`aria-hidden` plus `aria-describedby`, or absent).
- Why: A block link reads the entire card as one long link name and hides nested links; duplicate links double the tab stops (WCAG 2.4.4, 4.1.2).
- Applies to: navigation, content, accessibility
- Check by eye: tab through a card grid; one stop per card is the target.
- Check by tool: `a` containing headings plus paragraphs plus images (block link) or whose accessible name exceeds about 100 characters; multiple `a` in one card with the same `href`; interactive elements nested inside `a`.
- Severity when broken: minor (major when interactive elements are nested in a link).
- Source: cards; confidence high.

### A11Y-32 Every image has a deliberate alt
- Rule: No `<img>` lacks `alt`; decorative images have `alt=""`; meaningful images describe content or function without "image of"; meaningful images are not CSS backgrounds; inline SVG icons are `aria-hidden="true" focusable="false"` when a text label sits beside them, and icon-only controls get a text name (visually hidden text or `aria-label`).
- Why: With `alt` missing a screen reader reads the file name; an icon glyph alone is announced as nothing or as "times" (WCAG 1.1.1, 4.1.2).
- Applies to: content, accessibility
- Check by eye: icon-only buttons; photos carrying information.
- Check by tool: `img:not([alt])`; alt equal to file name or starting "image of/picture of"; `button, a` with empty accessible name; `svg` in a control without `aria-hidden`.
- Severity when broken: blocker for unnamed controls, major for missing alt.
- Source: IDP, A List Of Products; cards; todo list; notifications; theme switcher; confidence high.

### A11Y-33 Hover styles have matching focus styles, and cards tolerate real content
- Rule: Every `:hover` affordance has an equivalent `:focus`/`:focus-within` style; cards and lists do not break when titles wrap to several lines, text is zoomed or images have odd aspect ratios (`object-fit`, flexible heights).
- Why: Keyboard users deserve the same affordance as mouse users; brittle layouts fail under translation and zoom (WCAG 2.4.7, 1.4.4, 1.4.10).
- Applies to: layout, feedback and state
- Check by eye: tab onto a card; stress with long titles.
- Check by tool: selectors with `:hover` lacking a `:focus`, `:focus-visible` or `:focus-within` twin; text overflow or clipped elements at 200% zoom.
- Severity when broken: minor.
- Source: cards; IDP, A Filter Widget (tolerant design); confidence high.

### A11Y-34 Empty states instruct
- Rule: An empty list, table or feed shows copy that says what belongs here and how to add the first item, pointing at the control that does it.
- Why: The empty state is the new user's first view of the feature; a blank area reads as broken.
- Applies to: onboarding, copy, content
- Check by eye: view each list with zero items.
- Check by tool: container with zero items and no visible text sibling.
- Severity when broken: minor.
- Source: todo list; confidence high.

### Filter and sort widgets, loading content

### A11Y-35 Filters and sort controls are real form controls in a labelled group
- Rule: Filter and sort options are native radios, checkboxes or a select inside a `<fieldset>` with `<legend>` (or a labelled group), operable without script through a submit button, which script may then hide in favour of instant updates. Radios in a group share a `name`.
- Why: Native controls bring grouping, arrow-key behaviour and state for free; a custom div-based filter usually has none (WCAG 1.3.1, 4.1.2, 3.2.2).
- Applies to: forms, navigation, accessibility
- Check by eye: can filters be changed with the keyboard, and is the current choice visible?
- Check by tool: filter UI built from non-form elements with click listeners; `input[type=radio|checkbox]` groups without `fieldset > legend` or `role=group|radiogroup` with a name.
- Severity when broken: major.
- Source: IDP, A Filter Widget; toggle buttons (radio groups); confidence medium.

### A11Y-36 Announce the result of filtering, sorting and loading
- Rule: When results update without a page load, a polite live region reports the outcome ("12 results", "sorted by price", "loading" then done) and focus stays on the control the user operated.
- Why: A change elsewhere on the page is invisible to screen reader and magnifier users (WCAG 4.1.3).
- Applies to: feedback and state, accessibility
- Check by eye: a visible result count that changes with the filter.
- Check by tool: after a filter interaction, a mutation inside `[role=status], [aria-live]`; `document.activeElement` unchanged.
- Severity when broken: major.
- Source: IDP, A Filter Widget; todo list; notifications; confidence medium.

### A11Y-37 Load more by button, not by infinite scroll
- Rule: Long lists page with a "load more" button or pagination links; after loading, focus moves to the first new item (or stays, with an announcement), and the footer remains reachable.
- Why: Infinite scroll traps keyboard users above an ever-receding footer and loses position on back navigation.
- Applies to: navigation, flows
- Check by eye: scroll to the bottom; can you reach the footer?
- Check by tool: scroll-triggered fetches (IntersectionObserver or scroll listener appending list items) with no button alternative.
- Severity when broken: major.
- Source: IDP, A Filter Widget; confidence medium.

### Forms

### A11Y-38 Every field has a persistent, programmatic, visible label
- Rule: Each input has a `<label for>` (or wraps it) that stays visible while typing; a placeholder is never the label. The only exception is a lone input beside a descriptive submit button, which still needs an `aria-label`. Multi-field forms always show visible labels.
- Why: Placeholders vanish on input, have poor contrast and are not reliably exposed as names (WCAG 1.3.1, 3.3.2, 4.1.2, 2.5.3).
- Applies to: forms, accessibility
- Check by eye: type into each field; is its label still visible?
- Check by tool: `input, select, textarea` with empty accessible name; fields whose only name source is `placeholder` or `title`; `label` without a matching control.
- Severity when broken: blocker.
- Source: IDP, A Registration Form; todo list; confidence high.

### A11Y-39 Group related controls and mark required fields in text
- Rule: Radio and checkbox sets and related field clusters sit in `<fieldset>` with `<legend>`; required fields say so in the label text (an asterisk is explained, and `required`/`aria-required="true"` is set).
- Why: The group question is otherwise never announced with its options; a colour or bare asterisk is not understood by everyone (WCAG 1.3.1, 3.3.2).
- Applies to: forms, accessibility
- Check by eye: a key explaining the asterisk, or the word "required".
- Check by tool: radio groups outside a named group; inputs with a `*` in the label but no `required`/`aria-required`.
- Severity when broken: major.
- Source: IDP, A Registration Form; toggle buttons; notifications (settings fieldsets); confidence medium.

### A11Y-40 Hints and errors are tied to their field
- Rule: Help text and error text are connected with `aria-describedby`; an invalid field carries `aria-invalid="true"`; the error says in words what is wrong and how to fix it, and is not conveyed by a red border alone.
- Why: Unassociated messages are never heard when the field is focused (WCAG 3.3.1, 3.3.3, 1.4.1, 1.3.1).
- Applies to: forms, errors, accessibility
- Check by eye: submit an empty form; does each bad field show a text message next to it?
- Check by tool: after invalid submit, each invalid input has `aria-invalid=true` and an `aria-describedby` id resolving to non-empty visible text.
- Severity when broken: major.
- Source: IDP, A Registration Form; todo list (`aria-invalid`); confidence medium.

### A11Y-41 Validate at the right time and announce form-level failure
- Rule: Do not show an error while the user is still typing their first attempt; validate on blur or on submit. On a failed submit, a live region (`role="alert"`) near the submit button says the form has errors, or focus moves to an error summary or the first invalid field.
- Why: Premature errors scold; silent failure leaves screen reader users waiting (WCAG 3.3.1, 4.1.3).
- Applies to: forms, errors, feedback and state
- Check by eye: type one character into an email field; no error should flash yet.
- Check by tool: error node appears on first `input` event (fail); after invalid submit, an alert/live region mutates or focus moves to an invalid field.
- Severity when broken: major.
- Source: IDP, A Registration Form; confidence medium.

### A11Y-42 Let people see their password and do not make them type it twice
- Rule: Password fields offer a "show password" control (a labelled checkbox or toggle button); there is no confirm-password field; paste and password managers are not blocked; inputs carry the right `type` and `autocomplete` tokens.
- Why: Masked input causes errors for people with motor and cognitive impairments, and a second field doubles the work (WCAG 3.3.8, 3.3.7, 1.3.5).
- Applies to: forms, onboarding
- Check by eye: sign-up form with a confirm field or no reveal control.
- Check by tool: two `input[type=password]` in a registration form; no toggle that switches `type` to `text`; `onpaste` prevention; missing `autocomplete="email|new-password|current-password"`.
- Severity when broken: minor.
- Source: IDP, A Registration Form; confidence medium.

### Notifications and live regions

### A11Y-43 Status messages use a polite live region, not focus theft
- Rule: Toasts, saved confirmations and background updates are inserted into a container that already exists in the DOM with `role="status"` and `aria-live="polite"`; focus does not move to them. `role="alert"`/assertive is reserved for urgent errors. Focus moves only to a message that requires action (a dialog).
- Why: Moving focus throws the user out of their task; a region created and filled in the same tick is often not announced (WCAG 4.1.3, 3.2.2).
- Applies to: feedback and state, accessibility
- Check by eye: after saving, a confirmation appears and typing can continue uninterrupted.
- Check by tool: toast container has `role=status|alert` or `aria-live` and exists before content is added; `document.activeElement` unchanged when a toast appears; count assertive regions.
- Severity when broken: major.
- Source: notifications; todo list; confidence high.

### A11Y-44 Do not over-announce
- Rule: Live regions cover only changes the user needs; no `aria-atomic="true"` unless the whole region should be re-read; streams use `aria-relevant="additions"`; auto-rotating content and each incoming item of a busy feed are not announced; live regions are sparing with visually hidden content.
- Why: Constant interruption makes a screen reader unusable; hidden-only announcements create two different experiences.
- Applies to: feedback and state, accessibility
- Check by eye: none.
- Check by tool: number of live-region mutations per minute during normal use; large containers (a whole list or main) marked `aria-live`; `aria-atomic=true` on regions with more than one message.
- Severity when broken: minor.
- Source: notifications; confidence high.

### A11Y-45 Notifications identify their type in text and do not carry the only copy of information
- Rule: Each message is prefixed or labelled with its kind (error, warning, success, info), stays long enough to read (Pickering's example uses 10 seconds) or persists, and anything important in it is also available elsewhere in the interface; users can turn off non-essential notification types.
- Why: Transient colour-coded toasts are missed by magnifier users and slow readers (WCAG 1.4.1, 2.2.1, 2.2.3 in spirit).
- Applies to: feedback and state, copy, errors
- Check by eye: an error shown only as a red toast that disappears.
- Check by tool: measure toast lifetime (flag under about 5 seconds, and any auto-dismissed error); toast text without a type word and distinguished only by class/colour.
- Severity when broken: major for auto-dismissing errors, minor otherwise.
- Source: notifications; confidence high for type prefix, medium for timing thresholds.

### Tooltips and toggletips

### A11Y-46 Prefer a visible label to a tooltip, and never rely on title
- Rule: Controls have permanently visible text labels where space allows; icons are paired with text; the `title` attribute is not the only source of a name or of help text.
- Why: `title` is unavailable to keyboard and touch users and inconsistently read by screen readers (WCAG 1.1.1, 3.3.2, 2.1.1).
- Applies to: copy, navigation, accessibility
- Check by eye: toolbars of unlabelled icons.
- Check by tool: interactive elements whose accessible name comes only from `title`; count icon-only controls per view.
- Severity when broken: major.
- Source: tooltips and toggletips; confidence high.

### A11Y-47 A tooltip is either the label or the description, shown on focus as well as hover
- Rule: A custom tooltip has `role="tooltip"` and is referenced by `aria-labelledby` (if it is the control's name) or `aria-describedby` (if it adds detail to an existing name); it appears on keyboard focus as well as hover, can be dismissed with Escape, and contains no interactive content.
- Why: Hover-only help excludes keyboard and touch users; links or buttons inside a tooltip cannot be reached (WCAG 1.4.13, 2.1.1, 4.1.2).
- Applies to: feedback and state, accessibility
- Check by eye: tab to icon buttons; does the tooltip show?
- Check by tool: tooltip shown by `:hover` or `mouseenter` only; `[role=tooltip]` not referenced by any `aria-labelledby|describedby`; focusable descendants inside `[role=tooltip]`; Escape does not hide it.
- Severity when broken: major.
- Source: tooltips and toggletips; Escape and hoverability for tooltips are my WCAG 1.4.13 addition; confidence high for the rest.

### A11Y-48 Click-to-reveal help is a button plus a live region
- Rule: An "i"/"?" help control is a `<button type="button">` with a name such as "more info"; pressing it writes the text into an adjacent `role="status"` region; it closes on Escape, blur or outside click; it does not use `aria-describedby` for the hidden text. Rich or interactive help uses a dialog or disclosure instead.
- Why: A toggletip works on touch, keyboard and mouse alike; pre-describing the button would read the help before it is requested (WCAG 4.1.3, 2.1.1).
- Applies to: feedback and state, forms, accessibility
- Check by eye: help icons next to form fields work by tap and by keyboard.
- Check by tool: help icons that are not `button`; revealed text not inside a live region and not moved to by focus.
- Severity when broken: minor.
- Source: tooltips and toggletips; confidence high.

### Data tables

### A11Y-49 Tabular data is a real table with scoped headers and a caption
- Rule: Data grids use `<table>` with `<th scope="col">` and, where a row has an identifying cell, `<th scope="row">`; the table has a `<caption>` or is preceded by a heading (or sits in a labelled `<figure>`); tables are not used for layout, and a layout table carries `role="presentation"`. `role="grid"` is used only when cells themselves are interactive with arrow-key navigation.
- Why: Screen readers read the row and column header for each cell only when these exist (WCAG 1.3.1).
- Applies to: content, accessibility
- Check by eye: a grid of data with bold first row; is it titled?
- Check by tool: `table` without `th`; `th` without `scope`; no `caption`/`aria-labelledby`/preceding heading; div-based grids with row/column visual structure and no table roles; `role=grid` without key handlers.
- Severity when broken: major.
- Source: data tables; confidence high.

### A11Y-50 Sortable columns expose a sort button and aria-sort
- Rule: Each sortable column header contains a `<button>` named "sort by [column]"; the sorted `th` carries `aria-sort="ascending|descending"` (others `none` or absent); the icon shows three states (unsorted, ascending, descending) and uses `currentColor`.
- Why: A clickable `th` is not keyboard operable, and sort state is otherwise visual only (WCAG 2.1.1, 4.1.2, 1.4.11).
- Applies to: content, feedback and state, accessibility
- Check by eye: sort arrows visible on every sortable column, the active one distinct.
- Check by tool: `th` with click listener and no inner `button`; at most one `th[aria-sort]` not `none`, updating on click.
- Severity when broken: major.
- Source: data tables; confidence high.

### A11Y-51 Wide tables scroll inside a focusable, labelled region
- Rule: A table wider than its container sits in an `overflow-x: auto` wrapper that, only when it actually overflows, has `tabindex="0"`, `role="group"` (or region) and a name pointing at the caption, with a visible "scroll to see more" cue. Rows are not reflowed into blocks with CSS `display` changes that strip table semantics; a separate list-style structure may replace the table at very narrow widths.
- Why: Keyboard users cannot scroll an unfocusable overflow container, and `display:block` on table parts destroys the header relationships (WCAG 2.1.1, 1.4.10, 1.3.1).
- Applies to: layout, accessibility
- Check by eye: at 320px, can the table be scrolled sideways by keyboard and is there a cue that more exists?
- Check by tool: elements with `scrollWidth > clientWidth` and `overflow-x: auto|scroll` that are not focusable and contain no focusable child; `tabindex=0` wrappers that do not overflow; `table, tr, td` with computed `display` not table-like.
- Severity when broken: major.
- Source: data tables; content slider (focusable scroll region); confidence high.

### Modals

### A11Y-52 Question the modal, then build it as a real dialog
- Rule: Use a modal only when the task must interrupt; when used it is a `<dialog>` opened with `showModal()` or `role="dialog"` with `aria-modal="true"`, named by its heading via `aria-labelledby`; focus moves into it on open, the page behind is inert (not tabbable, hidden from the accessibility tree), Escape and a visible, named close button dismiss it, and focus returns to the control that opened it. Confirmation dialogs name their actions with verbs, not "OK".
- Why: Without containment, keyboard and screen reader users wander into the dimmed page behind; without focus return they lose their place (WCAG 2.4.3, 2.1.2, 4.1.2, 2.4.11).
- Applies to: flows, feedback and state, accessibility
- Check by eye: open a modal and press Tab repeatedly, then Escape; watch where focus goes.
- Check by tool: on open, `document.activeElement` is inside the dialog; Tab never reaches an element outside it; dialog has role and name; Escape closes; after close, focus equals the opener.
- Severity when broken: blocker.
- Source: Inclusive Components book, Modal dialogs (book-only chapter, not re-read); todo list (confirmation for critical deletes); confidence medium, specifics low.

### Focus management and focus styles

### A11Y-53 Every focusable element shows a clear focus indicator
- Rule: No `outline: none` without a replacement; the indicator is visible against every background the element sits on, follows the element's shape (box-shadow or outline with radius), does not shift layout, and is not clipped by `overflow: hidden` or covered by sticky bars.
- Why: The focus ring is the keyboard user's cursor (WCAG 2.4.7, 2.4.11, 2.4.13, 1.4.11).
- Applies to: accessibility, feedback and state, visual hierarchy
- Check by eye: tab through the whole screen; you must always be able to say where focus is.
- Check by tool: for each tabbable element, diff computed `outline`, `box-shadow`, `border`, `background` between unfocused and `:focus-visible`; flag no change, or an indicator under 2px or under 3:1 contrast; check the focused element's rect is not covered by fixed/sticky elements.
- Severity when broken: blocker.
- Source: IDP, A Paragraph; toggle buttons; cards; collapsible sections; content slider; confidence high (the 2px and 3:1 thresholds are WCAG 2.2's, not Pickering's).

### A11Y-54 Only interactive elements are tab stops
- Rule: `tabindex="0"` appears only on elements that do something (a custom control, an overflowing scroll region); headings, paragraphs and containers that receive focus by script use `tabindex="-1"`; there is no positive `tabindex`; nothing focusable sits inside `aria-hidden="true"` or off-screen collapsed content.
- Why: Tab stops that do nothing make users hunt for the action, and focusable hidden content yields silent, invisible stops (WCAG 2.4.3, 4.1.2).
- Applies to: accessibility, navigation
- Check by eye: tab through; any stop where nothing can be done is a failure.
- Check by tool: `[tabindex="0"]` on non-interactive roles without key handlers; `[tabindex]` above 0; tabbable descendants of `[aria-hidden=true]`, of off-screen slides or of zero-size clipped containers.
- Severity when broken: major.
- Source: tabbed interfaces; todo list; content slider; data tables; confidence high.

### A11Y-55 Never drop focus when the focused element disappears
- Rule: When an action removes or hides the element that has focus (delete row, dismiss notification, close panel, submit inline form), script moves focus to a sensible neighbour: the next or first remaining item, or the section heading (`tabindex="-1"`) when the list is now empty.
- Why: Browsers reset focus to the top of the document or to nowhere, sending keyboard users back to the start (WCAG 2.4.3).
- Applies to: flows, feedback and state, accessibility
- Check by eye: delete an item by keyboard, then press Tab; focus should continue from the same area.
- Check by tool: after a destructive click, `document.activeElement === document.body` or is detached from the DOM.
- Severity when broken: major.
- Source: todo list; notifications; confidence high.

### A11Y-56 Move focus only when the user asked for a new context
- Rule: Focus (and scroll position) changes only as the result of a user's explicit choice (opening a dialog, following a link, changing view); it never moves on input, on focus, on a timer or when a notification arrives, and nothing auto-advances or autoplays (carousels move only on user action).
- Why: Unrequested context change disorients everyone and is disastrous under magnification (WCAG 3.2.1, 3.2.2, 2.2.2).
- Applies to: flows, feedback and state
- Check by eye: watch for focus or scroll jumps and auto-rotating content while idle or typing.
- Check by tool: log `focusin` events not preceded by a user input event within about 100ms; detect timers that change `scrollLeft` or slide state.
- Severity when broken: major.
- Source: tabbed interfaces; notifications; content slider; menus (`aria-expanded` not on focus); confidence high.

### A11Y-57 Targets are big enough and spaced apart
- Rule: Touch targets such as menu buttons, slider controls and secondary links in cards are generously sized (WCAG 2.2 minimum 24 by 24 CSS px, 44 by 44 preferred) with padding rather than tiny glyphs, and adjacent tappable cards have enough gap to scroll between.
- Why: Small or crowded targets cause mis-taps for people with tremor and for everyone on a phone (WCAG 2.5.8, 2.5.5).
- Applies to: layout, navigation, accessibility
- Check by eye: icon-only buttons and inline action links on a phone-width view.
- Check by tool: bounding boxes of interactive elements under 24 by 24, or under 44 by 44 on touch layouts; overlapping hit areas.
- Severity when broken: major.
- Source: IDP, A Menu Button; cards; content slider (Pickering says "generous", the pixel numbers are WCAG's); confidence medium.

### A11Y-58 Support high contrast and forced colours
- Rule: Icons use `currentColor` for fill and stroke; state and boundaries do not depend on background colours or box-shadows alone (provide a border or outline that survives forced colours); meaningful imagery is not a background image.
- Why: Windows high contrast and forced-colours modes drop backgrounds and shadows, so shadow-only focus rings and background-only states vanish (WCAG 1.4.11, 1.4.1).
- Applies to: colour, accessibility
- Check by eye: emulate `forced-colors: active`; are icons, focus rings, toggles and field borders still visible?
- Check by tool: SVG with hard-coded `fill`/`stroke` hex inside controls; focus styles using only `box-shadow` with `outline: none` (should be `outline: 2px solid transparent` or a real outline); screenshot diff under forced-colours emulation.
- Severity when broken: minor.
- Source: collapsible sections; data tables; theme switcher; notifications; the transparent-outline remedy is my addition; confidence high.

## Review questions

1. Is each control the native element for its job (link for navigation, button for action, input with label for entry)?
2. Can I complete the whole flow with the keyboard alone, and can I always see where focus is?
3. Does the first Tab reach a skip link, and is there exactly one `main`?
4. Does the heading outline read as a sensible table of contents for this screen?
5. Are repeated landmarks (two navs) labelled, and is the current page marked beyond colour?
6. For every toggle, disclosure, tab and menu: is its state (`pressed`, `expanded`, `selected`, `checked`) exposed and correct after each click?
7. Does anything look like tabs, a menu or a button without behaving like one, or the reverse?
8. When something opens, is its content next in focus order? When it closes or is deleted, where does focus land?
9. Does any change happen away from the user's focus, and if so is it announced politely, once?
10. Is any meaning carried by colour alone (state, error, link, current item, notification type)?
11. Does every field have a visible label that remains while typing, with hints and errors tied to it?
12. Are icon-only controls named, and could they simply have visible text?
13. Is help or naming hidden in `title` or hover-only tooltips?
14. Are groups of like items lists, and tabular data a table with headers and a caption?
15. Could a simpler pattern do the job: table of contents for tabs or dropdowns, inline text for a tooltip, static content for a carousel, inline confirmation for a modal?
16. Does the screen hold at 200% zoom, 320px width, larger default font size, long translated strings and forced colours?
17. Does anything move, rotate or steal focus without the user asking?
18. Does the page still deliver content if the script fails?
19. Are link and button names unique and meaningful out of context?
20. Can a user see their password, avoid retyping data and recover from an error by reading only the message?

## Anti-patterns

- **Div button**: a `div` or `span` with a click handler; unfocusable, no role, no keyboard.
- **Link as button / button as link**: `href="#"` actions, or buttons that navigate.
- **Heading turned button**: `role="button"` on an `hN`, destroying the heading.
- **ARIA menu on site navigation**: `role="menu"`/`menuitem`/`aria-haspopup` on a list of links.
- **Hover dropdown mega-nav**: structure hidden behind hover, unreachable on touch and keyboard.
- **Select as navigation**: page changes on select input.
- **Hamburger with no name or state**: icon-only toggle without label and `aria-expanded`, or placed outside the nav.
- **Label and state both change**: "Pause, pressed".
- **Colour-only state**: red/green toggles, colour-only links, colour-coded toasts.
- **Fake tabs**: tab-styled links that load pages, or tabs with no roles and no arrow keys.
- **Tabs that become an accordion at a breakpoint**.
- **Block-link card**: whole card wrapped in one anchor; or a card with several links to the same place.
- **Placeholder as label**; disappearing labels.
- **Confirm-password field and unrevealable password**.
- **Title-attribute tooltip**; hover-only tooltip; interactive content inside a tooltip.
- **Toggletip described with `aria-describedby`**.
- **Focus theft**: moving focus to a notification or on input.
- **Focus loss**: deleting the focused element and leaving focus on `body`.
- **Tab stop on nothing**: `tabindex="0"` on static text or containers; positive `tabindex`.
- **`outline: none` with no replacement**.
- **Chatty live regions**: `aria-live` on a large container, `aria-atomic` everywhere, announcing every change.
- **Live region added and populated at once**, so nothing is announced.
- **Manual-dismiss-only or vanishing error toast** carrying information found nowhere else.
- **Layout table / data in divs**; `th` without `scope`; clickable `th` with no button.
- **CSS-reflowed table** that drops table semantics.
- **Unfocusable overflow region**: horizontally scrolling content keyboard users cannot scroll.
- **Autoplaying carousel**; carousel where a static list would do.
- **Infinite scroll** in place of a "load more" button.
- **Zoom disabled** in the viewport meta.
- **Meaningful background image**; `img` without `alt`; icon font or SVG with no text alternative.
- **Unlabelled section**: `<section>` with no heading or name.
- **Generic disclosure labels**: "Section 1", "More".
- **Desktop notification prompts** with no clear justification.

## Dated or contested

- **Current page marking.** The 2016 book marks the current page with hidden text or by removing the link, because `aria-current` was new. Today use `aria-current="page"` on the link (Pickering does so in later work).
- **Tabs built from links (`<a role="tab">`) and no arrow-key wrap.** The current ARIA Authoring Practices use `<button role="tab">` and allow wrapping; either passes, but check consistency. His Down-arrow-to-panel shortcut is non-standard; APG instead makes the panel focusable only when it has no focusable content.
- **Menu button details.** `aria-haspopup="true"` is still valid (equivalent to `menu`); APG also defines Home/End and type-ahead, which Pickering omits. Announcing a menu choice through `role="alert"` is heavier than needed; `role="status"` suits WCAG 4.1.3 better.
- **`aria-controls` and `role="switch"` support.** He treats both as poorly supported (2017). `switch` is now well supported; `aria-controls` is still JAWS-only, so his advice not to rely on it holds.
- **Disabled submit button.** The todo list disables Add until the input is valid; the registration-form chapter and most current guidance (GOV.UK, Adam Silver) prefer an enabled submit that reports errors, because a disabled button is unfocusable, low contrast and gives no reason. Treat a disabled primary submit on a multi-field form as a finding; tolerate it on a single obvious input.
- **Auto-dismissing notifications without a close button.** He argues against dismiss buttons and for a timed removal (10 seconds). WCAG 2.2.1 and many design systems want important messages to persist or be user-dismissable. Compromise: transient for confirmations, persistent with a close button for errors, and manage focus when the button is removed.
- **Toggletip dismissal and tooltips versus WCAG 1.4.13.** The article predates 1.4.13 (added in WCAG 2.1): hover/focus content must now be dismissable (Escape), hoverable and persistent. His CSS-only tooltip is not dismissable without moving focus; add Escape handling. The native `popover` attribute and `<details>` now cover most toggletip cases.
- **Modal dialogs.** Scripted focus traps and `aria-hidden` on siblings are largely replaced by native `<dialog>.showModal()` and the `inert` attribute.
- **Collapsible sections as web components with `history.pushState`.** Native `<details>/<summary>` (with `name` for exclusive accordions and `hidden="until-found"`) is now reliable and preferred where a heading inside `summary` is acceptable; note that some screen readers drop heading semantics inside `summary`, which is why his button-in-heading pattern remains valid.
- **Content slider specifics.** `scroll-snap-points-x`, `-ms-` prefixes, IE flexbox fixes, IntersectionObserver polyfills and manual lazy loading are obsolete; use `scroll-snap-type: x mandatory`, `scroll-snap-align` and `loading="lazy"`. The focusable labelled scroll region remains correct; Chromium now makes scrollers keyboard focusable by default but other browsers do not.
- **Theme switcher by `filter: invert(100%)`.** Superseded by `prefers-color-scheme`, `color-scheme` and token-based themes. Keep the lesson (persist the choice, same place on every page, a pressed-state toggle), drop the technique. `-ms-high-contrast` is replaced by `forced-colors: active`.
- **`[hidden] { display: none }` fallback, vendor-prefixed placeholder selectors, FOIT workarounds, `clip: rect()` visually-hidden recipe.** Legacy browser support; use `::placeholder`, `font-display: swap`, and `clip-path: inset(50%)` in the visually hidden utility.
- **`role="status"` plus `aria-live="polite"` together.** Redundant in current browsers and screen readers; harmless.
- **Pure black on white causes glare.** Supported by anecdote and Irlen-syndrome advocacy rather than strong research; apply as a preference for long-form text, never at the cost of the 4.5:1 minimum.
- **"Never focus non-interactive elements" versus focusing headings on route change.** Consistent in his writing (`tabindex="-1"` only), but some practitioners prefer announcing route changes with a live region or focusing a skip link instead; either is acceptable if tested.
- **Cards: redundant click handler with a 200ms selection threshold.** Workable but fragile; the stretched pseudo-element link is the common choice today, with the known cost that card text cannot be selected.
- **Contrast references are WCAG 2.0.** WCAG 2.1/2.2 add non-text contrast (1.4.11), reflow (1.4.10), text spacing (1.4.12), target size (2.5.8), focus not obscured (2.4.11), dragging alternatives (2.5.7), redundant entry (3.3.7) and accessible authentication (3.3.8), none of which the resource covers directly; take those from a WCAG 2.2 source.
