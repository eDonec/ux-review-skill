# Navigation, flows and onboarding rules

This file covers how a person finds their way around a product and gets a task done in it: the structure and its labels, the signposts on each page, menus and links, search used as navigation, the first screen, multi-step flows, defaults, onboarding, sign-up gating, mobile navigation and manipulative patterns. The mental model is a visitor dropped onto any page with a goal in mind: at every moment they must be able to tell where they are, see a next step whose label matches their goal, take it without deliberating, back out without loss, and know when they are finished. Review by walking each task from its real starting point to the moment the user has what they came for, not page by page.

## Orientation: where am I

### NAV-01 Mark the current location in every navigation level
- Rule: The current section, sub-section, tab and step are highlighted in each navigation level shown, strongly enough to be found at a glance. A faint shade difference, or no active state at all, fails.
- Why: Many visitors arrive by deep link, so the page itself has to answer where they are, and designers habitually make this cue too subtle.
- By eye: Cover the page title and try to name the section from the menu alone. On a deep page, find the highlighted item in each level without searching.
- By tool: `nav-current-marker`: in each `nav` landmark that contains a link to the current URL or one of its ancestors, assert exactly one item carries `aria-current` (or an active class), and that its computed style differs from its siblings on at least one of font weight, background colour, or a border or indicator pseudo-element, not text colour alone. False positives: utility and footer navs that legitimately hold no current item; pages outside the hierarchy (search results, error pages).
- Severity: major
- Sources: KRUG-27, NNG-07, MIND-39, LAWS-19, TIDWELL-20, COOPER-24

### NAV-02 Name every page and dialog, and match the name to the link that led there
- Rule: Each page shows its name as the most prominent heading above its unique content, each dialog and major section has a visible title, and the name matches or nearly matches the words of the link or button that opened it.
- Why: The name is how a person confirms they landed in the right place; a mismatch makes them doubt the labels everywhere else.
- By eye: Say the page name within a second of looking. Click each navigation item and compare its label with the heading you land on. Look for dialogs with no heading and pages whose only title is the logo.
- By tool: `page-h1`: assert exactly one non-empty `h1` inside `main`, that it is the largest heading by computed font size in that region, and that `document.title` is specific to the route. `link-destination-match`: for each navigation link, follow the `href` and compare the link text with the destination `h1` and `title` after lowercasing and removing stop words; flag pairs that share no content word. `dialog-accessible-name`: each `[role=dialog]` has `aria-labelledby` pointing to visible text, or an `aria-label`. False positives: home pages where the logo is the heading; links deliberately shortened in a narrow navigation ("Settings" leading to "Account settings" passes).
- Severity: major
- Sources: KRUG-25, KRUG-26, COPY-13, TIDWELL-20

### NAV-03 Keep the same global navigation and site identity on every page
- Rule: The same global navigation appears in the same place with the same items in the same order on every page, with the logo or site name at the top start corner linking to the home page or main dashboard. Items do not reorder by recency or relevance. The one exception is a focused task (checkout, sign-up, an editor) where a reduced header with identity, a way out and essential help is enough.
- Why: Constant navigation is learned once and tells people they are still in the same product; a moved item turns a remembered jump into a fresh search.
- By eye: Visit several pages at different depths and flip between them: the navigation should not move, change order or lose items. Reload and revisit to check nothing has been reordered.
- By tool: `nav-consistent-across-pages`: crawl a sample of routes, serialise the primary navigation as an ordered list of (text, href) with the bounding box of its container, and diff across routes; any difference in order, membership or position fails, as does a route with no primary navigation outside known task flows. `logo-links-home`: the header contains an anchor wrapping the logo or site name, with an accessible name, whose `href` is the root or the signed-in home route. False positives: task flows with a deliberately reduced header; role-based navigation that differs between accounts.
- Severity: major
- Sources: KRUG-23, KRUG-24, COOPER-24, MIND-22, MIND-01, LAWS-01

### NAV-04 Make deep pages pass the cold-arrival test
- Rule: On any page three or more levels down, a person with no memory of how they got there can identify at once the site, the page name, the main sections, the options at this level, their position in the structure and how to search. The lower levels have a deliberate, consistent local navigation; they are not left to in-content links.
- Why: People spend most of their time below the top two levels and often arrive there from search or a shared link, which is exactly where navigation is usually improvised.
- By eye: Open a deep page, glance at it from arm's length or blurred, and point to each of the six items. Go three or four levels down and check there is still a consistent way to see siblings and move up.
- By tool: `trunk-test-landmarks`: on pages at URL depth three or more, assert the presence of a logo or site name in the header, an `h1`, a primary `nav` landmark, a secondary `nav` or `tablist` when the page has siblings, an `aria-current` marker or a breadcrumb, and a search input or search trigger; report each missing item. False positives: products with no search by design; flat sites.
- Severity: major
- Sources: KRUG-28, KRUG-29, NNG-07

### NAV-05 Use breadcrumbs on deep hierarchies, in the conventional form
- Rule: A site three or more levels deep shows a breadcrumb near the top, below the global navigation, that reflects the hierarchy along one canonical path (not the click history), starts at the home level, links every ancestor that is a real page, separates levels with a directional mark, and ends with the current page unlinked and visually distinct. On a phone it stays on one line; showing only the parent is acceptable. Flat or linear sites omit it, and it never replaces the main navigation.
- Why: A breadcrumb orients people who arrive deep and gives one-click access upward at almost no cost in space, but only its conventional form and position are self-explanatory.
- By eye: On a deep page look for the trail above the heading; check the separator, that the last item looks different and does nothing when clicked, and that the trail does not change with the route you took.
- By tool: `breadcrumb-structure`: on pages at URL depth three or more, find `nav[aria-label*="breadcrumb" i]`; assert it precedes the `h1` in layout, its first item links to the root, its last item is not an anchor or carries `aria-current="page"`, and it occupies one line at a 375 px viewport. False positives: applications whose URL depth does not reflect the hierarchy; record identifiers that add a path segment without adding a level.
- Severity: minor
- Sources: NNG-52, KRUG-32, MIND-39, TIDWELL-20, LAWS-19

### NAV-06 Let people see what they have already visited or completed
- Rule: Where people browse lists of links (search results, reference and documentation pages, article indexes), visited links look different from unvisited ones; in checklists and step lists, completed items look different from pending ones.
- Why: Recognising where you have been is cheap and recalling it is not, so the cue stops people circling.
- By eye: Visit a link in a content list, return, and compare it with its neighbours. In a checklist, compare done and not done.
- By tool: `visited-link-style`: on content pages, read the stylesheets for an `a:visited` colour rule that differs from the `a:link` or base anchor colour. Browsers hide the visited state from computed style, so inspect the rules, not `getComputedStyle`. False positives: application navigation and buttons styled as links, where the distinction is not expected.
- Severity: minor
- Sources: KRUG-56, MIND-39, LAWS-19
- Notes: Dated in part. The rule comes from content sites; do not raise it against application chrome, navigation bars or single-page tools.

## Structure and labels

### NAV-07 Label the path with the words the user has in mind
- Rule: Each navigation item, link and button on the way to a goal contains the term a user would use for that goal, with the key term first. Clever, branded, internal or indirect names fail, as do generic labels that say nothing about the destination.
- Why: People scan for words that match their goal and overlook everything else, so a label without those words hides the path.
- By eye: For each top task, write down the phrase a user would use and look for that word on screen. Check that each click lands somewhere that confirms it was the right choice.
- By tool: `vague-link-text`: flag links and buttons whose accessible name is one of a stop list (click here, here, learn more, read more, more, submit, OK, go, continue) and any two links with the same accessible name pointing to different destinations. False positives: "Learn more" extended with `aria-describedby` or visually hidden text; repeated row actions that are named by their row.
- Severity: major
- Sources: MIND-32, NNG-51, KRUG-04

### NAV-08 Organise by what users are trying to do, not by the organisation or the database
- Rule: Navigation groups, settings sections and page sections correspond to users' tasks and goals in the order they think about them, and controls used together for one task sit together. Groupings that mirror departments, technical modules or data tables fail.
- Why: The closer the structure fits the user's own model of the domain, the less there is to learn, and teams overrate how well their internal model matches it.
- By eye: For each top-level item ask what the user is trying to do when they click it; an item that names a system part and no task is suspect. Pick three real tasks and count how many separate places each one visits.
- By tool: none
- Severity: major
- Sources: HALL-30, NORMAN-14

### NAV-09 Make sibling choices mutually exclusive and obvious
- Rule: At each menu, choice screen or settings list, a newcomer can tell which option is theirs without deliberating. Siblings follow one recognisable ordering scheme, do not overlap, and together cover everything. An item that could plausibly live in two sections, a catch-all bucket holding important things, or an arbitrary order fails.
- Why: People predict where something lives from the scheme, and one ambiguous choice costs more than several easy ones.
- By eye: For five tasks, predict the section before looking. Read the sibling labels as a set: same grammatical form, same level of abstraction, no duplicates, nothing orphaned.
- By tool: `nav-label-audit`: extract the labels of each navigation level and settings index; flag duplicate labels, sibling labels that share a content word, and catch-all names (Misc, Other, More, General, Resources) that contain more than a few children. False positives: a "More" overflow that holds only rarely used items; shared words that are the product's object name.
- Severity: major
- Sources: TIDWELL-13, KRUG-03

### NAV-10 Keep frequent tasks close and the hierarchy shallow
- Rule: The few things most people come to do are visible on the surface and reachable in one or two confident steps from where users usually are, routine items do not sit deep in the tree, and pages commonly used together link directly to each other, including next and previous links between sibling items. A frequent task that requires returning to a hub and descending again each time fails.
- Why: Every jump is a reorientation that produces nothing toward the goal, and prominence belongs to the small share of actions that account for most use.
- By eye: Name the top three to five tasks and count clicks to each from the first screen and from each other. Look for a daily action two menus down while a yearly setting sits on the toolbar. On a detail page, check for next and previous.
- By tool: `click-depth`: crawl internal links from the home or dashboard route and compute the shortest click path to each key page; flag key pages deeper than three (Tidwell, medium confidence on the number). `sibling-links-on-detail`: on detail pages reached from a list, look for `rel="next"`/`rel="prev"` or links to adjacent items. False positives: depth reached through search or a command palette is not counted by the crawl; collections where order has no meaning.
- Severity: major
- Sources: TIDWELL-21, TIDWELL-22, COOPER-24, LAWS-38, KRUG-44, MIND-38, KRUG-04
- Notes: Sources disagree on counting clicks. Tidwell, Cooper and the Pareto rule treat distance as a cost; Krug holds that step count is the wrong measure and that several confident clicks beat one ambiguous one. Default: report depth for frequent tasks, but fail a path only when it is both long and frequent, or when any step on it needs thought (see NAV-25).

### NAV-11 Keep the options at one level few enough to scan
- Rule: Main navigation, toolbars and first-run choices present few enough options at one level to take in at a glance; longer sets are grouped under headings, filtered or searchable. Utility links (sign in, account, help, cart) are visually secondary to the primary sections and limited to the four or five most used. The most important items sit first or last in a series, not in the middle.
- Why: Decision time grows with the number of choices, and the ends of a series are what people notice and remember.
- By eye: After one look at the menu, try to summarise what is in it. Look for flat menus of a dozen ungrouped items, and for the key destination buried mid-list.
- By tool: `options-per-level`: count the children of each navigation level, menu and `select`; flag ungrouped sets above 7 to 9 items and selects above 15 options with no search or `optgroup` (reviewer threshold, a prompt for judgment), and more than five header links outside the primary navigation (Krug, medium confidence). False positives: alphabetical or chronological lists where the order itself is the grouping.
- Severity: major
- Sources: LAWS-10, KRUG-31, LAWS-31

### NAV-12 Show no navigation for features that do not exist
- Rule: The interface holds no navigation items, tabs, buttons or placeholders for functionality that is not built: no "coming soon" sections, no dead links, no permanently disabled controls without explanation.
- Why: An implied feature is a broken promise, and it dilutes the items that work.
- By eye: Click every navigation item. Look for a full sidebar on a product with two working screens and for greyed items with no reason given.
- By tool: `dead-controls`: flag anchors with `href="#"`, an empty `href` or no `href` and no handler, buttons with no handler or form association, and controls that stay `disabled` across every state reached in the walkthrough. False positives: controls disabled until a precondition the script never met; anchors handled by a client-side router through delegation.
- Severity: major
- Sources: RUI-50

## Menus, links and controls

### NAV-13 Show the main navigation; hide it only on small screens with many items
- Rule: At desktop widths the top-level navigation is visible across the top or down the side, never behind a hamburger. On a phone, four or fewer top-level links stay visible; with more, a hamburger is acceptable provided the key destinations are also reachable from links in the page.
- Why: NN/g measured hidden navigation as cutting discoverability by more than 20 percent, being used roughly half as often, and slowing desktop tasks by at least 39 percent.
- By eye: At a wide viewport, read the main sections without opening anything. On a phone, check whether the top destinations can be reached without the menu.
- By tool: `primary-nav-visible`: at 1280 px and wider, assert the primary navigation links have a non-zero box and are not inside a container with `aria-expanded="false"` or `display: none`; at 375 px count the visible top-level links and, when a menu toggle is present, check that key destinations also appear as in-page links. False positives: full-screen editors and focused task flows.
- Severity: major
- Sources: NNG-50

### NAV-14 Make menus open on click, mark what expands, and avoid cascades
- Rule: Submenus open on click or tap, never on hover alone; expandable items carry a caret; there is at most one tier of dropdown, and deeper structures use a large panel that shows two or three tiers at once or a landing page. A large panel groups its options under headings, lists each option once, fits the viewport without scrolling, and holds no form controls. A hover-opened panel waits about half a second before opening and before closing, renders within a tenth of a second, and does not close when the pointer moves diagonally toward it.
- Why: Hover fails on touch and keyboard and fires by accident, and a cascading menu forces the pointer down a narrow corridor where one slip closes it.
- By eye: Move diagonally from a menu item to its panel and see whether it stays open. Check every expandable item is marked, count the tiers, and look for an ungrouped wall of links.
- By tool: `menu-trigger-semantics`: assert each menu trigger is a `button` with `aria-expanded` that toggles on click and on Enter. `menu-depth`: count nested menu levels and flag more than one tier of dropdown; count links per panel, check for group headings, compare panel height with the viewport, and flag duplicate links or inputs inside a panel. `hover-menu-timing`: for hover-opened menus, measure open and close delay (pass at about 0.5 s) and time to render (pass under 0.1 s). False positives: a top-level item that is both a link and a trigger by design; application menu bars that follow the desktop menu pattern with full keyboard support.
- Severity: major
- Sources: NNG-51, MIND-53, TIDWELL-28
- Notes: NN/g allows one tier of dropdown; the steering-law source would flag only menus deeper than two levels. The stricter NN/g figure is the default, and a second tier is tolerable in a dense application menu that opens on click.

### NAV-15 Give every function a visible, labelled path
- Rule: Every function can be found through a visible control or menu item with a text label. Anything available by gesture, shortcut, right-click, double-click, long-press or hover also has a visible equivalent, a frequently used action is not hidden in an overflow menu, and icons that navigate or act carry a visible text label, with exceptions only for the few near-universal ones (home, search, print, close).
- Why: A hidden function has to be recalled before it can be used, few icons are understood without words, and hover does not exist on touch.
- By eye: Ask how a first-time user would find undo, duplicate, reorder, delete and multi-select; "they would have to know" is a failure. Count icon-only buttons and guess each one's function in five seconds. List the five most frequent actions and count the clicks and hovers needed to reveal each.
- By tool: `icon-only-controls`: list `button` and `a` elements whose only content is an `svg` or `img` with no visible text node, with their accessible names; flag those in navigation and those outside the universal set, and separately those with no accessible name. `hover-revealed-controls`: flag interactive elements that are hidden (`opacity: 0`, `visibility: hidden` or `display: none`) until an ancestor is hovered, and that have no visible equivalent on focus or in a menu. False positives: icon buttons with an always-visible adjacent label in a sibling element; row actions that also appear in a visible row menu.
- Severity: major
- Sources: COOPER-12, NORMAN-03, MIND-38, KRUG-52, NNG-20, LAWS-14

### NAV-16 Follow conventions and do the same thing the same way everywhere
- Rule: Standard jobs (primary navigation, search, sign-in, cart and checkout, settings, the logo linking home) use the placement, look and behaviour people know from other products. Inside the product, an operation that recurs (save, cancel, delete, rename, back, next) has the same position, label, order, shortcut and confirmation behaviour everywhere. A departure passes only when the reviewer can name what the user gains, and it is then applied throughout, never mixed with the old way.
- Why: People act on expectation and habit without reading, so a control that moved or a gesture that changed meaning is mis-hit, and anything unconventional has to be learned at the user's expense.
- By eye: Flip between sibling pages, dialogs and wizard steps: primary, cancel and back actions should not jump or swap sides. Perform the same operation on two kinds of object and compare the steps. For anything unconventional, ask whether a newcomer would use it correctly first time. For sign-in, pricing, onboarding and checkout, compare with two or three products the users already know.
- By tool: `action-position-consistency`: collect the order, labels and bounding boxes of the buttons in every dialog and form footer and of same-named actions across routes; flag differences in order or side. `landmark-roles`: assert `banner`, `navigation`, `main` and, where search exists, `search` landmarks are present and in the conventional positions. False positives: an order deliberately reversed to protect a destructive action; layouts mirrored for right-to-left languages.
- Severity: major
- Sources: LAWS-01, COOPER-54, NORMAN-36, KRUG-14, KRUG-15, MIND-01, MIND-45, TIDWELL-07, HALL-35, LAWS-03
- Notes: Conflict on how strict consistency is. Cooper, Norman and the habit sources ask for sameness; Krug holds that consistency serves clarity and should give way when a small inconsistency makes something markedly clearer. Default: require consistency, and do not fail an exception that visibly aids comprehension. When a familiar interface is redesigned, look for a notice of what moved, an opt-in or a temporary way back (LAWS-03).

### NAV-17 Use links to go somewhere and buttons to do something
- Rule: A link takes the user to a place and a button performs an action. A text link that changes state (delete, publish) or a button that only navigates fails, unless its look and its semantics still match what it does.
- Why: The two forms carry different expectations about consequence and reversibility.
- By eye: Look for links named "Delete" or "Publish" in running text and for large buttons that only open another page.
- By tool: `link-button-semantics`: flag `a` elements without `href`, or whose click handler sends a state-changing request, and `button` elements whose handler only changes the route. False positives: a call to action styled as a button but marked up as a link to a page is correct markup and passes.
- Severity: minor
- Sources: COOPER-56, LAWS-01

### NAV-18 Make tabs few, single-row and clearly selected
- Rule: Tabs hold parallel chunks of related content that the user does not need to compare. They sit in one row directly above their panel, carry plain labels of one or two words, put the most used content first and selected on arrival, mark the selected tab with at least two visual cues, join it visually to the panel, and switch without a page load. Links are not dressed as tabs.
- Why: People mostly stay on the default tab, lose their place when rows stack, and cannot compare content across hidden panels.
- By eye: Identify the selected tab in greyscale. Ask whether a user would ever need two tabs' content at once.
- By tool: `tabs-structure`: assert `role="tablist"` with `tab` and `tabpanel` children and exactly one `aria-selected="true"`; compare the selected and unselected tabs' computed styles on at least two properties; assert the selected tab's background matches the panel's; assert all tabs share one row at each tested breakpoint. False positives: navigation tabs that are real links to separate pages, which should use `aria-current` and be judged under NAV-01.
- Severity: minor
- Sources: NNG-53, KRUG-33, NNG-07

### NAV-19 Give frequent and repeated work a faster path
- Rule: Tasks done often have accelerators for practised users (shortcuts shown beside the menu items they duplicate, bulk selection with one command for many items, remembered last-used settings, "save and add another"), and an operation repeated many times in a row costs one click or keystroke per item. None of this is required to finish the task the plain way. Rare tasks get the guided path instead.
- Why: One design has to serve beginners and daily users, small per-item costs multiply, and shortcuts shown next to commands are learned through exposure.
- By eye: Do the same task ten times and count clicks per item. Check whether lists with row actions can also be selected in bulk, and whether sort, filter and view settings are remembered.
- By tool: `shortcut-hints`: look for `aria-keyshortcuts` or visible shortcut text in menus and tooltips. `bulk-actions-present`: on list views with per-row actions, look for row checkboxes and a bulk action bar that appears on selection. False positives: short lists and products used once, where accelerators are not warranted.
- Severity: minor
- Sources: NNG-21, NORMAN-29, TIDWELL-10, MIND-35, COOPER-12, LAWS-54

## Search, filters and long lists

### NAV-20 Make search a plain box with a button, in the same place on every page
- Rule: Where the product has search, it is a text field with a real submit button (a magnifier inside a named button is fine), named Search, available on every page, with nothing to choose before typing. If it cannot fit the header it sits behind a click toggle that reveals the full form. Fancy names and mandatory scope choices fail.
- Why: Some people head straight for search, the box-and-button form is recognised without reading, and not everyone knows that Enter submits.
- By eye: Find search within two seconds. Look for a bare magnifier with no field, a field with no button, or a scope selector in front of the box.
- By tool: `search-form-structure`: assert a `form[role=search]` or `input[type=search]` in the header on every crawled page, with an accessible name containing the locale's word for Search and a submit control that has an accessible name; flag `select` or radio inputs inside the search form. False positives: products with no search; a command palette that serves as search and is announced by a visible trigger.
- Severity: major
- Sources: KRUG-30, FORMS-51, LAWS-01
- Notes: Conflict on scope. Krug wants no instructions and no scope options in the default view; the forms source wants the label to state the scope when search does not cover everything. Default: no scope controls and a plain Search label; when the search covers only part of the product, say so in the label or placeholder text and keep choice out of it (see NAV-21).

### NAV-21 Keep the query on the results page and handle no results
- Rule: The results page keeps the query in the field, says what was searched and how many results came back, and offers sorting where useful. A zero-result page keeps the query, says nothing was found for it and offers ways forward. Search covers help and policy content as well as the main catalogue, or states its scope.
- Why: Keeping the query lets people refine instead of retyping, and people search for whatever is blocking them, not only for the main kind of object.
- By eye: Search, then look for your words in the box and a count. Search for nonsense and for "refund", "contact" or "pricing".
- By tool: `search-results-echo`: submit a query; assert the search input's `value` equals the query, the page text contains the query and a result count, and, for a nonsense query, that the page holds a message containing the query and at least one onward link or control. False positives: instant-search overlays with no results page.
- Severity: major
- Sources: FORMS-51, FORMS-52, MIND-27

### NAV-22 Refine with filters beside the results, and make their effect visible
- Rule: Refinement happens through filters shown with the results, not on a separate advanced search page. Applied filters are listed, each removable in one step, with a clear-all action, and the result count updates. If filters apply instantly, the changed results are visible while the user picks; where results would change off-screen, as on a phone, filters are collected in a panel and applied with one button. Filters never apply on each keystroke or on blur.
- Why: A detached search form lacks context and often returns nothing, and an instant update that happens out of view looks like nothing happened.
- By eye: Check you can see what is applied and remove one filter in one step. Tick a filter on a phone and look for any sign the results changed; note whether focus or scroll position jumps.
- By tool: `filter-controls-audit`: assert filter controls are native inputs inside a `form`, that applied filters render as buttons or links with names that say what they remove, and that a clear-all control exists when any filter is applied. `filter-update-visible`: toggle a filter and compare scroll position and `document.activeElement` before and after; assert the result count text changes and sits in a live region or receives focus, and that part of the results list is within the viewport. False positives: single-filter lists; server-rendered pages that reload by design and restore focus.
- Severity: major
- Sources: FORMS-53, FORMS-54

### NAV-23 Give long lists ways to find, sort and jump
- Rule: Any list that can exceed a couple of screens offers search or filter, a visible and changeable sort order, and, for very long ordered lists, a way to jump (type-ahead, an alphabet or date index). The active sort and filters are always shown and clearable. A collection too large to scan also offers a category list on its entry page.
- Why: Scrolling and reading is the only option left when a list has no tools, and it stops working as the list grows.
- By eye: Imagine 500 items. Work out how you would find one you know by name, what order the list is in and what has been filtered out.
- By tool: `long-list-tools`: count rows in each list or table; above 30 rows (reviewer threshold), assert a search or filter input, sort controls exposing `aria-sort` or a labelled sort selector, and visible indication of any active filter with a clear control. False positives: lists that are short in the test account but unbounded in real use, which the row count will miss; logs and feeds ordered only by time.
- Severity: major
- Sources: TIDWELL-44, TIDWELL-14

## Home and first screen

### NAV-24 Make the first screen say what this is and where to start
- Rule: On the first screen of a product, section, dashboard or wizard, without scrolling far or clicking, a newcomer can tell what this is, what they can do here and where to begin. It offers a small number of prominent starting points worded as user goals, with everything else visually secondary; a returning user can reach a known task from it in one or two steps. An entry page over a large body of content offers something featured, a search box and browsable categories together.
- Why: People who start with a wrong idea of what the thing is read everything after through it, and a visitor who understands the product but cannot see how to start is still stuck.
- By eye: Cover the logo and say what this is and what the first action would be. For the top two or three things people come to do, find the starting control in under five seconds each. Look for dozens of equal links or one vague "Get started" that does not say what will happen.
- By tool: `first-viewport-cta-count`: at the default viewport, assert a visible `h1` and a short descriptive line, and count primary-styled actions within the first viewport; flag zero or more than five (reviewer threshold), and flag primary actions with generic or duplicate accessible names. Record the first-view text for judgment. False positives: dashboards for signed-in users where the starting points are the navigation itself.
- Severity: blocker
- Sources: ROCKET-42, KRUG-37, TIDWELL-23, NORMAN-23, TIDWELL-14
- Notes: Blocker when a newcomer cannot tell what the product is or find any starting point; major when the purpose is clear and the starting points merely compete. The range of two to five entry points is a researcher's sharpening of Tidwell, not the author's figure.

## Task flows

### NAV-25 Make the next step evident at every screen
- Rule: Each screen of a flow has one evident primary action toward the main goal, the user can tell which option is theirs without deliberating, and each new screen confirms they went the right way. Empty, completed and error states each say what to do next. A dead end fails, and so does a step asked to drive several unrelated outcomes at once (finish the task, upgrade, answer a survey, invite a friend).
- Why: A flow is judged by the thought each step needs and by whether the user keeps the sense of being on track, not by its number of steps.
- By eye: Walk the flow asking at each screen: what can I do here, which option is mine, and after acting, what happened and am I done? Write down the first question with no answer on screen. Check success pages, error pages and the last step of a wizard for a next action.
- By tool: `primary-action-count`: per screen and state, count visually primary buttons and links and group them by destination; expect one primary action per step and flag zero, or several with different destinations. False positives: choice screens where several equal options are the point; dashboards.
- Severity: major
- Sources: KRUG-04, KRUG-03, NORMAN-22, NORMAN-21, DISCO-04, DISCO-29
- Notes: Do not fail a flow only for having many steps, and do not pass one only for having few. Applying the one-outcome idea per screen is a researcher's extension of DISCO-04, which speaks of teams.

### NAV-26 Keep the work, and what it needs, on one screen
- Rule: Whatever is needed to complete a step is visible on that step: earlier choices are summarised, the object being edited is named, and no code, value, query or instruction has to be memorised or copied from another screen. A task that affects what is on screen is completed on that screen; sending the user elsewhere to act on the thing in front of them, then back, fails. A new list item is added in or beside the list and appears in place, visible and focused.
- Why: Working memory is small and wiped by any change of screen or interruption, and each trip to another place is a reorientation that adds nothing.
- By eye: At each step, cover the previous screens and check you can still complete it and know what you chose. Look for "go to Settings, change it, come back", for a value shown on one screen and typed on another, and for instructions in a dialog that closes before the action they describe.
- By tool: `route-changes-on-key-path`: count route changes and full page loads on the scripted key path, and flag any value that is displayed on one route and typed into an input on another. False positives: flows deliberately split one topic per page (see NAV-34), where the count is expected to be high and each step is self-sufficient.
- Severity: major
- Sources: MIND-27, NNG-19, LAWS-18, COOPER-23, TIDWELL-45

### NAV-27 Show progress and position in every multi-step flow
- Rule: A flow of more than two steps shows the steps, marks the current one, indicates completed ones and what remains, and tells the truth about the work left: no steps appear that the indicator did not announce.
- Why: People need evidence of where they are to keep going, and effort rises as the end looks closer.
- By eye: On step two, say how many steps there are and how many remain. Watch for extra screens beyond the announced count.
- By tool: `step-indicator`: on each step of a flow, look for a step list with `aria-current="step"` or text matching "step N of M", and compare M with the number of screens the script walks. False positives: branching flows where the count legitimately changes after an answer; two-step flows.
- Severity: major
- Sources: MIND-33, LAWS-44, NNG-39, NNG-07, TIDWELL-17, LAWS-45

### NAV-28 Keep Back, Escape and close safe
- Rule: The browser Back button and any in-app Back return to the previous view with its state, scroll position and entered data intact; Back or Escape on an overlay closes the overlay; multi-step forms offer Back or clickable completed steps. Anything a newcomer might try out of curiosity (opening a panel, switching a view, applying a filter) can be reversed in one step with nothing lost.
- Why: Back is the most used escape and people learn by trying; one punished attempt stops exploration for the rest of the session.
- By eye: At each step press Back and note where you land and what was lost. Open an item from a long list and go back: are you where you were? Click every non-destructive control and try to return to exactly the prior state.
- By tool: `back-restores-state`: at each step of a scripted flow, record the URL, form values and scroll offset, act, call `history.back()` or press Escape, and diff; assert the previous URL and values return, that open overlays close, and that scroll offset in lists is restored within a small tolerance. False positives: pages whose content legitimately changed in the meantime; steps that are unsafe to re-enter after a payment.
- Severity: major
- Sources: NNG-12, TIDWELL-01, COOPER-57

### NAV-29 Keep partly finished work through interruption
- Rule: A partly completed task (a long form, an editor session, a checkout, a wizard) keeps its state through a reload, a session timeout, a lost connection, or the user leaving to do something else and returning, and shows where they stopped. Leaving a screen with unsaved changes either autosaves or offers save, discard or stay. Global navigation stays reachable mid-task unless the task truly must finish first.
- Why: People are interrupted constantly and change course mid-task, and lost work is the most punishing failure a flow can inflict.
- By eye: Half-fill a flow, then reload, navigate elsewhere and back, close the tab, and let the session expire. Check the draft is there and the step is shown.
- By tool: `state-survives-reload`: fill half of each form in a flow, reload, and assert the values persist; repeat after expiring the session cookie and signing in again, and after going offline mid-task (assert a warning and no loss). `unsaved-changes-guard`: dirty a form, trigger navigation, and assert a prompt, a registered `beforeunload` handler or a completed autosave request. False positives: fields that must not persist (passwords, card numbers); short forms where loss costs seconds.
- Severity: major
- Sources: NNG-60, NORMAN-27, NORMAN-34, LAWS-47, TIDWELL-04, HALL-33, MIND-34
- Notes: Blocker when substantial work in an editor or long form is lost silently. LAWS-47 is the researcher's inference from the book, though the other sources state the rule directly.

### NAV-30 Give every constrained place a marked exit
- Rule: Every modal, drawer, wizard, checkout, full-screen mode, error page and other state with reduced navigation shows a visible, labelled way out in the expected place (Close at the top corner of an overlay, Cancel beside the primary action, a link home on error pages), with adequate contrast. Where an X could mean either close or discard, it is labelled in words. A place whose only exit is the browser's Back button or closing the tab fails.
- Why: People act by mistake and enter limited places willingly only when a guaranteed exit is in sight.
- By eye: On each overlay and stripped-down screen, find the exit in under two seconds. Check the 404 and error pages link somewhere.
- By tool: `dialog-exit`: for each `[role=dialog]`, assert a focusable close control with an accessible name and that Escape closes it. `escape-hatch-link`: on pages without the global navigation, including 404 and error templates, assert at least one link to the root or a parent route. False positives: a dialog that must not be dismissed until an in-flight operation completes, provided it says so.
- Severity: major
- Sources: NNG-11, TIDWELL-25, TIDWELL-24

### NAV-31 End the flow at the moment of value, and surface any step that remains
- Rule: A completed task ends on a screen that says specifically what happened, shows the result or links to it, and offers the next sensible step; it never ends on a bare redirect, a generic success message or an unchanged page. Any step that must still follow (verify the email, publish after saving, connect the domain, download after generating) is done by the system, forced before completion, or prompted prominently at that moment.
- Why: The ending weighs most in how the experience is remembered, and once the main goal feels achieved the trailing steps drop out of mind.
- By eye: Finish the flow and ask whether the user now has what they came for and knows it. At each success screen, look for work that is saved but not live, or set up but not activated, with no prompt.
- By tool: `completion-confirmation`: after the final submit, assert a status region or heading that contains a specific confirmation (the object's name or the action, not only "Success"), at least one onward link, and, where the UI exposes a pending state (unpublished, unverified, draft), a visible call to action beside it. False positives: inline edits that autosave, where a quiet saved indicator is the right ending.
- Severity: major
- Sources: LAWS-48, MIND-33, DISCO-22, NORMAN-44, MIND-34

### NAV-32 Act at once and offer undo; confirm only the rare irreversible action
- Rule: A clear, reversible or frequent command is carried out immediately with an undo available, not interrupted by a confirmation. An action that destroys data, charges money, sends something to other people or cannot be reversed gets a deliberate check that names the object and the consequence, and for serious loss more than one independent safeguard (a constraint, a clear scope, a restore or backup). A generic confirmation on an everyday action fails, and so does an irreversible action with neither confirmation nor undo.
- Why: A confirmation that appears routinely is answered by reflex and protects nothing, while well-placed friction is what prevents the costly mistake.
- By eye: List every confirmation dialog and for each ask: is the action reversible, how often is it triggered, and does the text name the object and what will be lost? Then try delete, bulk actions, send, publish and plan changes, and list the safeguards on each.
- By tool: `destructive-action-guard`: in a test account, trigger controls whose names match delete, remove, discard, reset, send or publish; assert that either a dialog opens whose text contains the object's name or count, or an undo control appears afterwards; flag dialogs with generic text and no object name, and confirmations on actions that also offer undo or restore. False positives: destructive controls on unsaved or empty objects, where no guard is needed.
- Severity: major
- Sources: COOPER-42, LAWS-56, MICRO-46, NORMAN-48, TIDWELL-07
- Notes: Conflict on confirmations. Cooper would replace nearly all of them with undo; the ethics chapter behind LAWS-56 and the microcopy source ask for deliberate friction on high-stakes actions. Default: undo wherever the action can be reversed, a specific confirmation only where it cannot. Blocker when irreversible loss is possible with neither. LAWS-56 and MICRO-46 are medium confidence.

### NAV-33 Show the scope of a change and let people check before they commit
- Rule: Before a commit, the interface shows what it will affect: this item, all selected items, every page that uses a shared component, the live site. A rare, consequential procedure that begins like a frequent one (publish to production against preview, delete all against delete one) looks different from its first step. Before payment, booking or submission of a multi-page form there is a review listing every answer with a change link per item that returns to the review, and the final button names the commitment.
- Why: A wrong idea of scope is the classic costly mistake, practised sequences run on autopilot, and a review step catches the errors validation cannot.
- By eye: For edit, delete, apply, publish and bulk actions, look for a statement of scope near the button (a count, names, "used on 6 pages"). Check whether the flow goes straight from the last question to done.
- By tool: `action-scope-text`: assert that bulk and destructive action labels or their dialog text contain a count or target name taken from the current selection. `review-before-commit`: on the page before the final POST of a multi-page flow, assert each previously entered value appears and each has an edit link whose accessible name says what it changes. False positives: single-page forms where everything entered is still in view.
- Severity: major
- Sources: NORMAN-08, FORMS-47, NORMAN-43

### NAV-34 Use a step-by-step flow only where guidance is worth its cost
- Rule: A wizard fits a task done rarely, by someone who could not order the steps themselves, where later steps depend on earlier answers. Each step then covers one topic and is self-sufficient, Back keeps the data, the forward button says what comes next, and the user can leave and resume. A wizard forced on a task people repeat often, or a short form cut into pages for looks, fails; an expert console for a once-a-year task fails too.
- Why: A wizard trades the user's control and overview for guidance, which pays off for novices on occasional tasks and taxes everyone else.
- By eye: Classify each flow by how often it is done. Ask whether a single well-grouped page would do, whether an expert can jump or skip, and whether earlier answers can be seen and changed.
- By tool: `step-indicator`: count steps and required fields per step, and flag flows whose forward button text is only "Next" on every step. `back-restores-state`: assert Back keeps values at each step. False positives: none specific; frequency of use cannot be measured from the page and needs judgment.
- Severity: major
- Sources: TIDWELL-17, NNG-39, MIND-35, FORMS-45, COOPER-23
- Notes: Conflict on splitting. The forms source starts every multi-step task with one question or one tight group per page, each with its own URL, and merges only when research supports it; Tidwell and Cooper treat paging as overhead that hides context. Default: one topic per page for long, infrequent, public-facing transactions, especially on small screens; one well-grouped page for short forms and for tasks practised users repeat.

### NAV-35 Ask in the order the person thinks, and enforce an order that is required
- Rule: Steps and questions come in the order a person would naturally raise them (what do you want, then the details, then payment), each step sticks to one topic, and the content of each screen fits its stage: no sales language after sign-up, no payment or permission request before value is shown. Where steps must happen in sequence, the later step cannot be reached until the earlier is done, and the interface says which step is missing.
- Why: A flow that would sound odd as a conversation has a structural problem, and an enforced order makes the out-of-sequence mistake impossible.
- By eye: Read each step's title, description and button aloud as the product's turns in a conversation and note where it sounds rude, evasive or confused, repeats itself or changes subject. Try to skip ahead by clicking a later step or entering its URL.
- By tool: `step-order-guard`: navigate directly to the URL of each later step in a fresh session and assert a redirect or a guard message that names the missing step; assert the final submit is gated on required earlier steps. False positives: flows whose steps may legitimately be done in any order.
- Severity: major
- Sources: COPY-12, COPY-10, COPY-02, NORMAN-33

### NAV-36 Say what a long task needs, and cover the unhappy paths
- Rule: No step asks for something the user does not have to hand at that moment without warning. A task that takes more than one sitting opens with what is needed and who is eligible, then shows a task list whose sections have a clear text status (not started, in progress, completed), can be done in any sensible order, credit what is already done, and save automatically. Screens exist for the user who lacks a prerequisite, abandons midway, makes a mistake, returns later, or is waiting on another person or on the system.
- Why: Flows drawn as one uninterrupted happy sequence fail people in ordinary conditions, and knowing the requirements first saves wasted attempts.
- By eye: At each step ask what the user must already know or fetch (a password, a file, a number from another tab, a DNS record) and what happens if they cannot or will not do it. Look for steps that depend on someone else accepting or responding, and at what the first person sees meanwhile.
- By tool: `state-survives-reload`: reload or sign out mid-flow and assert answers persist and a deep link lands on the right step. For task lists, assert each item exposes its status as text, not colour alone. False positives: short single-sitting tasks, where a requirements page is noise.
- Severity: major
- Sources: FORMS-49, HALL-33, DISCO-29, DISCO-25, DISCO-24, LAWS-45

### NAV-37 Make important states addressable by URL
- Rule: A state the user would want to return to or share (a selected item, a tab, a set of filters, a position in a document, a resumable step) is captured in the URL and restored on load. A URL that stays the same while the meaningful content changes, or a shared link that opens the default view, fails. Links in notifications and emails open the item itself, not a generic landing page.
- Why: Deep links are what make bookmarking, sharing, resuming and the Back button work.
- By eye: Change tab, filter or selection, copy the URL into a new window and compare. Check that Back undoes the last view change.
- By tool: `url-reflects-state`: record the URL before and after each state-changing interaction (tab, filter, sort, selection, pagination); open the resulting URL in a fresh context and diff the rendered state against the original. False positives: transient states that should not be shared (open menus, hover, unsaved input); private states behind authentication, which still restore after sign-in.
- Severity: major
- Sources: TIDWELL-26, KRUG-44

## Defaults and deferred choices

### NAV-38 Do not ask what can be defaulted, inferred or deferred
- Rule: The product does not stop, in a dialog or a mandatory step, to ask something it could default, remember or leave for later. Options are visible, optional controls in the working surface. The common command takes one action with remembered settings, and changing how it is done is a separate path. Setup asks only for what the product needs to work, says why, offers Skip, and leaves visual preferences to settings. Where several options serve one decision, one is marked as recommended with the reason evident.
- Why: People cannot judge preferences before using the product and mostly keep defaults, so an up-front question is friction before value.
- By eye: Look for interrupting prompts, setup wizards before any value, mandatory choices with an obvious common answer, and primary buttons (print, export, share, publish) that open a form about the thing instead of doing it. For each setup question find the stated reason and the way to skip.
- By tool: `blocking-dialogs-on-key-path`: count modal dialogs and mandatory steps between starting a key task and its effect, flag dialogs whose heading or body ends in a question mark, and count required fields and steps without a skip control before first use. `radio-group-default`: flag radio groups with no option checked and option sets (plans, templates) where no item carries a distinguishing badge or class. False positives: a choice with no safe default (a destructive branch, a legal choice); consent and paid options, which must not be preselected (see NAV-48).
- Severity: major
- Sources: COOPER-17, COOPER-28, NNG-48, LAWS-11, COOPER-59
- Notes: A default must serve the user. LAWS-11 recommends a marked default; NNG-57 forbids preselection that costs the user money or privacy. Both hold: default the neutral or beneficial choice, never a paid extra or a consent. A long settings screen of choices most users should never need is a sign of design decisions passed to the user (COOPER-59).

## Modes and interruptions

### NAV-39 Show no popup before value, never stack them, and do not nag
- Rule: Nothing pops up on page load before the content has been seen, right after sign-in, or during a critical task; legally required consent and age checks are the exception, and consent is better as a non-modal bar. Requests for email, feedback, ratings or app installs come at a natural break after the user has got something, as a small dismissible non-modal element that states the benefit. Only one overlay shows at a time, and a prompt the user declined does not return in the same session.
- Why: Early and stacked popups are closed unread and lower trust, and feedback asked before any experience is worthless.
- By eye: Load the page fresh and sign in fresh, and count what appears before you have done anything. Dismiss a prompt and keep working to see whether it returns.
- By tool: `overlays-on-load`: on first load and after sign-in, wait ten seconds without interacting and count dialogs, simultaneous overlays, and fixed-position elements covering more than about 30 percent of the viewport (reviewer threshold). `dismissed-prompt-reappears`: dismiss each prompt, continue the scripted session across several routes, and flag any that reappears. False positives: consent banners required by law; session-expiry warnings.
- Severity: major
- Sources: NNG-55, NNG-57, LAWS-54

### NAV-40 Use a modal only when the interruption is worth it
- Rule: A modal dialog is used only to confirm or prevent a critical action, to collect what a user-started task cannot continue without, or to give a short self-contained sub-task focus. It offers one way forward and one way out, and is never opened over another modal. It is not used for content that could be inline or in a side panel, for long multi-section forms, for promotion, in the middle of a high-stakes flow, or where the user needs the page behind it to answer.
- Why: A modal seizes attention, cuts off the rest of the interface and adds a dismissal task, so its cost is justified only when attention must be forced.
- By eye: For each modal ask who started it, whether the task could continue without it, whether it could have been inline, and whether it hides information needed to respond. Count interruptions during ten minutes of real work.
- By tool: `dialog-trigger-audit`: enumerate `[role=dialog]` and `[aria-modal="true"]` elements opened during the scripted task, record whether each followed a user action or a timer or load event, and flag system-triggered and nested dialogs. False positives: none for nesting; a system-triggered session warning is legitimate.
- Severity: major
- Sources: NNG-54, TIDWELL-24, LAWS-54

## Onboarding and first run

### NAV-41 Give every empty area an explanation and a first action
- Rule: A list, table, canvas, search result or dashboard panel with no content says why it is empty (nothing yet, or no match for these filters), what will appear there and why it is worth having, and gives a direct control to create the first item or change the filter. Controls that only make sense with data (filters, sort, tabs, bulk actions) are hidden until there is data. Blank space, a lone illustration or a bare "No data" fails.
- Why: An empty area cannot be told apart from loading or failure, and it is the first impression of a feature and the best moment to teach it.
- By eye: Visit every list with a fresh account and with a filter or search that matches nothing. Look for the three parts: what this place is, the benefit, the action.
- By tool: `empty-state-content`: render each collection view with zero items; assert the container holds a non-empty text node beyond a stop list (No data, No results, Nothing here, Empty) and, where items can be created, a button or link to the create flow; flag filter, sort and bulk controls that are present with zero items. False positives: filtered-empty views, where the filter controls must stay; read-only lists the user cannot fill.
- Severity: major
- Sources: NNG-45, COPY-23, RUI-44, MICRO-26, NORMAN-22, COOPER-14

### NAV-42 Put new users in the product, not in a tour
- Rule: First use lands in the real interface. There is no mandatory slide deck, feature carousel, video or "what's new" modal before the user can act. Any tutorial is optional with a prominent Skip, short, about what is novel in the product's concept and not every control, taught by doing, dismissed for good and reopenable later.
- Why: People start doing at once and forget instructions given out of context; NN/g found deck-style tutorials did not improve task performance.
- By eye: Create a fresh account and count the screens and dismissals before the first real action. Check the tour does not repeat on the next visit and can be found again.
- By tool: `overlays-on-load`: on the first load of a fresh account, detect overlays or carousels opened without user action. `tour-skip-control`: for each such overlay, assert a visible skip or close control, count its steps and the clicks needed to reach the main interface, and reload to assert the dismissal persists. False positives: a single non-blocking welcome hint.
- Severity: major
- Sources: NNG-47, LAWS-53, COOPER-60
- Notes: Mild disagreement: Cooper accepts a short first-run overview of the product's concept and scope; NN/g found tours of little use at all. Default: no tour needed; a skippable one of a handful of steps about the concept passes.

### NAV-43 Deliver a first success within a screen or two, from a filled starting point
- Rule: A new user can perform the product's core action, or see a meaningful result, on the first screen or two, before long configuration or reading. A new document, project or dashboard starts from a sensible default, a template or sample content the user can change, not from an empty canvas or a questionnaire.
- Why: Early success builds the confidence to invest more effort, and people find it easier to adjust something than to specify it from nothing.
- By eye: Count the screens and required fields between landing and the first real outcome. At each step ask why the user would bother, now. Check whether creation begins with a long form.
- By tool: `steps-before-first-value`: in a fresh account, count the navigations and required inputs between landing and the first result of the primary action, and report the figure for comparison across releases. False positives: products where setup is inherent (connecting a bank, a domain, a data source), where the measure is whether each step is justified.
- Severity: major
- Sources: TIDWELL-02, COOPER-14, DISCO-28, LAWS-54

### NAV-44 Give help in context, keep it visible while it is followed, and make it findable again
- Rule: Help appears beside the thing it explains at the moment it matters (helper text, an inline tip, empty-state guidance), is brief, can be dismissed and can be found again. Multi-step instructions stay on screen while the steps are carried out. The product is usable without reading any of it, and standing documentation is searchable and written as concrete steps.
- Why: Help tied to the task in hand gets used, pushed help at launch is ignored and cannot be recalled, and each action pushes an instruction out of mind.
- By eye: On a complex screen look for help at the point of need. Dismiss a tip and try to get it back. Start following a guided tip and check it is still readable at step three.
- By tool: `help-entry-point`: assert a help link or control on every crawled page and a search input in the documentation. `instruction-auto-dismiss`: flag instructional toasts, tooltips and popovers that disappear on a timer or on the first interaction while their steps are still pending. False positives: confirmations and status toasts, which should time out.
- Severity: minor
- Sources: NNG-27, LAWS-53, COOPER-60, MIND-28
- Notes: Major when instructions the user must follow vanish before the steps are done (MIND-28).

## Sign-up gating

### NAV-45 Put no login wall before value
- Rule: A first-time visitor can see real content or try the core offer before being asked to register. The account is requested at the moment of commitment (save, publish, share, buy), work done before sign-up is kept after it, and each step before sign-up either teaches the product or produces something the person keeps; spreading the registration fields over several screens does not count. An account created behind the scenes is announced on screen with a way to get back in and to set a password. Services built around personal data, where an account is inherent, are the exception.
- Why: A wall demands commitment before giving anything, and many people leave sooner than pay that cost.
- By eye: Arrive signed out and note how far you get and what you have been given before the wall. Complete a lazy sign-up, close the browser and try to return.
- By tool: `login-wall-crawl`: crawl signed out from the landing page and record which key pages redirect to sign-in and how many interactions precede the first redirect; where pre-sign-up work is possible, create state, sign up, and assert the state is present afterwards. False positives: account-inherent services (banking, health records, private workspaces).
- Severity: major
- Sources: NNG-49, LUKEW-53, LUKEW-54, LUKEW-55, TIDWELL-02, DISCO-28

### NAV-46 Offer a guest path for one-off tasks, and explain social sign-in
- Rule: A purchase, booking, enquiry or other one-off task can be completed without an account, the page says so in plain words at the choice point with the guest route as visible as sign-in, and account creation is offered after the task. Where social sign-in is offered, the page says what will and will not be shared or posted, and a non-social route exists.
- Why: Forced registration is a well-documented cause of abandoned purchases, and worry about what will be shared stops people using social buttons.
- By eye: At checkout, look for a visible way to continue without an account, for a sign-in wall between basket and payment, and for bare "Continue with" buttons with no reassurance.
- By tool: `guest-path-text`: on the entry page of the checkout or transaction flow, search visible text and control names for a guest or continue-without-account option, and compare its size and position with the sign-in control. False positives: subscriptions and services where an account is the product.
- Severity: major
- Sources: FORMS-44, LUKEW-56, NNG-49

## Mobile navigation

### NAV-47 Offer the full product on mobile, prioritised, not cut down
- Rule: The small-screen experience gives access to everything the full site does, with the most needed things closest to hand. Content or functions removed on the assumption that phone users are in a hurry fail.
- Why: People use phones for everything and expect to do the whole job there.
- By eye: On a phone, attempt a secondary but legitimate task: change a setting, read a long document, cancel something.
- By tool: `viewport-link-inventory`: collect the set of reachable internal routes and visible controls at 1280 px and at 375 px, including those behind menu toggles, and diff; flag anything present at the wide width with no path at the narrow one, including content set to `display: none` with no alternative. False positives: controls replaced by a touch-appropriate equivalent; hover affordances replaced by visible buttons.
- Severity: major
- Sources: KRUG-48
- Notes: For when the main navigation may collapse on a phone, see NAV-13; for breadcrumbs on a phone, NAV-05.

## Persuasion and dark patterns

### NAV-48 Preselect and sneak in nothing; make declining as easy and neutral as accepting
- Rule: No paid extra, marketing consent or subscription is ticked in advance or added automatically. The option that favours the user (decline, reject, skip, the cheaper plan) is as visible, as large and as neutrally worded as the one that favours the business; decline wording that shames, misleading emphasis, disguised adverts and forced steps with no way out all fail.
- Why: Defaults, framing and emphasis shift choices without people noticing, so using them against the user's interest takes money or data they did not mean to give.
- By eye: In sign-up, checkout, upgrade and consent flows, check the basket and the tick boxes for anything you did not choose, compare the weight of accept and decline, and read the decline wording. At each step ask who benefits, the user or only the metric.
- By tool: `prechecked-consent`: flag checkboxes that are `checked` on load in purchase, sign-up and consent forms, especially those whose label mentions marketing, newsletter, insurance, add-on or sharing. `accept-decline-prominence`: for each accept and decline pair, compare bounding-box area, font size and contrast against the background; flag a decline control markedly smaller or lower in contrast, or absent. False positives: a pre-ticked box that protects the user (remember this device, keep me private); conventional primary and secondary button styling where both remain clearly legible.
- Severity: blocker
- Sources: NNG-57, LAWS-55, MIND-48, KRUG-60, DISCO-05
- Notes: The principle is high confidence from NN/g and the ethics chapter of LAWS; the dark-pattern lists attached to Krug, MIND-48 and DISCO-05 are medium-confidence applications by the researchers. What counts as "markedly" lower prominence is a reviewer judgment.

### NAV-49 Make leaving as easy as joining
- Rule: Cancelling, downgrading, unsubscribing, leaving or deleting an account takes about as few steps, and is as easy to find, as signing up, through the same channel.
- Why: Friction placed deliberately in the way out keeps people paying or sharing against their intent.
- By eye: Count the steps to subscribe and the steps to cancel, and note how long it takes to find the cancel entry point.
- By tool: `cancel-vs-signup-steps`: script both paths in a test account and compare the number of clicks and screens from the home or account page; flag a cancel path markedly longer than sign-up, or one that ends in a phone number or contact form. False positives: one retention offer or one specific confirmation of an irreversible deletion is acceptable.
- Severity: blocker
- Sources: NNG-57, LAWS-55, KRUG-60

### NAV-50 Invent no urgency, scarcity or progress, and give endless content a stopping point
- Rule: Countdowns, stock warnings, social proof, struck-through prices and progress meters reflect real facts and real remaining work. Endless feeds and autoplay offer a stopping point, and content below an infinite list, such as the footer, stays reachable.
- Why: Invented pressure exploits loss aversion and anchoring, and removing every stopping point serves engagement over the user's intent.
- By eye: Reload a page with a countdown and see whether it restarts. Check whether urgency and scarcity claims survive a second visit. Scroll a feed and try to reach the footer.
- By tool: `countdown-timer-reset`: detect elements whose text counts down, reload in a fresh context, and flag timers that restart from the same value. `infinite-scroll-footer`: detect containers that append content on scroll with a footer below them, and assert the footer can be brought into view or a "Show more" control replaces automatic loading. False positives: genuine deadlines served from the server; chat and log views where newest-at-bottom loading is expected.
- Severity: blocker
- Sources: LAWS-55, MIND-48, DISCO-05, LAWS-56, LAWS-45, COOPER-57, FORMS-51
- Notes: Blocker for invented urgency, scarcity or progress; minor for an unreachable footer or a missing stopping point. The forms source prefers pagination or "Show more" to infinite scroll for search results.

## Quick pass

- NAV-24 Make the first screen say what this is and where to start
- NAV-01 Mark the current location in every navigation level
- NAV-02 Name every page and dialog, and match the name to the link that led there
- NAV-07 Label the path with the words the user has in mind
- NAV-13 Show the main navigation; hide it only on small screens with many items
- NAV-15 Give every function a visible, labelled path
- NAV-25 Make the next step evident at every screen
- NAV-28 Keep Back, Escape and close safe
- NAV-29 Keep partly finished work through interruption
- NAV-31 End the flow at the moment of value, and surface any step that remains
- NAV-32 Act at once and offer undo; confirm only the rare irreversible action
- NAV-39 Show no popup before value, never stack them, and do not nag
- NAV-41 Give every empty area an explanation and a first action
- NAV-45 Put no login wall before value
- NAV-48 Preselect and sneak in nothing; make declining as easy and neutral as accepting

## Checks index

| id | what it measures | threshold | rules |
| --- | --- | --- | --- |
| `nav-current-marker` | Current-item marker in each navigation and its style difference from siblings | Exactly one `aria-current` or active item per level, differing on more than text colour | NAV-01 |
| `page-h1` | Presence, uniqueness and prominence of the page heading and specificity of the document title | One non-empty `h1` in `main`, largest heading there; title unique per route | NAV-02 |
| `link-destination-match` | Overlap between navigation link text and the destination heading and title | At least one shared content word | NAV-02 |
| `dialog-accessible-name` | Visible or programmatic title on each dialog | Every dialog named | NAV-02 |
| `nav-consistent-across-pages` | Order, membership and position of primary navigation across routes | No difference outside task flows | NAV-03 |
| `logo-links-home` | Header logo or site name wrapped in a link to the home route | Present with an accessible name | NAV-03 |
| `trunk-test-landmarks` | Six orientation items on deep pages | All present at URL depth three or more | NAV-04 |
| `breadcrumb-structure` | Breadcrumb presence, position, first and last item, single line on a phone | Present at depth three or more; last item unlinked; one line at 375 px | NAV-05 |
| `visited-link-style` | Stylesheet rule distinguishing visited links on content pages | `a:visited` colour differs from unvisited | NAV-06 |
| `vague-link-text` | Generic link and button names; same name to different destinations | None from the stop list; no ambiguous duplicates | NAV-07 |
| `nav-label-audit` | Duplicate, overlapping and catch-all labels among siblings | None flagged | NAV-09 |
| `click-depth` | Shortest click path from home to key pages | Three or fewer (Tidwell, medium) | NAV-10 |
| `sibling-links-on-detail` | Next and previous links on detail pages | Present where items form a set | NAV-10 |
| `options-per-level` | Item counts per navigation level, menu, select and header utilities | Ungrouped sets up to 7 to 9, selects up to 15 without search (reviewer threshold); utilities up to five (Krug, medium) | NAV-11 |
| `dead-controls` | Links and buttons with no destination, no handler or permanent disabled state | None | NAV-12 |
| `primary-nav-visible` | Visibility of top-level navigation by viewport | Visible at 1280 px and wider; at 375 px, four or fewer links visible or a toggle plus in-page links | NAV-13 |
| `menu-trigger-semantics` | Menu triggers as buttons with `aria-expanded`, toggled by click and Enter | All triggers | NAV-14 |
| `menu-depth` | Nested menu tiers, links per panel, headings, panel height, duplicates, inputs | One dropdown tier; panel within viewport; no duplicates or inputs | NAV-14 |
| `hover-menu-timing` | Open and close delay and render time of hover-opened menus | About 0.5 s delays; render under 0.1 s | NAV-14 |
| `icon-only-controls` | Buttons and links with only an icon and no visible text | None in navigation; others limited to universal icons; all have an accessible name | NAV-15 |
| `hover-revealed-controls` | Controls hidden until an ancestor is hovered, with no visible equivalent | None for primary actions | NAV-15 |
| `action-position-consistency` | Order, labels and position of recurring actions across dialogs and routes | No differences | NAV-16 |
| `landmark-roles` | Presence and position of banner, navigation, main and search landmarks | All present where applicable | NAV-16 |
| `link-button-semantics` | Anchors that mutate state or lack `href`; buttons that only navigate | None | NAV-17 |
| `tabs-structure` | Tab roles, single selection, selected-tab styling, single row | One selected; two style differences; one row per breakpoint | NAV-18 |
| `shortcut-hints` | Shortcut hints in menus and tooltips | Present for frequent commands | NAV-19 |
| `bulk-actions-present` | Row selection and a bulk action bar on lists with row actions | Present | NAV-19 |
| `search-form-structure` | Search form presence, name, submit control and absence of scope controls | Present on every page; named; no selects or radios | NAV-20 |
| `search-results-echo` | Query kept in the field, query and count in text, zero-result message with onward links | All present | NAV-21 |
| `filter-controls-audit` | Filter markup, applied-filter chips and clear-all control | Native inputs in a form; chips removable; clear-all present | NAV-22 |
| `filter-update-visible` | Scroll, focus, count change and result visibility after toggling a filter | No jump; count changes and is announced; results in view | NAV-22 |
| `long-list-tools` | Search, sort and filter indication on long lists | Present above 30 rows (reviewer threshold) | NAV-23 |
| `first-viewport-cta-count` | Heading, descriptive line and primary actions in the first viewport | One to five primary actions (reviewer threshold), distinct names | NAV-24 |
| `primary-action-count` | Visually primary actions per screen and state, grouped by destination | One per step | NAV-25 |
| `route-changes-on-key-path` | Route changes and page loads on a key path; values shown on one route and typed on another | Report count; no carried values | NAV-26 |
| `step-indicator` | Step list or "step N of M", truthfulness of M, forward button text, steps and fields per step | Present above two steps; M equals screens walked | NAV-27, NAV-34 |
| `back-restores-state` | URL, form values, scroll and overlays after Back or Escape | Prior state restored; overlays close | NAV-28, NAV-34 |
| `state-survives-reload` | Form and flow state after reload, session expiry, offline and return | Values persist; correct step restored | NAV-29, NAV-36 |
| `unsaved-changes-guard` | Prompt, `beforeunload` handler or autosave when leaving a dirty form | One of the three present | NAV-29 |
| `dialog-exit` | Named close control and Escape handling on each dialog | Both present | NAV-30 |
| `escape-hatch-link` | Link to root or parent on pages without global navigation | At least one | NAV-30 |
| `completion-confirmation` | Specific confirmation, onward link and pending-state prompt after final submit | All present | NAV-31 |
| `destructive-action-guard` | Specific confirmation or undo on destructive, sending and publishing actions | One of the two; dialog text names the object | NAV-32 |
| `action-scope-text` | Count or target name in bulk and destructive action labels or dialogs | Present | NAV-33 |
| `review-before-commit` | Review page with every entered value and an edit link per item | Present before the final POST of a multi-page flow | NAV-33 |
| `step-order-guard` | Direct navigation to later steps | Redirect or guard naming the missing step | NAV-35 |
| `url-reflects-state` | URL change on state-changing interactions and state restored from the URL | State restored in a fresh context | NAV-37 |
| `blocking-dialogs-on-key-path` | Modal dialogs, question prompts and unskippable required steps before a command takes effect or before first use | Report count; none for defaultable choices | NAV-38 |
| `radio-group-default` | Radio groups and option sets with no default or recommended item | A default where a sensible one exists | NAV-38 |
| `overlays-on-load` | Overlays, dialogs and large fixed elements appearing without user action after load or sign-in | None in ten seconds beyond required consent; fixed elements under about 30 percent of viewport (reviewer threshold) | NAV-39, NAV-42 |
| `dismissed-prompt-reappears` | Return of a dismissed prompt within one session | None | NAV-39 |
| `dialog-trigger-audit` | Trigger of each modal (user or system) and nesting | No system-triggered or nested modals | NAV-40 |
| `empty-state-content` | Text, create control and data-only controls in zero-item views | Explanatory text and an action present; data-only controls absent | NAV-41 |
| `tour-skip-control` | Skip control, step count and persistence of dismissal for first-run tours | Skip present; dismissal persists | NAV-42 |
| `steps-before-first-value` | Navigations and required inputs before the first result of the primary action | Report count; trend down | NAV-43 |
| `help-entry-point` | Help control on every page and search in documentation | Present | NAV-44 |
| `instruction-auto-dismiss` | Instructional toasts and tooltips that vanish on a timer or first interaction | None | NAV-44 |
| `login-wall-crawl` | Key pages that redirect to sign-in when signed out; state kept across sign-up | Core offer reachable before the wall; state kept | NAV-45 |
| `guest-path-text` | Guest or no-account option at the entry of a transaction flow | Present and comparable in prominence | NAV-46 |
| `viewport-link-inventory` | Routes and controls reachable at wide against narrow viewports | No loss at 375 px | NAV-47 |
| `prechecked-consent` | Checkboxes checked on load in purchase, sign-up and consent forms | None for paid extras, marketing or consent | NAV-48 |
| `accept-decline-prominence` | Size, font size and contrast of decline against accept controls | Decline present and comparable (reviewer judgment) | NAV-48 |
| `cancel-vs-signup-steps` | Clicks and screens to cancel against those to sign up | About equal | NAV-49 |
| `countdown-timer-reset` | Countdown timers that restart on reload | None | NAV-50 |
| `infinite-scroll-footer` | Reachability of the footer below auto-loading lists | Footer reachable or loading is manual | NAV-50 |

## Handed to other topics

- MIND-59 (unit task under about 10 seconds, determinate progress and cancel for long operations): feedback-errors.
- MIND-22, layout shift after load only (position stability is kept in NAV-03): feedback-errors.
- NORMAN-10 (metaphors and previews behave as they look): feedback-errors.
- FORMS-46 (branch with a question, conditional reveal): forms.
- FORMS-45, the per-page form mechanics (heading as the question, one primary action); the splitting decision is kept in NAV-34: forms.
- COPY-03 (do not patch a broken interaction with text): copy-content.
- RUI-37 (two-part shadows), RUI-49 (constrain stylistic properties to a system): visual.
- NORMAN-51 (resist feature creep) and NORMAN-24 (three levels of processing): visual, as hierarchy and clutter judgments; too general for a navigation rule.
- NNG-11, NNG-20, NNG-51, NNG-53, the contrast, accessible-name, keyboard-operation and focus-management parts of exits, icons, menus and tabs: accessibility.
- TIDWELL-24, focus trap and focus return in modals: accessibility.
- HALL-16 (review by task as a named user), HALL-18 (five parts of usability), HALL-34 (review in the real context of use), DISCO-21 (story map the flow), DISCO-26 (wider context before and after the flow), DISCO-28 and DISCO-29 as review procedure (an assumption per step), DISCO-15 (one small need per release), DISCO-50 (instrument the flow), DISCO-51 (measure the real end result): method.
- COOPER-59, accidental removal of toolbars and panels with a visible reset: not carried as a rule (rare in web UIs); its settings point is kept in NAV-38.
