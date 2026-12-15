# Layout, visual hierarchy, colour and typography rules

This file covers how a screen is arranged and styled: what stands out, what is grouped with what, how space, type, colour, depth and imagery are used, and how the layout behaves at other widths and with real content. The mental model is that people take in structure before they read: prominence tells them where to look, proximity and similarity tell them what belongs together, and appearance tells them what can be acted on. A reviewer checks that each of those signals says something true.

Thresholds marked "(reviewer threshold)" are working values for review, not figures from the cited authors.

## Hierarchy and emphasis

### VIS-01 Make the most important element the most prominent
- Rule: On every screen the element that matters most for the user's goal is the most prominent by size, weight, contrast, position or surrounding space, and a reviewer can name primary, secondary and tertiary content from styling alone. Fail when most text shares one size, weight and colour, or when a minor element outranks the main one.
- Why: People scan by visual weight and take the first plausible candidate, so a flat or inverted hierarchy sends them to the wrong thing or makes them read everything.
- By eye: Squint or blur the screenshot, then repeat in greyscale. Note what stands out first, second and third and compare with the order of importance. After five seconds, can you state what the screen is for and what its main action is? Is the next step low contrast, below the fold, in a corner or lost among look-alikes?
- By tool: `text-style-distribution`: collect computed font-size, font-weight and colour for every visible text node and group by combination; fail when one combination covers more than 80% of text characters or when there are more than 10 combinations in one view (reviewer threshold). False positives: long-form article pages, where body text rightly dominates; code and data tables.
- Severity: major
- Sources: COOPER-51, MIND-11, KRUG-06, TIDWELL-30, RUI-01, ROCKET-44, TIDWELL-03, MIND-05, KRUG-01, RUI-51

### VIS-02 One primary action per view
- Rule: Each view, dialog or form has exactly one visually dominant action, the one that completes or advances the task; secondary actions are outlined or lower in contrast and tertiary actions look like links. It sits at the end of the visual flow and in the same place on every screen.
- Why: Emphasis works only by contrast, and a hurried user presses the loudest button, which must be the safe intended step.
- By eye: Squint: does exactly one button stand out? Look for two filled buttons side by side, Cancel as loud as Save, a destructive action styled as the default, and a primary button that scrolls out of reach on a long page with no sticky alternative.
- By tool: `primary-action-count`: within each scope (dialog, form, toolbar, else the main landmark) count visible buttons and button-like links whose background is a solid saturated fill matching the product's primary button style; pass when the count is exactly 1, flag 0 on a task screen and any count above 1. False positives: repeated per-row or per-card actions in a list, pricing tables with one call to action per plan, segmented controls.
- Severity: major
- Sources: RUI-11, LAWS-09, TIDWELL-48, MIND-21, KRUG-06, TIDWELL-03

### VIS-03 Ration emphasis so the target pops out
- Rule: The thing a user must find among many (current item, selected row, error, primary action) differs from its neighbours in one strong feature, and no more than about three elements in a view use the strongest emphasis treatment (reviewer threshold). When something is overlooked, the fix is to quieten its competitors or raise its prominence, not to add a tooltip, arrow or instruction pointing at it.
- Why: A target that differs in one simple feature is found at once; when many things are emphasised the search becomes a label-by-label scan.
- By eye: Count accent fills, badges, bold runs, highlights and moving elements. Check whether the active navigation item is clearly different from inactive ones. Look for helper text or coach marks whose only job is to point at a control.
- By tool: `emphasis-count`: per viewport count elements with the accent colour as background, badge or "new" markers, and running animations; flag more than 3 (reviewer threshold). `current-item-distinct`: for elements with `aria-current`, `aria-selected=true` or an active class, compare background, font-weight, border and colour with siblings; fail when none differs, or when the only difference is a text contrast gap under 1.5 between active and inactive items (reviewer threshold). False positives: dashboards of status tiles, where several accents are data.
- Severity: major
- Sources: LAWS-26, MIND-21, KRUG-11, RUI-06, ROCKET-45

### VIS-04 Put the purpose and main action in the first screenful, and show that more follows
- Rule: The page's identity, key content and primary call to action are in the first viewport at desktop and phone sizes and are not pushed out by promotions, announcements or stacked banners. Where content continues (below the fold, in a horizontal scroller, in truncated text), a cue shows it: a partly visible item, a count, arrows or a "show more" control.
- Why: NNG measured about 57% of viewing time above the fold and 74% within the first two screenfuls, and people scroll only when what they see promises more.
- By eye: Look at the first viewport only. Do you know what this is and what to do? Estimate the share taken by promotion against orientation and starting points. Look for a hero that exactly fills the viewport with a hard edge, and carousels showing whole cards with no peek, arrows or dots.
- By tool: `cta-above-fold`: at 1440x900 and 375x667, the primary action's bounding box lies fully within the first viewport. `false-floor`: fail when a section's bottom edge falls within 8 px of the viewport height and no content is cut by the fold (reviewer threshold). `scroller-cue`: for elements with `overflow-x: auto|scroll` and `scrollWidth > clientWidth`, pass when a child is partly clipped or visible previous/next controls exist. `promo-above-cta`: count banners, carousels and promotional blocks that precede the primary action in the first viewport; flag more than 1 and any auto-rotating carousel (reviewer threshold). False positives: application screens with no single call to action; deliberate full-screen media pages with a scroll indicator.
- Severity: major
- Sources: NNG-34, LAWS-46, KRUG-38, ROCKET-43

### VIS-05 Do not make important content look or sit like an advert
- Rule: Essential content and actions are not styled as promotions (boxed coloured panel, banner strip, animation, text inside an image), are not mixed with promotions in one section, and do not exist only in a right-hand column.
- Why: People skip anything that resembles an ad by treatment, placement or proximity; NNG reports a right rail drawing 0.8% of fixations in one study despite relevant content.
- By eye: Would this block pass for an ad at a glance? Is a critical notice in a colourful full-width strip? Is the key action only in a right-hand box or between upsell cards?
- By tool: `key-action-in-aside`: for each key action or link, find all instances; flag when the only instance sits inside an `aside` or in the right 30% of a layout wider than 1024 px. False positives: application inspectors and property panels on the right, which are tools and not rails.
- Severity: major
- Sources: NNG-35, LAWS-29

### VIS-06 Keep destructive controls apart from routine ones, and quiet
- Rule: A drastic or hard-to-reverse control is separated from frequent controls by distance or a divider, differs from them in appearance and position, is last in a menu, and is never the default or autofocused button. Outside a confirmation step it is styled as secondary or tertiary; the solid red treatment is kept for the confirmation where deleting is the primary action.
- Why: A habitual click lands on whatever occupies the usual spot, and look-alike neighbours get pressed by mistake; a loud red button on every row also draws the eye to the wrong thing.
- By eye: Delete beside Edit or Save, the same size and shape; destructive items in the middle of a routine menu; red filled buttons repeated down a list; Save and Cancel swapping sides between dialogs.
- By tool: `destructive-adjacent`: identify destructive controls by label (delete, remove, reset, discard, unpublish and translations) or danger class; fail when one is within 16 px of a primary or frequent control with no separator, shares its computed style, carries primary styling, is the form's default submit or has `autofocus` (reviewer threshold for the distance). `destructive-solid-outside-confirm`: flag solid red-filled buttons outside dialogs and confirmation views. False positives: a confirmation dialog, where the destructive button is rightly primary; label matching on words such as "Remove filter".
- Severity: major
- Sources: COOPER-43, MIND-51, NORMAN-35, NORMAN-41, RUI-12, LAWS-06, NNG-14

### VIS-07 Build hierarchy with weight and colour before size
- Rule: Rank is expressed first through font weight and text colour (a dark primary, a grey secondary, a lighter tertiary; a normal and a heavy weight), with size as a third lever, so that secondary text never has to shrink below legibility. A kept label is quieter than its value, except on specification-style pages where users scan for the label.
- Why: Size-only hierarchy makes headings too big and supporting text too small, and bold labels beside plain values point attention at the wrong half of the pair.
- By eye: Huge regular-weight headings; captions at 10 or 11 px; no grey anywhere; bold labels beside regular values on stat tiles and dashboards.
- By tool: `size-only-hierarchy`: flag views where font-size takes 5 or more values while font-weight and text colour each take one (reviewer threshold). `label-outranks-value`: for `dt`/`dd` pairs and stat tiles, flag when the label is heavier, larger and higher in contrast than the value. False positives: specification tables and settings lists where the label is the scan target.
- Severity: major
- Sources: RUI-02, RUI-03, RUI-08

### VIS-08 Make heading levels distinct, ordered, and sized for their role
- Rule: Each heading level is visibly different from the next and from body text, and a lower level is never more prominent than the level above it in the same section. On content pages prominence descends with level; on application screens a title that merely labels a region may be small and quiet, or visually hidden while kept in the accessibility tree, so long as the order is not inverted.
- Why: The heading structure is the outline scanners navigate by, yet a title styled by its tag and not its role steals attention from the content it labels.
- By eye: Can you tell section from subsection at a glance? Is an oversized page title such as "Manage account" louder than the content that should be the focus?
- By tool: `heading-style-order`: read h1 to h6 with computed size and weight; fail when two levels in use share an identical style, or when a lower level is larger or heavier than a higher level inside the same section; report skipped levels and multiple h1 for the accessibility topic. False positives: visually hidden headings, and headings inside cards that restart the scale by design.
- Severity: minor
- Sources: KRUG-18, MIND-11, RUI-09
- Notes: KRUG-18 asks that a higher level is always more prominent; RUI-09 asks that headings be styled for visual role and not level. Default to descending prominence; the quiet-title alternative applies on app screens where content, not the title, is the focus.

## Grouping and structure

### VIS-09 Let spacing encode what belongs together
- Rule: Related items sit closer to each other than to unrelated items: the gap between groups is clearly larger than the gap within a group, every label is nearer its own control than any other, and every heading has more space above it than below it.
- Why: Proximity grouping is automatic, so equal spacing hides structure and a wrong gap asserts a relationship that does not exist.
- By eye: Squint: the groups that emerge should match the logical groups. Look for labels floating midway between two fields and headings equidistant from the blocks above and below.
- By tool: `proximity-ratio`: for sibling groups, between-group gap divided by within-group gap is at least 1.5 (reviewer threshold). `label-nearest-own-field`: distance from each label to its own control is smaller than to the previous or next control. `heading-gap-above-below`: rendered gap above each heading is larger than the gap below; fail when the gap below is equal or larger. False positives: the first heading in a container, which has no block above; side-by-side label layouts measured on the wrong axis.
- Severity: major
- Sources: MIND-06, RUI-18, LAWS-21, TIDWELL-31, KRUG-17, KRUG-07

### VIS-10 Same function, same look; different function, different look
- Rule: Elements that do the same job share colour, shape, size and position across the product, and elements that do different jobs differ visibly; adjacent controls with different effects are not identical except for a small label. Corner radius, typeface and component styling follow one scheme.
- Why: Like-looking things are assumed to share meaning, so one style for two functions causes wrong presses and several styles for one function look unintended.
- By eye: Lay several screens side by side. Three button styles for the same rank of action; a status badge shaped like a button; a tag that looks like a filter chip; sharp-cornered cards with pill buttons; near-identical icon buttons in a row.
- By tool: `style-variants-per-role`: cluster buttons, links and inputs by computed style (background, border, radius, font, padding) across routes; report the number of variants per role and flag clusters that mix roles. `radius-count`: collect distinct border-radius values on buttons, inputs and cards; flag more than 4 values or a mix of 0 and large radii (reviewer threshold). False positives: intentional size variants; circular avatars and pills for tags.
- Severity: major
- Sources: MIND-07, LAWS-23, NNG-14, NORMAN-41, RUI-48, TIDWELL-32

### VIS-11 Enclose only what belongs together
- Rule: A border, card or filled background surrounds one group and nothing unrelated; an action sits inside the container holding what it acts on; no alignment, shared background or simultaneous motion links unrelated elements. Where distance alone leaves a relation unclear (steps of a sequence, a filter and its list, a menu and its trigger), an explicit line, frame or shared colour ties them.
- Why: A shared bounded region is read as a group and overrides proximity and similarity, so a stray enclosure or a button outside its box misstates what a control affects.
- By eye: A card holding unrelated controls; a Save button outside the panel whose fields it saves; cards inside cards inside panels; a stepper with no connecting line; a dropdown opening detached from its trigger.
- By tool: `nested-container-depth`: count nesting of elements with a visible border or a background differing from the parent; flag more than 2 levels (reviewer threshold). `action-outside-container`: flag submit or action buttons whose nearest bordered or filled ancestor does not contain the fields of their form. False positives: sticky footers and page-level action bars placed outside the form by design.
- Severity: minor
- Sources: LAWS-22, MIND-08, KRUG-07, LAWS-24

### VIS-12 Divide the screen into clearly defined, nameable regions
- Rule: A viewer can outline the regions of the screen and name each one's job within a couple of seconds, and a feature-rich screen is organised into titled groups. Fail on an undifferentiated wall of controls, and equally on a "simplified" screen that removes needed functions with no path to them.
- Why: People decide at once which areas to attend to and which to ignore; complexity is acceptable when it is structured, confusion is not.
- By eye: Draw the regions on the screenshot. Are any boundaries arguable? Can you name each group of controls and its purpose?
- By tool: `landmarks-present`: `header`, `nav`, `main` and, where relevant, `aside` and `footer` exist and each visible top-level region maps to one. `ungrouped-controls`: flag regions with more than 7 interactive elements and no heading, `fieldset` with `legend`, or named `role=group` (reviewer threshold). False positives: canvases and data grids, which are one region with many controls by nature.
- Severity: major
- Sources: KRUG-08, NORMAN-50, KRUG-07

### VIS-13 Put controls on or next to what they affect, in matching order
- Rule: A control is placed on the object it changes, directly beside it, or in an arrangement mirroring the objects; labels and hints sit at the control and not in a distant legend. Actions with the same scope form one group beside their object, with roughly two to five visible buttons and the rest under a "more" menu (reviewer threshold), and item, page and application actions are not mixed. Order follows convention: more is up or right, earlier before later, list order matches canvas order.
- Why: Spatial correspondence makes the effect of a control predictable without labels or memory, and shortens pointer travel.
- By eye: For each control, point at what it changes. Note controls in a distant panel, a global toolbar acting on an unclear selection, a settings form whose effect shows on another page, a legend the eye must travel to, and long diagonal pointer trips between the work and its tools.
- By tool: `dom-visual-order-match`: compare DOM order, visual order (top to bottom, start to end) and tab order of interactive elements; flag mismatches. `action-group-size`: count visible buttons per toolbar or button group; flag more than 5 (reviewer threshold). False positives: CSS grid layouts that reorder decorative elements; editor toolbars, which are dense by design.
- Severity: major
- Sources: NORMAN-11, NORMAN-12, NNG-10, NORMAN-05, MIND-52, TIDWELL-47
- Notes: MIND-52's screen-edge benefit applies to full-screen and operating-system chrome more than to a page inside a browser window.

## Layout and density

### VIS-14 Follow web conventions for placement
- Rule: Standard elements sit where people expect: logo or home link at the top start corner, primary navigation across the header or down the start side, search near the top, account and cart at the top end corner, standard icons for standard meanings. Each departure must buy something.
- Why: Conventions are learned once across the web and then cost nothing; breaking one adds load without benefit.
- By eye: Can you place the layout as a familiar pattern for this kind of product? List each departure and ask what it gains.
- By tool: `convention-placement`: logo or home link bounding box in the top start quadrant of the header; a `nav` landmark inside the header or along the start edge; when search exists, a visible search input or search button in the header. False positives: focused flows (checkout, sign-in, editors) that drop global navigation on purpose.
- Severity: major
- Sources: KRUG-13, NNG-15

### VIS-15 Keep one visual framework, and keep things where users left them
- Rule: Every page shares the same placement of navigation, title and primary action and the same grid, type scale, colours and component styles, so only content changes between pages. Persistent controls and menu items do not move with state, recency, personalisation or content length.
- Why: People find things by remembered location more than by reading, and a stable frame lets them attend to content.
- By eye: Flip quickly between five screens and between two states of one screen (empty and full, before and after an action). Does the header, title or primary action jump? Do menus reshuffle?
- By tool: `persistent-position-stable`: record bounding boxes of header, navigation, page title and primary action across routes and states at one viewport width; flag shifts over 4 px (reviewer threshold). `layout-shift`: cumulative layout shift after load is under 0.1 (Core Web Vitals threshold). False positives: routes that are intentionally a different template (marketing against application).
- Severity: major
- Sources: TIDWELL-32, TIDWELL-08, NNG-14

### VIS-16 Give the main content the largest share of the screen
- Rule: Each screen has one dominant job (overview, focus on one thing, making something, or completing a task) and the region serving it is the largest and most central, with tools and secondary panels at the edges and subordinate. In an editor the canvas is the largest region and the palette never covers it.
- Why: The eye goes to the dominant region, which should be the thing the user came for.
- By eye: State the screen's job in five words. What proportion of a laptop viewport is the actual document, list or canvas? Do side panels, banners or chrome take more room than the work?
- By tool: `main-area-share`: area of the `main` landmark (or the canvas) divided by viewport area at 1280 and 1440 wide; flag under 50% (reviewer threshold). False positives: screens with a deliberate two-pane split, where list plus detail together are the main region.
- Severity: major
- Sources: TIDWELL-33, TIDWELL-12, COOPER-07, TIDWELL-16

### VIS-17 Give prominence by frequency of use
- Rule: What is used many times a session is visible and one action away; occasional functions are one level down behind a control whose label says what is inside; rare ones are deeper. Disclosure is at most two levels deep. Fail a screen that gives daily and yearly functions equal prominence, buries a daily one, or is tuned only for first-time users or only for experts.
- Why: Effort should match frequency, and NNG finds users get lost past two levels of disclosure.
- By eye: Name the three most frequent actions and check they are the three most prominent controls. Look for rare settings in prime space, frequent tools inside menus, vague "More" labels, and expanders inside expanders.
- By tool: `disclosure-depth`: measure nesting of `details`, `aria-expanded` controls, submenus and dialogs opened from dialogs; flag depth over 2. False positives: tree views and nested navigation, where depth is the content.
- Severity: major
- Sources: COOPER-11, NNG-38, COOPER-09

### VIS-18 Match density to the kind of use, and give elements room
- Rule: Decide whether the surface is used for long stretches, summoned briefly or read once, and judge its density against that. Long-session tools are restrained and dense with the work maximised and frequent tools always visible; brief ones show a single view with few, large, labelled controls and no inner navigation. Outside deliberately dense views such as data tables, elements have visibly more room than the minimum needed to avoid touching.
- Why: A sparse loud layout wastes a daily user's time, a cockpit overwhelms an occasional one, and cramped layouts read as unfinished.
- By eye: An editor with huge buttons and one function per screen; a quick picker crowded with toolbars, tabs and fine print; text touching card edges; fields stacked with hairline gaps; sections with no separation.
- By tool: `min-padding`: flag containers holding body text with padding under 12 px and sibling blocks with a gap of 4 px or less (reviewer threshold). False positives: data tables, code editors, compact menus and toolbars, where density is the point.
- Severity: major
- Sources: COOPER-06, COOPER-07, COOPER-08, RUI-13

### VIS-19 Do not make users manage the layout
- Rule: The default layout shows what the task needs together, without resizing, scrolling two nested areas, or opening and closing panels; panels sit beside the object being edited and do not cover it.
- Why: Arranging the workspace is effort that produces nothing, and information needed together should be visible together.
- By eye: Nested scrollbars; a drawer that must be closed to see the result of a change made in it; primary content cut off at common viewport sizes.
- By tool: `nested-scroll`: detect scroll containers on the same axis nested inside another scrollable ancestor; flag any on the key path. `panel-overlaps-target`: when a panel or drawer is open, flag intersection between it and the element it edits. False positives: code blocks, chat panes and tables with intentional inner scroll.
- Severity: major
- Sources: COOPER-25

### VIS-20 Remove what carries no information
- Rule: Every element carries information, shows structure or signals behaviour and can be tied to a user goal on that screen; decoration, repetition and competing emphasis that would not be missed are removed. The screen is not stripped so bare that it fails to say what the product is or how to act.
- Why: Each extra element competes with the relevant ones; the aim is signal over noise, not emptiness.
- By eye: For each block ask what a user would lose if it were gone and which goal it serves. Count rules, background tones, illustrations and animations beside a working form. Then ask whether anything needed is missing.
- By tool: `style-variety-count`: per view count distinct font sizes, font weights, text and background colours, border styles and running animations, and report against the product's token set as a noise indicator; flag looping animations. False positives: marketing pages and data visualisations legitimately use more variety; the counts are indicators and need a judgment by eye.
- Severity: minor
- Sources: COOPER-26, KRUG-11, NNG-22, LAWS-20, HALL-31, DISCO-18
- Notes: Rate major on a critical task screen.

### VIS-21 Choose the sectioning pattern by how the content is read
- Rule: Titled sections for content that should all be scanned; a grid of equals only for peers of equal importance; tabs for a few parallel groups (about two to seven) needed one at a time; an accordion when groups are more numerous or several may be open; collapsible panels for detail most users can ignore. Fail tabs that wrap to a second row, tabs hiding content users must compare, and accordions hiding what everyone needs.
- Why: Each pattern trades visibility for space, and hiding needed content costs more than scrolling.
- By eye: For each tab set or accordion, do users need two sections at once, and is the hidden content needed by most? Are section titles meaningful alone?
- By tool: `tab-count-wrap`: count tabs per `tablist` and compare the top offsets of the tabs; flag more than 7 tabs or more than one row. `accordion-all-closed`: flag disclosure sets where every panel is closed at load on a page with little other content. False positives: FAQ pages, where all-closed is the convention.
- Severity: major
- Sources: TIDWELL-34
- Notes: The two-to-seven tab range is medium confidence in the source.

## Spacing, sizing and alignment

### VIS-22 Take spacing and sizes from one constrained scale
- Rule: Margins, paddings, gaps and fixed dimensions use values from a defined scale whose adjacent steps differ by at least about 25%, such as 4, 8, 12, 16, 24, 32, 48, 64, 96 on a 16 px base. Fail on near-miss values (14 beside 16, 18 beside 16).
- Why: Ad hoc values produce choices nobody can tell apart and visible inconsistency.
- By eye: One card padded slightly more than the next; gaps that are nearly but not quite equal.
- By tool: `spacing-scale`: histogram computed margin, padding and gap values across the view; flag values absent from the product's token scale when one is known, otherwise flag any pair of used values within 25% of each other above 8 px. False positives: values produced by auto margins, percentage layouts and third-party embeds.
- Severity: major
- Sources: RUI-14, LAWS-51

### VIS-23 Align elements on a few shared edges and baselines
- Rule: Blocks, labels and controls line up on a small number of shared edges with no near-misses of a few pixels, and text of different sizes on one line shares a baseline, not a vertical centre.
- Why: Alignment is read as order and relatedness; almost-aligned edges and floating small text read as mistakes.
- By eye: Trace left edges down the page for stray offsets. Look at a small link beside a large heading: does it sit on the heading's baseline?
- By tool: `left-edge-count`: cluster the left x-coordinates of text blocks and controls in the main region; flag clusters that differ by 1 to 4 px and more than 6 distinct edges in one region (reviewer threshold). `baseline-alignment`: in flex rows whose children have different font sizes, flag `align-items: center` and compare first-baseline positions from range rects. False positives: indented lists, icon-plus-text rows, centred hero sections.
- Severity: minor
- Sources: COOPER-51, TIDWELL-31, LAWS-25, KRUG-11, RUI-22

### VIS-24 Do not stretch content to fill the screen
- Rule: Each element gets the width it needs: forms, text columns, cards, sidebars and dialogs have a fixed or maximum width and shrink only below a breakpoint, and a narrow piece in a wide area is constrained, centred or split into columns.
- Why: Full-width inputs and paragraphs are harder to read and look unbalanced, and percentage sizing makes panels too wide on large screens and too narrow on medium ones.
- By eye: A sign-in form or settings field spanning a wide monitor; a sidebar that balloons between 1024 and 1920 wide.
- By tool: `max-content-width`: at a 1440 px viewport flag text inputs wider than 700 px (reviewer threshold); at 1024, 1440 and 1920 flag sidebars and dialogs whose width scales in proportion to the viewport. Text columns are measured by `line-length`. False positives: search fields, URL fields, data grids and editors that benefit from full width.
- Severity: major
- Sources: RUI-15, RUI-16

## Typography

### VIS-25 Keep text large enough and dark enough to read
- Rule: Text that carries information meets WCAG AA contrast (4.5:1 for normal text, 3:1 for large text) and a comfortable size, and sits on a plain background or a solid scrim, never straight over a photograph or pattern. Small and pale together is always a failure.
- Why: Low contrast, tiny type and busy backgrounds each slow letter recognition for everyone and exclude many.
- By eye: Grey-on-grey captions, tiny legal text that still matters, text over images. Read the smallest text at arm's length.
- By tool: `contrast-text`: compute the contrast ratio of every visible text node against its effective background; fail under 4.5:1 for normal text and under 3:1 for text at 24 px or 18.66 px bold and above. `font-size-min`: flag content text under 12 px and body paragraphs under 14 px (reviewer thresholds). `text-over-image`: flag text whose effective background is an image or gradient with no solid layer between. False positives: disabled controls, logos, decorative text, and gradients whose contrast holds across the whole text box.
- Severity: major
- Sources: KRUG-22, MIND-24, COOPER-53, TIDWELL-36, RUI-02
- Notes: The pixel floors are reviewer thresholds; the sources name no size.

### VIS-26 Keep line length between about 45 and 75 characters
- Rule: Running text of two or more lines is held to roughly 45 to 75 characters per line (about 20 to 35 em), even when its container is wider.
- Why: Long lines make the start of the next line hard to find, and very short ones break the reading rhythm.
- By eye: Paragraphs running the full width of a desktop content area; narrow columns with three words per line.
- By tool: `line-length`: for each text block rendering two or more lines, count the characters on the first rendered line (or divide block width by average character width); flag over 80 or under 35 (reviewer threshold). False positives: table cells, captions, code, and text beside a floated image.
- Severity: major
- Sources: RUI-21, TIDWELL-36, RUI-15
- Notes: RUI-21 gives 45 to 75; TIDWELL-36 allows up to about 90 as general typographic guidance. Treat 75 as the target and report 76 to 90 as minor.

### VIS-27 Set line height by text size and line length
- Rule: Small body text and wide columns get a tall line height (about 1.5, up to 2 for very wide text); large headings get a tight one (about 1). Fail when one ratio is applied to every size.
- Why: Line spacing helps the eye return to the next line; large text needs less of it and long lines need more.
- By eye: Wrapped headings with gaping line gaps; dense small paragraphs.
- By tool: `line-height-ratio`: compute line-height divided by font-size per text style; flag body text under 1.4, headings of 30 px and over above 1.3, and a single ratio shared by all sizes (reviewer thresholds). False positives: single-line labels and buttons, where line height is a box-sizing device.
- Severity: minor
- Sources: RUI-23

### VIS-28 Use a small fixed type scale
- Rule: Font sizes come from a short hand-picked scale in px or rem (for example 12, 14, 16, 18, 20, 24, 30, 36, 48) and weights from two, a normal one (400 or 500) and a heavy one (600 or 700). Fail on fractional sizes, sizes 1 px apart, and four or more weights in one view.
- Why: Too many near-identical sizes and weights blur rank and look inconsistent.
- By eye: Text sizes that are nearly but not quite the same; several degrees of bold.
- By tool: `font-size-count`: list distinct computed font-size values across the product; flag more than 10 values, non-integer values and pairs differing by 1 px (reviewer threshold for the count). `font-weight-count`: flag more than 3 distinct weights in one view. False positives: fluid type using `clamp`, which yields fractional computed sizes by design; third-party embeds.
- Severity: minor
- Sources: RUI-19, RUI-03, COOPER-53, NNG-22

### VIS-29 Align text to the reading edge
- Rule: Running text is aligned to the reading-start edge; centring is limited to headlines and blocks of at most two or three lines; numbers in table columns are end-aligned; justified text is used only with hyphenation.
- Why: The eye returns to a fixed margin, so ragged line starts turn each line into a search, and end-aligned numbers let digits line up for comparison.
- By eye: Centred paragraphs in marketing sections, empty states and dialogs; a numeric column aligned left with decimals out of line.
- By tool: `centered-multiline`: flag `text-align: center` on blocks rendering more than 3 lines, and report 3-line blocks as a warning. `numeric-cell-align`: flag table cells whose text is numeric and whose alignment is not right or end. `justify-without-hyphens`: flag `text-align: justify` without `hyphens: auto`. False positives: identifier columns such as phone numbers and codes, which are not compared as quantities.
- Severity: minor
- Sources: MIND-25, RUI-25
- Notes: MIND-25 sets the limit at two lines, RUI-25 at two or three; the check fails above three and warns at three.

### VIS-30 Use a legible typeface, normal weights and sparing capitals
- Rule: Interface text uses a plain face (or the system stack) in no more than two or three families, never a display face at small sizes and never a weight under 400 for body or interface text; capitals are limited to short labels and carry extra letter-spacing, while body text keeps default tracking.
- Why: Display faces, thin strokes and long runs of capitals each weaken the word shapes people read by.
- By eye: Condensed or decorative faces in paragraphs and form labels; wispy small text; sentences in capitals; cramped all-caps labels.
- By tool: `font-family-count`: flag more than 3 families in use. `font-weight-thin`: flag text with font-weight under 400 and font-size under 24 px (reviewer threshold for the size). `uppercase-long`: flag `text-transform: uppercase`, or source text in capitals, on strings longer than 4 words (reviewer threshold), and uppercase text with letter-spacing of 0 or below. `faux-bold`: flag weights in use that have no loaded font face. False positives: acronyms, icon fonts, monospace code as a third family.
- Severity: minor
- Sources: RUI-20, RUI-04, RUI-26, MIND-24, COOPER-53, TIDWELL-36, COPY-09

## Colour and contrast

### VIS-31 Never signal with colour alone
- Rule: Every state, status, category or required marker shown in colour also has a second cue: text, icon, shape, pattern, position or weight.
- Why: About 8% of men and 0.5% of women cannot tell some hues apart, and screens, lighting and viewing angle shift colour for everyone.
- By eye: View the screen in greyscale; every distinction must survive. Look for red and green status dots, red error text inside black text with no marker, and charts keyed by hue only.
- By tool: `color-only-state`: among sibling status elements (badges, dots, rows, fields in error or required state), flag those whose only differing computed property is colour, background colour or border colour, with identical text and no icon. Confirm with a `grayscale(1)` screenshot and with deuteranopia and protanopia simulation. False positives: states that also differ through `aria` attributes but not visually still fail; purely decorative colour variation passes.
- Severity: major
- Sources: COOPER-52, MIND-13, TIDWELL-36, MIND-15

### VIS-32 Make meaningful colours easy to tell apart
- Rule: Colours that must be distinguished differ in lightness and saturation as well as hue, are applied to areas large and saturated enough to judge and placed near each other, and avoid the pairs that collapse for red-green deficiency (dark red against black, dark red against dark green, blue against purple, light green against white). Saturated opponent colours are not set against each other as text and background or adjacent fills.
- Why: Discrimination falls with paleness, small patches and distance, and edges between saturated opponent colours shimmer.
- By eye: Two pale tints for selected and hover; visited and unvisited links that almost match; thin coloured chart lines and tiny dots; legends far from their marks; vibrating red-on-blue or red-on-green banners.
- By tool: `color-pair-distance`: convert each pair of meaning-carrying colours to a perceptual space (CIELAB or OKLCH); flag pairs with a lightness difference under 10 L* or a colour distance that falls under a visible level in deuteranopia or protanopia simulation (reviewer threshold). `color-coded-size`: flag colour-coded elements under 8 CSS px in their smaller dimension and 1 px lines carrying category (reviewer threshold). `opponent-saturated-pair`: flag text and background that are both highly saturated with opposing hues. False positives: brand illustrations and photographs.
- Severity: major
- Sources: MIND-14, MIND-15, MIND-16, MIND-17
- Notes: The list of confusable pairs is medium confidence in the source.

### VIS-33 Use a defined palette, with each colour meaning one thing
- Rule: Every colour comes from a predefined set: a ramp of greys, one or two primary colours and a few semantic colours (destructive, warning, positive), each with light, base and dark shades, and the same colour means the same thing everywhere. Fail on one-off values, near-duplicate shades, a semantic colour reused for branding, pure black text or surfaces, and greys of mixed temperature.
- Why: Real interfaces need tints, fills and text shades in each hue; without a set, shades multiply into dozens of near-identical values and colour stops carrying meaning.
- By eye: Slightly different blues or greys across screens; alerts using the raw button colour for both background and text; red used for errors and for decoration; a blue-grey sidebar beside a warm-grey card; chalky tints and muddy dark shades that no longer read as the brand colour.
- By tool: `color-near-duplicates`: extract all colours from computed styles; flag pairs with delta E under 3 (reviewer threshold) and values absent from the token list when one is known. `palette-coverage`: cluster by hue and check each semantic hue has at least a light tint, a base and a dark shade and that neutrals have several steps. `pure-black`: flag `rgb(0,0,0)` text or backgrounds and neutrals whose hues differ across the grey set. False positives: colours inside images, user content and syntax highlighting.
- Severity: major
- Sources: RUI-27, RUI-28, RUI-29, RUI-30, COOPER-52
- Notes: The source figures (8 to 10 greys, 5 to 10 shades per colour, hue rotation of up to 20 to 30 degrees to keep extremes saturated) describe how to build a palette; a reviewer checks the result. The pure-black and tinted-grey points are stylistic and rate minor.

### VIS-34 Handle text on coloured backgrounds deliberately
- Rule: Secondary text on a coloured background is a tint or shade of that background's hue, not neutral grey and not white at reduced opacity. Where white text would force a fill so dark that a badge, alert or secondary panel dominates the page, the treatment is flipped to dark text of that hue on a light tint.
- Why: Grey on colour looks dull or disabled, opacity breaks over images, and heavy fills make secondary elements the loudest thing on the page.
- By eye: Washed-out text on brand panels and buttons; heavy dark pills and banners everywhere; pale buttons with unreadable white text.
- By tool: `grey-on-color`: for text whose effective background has saturation above 20%, flag text colours with near-zero saturation other than white or near-black, and text using opacity or alpha below 1 (reviewer threshold). `contrast-text` also applies. False positives: white or near-black text on colour, which is correct.
- Severity: minor
- Sources: RUI-05, RUI-32

### VIS-35 Give links one treatment, and colour them only where it helps
- Rule: Links inside prose share one treatment across the product, differ from the surrounding text by more than colour (an underline) or by at least 3:1 contrast against it, and that treatment is not used for non-link text. In link-dense areas (navigation, lists, tables, cards) links may be shown by weight or a darker colour and need not carry the brand colour.
- Why: One consistent signal lets users learn what a link looks like once, while colouring every link in a screen made of links destroys the hierarchy.
- By eye: Is all coloured text clickable, and do all prose links look alike? Is a table or sidebar a wall of blue? Can links in a paragraph be found in greyscale?
- By tool: `link-treatment-consistency`: collect computed colour and text-decoration of anchors inside paragraph content; flag more than one treatment. `link-distinguishable`: flag in-text anchors with no underline and under 3:1 contrast against the surrounding text. `colored-link-share`: flag app views where more than 40% of visible text characters are coloured anchors (reviewer threshold). False positives: navigation, footers and button-styled links, which are excluded from the prose check.
- Severity: minor
- Sources: KRUG-10, RUI-24, NNG-37, LAWS-23
- Notes: KRUG-10 asks for one colour for all text links; RUI-24 argues against colouring every link. The single treatment is the default for prose; the quieter treatment applies where the context already marks items as links.

## Signifiers

### VIS-36 Make everything interactive look interactive without hover
- Rule: Every element a person can click, drag, edit, expand or dismiss is recognisable as such at rest (bounded button shape, link treatment, handle, edit cue), responds on hover and focus, and never depends on hover to be discovered or used. A card's image, title and text form one target.
- Why: Appearance is the only evidence of what is possible, and touch screens have no hover to reveal it.
- By eye: On a static screenshot mark what you believe is clickable, then compare with what is. Look for flat text that is a button, cards that are secretly links, editable text with no cue, and row actions or drag handles that appear only on mouse-over.
- By tool: `interactive-undistinguished`: list elements with `href`, button or link roles, click handlers, `draggable` or `contenteditable`; flag those whose computed colour, text-decoration, border and background match surrounding static text and those with no role or accessible name. `hover-only-reveal`: flag CSS rules where `:hover` changes display, visibility or opacity of interactive content with no `:focus-within` or `:focus-visible` equivalent, and tooltips supplied only by `title`. False positives: click handlers delegated to containers; whole-row links in tables that carry a visible chevron or hover state plus a real link in the row.
- Severity: major
- Sources: COOPER-35, KRUG-09, NNG-37, NORMAN-01, TIDWELL-46, KRUG-49

### VIS-37 Let nothing static look interactive
- Rule: Non-interactive elements do not borrow link colour, underline, button shape, pointer cursor or hover lift, and disabled and read-only states look different from enabled ones. A toggle's label cannot be read as either the current state or the result of pressing it.
- Why: A false cue is worse than none: people act on it, nothing happens, and they repeat the action or blame themselves.
- By eye: Find everything styled like a button, link, tab or input and confirm it responds. Look for button-shaped badges, headings in the link colour and cards that lift on hover but do nothing.
- By tool: `false-affordance`: flag elements with no handler, `href` or interactive role that have `cursor: pointer`, the product's link colour, an underline, the button class, or a `:hover` style change. False positives: text inside a clickable ancestor, which inherits the pointer cursor legitimately; brand-coloured headings where the brand and link colours coincide (itself worth reporting under VIS-35).
- Severity: major
- Sources: NORMAN-02, MIND-04, KRUG-09, NNG-37, LAWS-23, COOPER-35

## Depth, borders and decoration

### VIS-38 Separate with space, tone or shadow before borders
- Rule: Separation comes first from spacing, a background difference or a shadow; borders are the exception. Fail when nested boxes, rows and sections are all outlined, or tables carry full grid lines without need. A border that looks too faint is made thicker, not darker.
- Why: Many borders make a screen busy and hide the hierarchy they were meant to show.
- By eye: Boxes inside boxes; every section ruled off; would whitespace alone show the groups?
- By tool: `border-share`: count visible containers with a visible border as a share of all visible containers and report it; `nested-container-depth` flags bordered elements nested 3 or more deep (reviewer threshold). False positives: form inputs, which need a boundary; dense data tables with row dividers.
- Severity: minor
- Sources: RUI-43, COOPER-26, RUI-10, LAWS-22

### VIS-39 Keep depth cues consistent, and overlays clearly in front
- Rule: Shadows come from a small set (about five) and grow with elevation, so nothing nearer the user has a smaller shadow than what it sits on; all shadows imply light from above. In flat designs raised surfaces are lighter than their background and overlapping items are separated by a ring or offset. A dialog, popover or drawer is unmistakably in front through dimming, shadow or border.
- Why: People read layering from light and shadow, and an unclear figure and ground makes them attend to the wrong layer.
- By eye: A card with a bigger shadow than the dialog above it; shadows spreading evenly or upwards; stacked avatars that merge; an open overlay whose edge is hard to find against the page.
- By tool: `shadow-scale`: collect distinct `box-shadow` values (flag more than 6, reviewer threshold); flag outer shadows with zero or negative y-offset and non-zero blur, mixed offset signs, and blur radius that decreases as stacking order rises. `overlay-separation`: for `dialog`, `[role=dialog]` and popovers, pass when a backdrop, box-shadow or border exists or the surface contrasts with the page beneath. False positives: focus rings and glows implemented as box-shadow; inset shadows.
- Severity: minor
- Sources: RUI-34, RUI-35, RUI-38, MIND-09

### VIS-40 Keep decoration restrained and free of borrowed mechanics
- Rule: Finish comes from low-contrast means: an accent border, a section background, a gradient between hues no more than about 30 degrees apart, a quiet pattern, and deliberate versions of browser defaults such as checkboxes and bullets. Decoration never competes with content or lowers text legibility, and a control copied from a physical object is acceptable only if it is at least as efficient as the plain control.
- Why: A little colour adds finish cheaply, while loud decoration damages hierarchy and physical metaphors carry over the limits of the original.
- By eye: Gradients between clashing hues; patterns under text; raw browser checkboxes in an otherwise styled product; page-flip, dial or switch-panel controls that take more steps than a field or list.
- By tool: `gradient-hue-span`: parse `linear-gradient` stops and flag hue differences over 40 degrees (reviewer threshold); re-run `contrast-text` over patterned backgrounds. `default-form-controls`: flag checkboxes and radios with default `appearance` and no `accent-color`. False positives: data-visualisation gradients; products that choose native controls on purpose.
- Severity: minor
- Sources: RUI-46, RUI-45, COOPER-27

## Images, icons, lists and data

### VIS-41 Label icons unless they are universal, and keep them in balance with text
- Rule: An icon-only control is used only for a meaning with an established convention; any other icon carries a visible text label, at every viewport width. Visual items (pages, images, templates) are listed with thumbnails. Solid icons beside text are toned down so they do not outweigh the label.
- Why: A familiar picture is recognised faster than a word, but an unfamiliar one must be recalled or guessed.
- By eye: For each icon-only button, would a new user name its function? Do labels vanish at phone width? Are icons darker and louder than their labels? Are template or media lists names only?
- By tool: `icon-button-no-label`: flag buttons and links with no visible text; fail outright when they also lack an accessible name, and list the rest for a judgment on whether the glyph is conventional. `media-list-no-thumbnail`: flag template, page or media lists with no `img`, `picture` or canvas children. False positives: universal icons (close, search, menu, play) with an accessible name.
- Severity: major
- Sources: MIND-37, NORMAN-05, KRUG-47, TIDWELL-46, RUI-10, TIDWELL-16

### VIS-42 Contain images the layout does not control
- Rule: User-supplied images sit in fixed-size or fixed-ratio containers cropped with cover, with a subtle inner border or shadow so an image matching the page background does not bleed into it, and no image is rendered above its natural size.
- Why: The dimensions, quality and colours of uploads cannot be controlled, so the layout must absorb them.
- By eye: Grids whose rows jump in height; a white-background logo with no visible edge on a white card; blurry upscaled pictures.
- By tool: `img-container-fixed`: flag `img` in lists and grids without fixed dimensions or `aspect-ratio`, or without `object-fit: cover|contain`; test with tall, wide and white images where possible. `img-upscaled`: flag images whose rendered size exceeds `naturalWidth` or `naturalHeight` divided by device pixel ratio. False positives: SVG and intentionally fluid article images.
- Severity: major
- Sources: RUI-41, LAWS-51

### VIS-43 Match list presentation to what distinguishes the items
- Rule: Cards for browsed items with mixed image, text and actions; a thumbnail grid for items recognised by picture; a row list or table for items compared on text attributes; list beside detail when space allows and users move between items, drill-down on small screens, in-place expansion for a few items seen in context. Every card in a set has the same structure and action placement, and menus and tables carry secondary lines where the content has rank.
- Why: Users identify items by their most distinctive attribute, and the patterns differ in how much context they keep.
- By eye: What do users look at to tell items apart, and is it the most prominent part of each item? How many items fit on a screen? Cards for dense comparable data; drill-down on a wide desktop; two panes squeezed onto a phone; a plan picker built from bare radio dots.
- By tool: `card-structure-consistency`: compare the child element sequence and action positions of sibling cards; flag differences. Report items visible per viewport. `selected-row-marked`: with a detail view open, the source row carries `aria-selected` or `aria-current` and a visual difference. False positives: masonry and editorial layouts that vary cards on purpose.
- Severity: minor
- Sources: TIDWELL-42, TIDWELL-41, RUI-47
- Notes: Rate major when the pattern forces repeated back-and-forth on a frequent task.

### VIS-44 Show options that must be compared side by side
- Rule: Options the user must choose between appear together, with the same attributes in the same order for each, and not on separate pages or with differently ordered feature lists.
- Why: Comparing across screens loads working memory, and many unstructured options degrade the decision.
- By eye: Plans on separate pages; feature rows in a different order per plan; a large template gallery with nothing to narrow it.
- By tool: `comparison-attribute-order`: across sibling option columns or cards, extract the ordered list of attribute labels and flag differing order or missing rows. False positives: tiers that hide inapplicable rows on purpose.
- Severity: major
- Sources: LAWS-12

### VIS-45 Present data so it is read by perception, not calculation
- Rule: The attribute that matters most is carried by position or length, with few distinct colours; quantities against a limit are drawn as a bar or meter and visual settings have a live preview; adjacent charts share scales; data tables sort on meaningful columns. A dashboard holds a small set of current, decision-relevant measures on one screen, the most important at the top start, each tile titled and linked to its detail.
- Why: Perceptual judgments are automatic and position is the most accurately judged cue, while reading numbers and reasoning over them is slow.
- By eye: What do you notice first in the chart, and is it the message? Count legend colours. Quotas shown as two numbers with no meter. On a dashboard, can you say what needs attention within five seconds?
- By tool: `chart-series-count`: count series and legend colours per chart and flag more than 6 (reviewer threshold); compare axis domains across sibling charts. `meter-semantics`: quota and progress displays use `progress`, `meter` or `role=progressbar`. `sortable-headers`: data tables expose `aria-sort` or sort buttons on column headers. `dashboard-tiles`: each widget has a heading and a link to detail; report total page height against the viewport. False positives: static summary tables of a few rows; canvas-rendered charts whose series cannot be read from the DOM.
- Severity: minor
- Sources: TIDWELL-54, MIND-41, TIDWELL-15, MIND-16

## Responsive layout and robustness

### VIS-46 Linearise into one column on small screens
- Rule: On a narrow viewport the page is a single scrolling column in priority order with no horizontal scrolling of the page; side-by-side panels become stacked sections or separate screens, and sizes are not scaled in proportion: a headline about 2.5 times body size on desktop is nearer 1.5 to 2 times on a phone.
- Why: Width is the scarce dimension on a phone and vertical scrolling is cheap; proportional scaling leaves large things too large and small things cramped.
- By eye: At 360 to 390 wide: one column? Anything cut off at the right? What fills the first screen? Headlines wrapping onto four lines?
- By tool: `no-horizontal-scroll`: at a 375 px viewport, `document.documentElement.scrollWidth` equals `clientWidth`, a viewport meta tag exists, and no element is wider than the viewport. `heading-body-ratio`: compare the largest heading to body size at 375 and 1440; flag an identical ratio at both widths or a phone heading above 36 px (reviewer threshold). False positives: wide tables and code blocks inside their own scroll container.
- Severity: blocker
- Sources: TIDWELL-37, RUI-17
- Notes: The blocker rating applies to page-level horizontal scroll or clipped content; the scaling point alone is minor. The phone ratio is medium confidence in the source.

### VIS-47 On small screens, lead with content and hide nothing needed
- Rule: The first phone screen is mostly content, not stacked bars, oversized headers and banners, and every primary task and destination available on desktop can still be found and is labelled. Features may move a tap or two away but do not become undiscoverable.
- Why: A small screen multiplies the cost of every element, and the common error is to resolve the squeeze in favour of tidiness.
- By eye: On the first phone viewport, estimate the share taken by headers, bars and banners. Find each primary task and navigation destination; note icons that lost their labels.
- By tool: `fixed-chrome-share`: at 375x667, total height of fixed and sticky elements divided by viewport height; flag over 30% (reviewer threshold). `mobile-reachability-diff`: diff the set of reachable links and actions (by accessible name or href) between 1440 and 375 widths, opening menus; flag any missing at 375. False positives: desktop-only features documented as such; cookie banners before consent.
- Severity: major
- Sources: KRUG-47, NNG-59

### VIS-48 Make the layout survive real content
- Rule: Each view holds up with long and short text, translated strings (allow about 30 to 40% expansion over English), missing images, zero, one and thousands of items, 200% text zoom and a 320 px viewport, without clipped, overlapping or truncated-without-recourse content.
- Why: A layout tuned to ideal sample content breaks on the content users actually bring.
- By eye: Truncated or overflowing labels; buttons clipped in another language; a grid broken by one long title; a blank screen with no data.
- By tool: `overflow-clipping`: inject long and pseudo-localised strings, set the root font size to 200% and test at 320 px; flag elements with `scrollWidth > clientWidth` or `scrollHeight > clientHeight` under `overflow: hidden`, overlapping bounding boxes of sibling text, and ellipsis truncation with no title, expand control or detail view. False positives: intentional single-line truncation in dense lists where the full value is one click away.
- Severity: major
- Sources: LAWS-36
- Notes: The expansion figure is medium confidence in the source.

### VIS-49 Leave space between adjacent targets
- Rule: Neighbouring interactive elements have at least 8 CSS px between their hit areas (reviewer threshold) and never overlap.
- Why: Fast pointing ends near the target, so crowded neighbours turn small overshoots into wrong actions.
- By eye: Tight icon toolbars, row action clusters, touching dialog buttons, stacked footer links on a phone.
- By tool: `target-gap`: compute pairwise distance between bounding boxes of visible interactive elements; flag gaps under 8 px and any overlap. False positives: segmented controls and button groups that share borders by design, inline links in running text, and menu items whose rows are full-width targets.
- Severity: major
- Sources: LAWS-06, MIND-51
- Notes: The 8 px value echoes a platform guideline the source cites from memory. Minimum target size itself is handled by the accessibility topic.

### VIS-50 Look finished
- Rule: The product, and above all its first screen, is aligned, consistent and free of visible defects: broken or low-resolution images, placeholder text, clipped text, mixed icon styles and stale content.
- Why: Visitors infer the quality of the service from the surface within a moment, and an orderly look earns tolerance for minor faults.
- By eye: A five-second look: does it read as orderly and deliberate? Any lorem ipsum, outdated dates, mismatched icons or element that looks unfinished?
- By tool: `broken-assets`: images with `naturalWidth` of 0, links and resources returning 4xx or 5xx, console errors at load, and text matching placeholder patterns (lorem ipsum, TODO, "Heading 1", "test"). `img-upscaled`, `spacing-scale` and `style-variety-count` supply supporting evidence. False positives: placeholder patterns inside user content or documentation examples.
- Severity: major
- Sources: KRUG-43, LAWS-51

## Quick pass

- VIS-01 Make the most important element the most prominent
- VIS-02 One primary action per view
- VIS-09 Let spacing encode what belongs together
- VIS-25 Keep text large enough and dark enough to read
- VIS-36 Make everything interactive look interactive without hover
- VIS-37 Let nothing static look interactive
- VIS-31 Never signal with colour alone
- VIS-46 Linearise into one column on small screens
- VIS-04 Put the purpose and main action in the first screenful, and show that more follows
- VIS-06 Keep destructive controls apart from routine ones, and quiet
- VIS-03 Ration emphasis so the target pops out
- VIS-10 Same function, same look; different function, different look
- VIS-26 Keep line length between about 45 and 75 characters
- VIS-48 Make the layout survive real content
- VIS-50 Look finished

## Checks index

| id | what it measures | threshold | rules |
| --- | --- | --- | --- |
| `text-style-distribution` | Share of text per size, weight and colour combination | Fail over 80% in one combination or over 10 combinations (reviewer) | VIS-01 |
| `primary-action-count` | Solid primary-style buttons per dialog, form, toolbar or main region | Exactly 1 | VIS-02 |
| `emphasis-count` | Accent fills, badges and animations per viewport | At most 3 (reviewer) | VIS-03 |
| `current-item-distinct` | Style difference between current or selected item and siblings | At least one of background, weight, border; contrast gap of 1.5 or more if colour only (reviewer) | VIS-03 |
| `cta-above-fold` | Primary action bounding box against first viewport | Fully inside at 1440x900 and 375x667 | VIS-04 |
| `false-floor` | Section edge coinciding with viewport height | Fail within 8 px with nothing cut by the fold (reviewer) | VIS-04 |
| `scroller-cue` | Overflowing scrollers with a clipped child or controls | One cue present | VIS-04 |
| `promo-above-cta` | Promotional blocks before the primary action | At most 1, no auto-rotation (reviewer) | VIS-04 |
| `key-action-in-aside` | Key actions existing only in an aside or the right 30% | None | VIS-05 |
| `destructive-adjacent` | Distance, style, default and focus of destructive controls | 16 px or a separator, distinct style, not default (reviewer) | VIS-06 |
| `destructive-solid-outside-confirm` | Solid red buttons outside confirmation views | None | VIS-06 |
| `size-only-hierarchy` | Size varies while weight and colour do not | Fail at 5 or more sizes with one weight and colour (reviewer) | VIS-07 |
| `label-outranks-value` | Label heavier, larger and higher contrast than value | None | VIS-07 |
| `heading-style-order` | Computed size and weight by heading level | Levels distinct, no inversion | VIS-08 |
| `proximity-ratio` | Between-group gap over within-group gap | At least 1.5 (reviewer) | VIS-09 |
| `label-nearest-own-field` | Label distance to own control against neighbours | Own control nearest | VIS-09 |
| `heading-gap-above-below` | Space above against space below a heading | Above larger than below | VIS-09 |
| `style-variants-per-role` | Distinct computed styles per control role across routes | Report; no cluster mixing roles | VIS-10 |
| `radius-count` | Distinct border-radius values on buttons, inputs, cards | At most 4, no mix of 0 and large (reviewer) | VIS-10 |
| `nested-container-depth` | Nesting of bordered or filled containers | At most 2 levels (reviewer) | VIS-11, VIS-38 |
| `action-outside-container` | Action button outside the container of its fields | None | VIS-11 |
| `landmarks-present` | Landmark elements mapping to visible regions | header, nav, main present | VIS-12 |
| `ungrouped-controls` | Interactive elements in a region with no group name | At most 7 ungrouped (reviewer) | VIS-12 |
| `dom-visual-order-match` | DOM, visual and tab order agreement | No mismatch | VIS-13 |
| `action-group-size` | Visible buttons per toolbar or group | At most 5 (reviewer) | VIS-13 |
| `convention-placement` | Position of logo, navigation and search | Top start, header or start rail, header | VIS-14 |
| `persistent-position-stable` | Bounding boxes of persistent elements across routes and states | Shift of 4 px or less (reviewer) | VIS-15 |
| `layout-shift` | Cumulative layout shift after load | Under 0.1 | VIS-15 |
| `main-area-share` | Main region area over viewport area | At least 50% at 1280 and 1440 (reviewer) | VIS-16 |
| `disclosure-depth` | Nesting of expanders, submenus and dialogs | At most 2 | VIS-17 |
| `min-padding` | Padding of text containers and gaps between siblings | Padding 12 px or more, gap over 4 px (reviewer) | VIS-18 |
| `nested-scroll` | Same-axis scroll containers inside scroll containers | None on the key path | VIS-19 |
| `panel-overlaps-target` | Open panel intersecting the element it edits | No intersection | VIS-19 |
| `style-variety-count` | Distinct sizes, weights, colours, borders, animations per view | Indicator, compared with token set | VIS-20, VIS-50 |
| `tab-count-wrap` | Tabs per tablist and rows occupied | At most 7, one row | VIS-21 |
| `accordion-all-closed` | Disclosure sets fully closed at load | Flag on sparse pages | VIS-21 |
| `spacing-scale` | Computed margin, padding and gap values | On the token scale; no pair within 25% above 8 px | VIS-22, VIS-50 |
| `left-edge-count` | Distinct left edges of blocks in a region | No 1 to 4 px near-misses, at most 6 edges (reviewer) | VIS-23 |
| `baseline-alignment` | Baselines of mixed-size text in one row | Shared baseline | VIS-23 |
| `max-content-width` | Width of inputs, sidebars, dialogs across viewports | Inputs 700 px or less at 1440; no proportional growth (reviewer) | VIS-24 |
| `contrast-text` | Text contrast ratio against effective background | 4.5:1 normal, 3:1 large (WCAG AA) | VIS-25, VIS-34, VIS-40 |
| `font-size-min` | Computed font size of content text | 12 px content, 14 px body (reviewer) | VIS-25 |
| `text-over-image` | Text directly over an image or gradient | Solid layer between | VIS-25 |
| `line-length` | Characters per rendered line | Flag over 80 or under 35 (reviewer); target 45 to 75 | VIS-24, VIS-26 |
| `line-height-ratio` | Line height over font size per style | Body 1.4 or more, large headings 1.3 or less (reviewer) | VIS-27 |
| `font-size-count` | Distinct font sizes | At most 10, integers, no 1 px pairs (reviewer) | VIS-28 |
| `font-weight-count` | Distinct font weights per view | At most 3 | VIS-28 |
| `centered-multiline` | Centred blocks by line count | Fail over 3 lines, warn at 3 | VIS-29 |
| `numeric-cell-align` | Alignment of numeric table cells | Right or end | VIS-29 |
| `justify-without-hyphens` | Justified text without hyphenation | None | VIS-29 |
| `font-family-count` | Font families in use | At most 3 | VIS-30 |
| `font-weight-thin` | Weight under 400 on small text | None under 24 px (reviewer) | VIS-30 |
| `uppercase-long` | Capitals on long strings and their tracking | At most 4 words, letter-spacing above 0 (reviewer) | VIS-30 |
| `faux-bold` | Weights used with no loaded face | None | VIS-30 |
| `color-only-state` | States differing only in colour | None | VIS-31 |
| `color-pair-distance` | Perceptual distance of meaningful colour pairs, with simulation | Lightness difference of 10 L* or more (reviewer) | VIS-32 |
| `color-coded-size` | Size of colour-coded marks | 8 px or more, no 1 px category lines (reviewer) | VIS-32 |
| `opponent-saturated-pair` | Saturated opposing hues as text and background | None | VIS-32 |
| `color-near-duplicates` | Near-identical or off-token colours | Delta E of 3 or more between values (reviewer) | VIS-33 |
| `palette-coverage` | Shades available per semantic hue and neutral steps | Tint, base, dark per hue | VIS-33 |
| `pure-black` | Pure black and mixed-hue neutrals | None | VIS-33 |
| `grey-on-color` | Neutral or translucent text on saturated backgrounds | None over 20% saturation (reviewer) | VIS-34 |
| `link-treatment-consistency` | Treatments of prose links | One | VIS-35 |
| `link-distinguishable` | Prose link against surrounding text | Underline or 3:1 | VIS-35 |
| `colored-link-share` | Share of text that is coloured anchors | At most 40% in app views (reviewer) | VIS-35 |
| `interactive-undistinguished` | Interactive elements styled like static text or lacking a role | None | VIS-36 |
| `hover-only-reveal` | Interactive content shown only on hover | Focus equivalent present | VIS-36 |
| `false-affordance` | Static elements with pointer, link or button styling | None | VIS-37 |
| `border-share` | Share of containers with visible borders | Report | VIS-38 |
| `shadow-scale` | Distinct shadows, direction and order against stacking | At most 6, positive y-offset, no inversion (reviewer) | VIS-39 |
| `overlay-separation` | Backdrop, shadow or border on overlays | One present | VIS-39 |
| `gradient-hue-span` | Hue difference between gradient stops | At most 40 degrees (reviewer) | VIS-40 |
| `default-form-controls` | Unstyled native checkboxes and radios | Report | VIS-40 |
| `icon-button-no-label` | Icon-only controls and their accessible names | Name required; visible label unless universal | VIS-41 |
| `media-list-no-thumbnail` | Visual-item lists without images | None | VIS-41 |
| `img-container-fixed` | Dimensions and object-fit of list and grid images | Fixed size or ratio with object-fit | VIS-42 |
| `img-upscaled` | Rendered size against natural size | Not above natural size | VIS-42, VIS-50 |
| `card-structure-consistency` | Child structure and action position of sibling cards | Identical | VIS-43 |
| `selected-row-marked` | Selected state on the row whose detail is open | State and visual difference | VIS-43 |
| `comparison-attribute-order` | Attribute order across compared options | Identical | VIS-44 |
| `chart-series-count` | Series and colours per chart, shared axes | At most 6 colours (reviewer) | VIS-45 |
| `meter-semantics` | Quotas and progress drawn as meters | Present | VIS-45 |
| `sortable-headers` | Sort controls on data table headers | Present on meaningful columns | VIS-45 |
| `dashboard-tiles` | Heading and detail link per widget | Both present | VIS-45 |
| `no-horizontal-scroll` | Page width against viewport at 375 px | scrollWidth equals clientWidth | VIS-46 |
| `heading-body-ratio` | Heading to body size ratio at 375 and 1440 | Smaller on phone; heading 36 px or less (reviewer) | VIS-46 |
| `fixed-chrome-share` | Fixed and sticky height over viewport height on a phone | At most 30% (reviewer) | VIS-47 |
| `mobile-reachability-diff` | Links and actions reachable at 1440 but not 375 | None missing | VIS-47 |
| `overflow-clipping` | Clipped or overlapping content under stress content | None | VIS-48 |
| `target-gap` | Distance between adjacent interactive elements | 8 px or more, no overlap (reviewer) | VIS-49 |
| `broken-assets` | Broken images, failed requests, console errors, placeholder text | None | VIS-50 |

## Handed to other topics

- COOPER-46 (keep primary work out of dialogs, no stacked modals): flows and interaction.
- COOPER-09 (dismissible tips and tours that stay dismissed): onboarding and flows.
- COOPER-08 (a transient panel reopens in its last state and position): flows and interaction; its layout half is in VIS-18.
- NORMAN-19 (feedback appears at the point of action and in view): feedback and state.
- NORMAN-35 (deliberate friction and typed confirmation for dangerous actions): errors and safety; its placement half is in VIS-06.
- COPY-09 (one capitalisation and punctuation scheme): copy; the all-caps point is in VIS-30.
- TIDWELL-03, TIDWELL-48, MIND-04 (specific outcome labels on buttons, unambiguous toggle labels, Enter submits): copy and forms; their visual halves are in VIS-01, VIS-02 and VIS-37.
- NNG-59 (minimise typing with defaults, autofill, input types): forms; its layout half is in VIS-47.
- NNG-14 (one word for one thing, tone of voice): copy; its visual half is in VIS-06, VIS-10 and VIS-15.
- COOPER-53 (user vocabulary, fewest words, consistent terms): copy; its legibility half is in VIS-25, VIS-28 and VIS-30.
- LAWS-12 (search and filters for large catalogues): navigation and search; its comparison half is in VIS-44.
- TIDWELL-41 (scroll restoration on Back): navigation.
- LAWS-36 (empty, loading and error states under slow or failed network): feedback and state; its layout half is in VIS-48.
- KRUG-18 (skipped heading levels, multiple h1), MIND-13 and KRUG-22 (contrast and colour as access requirements), COOPER-07 (keyboard shortcuts): accessibility.
- TIDWELL-16 (non-drag way to add a palette item): accessibility and interaction.
- KRUG-49, TIDWELL-46 (keyboard and touch equivalents for hover and gesture actions): accessibility and interaction; the visibility half is in VIS-36.
