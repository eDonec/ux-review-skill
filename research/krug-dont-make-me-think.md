# Krug: Don't Make Me Think, Revisited

## Resource

"Don't Make Me Think, Revisited: A Common Sense Approach to Web (and Mobile) Usability", Steve Krug, 3rd edition, New Riders, 2013 (copyright 2014). Thirteen chapters: guiding principles (1 to 5), navigation and the home page (6, 7), team debates and do-it-yourself usability testing (8, 9), mobile (10), goodwill (11), accessibility (12) and getting usability adopted (13).

Thesis: people do not read pages, they scan them, pick the first plausible option and muddle through without understanding how things work. A page therefore has to be self-evident, or at least self-explanatory, at a glance: every question a user has to stop and answer ("is that clickable?", "where am I?", "what do they mean by that?") costs attention and goodwill. The remedy is convention, visual hierarchy, fewer words, navigation that always says where you are, and cheap, frequent testing with real people in place of opinion.

## Sources read

Fetched:

- https://sensible.com/dont-make-me-think/ (the author's page; it now describes a 4th revision dated 2026, which I did not read; this file covers the 3rd edition as assigned).
- https://knowt.com/note/a09edd38-2186-4d16-b48e-d5eb05af5d35/Dont-Make-Me-Think-Revisited--Compreh (chapter-by-chapter study notes of the 3rd edition, including the mobile, goodwill and accessibility chapters).
- https://digitalcommunications.wp.st-andrews.ac.uk/2021/11/03/dont-make-me-think/ (a chapter summary, based on an earlier edition, with remarks on what has dated).
- A web search that returned the publisher and O'Reilly table-of-contents pages (titles only).

Failed: supersummary.com (HTTP 429) and sitepoint.com (HTTP 403).

From prior knowledge of the book: the detail inside each chapter (the trunk test list, the search box rules, the breadcrumb and tab rules, the tagline guidance, the goodwill lists, the mobile chapter's specifics, the accessibility checklist and the closing mini-rules). Where I was not sure a detail is Krug's and not a neighbour's (Nielsen, Redish), the rule's confidence says medium or low.

## Core ideas

- Self-evident beats self-explanatory beats explained. The measure of a page is how many question marks it puts over a user's head, and each one adds up.
- People scan, satisfice and muddle through. They do not read, do not weigh options and do not figure out how it works. Design for the glance, as for a billboard passed at speed.
- Conventions are assets. A convention users already know costs them nothing; an original design has to be clearly better to repay the learning. Clarity outranks consistency when the two conflict.
- The number of clicks matters less than the thought each click takes. Many mindless, confident choices beat one that needs deliberation.
- Words are noise until proven otherwise. Cut half, then half again; remove happy talk and instructions.
- Navigation is the site: it tells people what is here, where they are, how to use it and whether the makers know what they are doing. A user can land on any page from anywhere, so every page must pass the trunk test.
- The home page (or the first screen of an app) must say what this is, what it is for and where to start, and it is permanently under pressure from everyone who wants a piece of it.
- Each user arrives with a reservoir of goodwill. Every obstacle or act of disrespect drains it, considerate behaviour refills it, and it can hit empty at any moment.
- Mobile changes the trade-offs, not the principles. Small screens tempt designers to hide things; saving space never justifies losing usability.
- There is no average user and no right answer in the abstract. Questions of the form "do users like X?" are settled by watching a few people use this design, not by debate.

## Rules

### Self-evidence and naming

### KRUG-01 Make each screen self-evident at a glance
- Rule: A first-time viewer can say what the screen is and what its main actions do without reading body copy or experimenting. If self-evidence is impossible (a novel or complex task), the screen must be self-explanatory with a small amount of visible text.
- Why: Every moment of puzzling adds cognitive load and erodes confidence in the site (Krug's first law).
- Applies to: layout
- Check by eye: Look at the screen for about five seconds, look away, and state its purpose and primary action. Count the things that made you pause.
- Check by tool: none; a proxy is the presence of exactly one h1 and one visually dominant primary action.
- Severity when broken: major
- Source: ch. 1; confidence high.

### KRUG-02 Name things with the plain, expected word
- Rule: Labels for navigation, buttons and features use the word the audience already uses ("Jobs", "Search", "Sign in"), not cute, marketing-coined, internal or technical names.
- Why: A clever or house-specific name makes the user stop to translate it; the obvious word needs no thought.
- Applies to: copy
- Check by eye: Read every nav item and button out of context. Flag any that need the surrounding page, or company knowledge, to decode.
- Check by tool: Extract all link and button text; flag labels matching a list of branded or coined terms, internal codes, or labels that differ from the common term for the same destination (for example a search control not called "Search").
- Severity when broken: major
- Source: ch. 1 (the "Jobs" versus "Job-o-Rama" example); confidence high.

### KRUG-03 Make every choice mindless
- Rule: At each step the user can tell which option is theirs without deliberating. Options that overlap, that depend on knowing the organisation's structure, or that ask a question the user cannot readily answer fail.
- Why: Users tolerate many clicks when each is confident and unambiguous; one ambiguous choice costs more than several easy ones (Krug's second law).
- Applies to: flows
- Check by eye: For each menu, choice screen or form question, ask "could a newcomer pick wrongly, or hesitate?" Watch for sibling options with overlapping meanings.
- Check by tool: none; heuristically flag sibling nav labels sharing key words.
- Severity when broken: major
- Source: ch. 4; confidence high.

### KRUG-04 Judge a flow by thought per step, not step count
- Rule: Do not fail a flow only for having more steps, and do not pass one only for having few. Fail it where a step needs thought, or where the user loses the sense of being on the right track.
- Why: The "three clicks" rule measures the wrong thing; what matters is the scent of the goal and the ease of each choice.
- Applies to: flows
- Check by eye: Walk the flow; at each step, is the next action obvious and does the new page confirm you went the right way?
- Check by tool: none.
- Severity when broken: minor
- Source: ch. 4; confidence high.

### KRUG-05 Give guidance that is brief, timely and unavoidable
- Rule: Where a hard choice cannot be removed, the help sits exactly at the point of the decision, is a few words long, and is placed where it cannot be missed. Help that lives on another page, behind a "help" link far from the field, or in a paragraph above the form fails.
- Why: People do not go looking for help and do not read blocks of it; guidance works only when it meets them at the moment of need.
- Applies to: forms
- Check by eye: Find each difficult field or choice. Is there a short hint adjacent to it, visible without a click?
- Check by tool: For inputs, check for an associated description (aria-describedby or adjacent text) and measure its length; flag hints over roughly 25 words or hints only reachable by a link.
- Severity when broken: minor
- Source: ch. 4; confidence high (the word count is my threshold, not Krug's).

### Scanning and visual hierarchy

### KRUG-06 Let prominence follow importance
- Rule: The most important element on the screen is the most prominent (larger, bolder, distinct colour, nearer the top, or set off by space), and nothing unimportant outranks it.
- Why: Scanners use visual weight to decide what to look at; a hierarchy that misstates importance sends them to the wrong thing.
- Applies to: visual hierarchy
- Check by eye: Squint or blur the screenshot. Is what stands out the thing that matters most?
- Check by tool: Compute font size, weight and contrast of headings and calls to action; check heading sizes descend with level and that only one element carries the primary button style per view.
- Severity when broken: major
- Source: ch. 3; confidence high.

### KRUG-07 Group related things and nest parts under wholes
- Rule: Items that belong together look alike and sit together; an item that is part of another sits visibly inside or under it (a heading spans the content it covers).
- Why: Visual relationships are read before words; false grouping produces wrong inferences about what a control affects.
- Applies to: layout
- Check by eye: Does each heading clearly own its content? Do controls sit with the thing they act on? Is anything visually grouped that is logically unrelated?
- Check by tool: Check DOM nesting matches visual nesting (headings inside the section they title, form controls inside fieldsets or groups).
- Severity when broken: major
- Source: ch. 3; confidence high.

### KRUG-08 Divide the page into clearly defined areas
- Rule: A viewer can point at the regions of the page and name each one's job (navigation, main content, secondary tools, promotions) within a couple of seconds.
- Why: Users decide at once which areas to focus on and which to ignore; without clear regions they cannot make that cut.
- Applies to: layout
- Check by eye: Outline the regions on the screenshot. If boundaries are arguable or a region has no evident job, it fails.
- Check by tool: Check for landmark elements (header, nav, main, aside, footer) and that each visible region maps to one.
- Severity when broken: major
- Source: ch. 3; confidence high.

### KRUG-09 Make what is clickable obviously clickable
- Rule: Every interactive element is recognisable as such from its appearance alone (button shape, consistent link colour, underline, placement), without hovering. Nothing non-interactive uses the same treatment.
- Why: Hunting for what can be clicked is the canonical needless question, and on touch devices there is no hover to reveal it.
- Applies to: visual hierarchy
- Check by eye: Mark what you believe is clickable on a static screenshot; compare with what actually is. Mismatches either way fail.
- Check by tool: List elements with click handlers, links and buttons; flag those whose computed style matches surrounding static text, and static text styled in the link colour or underlined. Flag interactive divs or spans without a role.
- Severity when broken: major
- Source: ch. 3, ch. 10; confidence high.

### KRUG-10 Use one colour and one style for all text links
- Rule: Text links share a single treatment across the product, and that colour is not used for non-link text.
- Why: A consistent signal lets users learn "this colour means link" once.
- Applies to: colour
- Check by eye: Scan for coloured text; is all of it clickable, and do all text links look the same?
- Check by tool: Collect computed colour and text-decoration of all anchor elements in body content; flag more than one treatment, and non-anchor text sharing the link colour.
- Severity when broken: minor
- Source: ch. 3; confidence medium.

### KRUG-11 Keep visual noise down
- Rule: The page shows none of the three kinds of noise: shouting (many elements competing for attention), disorganisation (no underlying alignment or grid), and clutter (more on the page than the task needs).
- Why: Noise lowers the signal of what matters; when everything is emphasised nothing is, and users cannot tune out what they cannot separate.
- Applies to: visual hierarchy
- Check by eye: Count elements using emphasis devices (colour blocks, bold, badges, animation). Check alignment along common edges. Ask of each element whether the task would suffer without it.
- Check by tool: Count distinct font sizes, weights and accent colours in view; count animated elements; count distinct left edges of blocks.
- Severity when broken: major
- Source: ch. 3; confidence high.

### KRUG-12 Presume every element guilty until proven innocent
- Rule: Each element on a screen can be justified by a user need on that screen. Anything kept "because someone might want it" or because a team asked for it fails.
- Why: Each addition is a small real contribution to noise, while its benefit is usually assumed.
- Applies to: content
- Check by eye: For each block, state who needs it here and when. No answer, no element.
- Check by tool: none.
- Severity when broken: minor
- Source: ch. 3; confidence high.

### Conventions

### KRUG-13 Follow established conventions for placement and behaviour
- Rule: Standard elements sit where users expect and behave as expected: logo or site name at the top start corner, primary navigation across the top or down the start side, search as a box near the top, cart or account at the top end corner, standard icons for standard things (magnifier, play triangle, share).
- Why: Conventions are learned once across the whole web and then cost nothing; breaking one forces relearning.
- Applies to: layout
- Check by eye: Compare the layout with the usual pattern for this kind of product. Note each departure and ask what it buys.
- Check by tool: Check bounding boxes: logo in the top start region, nav within the header or a side rail, search input in the header.
- Severity when broken: major
- Source: ch. 3; confidence high.

### KRUG-14 Innovate only when the new idea is clearly better
- Rule: A departure from convention passes only if it is either so clear it needs no learning or valuable enough to be worth a small learning curve. Novelty for its own sake fails.
- Why: Designers are drawn to reinventing the wheel; users pay for it.
- Applies to: other
- Check by eye: For each unconventional control, can a newcomer use it correctly on the first try?
- Check by tool: none.
- Severity when broken: major
- Source: ch. 3; confidence high.

### KRUG-15 Prefer clarity over consistency
- Rule: When making something slightly inconsistent would make it markedly clearer, choose clarity. Do not fail a design for an inconsistency that helps comprehension, and do not defend an unclear element on grounds of consistency.
- Why: Consistency is a means to clarity, not an end.
- Applies to: other
- Check by eye: Where an element looks out of pattern, ask whether the exception makes it easier to understand.
- Check by tool: none.
- Severity when broken: minor
- Source: ch. 3; confidence high.

### Text and words

### KRUG-16 Format text so it can be scanned
- Rule: Body text is broken up with plenty of informative headings, short paragraphs, bulleted lists for anything list-like, and a few highlighted key terms. An unbroken wall of prose on a page meant for use fails.
- Why: People scan for the piece they need; formatting is what makes the pieces findable.
- Applies to: content
- Check by eye: Can you find a specific fact by reading only headings and bold terms? Any paragraph that runs long without a break is suspect.
- Check by tool: Measure words per paragraph (flag above about 80), headings per 300 words, runs of comma-separated items that should be a list, and the share of text in bold (flag above about 10 per cent).
- Severity when broken: major
- Source: ch. 3; confidence high for the rule, the numbers are my thresholds.

### KRUG-17 Keep each heading close to the text it introduces
- Rule: A heading has more space above it than below it, so it attaches to the section it heads and does not float midway between two sections.
- Why: Proximity tells the scanner which block a heading belongs to.
- Applies to: typography
- Check by eye: Look for headings floating equidistant between blocks.
- Check by tool: For each heading, compare the rendered gap to the previous block with the gap to the next block; fail when the gap below is equal or larger.
- Severity when broken: minor
- Source: ch. 3 and the closing mini-rules; confidence high.

### KRUG-18 Make heading levels visually distinct and correctly ordered
- Rule: Each heading level is clearly different from the next, a higher level is never less prominent than a lower one, and levels are not skipped.
- Why: The heading structure is the outline scanners navigate by, and screen-reader users navigate by it literally.
- Applies to: typography
- Check by eye: Can you tell section from subsection at a glance?
- Check by tool: Read h1 to h6 order from the DOM; flag skipped levels, multiple h1, and any lower level with computed size or weight greater than or equal to its parent level.
- Severity when broken: minor
- Source: ch. 3, ch. 12; confidence high.

### KRUG-19 Cut the words in half, then again
- Rule: Every sentence on a screen carries information the user needs there. Copy that can be removed without anyone missing it must be removed.
- Why: Fewer words lower noise, make the useful content prominent and shorten pages so more is visible without scrolling (Krug's third law).
- Applies to: copy
- Check by eye: Strike each sentence in turn and ask what is lost.
- Check by tool: Word count per screen and per block; flag intro paragraphs before the first action and blocks whose length is out of proportion to peers.
- Severity when broken: major
- Source: ch. 5; confidence high.

### KRUG-20 Remove happy talk
- Rule: No welcome text, self-congratulation or introductory filler ("Welcome to...", "We are passionate about...", "Here you will find..."). If reading it produces "blah blah blah" in your head, it fails.
- Why: It carries no information and trains users to skip the text near it.
- Applies to: copy
- Check by eye: Read the first paragraph of each page or section. Does it say anything a user could act on?
- Check by tool: Pattern-match openers such as "Welcome to", "We are proud", "Our mission", "In this section you will".
- Severity when broken: minor
- Source: ch. 5; confidence high.

### KRUG-21 Eliminate instructions; where one must stay, make it minimal
- Rule: A task that needs a paragraph of instructions should be redesigned so it does not. Any instruction that remains is a short phrase placed at the point of use.
- Why: Nobody reads instructions until they have already failed, and then only if the instructions are short.
- Applies to: copy
- Check by eye: Find blocks of instruction above forms or wizards. Could a clearer label, default or layout replace them?
- Check by tool: Flag text blocks over about 30 words inside or directly above a form.
- Severity when broken: minor
- Source: ch. 5; confidence high (the threshold is mine).

### KRUG-22 Do not use small, low-contrast text
- Rule: Body text is comfortably readable: neither small nor pale. Either one alone is tolerable at a push; both together fail, and the default should be large enough and dark enough for everyone.
- Why: Hard-to-read text taxes every user and excludes many; it is one of Krug's few absolute "never" items.
- Applies to: typography
- Check by eye: Any grey-on-white or tiny text carrying real information.
- Check by tool: Computed font size and contrast ratio for all text nodes; flag contrast below WCAG AA (4.5:1 normal text) and body text under about 14px equivalent. The thresholds are WCAG's and mine; Krug gives none.
- Severity when broken: major
- Source: closing mini-rules, ch. 12; confidence high.

### Navigation and orientation

### KRUG-23 Show persistent navigation on every page
- Rule: The same global navigation appears in the same place on every page, with the site identity, the primary sections, the utilities and a way to search. The sanctioned exception is a focused task (checkout, sign-up, a form) where a pared-down header with identity, a way home and essential help is enough.
- Why: Constant navigation tells users they are still in the same place and has to be learned only once.
- Applies to: navigation
- Check by eye: Visit several pages at different depths; is the navigation identical and in the same position?
- Check by tool: Crawl pages and diff the header and nav DOM and their bounding boxes; flag pages missing the nav outside known task flows.
- Severity when broken: major
- Source: ch. 6; confidence high.

### KRUG-24 Put the site identity at the top of every page and link it home
- Rule: The logo or site name appears at the top start corner of every page and clicking it goes to the home page or main dashboard.
- Why: The site ID frames everything below it as belonging to this site, and the logo-goes-home convention is universal.
- Applies to: navigation
- Check by eye: Is the logo present, in the expected corner, on every page?
- Check by tool: Check the header contains an anchor wrapping the logo whose href is the root or home route, with an accessible name.
- Severity when broken: major
- Source: ch. 6; confidence high.

### KRUG-25 Give every page a name, prominent and in the right place
- Rule: Each page shows its name as the most prominent heading, positioned so it frames the page's unique content (above the content area, not lost in the header or shown only in the browser tab).
- Why: Without a name, users cannot confirm where they landed.
- Applies to: navigation
- Check by eye: Can you say the page's name in one second? Is it the largest text in the content area?
- Check by tool: Check for exactly one h1 inside main, non-empty, and that it is the largest heading by computed size in that region.
- Severity when broken: major
- Source: ch. 6; confidence high.

### KRUG-26 Match the page name to what was clicked
- Rule: The name of the destination page matches, or very nearly matches, the words of the link or button that led to it.
- Why: A mismatch makes the user wonder whether they arrived at the wrong place and undermines trust in the labels.
- Applies to: navigation
- Check by eye: Click each nav item and compare its label with the heading you land on.
- Check by tool: For each nav link, follow the href and compare link text with the destination h1 and title (string similarity); flag low matches.
- Severity when broken: major
- Source: ch. 6; confidence high.

### KRUG-27 Mark the current location in the navigation
- Rule: The current section (and sub-section) is highlighted in every navigation level shown, strongly enough to be noticed at a glance; a subtle shade difference fails.
- Why: "You are here" is what turns a list of links into a map, and designers habitually make the cue too faint.
- Applies to: navigation
- Check by eye: On a deep page, find the highlighted item in each nav level without searching.
- Check by tool: Check exactly one item per nav level carries aria-current or an active class, and that its computed style differs from siblings by more than a small colour delta (weight, background or indicator).
- Severity when broken: major
- Source: ch. 6; confidence high.

### KRUG-28 Pass the trunk test on any page
- Rule: Shown any page cold, with no knowledge of how you got there, you can at once identify: the site, the page name, the main sections, the local options at this level, where you are in the scheme of things, and how to search.
- Why: Users arrive from search, links and bookmarks deep inside a site, like being dropped out of a car boot at an unknown spot.
- Applies to: navigation
- Check by eye: Take a deep page, look at it briefly at arm's length or blurred, and circle the six items. Each one missing or hard to find is a finding.
- Check by tool: Assert presence of: logo or site name in the header, h1, primary nav landmark, a secondary nav or tab list where the page has siblings, an aria-current marker or breadcrumb, and a search input or search trigger.
- Severity when broken: major
- Source: ch. 6 (the trunk test); confidence high.

### KRUG-29 Design the lower navigation levels as carefully as the top
- Rule: Second, third and deeper levels of navigation have a deliberate, consistent design; they are not improvised page by page or left to in-content links.
- Why: Users spend most of their time below the top two levels, which is where navigation usually breaks down.
- Applies to: navigation
- Check by eye: Go three or four levels deep. Is there still a clear, consistent way to see siblings and move up?
- Check by tool: Crawl to depth three or more and check each page has a local navigation element or breadcrumb.
- Severity when broken: major
- Source: ch. 6; confidence high.

### KRUG-30 Keep search a plain box with a button called Search
- Rule: Where the product has search, it is a text box with a button or magnifier icon, named "Search", with no instructions and no scope options in the default view. Fancy names ("Quick Find", "Keyword Search") and mandatory scope choices fail.
- Why: Some users head straight for search; the box-plus-Search pattern is recognised without reading, and options make people think before they have even tried.
- Applies to: navigation
- Check by eye: Find search within two seconds; check the label and whether anything must be chosen before typing.
- Check by tool: Check for an input of type search or role search with accessible name containing "Search" (or the locale's equivalent), present in the header on every page; flag select elements or radios inside the search form.
- Severity when broken: minor
- Source: ch. 6; confidence high.

### KRUG-31 Keep utilities few and visually secondary
- Rule: Utility links (sign in, account, help, cart, settings) are less prominent than the primary sections and limited to the four or five most used; the rest go in the footer or an account menu.
- Why: Utilities are important but are not the content hierarchy; too many dilute the ones that matter.
- Applies to: navigation
- Check by eye: Count the utility links in the header and compare their weight with the primary nav.
- Check by tool: Count header links outside the primary nav; flag more than five.
- Severity when broken: minor
- Source: ch. 6; confidence medium on the exact number.

### KRUG-32 Build breadcrumbs the conventional way
- Rule: If breadcrumbs are used they sit at the top of the page, separate levels with ">" (or an equivalent directional mark), and show the current page last, emphasised and not a link.
- Why: Breadcrumbs are self-explanatory only in their conventional form and position; elsewhere they read as stray text.
- Applies to: navigation
- Check by eye: Position, separator, and whether the last item is distinct.
- Check by tool: Find nav with a breadcrumb label; check it precedes the h1 in layout, the last item has aria-current="page" and is not an anchor.
- Severity when broken: minor
- Source: ch. 6; confidence high.

### KRUG-33 Make tabs look like tabs
- Rule: A tab set has one tab already selected on arrival, the selected tab is clearly a different colour or contrast from the others, and it is visually joined to the panel it controls.
- Why: The physical-folder metaphor only works if the active tab appears to sit in front; otherwise tabs read as a row of buttons with no state.
- Applies to: navigation
- Check by eye: Is it obvious which tab is active, and does it connect to the content below with no line between them?
- Check by tool: Check role="tablist" with exactly one aria-selected="true"; compare the selected tab's background with the panel's (should match) and with unselected tabs (should differ).
- Severity when broken: minor
- Source: ch. 6; confidence high.

### Home page and first screen

### KRUG-34 Say what the site is and what it is for, at a glance
- Rule: The home page (or a product's landing or first-run screen) lets a first-time visitor answer four questions without scrolling far or reading much: what is this, what can I do here, what do they have, and why should I be here and not somewhere else.
- Why: Everything that follows is interpreted through the first impression; a visitor who starts with the wrong idea of the site misreads the rest.
- Applies to: content
- Check by eye: Show the first viewport for a few seconds to someone unfamiliar (or simulate it) and ask the four questions.
- Check by tool: none; a proxy is the presence of an h1 or tagline near the logo and a primary call to action within the first viewport.
- Severity when broken: blocker
- Source: ch. 7; confidence high.

### KRUG-35 Put a real tagline beside the site identity
- Rule: Next to or under the logo sits a tagline that is clear and informative, names what the site does and how it differs, and is about six to eight words. A vague motto ("We bring good things to life" style) does not count.
- Why: The space next to the site ID is the one place users expect a description of the whole site.
- Applies to: copy
- Check by eye: Cover the logo: does the tagline alone tell you what the product does? Could a competitor use the same line unchanged?
- Check by tool: Find text adjacent to the logo on the home page; check its word count is roughly 4 to 12 and that it contains a concrete noun for the product category.
- Severity when broken: major
- Source: ch. 7; confidence high (six to eight words is Krug's guidance; the tool range is mine).

### KRUG-36 Use the prime space for a short welcome blurb, not a mission statement
- Rule: The most prominent area of the home page carries a terse description of the site, visible without scrolling. A corporate mission statement in that space fails.
- Why: Nobody reads mission statements, and assumed knowledge about what the site is is the most common home page failure.
- Applies to: copy
- Check by eye: Read the hero text. Is it a concrete description or an aspiration?
- Check by tool: Word count of the hero text block (flag over about 40 words); pattern-match "our mission", "we believe", "committed to".
- Severity when broken: major
- Source: ch. 7; confidence high.

### KRUG-37 Make the starting points obvious
- Rule: The home page makes plain where to begin for each main route: where to search, where to browse, and where to start the site's headline tasks. The entry points look like entry points and are labelled as such.
- Why: A visitor who understands the site but cannot see how to start is still stuck.
- Applies to: onboarding
- Check by eye: For the top two or three things people come to do, find the starting control in under five seconds each.
- Check by tool: Check primary calls to action are in the first viewport and have descriptive, distinct accessible names.
- Severity when broken: major
- Source: ch. 7; confidence high.

### KRUG-38 Do not let promotion crowd out the home page's job
- Rule: Promotions, announcements and each team's featured items do not push the identity, the description or the starting points out of view or out of prominence.
- Why: Every stakeholder wants a piece of the home page; overloading it destroys the shared resource for all of them (the tragedy of the commons, killing the golden goose).
- Applies to: layout
- Check by eye: Estimate the share of the first viewport given to promotion versus orientation and starting points.
- Check by tool: Count banners, carousels and promo blocks above the first primary action; flag auto-rotating carousels.
- Severity when broken: major
- Source: ch. 7; confidence high.

### Goodwill

### KRUG-39 Do not hide information users want
- Rule: Prices, fees, shipping or plan costs, limits and a way to reach support are easy to find before commitment. Burying them, or revealing them only at the last step, fails.
- Why: Hiding wanted information is read as bad faith and drains goodwill faster than almost anything.
- Applies to: content
- Check by eye: Try to find the price, the total cost and a contact route from the page where the decision is made.
- Check by tool: Check for links to pricing, contact or help in the header or footer; in a checkout or upgrade flow, check a total appears before the final confirm step.
- Severity when broken: major
- Source: ch. 11; confidence high.

### KRUG-40 Accept input in whatever reasonable format the user types
- Rule: Fields for phone numbers, card numbers, dates and similar accept spaces, dashes, parentheses and common variants and normalise them. Rejecting input over formatting the system could fix fails.
- Why: Punishing users for not doing it the system's way makes them do the computer's work.
- Applies to: forms
- Check by eye: Type a card number with spaces and a phone number with dashes and brackets.
- Check by tool: Automated entry of formatted variants; assert no validation error. Inspect pattern and maxlength attributes that would block spaces or separators.
- Severity when broken: major
- Source: ch. 11; confidence high.

### KRUG-41 Ask only for information the task needs
- Rule: Every field in a form is needed to complete what the user came to do. Fields collected for marketing or "in case" fail unless clearly optional and explained.
- Why: Users notice and resent being asked for more than the transaction requires, and many will abandon or enter junk.
- Applies to: forms
- Check by eye: For each field, ask what breaks if it is removed.
- Check by tool: Count required inputs per form; flag fields such as phone, date of birth, title or company in flows that do not use them.
- Severity when broken: major
- Source: ch. 11; confidence high.

### KRUG-42 No faux sincerity, no sizzle in the way
- Rule: Copy does not claim care it does not show ("your feedback is important to us" next to a dead end), and nothing decorative stands between the user and the task: splash screens, interstitials, large stock photos pushing content down, forced tours.
- Why: Users see through insincerity, and marketing in the path signals that the site does not understand they are in a hurry.
- Applies to: content
- Check by eye: Count the screens and scroll distance between arrival and the first useful thing. Read reassurance copy against what the page actually lets you do.
- Check by tool: Detect modals or overlays opened on load, and the vertical offset of the first interactive task element.
- Severity when broken: minor
- Source: ch. 11; confidence high.

### KRUG-43 Look competent
- Rule: The product looks finished and cared for: aligned, consistent, free of broken images, placeholder text, typos and stale content.
- Why: A sloppy or amateur look drains goodwill before any task starts, and visitors infer the quality of the service from the quality of the surface.
- Applies to: visual hierarchy
- Check by eye: Misalignments, inconsistent spacing, lorem ipsum, outdated dates, mixed icon styles.
- Check by tool: Broken image and link checks, placeholder-text patterns, spell check, console errors.
- Severity when broken: major
- Source: ch. 11; confidence high.

### KRUG-44 Make the top tasks obvious and save steps
- Rule: The few things most people come to do are the most visible and take the fewest, easiest steps; the product carries context forward (deep links straight to the item, remembered details, pre-filled values) so users do not redo work.
- Why: Knowing what people want and making it effortless is the main way goodwill is earned.
- Applies to: flows
- Check by eye: Name the top three tasks; check each is reachable from the first screen and count repeated inputs along the way.
- Check by tool: Check links in notifications and emails resolve directly to the item, not a generic landing page; check forms pre-fill known values.
- Severity when broken: major
- Source: ch. 11; confidence high.

### KRUG-45 Make recovery from errors easy and own what you cannot do
- Rule: When something goes wrong the user can fix it without losing work and is told plainly what happened. When the product cannot do what the user wants, it says so and apologises instead of leaving a silent dead end.
- Why: Easy recovery and candour refill goodwill that the error itself drained.
- Applies to: errors
- Check by eye: Trigger a validation error and a failure; check entered data survives, the message says what to do, and limits are stated honestly.
- Check by tool: Submit invalid forms and assert field values persist, an error is associated with the field (aria-invalid, aria-describedby), and focus moves to it.
- Severity when broken: major
- Source: ch. 11; confidence high for the principle, the ARIA specifics are mine.

### KRUG-46 Answer the questions people actually have
- Rule: Help and FAQ content answers real, frequent user questions candidly and is current. A list of marketing pitches phrased as questions fails.
- Why: Anticipating real questions shows the product is on the user's side.
- Applies to: content
- Check by eye: Read the FAQ: would a support agent recognise these questions?
- Check by tool: none.
- Severity when broken: minor
- Source: ch. 11; confidence high.

### Mobile

### KRUG-47 Never trade usability for screen space
- Rule: On a small screen, features may be reprioritised or moved a tap or two away, but nothing a user needs becomes hidden, unlabelled or undiscoverable to save space.
- Why: Mobile design is trade-offs under a tight constraint, and the common error is resolving them in favour of tidiness.
- Applies to: layout
- Check by eye: At a phone width, find each primary task and nav destination. Note anything reachable on desktop that cannot be found on mobile, and icons with no label.
- Check by tool: Render at about 375px wide; diff the set of reachable links and actions against desktop; flag icon-only buttons without visible text.
- Severity when broken: major
- Source: ch. 10; confidence high.

### KRUG-48 Offer the full feature set on mobile, prioritised, not amputated
- Rule: The mobile experience gives access to everything the full site does, with the most-needed things closest to hand. Removing content or functions on the assumption that mobile users are "on the go" fails.
- Why: People use phones for everything, often from the sofa; they expect to do the whole job.
- Applies to: flows
- Check by eye: Attempt a secondary but legitimate task (change a setting, read a long document) on a phone.
- Check by tool: Compare route and link inventories between viewports; flag content hidden with display:none at small widths that has no alternative path.
- Severity when broken: major
- Source: ch. 10; confidence high.

### KRUG-49 Keep affordances visible without hover
- Rule: Nothing depends on hover to be discovered or operated: no hover-only menus, tooltips carrying essential information, or controls that appear only on mouse-over. Flat styling still leaves buttons and links distinguishable from static content.
- Why: Touch screens have no cursor, so hover cues do not exist, and flat design removed many of the remaining visual cues.
- Applies to: visual hierarchy
- Check by eye: On a touch device or static screenshot, can every control be identified and used?
- Check by tool: Search CSS for :hover rules that change display, visibility or opacity of interactive content without a :focus or tap equivalent; flag title-only tooltips.
- Severity when broken: major
- Source: ch. 10; confidence high.

### KRUG-50 Allow zoom and keep deep links deep
- Rule: The page does not disable pinch zoom, and a link opened on a phone lands on the equivalent page, never redirected to a mobile home page. If a separate reduced mobile version exists, a route to the full version is offered.
- Why: Blocking zoom removes the user's own fix for small text; a redirect to the home page throws away the reason they tapped.
- Applies to: accessibility
- Check by eye: Pinch-zoom the page; open a deep URL on a phone and see where you land.
- Check by tool: Inspect the viewport meta tag for user-scalable=no or maximum-scale=1; request deep URLs with a mobile user agent and assert no redirect to the root.
- Severity when broken: major
- Source: ch. 10; confidence high for zoom and deep links, medium for the full-site link (largely moot with responsive design).

### KRUG-51 Do not assume a fast connection
- Rule: Pages stay usable on a slow mobile connection: page weight is restrained and content is not blocked behind large images or scripts.
- Why: Mobile users are often on poor connections, and slowness drains goodwill and changes behaviour.
- Applies to: feedback and state
- Check by eye: Load on a throttled connection; time to first usable content.
- Check by tool: Throttled performance run: total transfer size, time to interactive, largest contentful paint.
- Severity when broken: major
- Source: ch. 10; confidence medium.

### KRUG-52 Make the interface learnable and memorable, not only delightful
- Rule: A new user can work out the main functions on first use without a manual, and a returning user can repeat a task without relearning it. Hidden gestures and unlabelled novel controls fail unless they have a visible equivalent or a clear, re-findable cue.
- Why: Delight sells an app, but an interface that must be relearned each visit is abandoned.
- Applies to: onboarding
- Check by eye: List functions available only through an unsignalled gesture, long-press or unlabelled icon. Is there a way to rediscover them after a week away?
- Check by tool: none; partially, flag icon-only controls lacking visible labels.
- Severity when broken: major
- Source: ch. 10; confidence high.

### Accessibility

### KRUG-53 Fix the usability problems that confuse everyone first
- Rule: Treat any finding that confuses sighted mouse users as an accessibility finding too, and prioritise it: it will be worse for people using assistive technology.
- Why: Krug's first accessibility step; a confusing page read aloud linearly is far more confusing.
- Applies to: accessibility
- Check by eye: Re-read the major findings and ask how each plays through a screen reader or keyboard.
- Check by tool: none.
- Severity when broken: major
- Source: ch. 12; confidence high.

### KRUG-54 Cover the accessibility basics
- Rule: Every meaningful image has alt text (decorative ones an empty alt); headings are real heading elements in logical order; every form control has a programmatically associated label; a "skip to main content" link is first in the tab order; everything works by keyboard alone; text contrasts strongly with its background.
- Why: These few items remove most of the barriers assistive-technology users meet and cost little.
- Applies to: accessibility
- Check by eye: Tab through the page with no mouse; look for visible focus and for the skip link.
- Check by tool: Automated audit (axe or equivalent) for alt, label, heading order and contrast; scripted tab traversal asserting every interactive element is reachable and operable and that the first focusable element is a skip link.
- Severity when broken: major
- Source: ch. 12; confidence high.

### KRUG-55 Do not use placeholder text as the field label
- Rule: Each field has a visible label outside the input that stays visible while typing. A label shown only as placeholder text fails.
- Why: The label vanishes the moment typing starts, cannot be checked afterwards, is usually low contrast and can be mistaken for a filled-in value.
- Applies to: forms
- Check by eye: Click into each field: can you still see what it asks for?
- Check by tool: Flag inputs with a placeholder and no associated visible label element (or only aria-label).
- Severity when broken: major
- Source: closing mini-rules (Krug allows it only under strict conditions); confidence high.

### KRUG-56 Keep visited links distinguishable in content
- Rule: In content-heavy and reference pages, visited text links look different from unvisited ones.
- Why: The distinction tells users where they have already been and prevents circling.
- Applies to: navigation
- Check by eye: Visit a link, return, and compare.
- Check by tool: Check a:visited has a colour rule different from a:link in the stylesheet.
- Severity when broken: minor
- Source: closing mini-rules; confidence high that Krug says it (see Dated or contested for scope).

### How to run the review

### KRUG-57 Settle design disputes by observation, not opinion
- Rule: A review does not rule on questions of taste framed as "users like X" or "users hate X". It states the specific situation, what a user would have to work out, and recommends watching people use it when the answer is not clear.
- Why: There is no average user; whether a pattern works depends on this design, this context and this audience.
- Applies to: research and process
- Check by eye: For each contested finding, is the reasoning about this screen or a general preference?
- Check by tool: none.
- Severity when broken: minor
- Source: ch. 8; confidence high.

### KRUG-58 Test early, little and often
- Rule: Recommend, and where possible run, small rounds of observation: about three participants, one morning a month, thinking aloud on real key tasks, starting before the design is finished. Recruiting loosely is acceptable.
- Why: One test early beats many late, three users surface the most serious problems, and small rounds get repeated.
- Applies to: research and process
- Check by eye: Has anyone outside the team been watched using this flow?
- Check by tool: none.
- Severity when broken: major
- Source: ch. 9; confidence high.

### KRUG-59 Report the few most serious problems and the smallest fix for each
- Rule: A review ranks its findings, leads with the worst handful, and proposes the least change that removes each problem. It resists listing everything and resists proposing redesigns or added features where a tweak or a removal works.
- Why: Teams have limited capacity; fixing the most serious problems first matters more than a complete list, and the instinct to add something usually makes things worse.
- Applies to: research and process
- Check by eye: Does the review's first screenful name the top problems, each with a minimal fix?
- Check by tool: none.
- Severity when broken: minor
- Source: ch. 9; confidence high.

### KRUG-60 Do not use design against the user
- Rule: No pattern works by tricking or pressuring: pre-ticked extras, disguised adverts, hard-to-find cancellation, confirm-shaming, misleading button emphasis.
- Why: Usability exists to serve users; manipulation spends goodwill the product will need later.
- Applies to: flows
- Check by eye: In sign-up, upgrade and cancel flows, is the option that favours the user as visible and as easy as the one that favours the business?
- Check by tool: Flag checkboxes checked by default for opt-ins or add-ons; compare the prominence of accept and decline controls.
- Severity when broken: blocker
- Source: ch. 13 (brief closing remarks on not using these skills to deceive); confidence medium on how far Krug goes.

## Review questions

1. In five seconds, what is this screen for and what is the main thing to do on it?
2. What would make a first-time user pause here? How many such pauses are there?
3. Which words would an outsider not understand, or have to translate?
4. Can I tell what is clickable without touching the mouse?
5. Does the most prominent thing deserve to be the most prominent?
6. Could half of this text go without anyone noticing? Which half?
7. Is there any instruction here that a better label, default or layout would make unnecessary?
8. Dropped on this page from a search result, do I know the site, the page, the sections, my options here, where I am and how to search?
9. Does this page's name match the thing I clicked to get here?
10. Is the current location highlighted strongly enough to notice without looking for it?
11. At each step of this flow, is the choice mindless? Where would someone hesitate between two options?
12. Does the first screen say what this is, what I can do, and why here and not elsewhere? Where do I start?
13. What does this design depart from convention on, and is each departure clearly better?
14. Is anything I am likely to want (price, limits, contact, total) hidden or delayed?
15. Does any field reject input the system could have understood, or ask for something the task does not need?
16. What stands between arriving and doing: splash, tour, banner, promotion?
17. On a phone, is anything missing, hidden behind an unlabelled icon or dependent on hover?
18. Will I remember how to do this next week without relearning it?
19. Does it work with the keyboard alone, with zoom, and with a screen reader's heading list?
20. Which of these findings are opinion, and which could be confirmed by watching three people?

## Anti-patterns

- Question marks: anything that makes a user stop and ask what it is or whether it can be clicked.
- Cute or clever naming: coined labels where the plain word exists.
- Happy talk: welcome and self-praise copy that says nothing.
- Wall of instructions: a paragraph nobody reads above a form that should not need it.
- Shouting: everything on the page emphasised at once.
- Mystery clickability: links and buttons that look like text, text that looks like links.
- Floating heading: a heading equidistant between two blocks.
- Reinventing the wheel: a novel control where a convention exists.
- Consistency worship: keeping something unclear because it matches.
- The three-click rule: counting steps in place of measuring thought.
- Lost in the lower levels: careful top navigation and improvised deeper levels.
- Faint "you are here": a current-location cue too subtle to see.
- Name mismatch: a page whose heading differs from the link that led to it.
- Tabs that are not tabs: no selected state, or a selected tab detached from its panel.
- Fancy search: renamed, with options or instructions.
- Mission statement as welcome: aspiration in the space meant for description.
- Motto as tagline: a slogan that says nothing about what the site does.
- Home page land grab: promotions crowding out identity and starting points.
- Hidden costs and hidden phone number: wanted information buried.
- Format police: rejecting spaces or dashes in numbers.
- Nosy forms: asking for data the task does not need.
- Faux sincerity: "your call is important to us" copy.
- Sizzle in the way: splash screens, tours and hero imagery before the task.
- Hover-dependent UI: affordances or content available only on mouse-over.
- Mobile amputation: features removed, not reprioritised, on small screens.
- Zoom lock and deep-link bounce: disabling pinch zoom; redirecting deep links to a mobile home page.
- Placeholder-as-label: the label disappears when typing begins.
- Small pale type: low-contrast, undersized body text.
- Religious debate: arguing what "users like" with no observation.
- Big-bang testing: one large test at the end in place of small rounds throughout.
- Dark patterns: design that tricks or pressures.

## Dated or contested

- "Print the page and hold it at arm's length" for the trunk test: the method is dated; do it on a blurred or briefly shown screenshot of a deep page. The six items still hold, with one adjustment: many web apps have no global search, so treat search as required only where the product has content worth searching.
- Tabs as primary site navigation (the Amazon example): rare today. Apply the tab rules to in-page tab sets and segmented controls.
- Breadcrumb specifics (">" separator, bold last item): the separator may be a chevron or slash; the durable part is position at the top, current page last and not a link.
- Visited link colour: still good for content, documentation and search results; not expected in app chrome, navigation or buttons, and browsers restrict :visited styling. Scope the rule to content links.
- Printer-friendly pages as a goodwill builder: replace with a sensible print stylesheet and, where relevant, export or share.
- Link to the "full site" from a mobile version, and separate m-dot sites: superseded by responsive design; keep the underlying rule (do not withhold functions on mobile, keep deep links deep).
- "Learn more" video and welcome blurb conventions for home pages reflect 2013 marketing pages; the four questions remain, the specific devices are optional.
- Logo top-left and cart top-right assume left-to-right locales; mirror for right-to-left.
- Cut the words in half, then half again: a rhetorical device, not a measure. Microcopy that prevents errors, legal text and content the user came to read are exempt; do not cut to the point of ambiguity. Other sources (Redish, Nielsen Norman Group on inverted-pyramid writing) agree on direction but warn against losing meaning.
- Three testers per round: Krug's pragmatic number for qualitative, find-the-worst-problems rounds. It is not enough for quantitative claims, and Nielsen's "five users" and later critiques (Spool, Faulkner) argue for more when coverage matters. Treat three as a floor for regular rounds.
- Loose recruiting ("grade on a curve"): fine for general consumer sites; for specialist tools (developer consoles, clinical or financial software) domain users are needed.
- Krug's accessibility chapter is a short starter list and predates WCAG 2.1 and 2.2 (target size, reflow, focus appearance, dragging alternatives). Use current WCAG as the standard and Krug only for prioritisation.
- Clarity over number of clicks is sometimes over-read: extra steps still cost time on slow connections and in frequent expert tasks. For repeated workflows, step count and shortcuts matter as well.
- Krug's stance against flat design's loss of affordance is partly settled: current design systems restore cues with contrast, shape and elevation. Judge by whether controls are distinguishable, not by style.
- The book says almost nothing on empty states, loading and progress feedback, data-heavy dashboards, design systems, dark mode or AI features; other resources must cover those. A 4th revision (2026, per the author's site) exists and may update the mobile and examples material; it was not read for this file.
