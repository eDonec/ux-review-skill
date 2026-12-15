# Refactoring UI: review ruleset

## Resource

"Refactoring UI" by Adam Wathan and Steve Schoger (self-published, The UI Company, first edition December 2018, 218-page PDF, about 50 short chapters in nine parts), plus the authors' public tips and articles ("7 Practical Tips for Cheating at Design", "Building Your Color Palette", "Labels Are a Last Resort", the Twitter tip series).

Thesis: a good-looking interface is the result of a set of repeatable tactics, not talent. Most of the visible quality comes from hierarchy, spacing, constrained systems of values (sizes, type, colour, shadow) and a few finishing touches, and each of those can be judged and fixed one decision at a time.

## Sources read

Fetched:

- https://www.refactoringui.com/ (full table of contents with page numbers, page count, positioning)
- https://www.refactoringui.com/previews/building-your-color-palette (the authors' free chapter: greys, primary, accents, the 100 to 900 shade method)
- https://www.refactoringui.com/previews/labels-are-a-last-resort (the authors' free chapter)
- https://rjseymour66.github.io/docs/web-dev/refactoring-ui (detailed chapter-by-chapter reader notes: spacing scale, type scale, 20 to 35em, weights, shade and hue rules, shadows, images, finishing touches)
- https://www.ui-skills.com/skills/s0xdk/refactoring-ui (a third-party digest; used only to cross-check numbers, and it adds some numbers of its own that I mark low confidence)

Failed: the Medium article "7 Practical Tips for Cheating at Design" (HTTP 403) and one GitHub wiki mirror (404). The seven tips are reconstructed from prior knowledge and from search-result summaries.

Prior knowledge: the book's chapters on line height, letter-spacing, baseline alignment, "everything has an intended size", user-uploaded content, the light source, two-part shadows, accessible colour on dark backgrounds and empty states. Where a number comes only from memory or from a third-party digest, the rule's confidence says so.

## Core ideas

- Hierarchy is the main lever. A screen looks "designed" when every element has an obvious rank (primary, secondary, tertiary) and looks flat or noisy when everything competes.
- Rank is expressed with weight and colour first, size second. Emphasis is often achieved by quieting the neighbours, not by making the target louder.
- Visual hierarchy is independent of the document outline and of an element's semantic type: a page title can be small, a destructive button can be quiet, an `h2` can look like a label.
- Constrain every choice to a predefined scale (spacing, sizes, font sizes, weights, colours and shades, shadows, radii). A value that is not on the scale is a defect, and values on a scale must be far enough apart to be told apart (about 25% minimum).
- Spacing carries meaning: distance signals grouping. More space around a group than inside it, always.
- White space is removed, not added: start with too much. Density is a deliberate choice for a specific screen (a dashboard), not the default.
- An interface needs many more colours than a five-swatch palette: 8 to 10 greys, 5 to 10 shades of each primary and accent, all defined up front, with saturation and hue adjusted across the shade range.
- Depth is a consistent physical model: light comes from above, shadows form an elevation scale, closer things are lighter and larger-shadowed.
- Things do not scale proportionally: text, padding, icons and screenshots each have an intended size, and large elements must shrink faster than small ones on small screens.
- Polish comes from replacing defaults (bullets, borders, plain backgrounds, empty lists) with a deliberate treatment, and from using fewer borders.

## Rules

### Hierarchy

### RUI-01 Give every screen a visible three-level hierarchy
- Rule: On any screen, a reviewer can name the primary content, the secondary content and the tertiary content from styling alone. Fail if most text shares one size, weight and colour.
- Why: When everything has equal emphasis nothing stands out and the screen reads as noise ("Not all elements are equal").
- Applies to: visual hierarchy
- Check by eye: Squint or blur the screenshot; one or two things should remain legible as the focus, and supporting data should recede.
- Check by tool: Collect computed `font-size`, `font-weight` and `color` of all visible text nodes; flag a view where over about 80% of text shares one combination, or where there are more than about 8 to 10 distinct combinations.
- Severity when broken: major
- Source: Hierarchy is Everything, "Not all elements are equal"; high.

### RUI-02 Express hierarchy with weight and colour, not size alone
- Rule: Emphasis differences come from font weight and text colour before font size. Fail when primary text is oversized and secondary text is shrunk to illegibility while all share one weight and colour.
- Why: Size-only hierarchy forces headings too large and secondary text too small to read.
- Applies to: visual hierarchy, typography
- Check by eye: Headings that are huge but regular weight; captions at 10 to 11px; no use of grey for secondary text.
- Check by tool: Flag text below 12px; flag views where text size varies across 5 or more values but weight and colour do not vary.
- Severity when broken: major
- Source: "Size isn't everything"; high.

### RUI-03 Use two or three text colours and two font weights
- Rule: Body UI text uses a dark colour for primary content, a grey for secondary and a lighter grey for tertiary, and two weights: a normal one (400 or 500) and a heavy one (600 or 700).
- Why: A small fixed set makes rank legible and keeps the interface consistent.
- Applies to: typography, colour, visual hierarchy
- Check by eye: More than three neutral text tones, or four or more weights in one view, reads as inconsistent.
- Check by tool: Count distinct neutral text colours and distinct computed `font-weight` values in the view; flag more than 3 neutrals (excluding link, status and on-colour text) or more than 2 to 3 weights.
- Severity when broken: minor
- Source: "Size isn't everything"; high.

### RUI-04 Do not use font weights under 400 for UI text
- Rule: Light and thin weights (below 400) are not used for body or interface text; they are acceptable only for large headings. To de-emphasise, use a lighter colour or smaller size instead.
- Why: Thin strokes become hard to read at small sizes.
- Applies to: typography, accessibility
- Check by eye: Wispy small text.
- Check by tool: Flag text with computed `font-weight` < 400 and `font-size` below about 24px.
- Severity when broken: minor
- Source: "Size isn't everything"; high.

### RUI-05 No grey text on coloured backgrounds
- Rule: Secondary text on a coloured background is a colour of the background's own hue with adjusted saturation and lightness, not neutral grey and not white with reduced opacity.
- Why: Grey works on white only because it lowers contrast; on a colour it looks dull or disabled, and opacity lets the background bleed through and breaks over images or patterns.
- Applies to: colour, typography
- Check by eye: Muddy, washed-out or disabled-looking text on brand-coloured panels, buttons and banners.
- Check by tool: For text whose effective background has saturation above about 20%, flag text colours with near-zero saturation (other than white or near-black) and text using `opacity` or alpha below 1.
- Severity when broken: minor
- Source: "Don't use grey text on colored backgrounds"; high.

### RUI-06 Emphasise by de-emphasising
- Rule: When an element fails to stand out, the competing elements are quietened (softer colour, lighter weight, no background) before the target is made louder. Fail when emphasis has escalated: several bold, coloured or boxed items competing.
- Why: Emphasis is relative; adding more emphasis everywhere cancels out.
- Applies to: visual hierarchy, navigation
- Check by eye: Inactive nav items as dark as the active one; a sidebar with a heavy background that competes with the main content.
- Check by tool: Compare the contrast ratio of active and inactive nav items against their background; flag when they are within about 1.5 of each other and no other cue distinguishes them.
- Severity when broken: minor
- Source: "De-emphasize to emphasize"; high.

### RUI-07 Treat labels as a last resort
- Rule: Data is not presented as a column of `label: value` pairs when its format or context identifies it (email, phone, price, a job title under a name), and where a label is needed it is merged into the value ("12 left in stock", "3 bedrooms") where possible.
- Why: Label-value layout gives every datum equal weight and makes hierarchy impossible.
- Applies to: content, visual hierarchy, copy
- Check by eye: Detail cards and record pages that look like a raw database dump.
- Check by tool: Detect repeated `dt/dd` or "Text:" patterns (text nodes ending in a colon) where the value matches an email, phone, currency or date pattern.
- Severity when broken: minor
- Source: "Labels are a last resort" (free chapter); high.

### RUI-08 When a label stays, make it secondary (unless users scan for the label)
- Rule: A kept label is smaller, lighter in weight or lower in contrast than its value. Exception: on spec-sheet pages where users look for the label, the label is darker and the value slightly lighter, without making the value hard to read.
- Why: The data is usually what people came for.
- Applies to: visual hierarchy, forms, content
- Check by eye: Bold labels beside regular-weight values on dashboards and stat tiles.
- Check by tool: For label/value pairs (`dt/dd`, stat tiles), compare computed weight, size and contrast; flag when the label outranks the value on all three.
- Severity when broken: minor
- Source: "Labels are a last resort"; high.

### RUI-09 Separate visual hierarchy from document hierarchy
- Rule: Heading elements are styled for their visual role, not their level. Section titles that act as labels are small and quiet, and a title that adds nothing visible may be hidden visually while kept for assistive technology.
- Why: Styling by tag makes titles too big and steals attention from the content they label.
- Applies to: visual hierarchy, typography, accessibility
- Check by eye: Oversized "Manage account"-type page titles above content that should be the focus.
- Check by tool: Flag headings whose size exceeds the largest content text in their section by a wide margin on app screens; verify the heading outline still exists in the accessibility tree.
- Severity when broken: minor
- Source: "Separate visual hierarchy from document hierarchy"; high.

### RUI-10 Balance weight and contrast (icons and thin elements)
- Rule: Heavy elements beside text, typically solid icons, are toned down with a softer colour so they do not outweigh the text; low-contrast thin elements, such as a 1px border that looks too faint, are made heavier (2px) instead of darker.
- Why: Perceived emphasis is the product of surface area and contrast.
- Applies to: visual hierarchy
- Check by eye: Icons that look darker and louder than the label beside them.
- Check by tool: Compare icon `fill`/`color` with adjacent text colour; flag solid icons that share the primary text colour next to secondary-coloured text.
- Severity when broken: minor
- Source: "Balance weight and contrast"; high.

### RUI-11 One primary action per view, with a ranked action hierarchy
- Rule: Each view or region has one primary action in solid high-contrast colour; secondary actions are outline or lower-contrast; tertiary actions look like links. Fail when two or more equally loud buttons sit together.
- Why: Actions are a pyramid; styling by semantics alone makes everything shout.
- Applies to: visual hierarchy, flows, forms
- Check by eye: Rows of identical filled buttons; "Cancel" as loud as "Save".
- Check by tool: Count buttons with a saturated solid background per form, dialog or toolbar; flag more than one.
- Severity when broken: major
- Source: "Semantics are secondary"; high.

### RUI-12 Destructive is not automatically big and red
- Rule: A destructive action that is not the main action of the page is styled as secondary or tertiary, and the bold red treatment is reserved for the confirmation step where it is the primary action.
- Why: Position in the hierarchy matters more than semantics; a loud red button on every row draws the eye to the wrong thing.
- Applies to: visual hierarchy, flows, errors
- Check by eye: A red filled "Delete" beside the primary "Save"; red buttons repeated down a list.
- Check by tool: Flag solid red buttons outside dialogs and confirmation views; verify the destructive path has a confirmation step.
- Severity when broken: minor
- Source: "Semantics are secondary"; high.

### Layout and spacing

### RUI-13 Give elements generous white space
- Rule: Elements have visibly more room than the minimum needed to avoid touching; dense layouts appear only where density is the point (data tables, dashboards).
- Why: Designs built by adding space stop at "not cramped"; designs built by removing space end up breathing.
- Applies to: layout
- Check by eye: Text touching card edges, form fields stacked with hairline gaps, sections with no separation.
- Check by tool: Flag containers with padding under about 12 to 16px that hold body text, and sibling blocks with a gap of 4px or less.
- Severity when broken: major
- Source: "Start with too much white space"; high.

### RUI-14 All spacing and sizes come from one constrained scale
- Rule: Margins, paddings, gaps, widths and heights use values from a defined scale whose adjacent steps differ by at least about 25%. The book's example scale on a 16px base is 4, 8, 12, 16, 24, 32, 48, 64, 96, 128, 192, 256, 384, 512, 640, 768.
- Why: A linear or ad hoc set of values produces indistinguishable choices and visible inconsistency.
- Applies to: layout
- Check by eye: Near-miss inconsistencies: one card padded 14, the next 18.
- Check by tool: Histogram all computed margin, padding and gap values; flag values not on the product's scale, and flag a set with many values within 25% of each other (13, 14, 15, 16).
- Severity when broken: major
- Source: "Establish a spacing and sizing system"; high.

### RUI-15 Do not stretch content to fill the screen
- Rule: Each element gets the width it needs: forms, text columns and cards have a max-width instead of spanning a wide viewport, and when a narrow piece sits in a wide area it is centred, constrained or split into columns.
- Why: Full-width inputs and paragraphs are harder to read and look unbalanced; extra space is not a reason to enlarge.
- Applies to: layout, forms
- Check by eye: A login form or settings field 1200px wide; a one-line value in a full-width row.
- Check by tool: At 1440px viewport, flag text inputs wider than about 600 to 700px and text blocks wider than 75 characters.
- Severity when broken: major
- Source: "You don't have to fill the whole screen"; high.

### RUI-16 Size by content needs, not by grid percentage
- Rule: Elements that have an ideal size (sidebars, modals, form cards) use fixed widths or max-width and shrink only below a breakpoint, instead of fluid percentage columns that make them too wide on large screens and too narrow on medium ones.
- Why: A 12-column grid is a tool, not a requirement; percentage sizing ties unrelated elements to viewport width.
- Applies to: layout
- Check by eye: Resize from 1024 to 1920: a sidebar that balloons, or a card that grows past comfortable width.
- Check by tool: Measure key regions at three viewport widths; flag a sidebar or dialog whose width scales linearly with the viewport.
- Severity when broken: minor
- Source: "Grids are overrated"; high.

### RUI-17 Large elements shrink faster than small ones
- Rule: Sizes are not strictly proportional across breakpoints or across component sizes. A headline that is 2.5 times body size on desktop is closer to 1.5 to 2 times on mobile, and a large button has proportionally more padding than a small one, not the same ratio.
- Why: Proportional scaling makes big things too big on small screens and small things too cramped.
- Applies to: layout, typography
- Check by eye: Mobile headlines that wrap onto four lines; small buttons with padding as generous as the large ones.
- Check by tool: Compare heading-to-body size ratio at 375px and 1440px; flag mobile headings above about 32 to 36px or a ratio identical at both widths. Flag type scales defined in `em`.
- Severity when broken: minor
- Source: "Relative sizing doesn't scale"; high. The example mobile sizes are medium confidence.

### RUI-18 Avoid ambiguous spacing
- Rule: The space between related elements is clearly smaller than the space separating them from the next group: a label is closer to its own field than to the previous field, a heading is closer to the text below than to the section above, list items are tighter than the gaps between lists.
- Why: Proximity is how people infer grouping; equal spacing forces them to work out what belongs together.
- Applies to: layout, forms
- Check by eye: Form labels floating midway between two inputs; headings equidistant from the paragraphs above and below.
- Check by tool: For each label/input pair measure label-to-own-input gap against gap to the preceding input; for headings measure space above against space below; flag when the inner gap is not smaller.
- Severity when broken: major
- Source: "Avoid ambiguous spacing"; high.

### Typography

### RUI-19 Use a hand-picked type scale
- Rule: Font sizes come from a small fixed scale in px or rem, for example 12, 14, 16, 18, 20, 24, 30, 36, 48, 60, 72. Fail on fractional or near-duplicate sizes (15 next to 16, 13.33).
- Why: Too many sizes cause inconsistency; a pure modular ratio gives fractional values and too few useful sizes near body size.
- Applies to: typography
- Check by eye: Text sizes that are nearly but not quite the same.
- Check by tool: List distinct computed `font-size` values across the app; flag more than about 8 to 10 values, non-integer values, and pairs that differ by 1px.
- Severity when broken: minor
- Source: "Establish a type scale"; high.

### RUI-20 Use a robust, legible font family
- Rule: UI text uses a neutral sans-serif (or the system stack) from a family with at least five weights, and fonts designed for headlines (tight letter-spacing, short x-height) are not used for small body text.
- Why: Families with many weights tend to be better crafted, and display faces lose legibility at small sizes.
- Applies to: typography
- Check by eye: Condensed or decorative faces in paragraphs and form labels.
- Check by tool: Read computed `font-family`; check loaded font faces for the weights used, and flag synthesised (faux) bold.
- Severity when broken: minor
- Source: "Use good fonts"; high.

### RUI-21 Keep line length to 45 to 75 characters
- Rule: Paragraph text is constrained to about 45 to 75 characters per line, which is a width of about 20 to 35em, even when its container (or an adjacent image) is wider.
- Why: Long lines make it hard to find the start of the next line.
- Applies to: typography, layout, content
- Check by eye: Paragraphs running the full width of a desktop content area.
- Check by tool: For each text block of two or more lines, divide width by average character width (or count characters on the first rendered line); flag over about 80 or under about 35.
- Severity when broken: major
- Source: "Keep your line length in check"; high.

### RUI-22 Align mixed sizes on the baseline
- Rule: Text of different sizes on one line (a large title with a small action or count beside it) shares a baseline, not a vertical centre.
- Why: The eye reads along the baseline; centred mixed sizes look misaligned.
- Applies to: typography, layout
- Check by eye: A small "View all" link that floats above the bottom of the adjacent heading text.
- Check by tool: For flex rows with children of different `font-size`, flag `align-items: center` where `baseline` is intended; compare baseline positions with range rects.
- Severity when broken: minor
- Source: "Baseline, not center"; high.

### RUI-23 Make line height inversely proportional to size and proportional to line length
- Rule: Small body text and wide columns get a tall line height (about 1.5, up to 2 for very wide text); large headings get a tight one (about 1 to 1.25). Fail when one line-height value is applied to every size.
- Why: Line spacing exists to help the eye return to the next line; big text needs less help, long lines need more.
- Applies to: typography
- Check by eye: Headings with gaping line gaps when they wrap; dense small paragraphs.
- Check by tool: Compute `line-height / font-size` per text style; flag body text under about 1.4, headings of 30px and over above about 1.3, and a single ratio used across all sizes.
- Severity when broken: minor
- Source: "Line-height is proportional"; high. The 1.5, 2 and 1 figures are high; the 1.25 and 1.3 thresholds are my reading.

### RUI-24 Not every link needs a colour
- Rule: In link-dense interfaces (nav, lists, tables, cards), links are distinguished by weight or a darker colour, and ancillary links may show underline or colour only on hover; brand colour and underline are kept for links inside prose.
- Why: When most of the screen is links, colouring all of them destroys the hierarchy.
- Applies to: visual hierarchy, navigation, typography
- Check by eye: A table or sidebar that is a wall of blue.
- Check by tool: Share of visible text nodes that are coloured anchors; flag above about 30 to 40% in an app view. Still verify links in body prose are distinguishable without colour alone.
- Severity when broken: minor
- Source: "Not every link needs a color"; high.

### RUI-25 Align text for readability
- Rule: Text is left-aligned (in LTR languages) by default; centred text is limited to headlines and blocks of two or three lines at most; numbers in table columns are right-aligned; justified text is used only with hyphenation.
- Why: A ragged left edge slows reading, and right-aligned numbers let digits line up for comparison.
- Applies to: typography, layout, content
- Check by eye: Centred paragraphs of four or more lines; a numeric column aligned left with unaligned decimals.
- Check by tool: Flag `text-align: center` on blocks rendering more than 3 lines; flag numeric table cells not `text-align: right|end`; flag `text-align: justify` without `hyphens: auto`.
- Severity when broken: minor
- Source: "Align with readability in mind"; high.

### RUI-26 Adjust letter-spacing only for headlines and all-caps
- Rule: Body text keeps the typeface's default tracking; large headlines set in a text face may be tightened slightly; all-caps text has increased letter-spacing.
- Why: Text faces are spaced for small sizes and look loose when large; capitals lack ascender and descender variety and need air to stay legible.
- Applies to: typography
- Check by eye: Cramped all-caps labels; loose-looking large titles.
- Check by tool: Flag `text-transform: uppercase` with `letter-spacing` of 0 or negative; flag non-zero letter-spacing on body paragraphs. Typical values (about -0.02em for headlines, +0.05em for caps) are my figures, not the book's.
- Severity when broken: minor
- Source: "Use letter-spacing effectively"; high for the rule, low for specific values.

### Colour

### RUI-27 Define a full palette: greys, primary and accents
- Rule: The interface draws on 8 to 10 greys, one (at most two) primary colours with 5 to 10 shades each, and accent colours for semantic states (red for destructive, yellow for warning, green for positive, plus a highlight colour) each with 5 to 10 shades.
- Why: Real UIs need tints for backgrounds, mid shades for fills and dark shades for text in every colour; five swatches cannot supply that.
- Applies to: colour
- Check by eye: Alerts and badges that use the raw button colour for background and text; only one grey for every border, text and surface.
- Check by tool: Extract every colour in computed styles; cluster by hue; check each semantic hue has at least a light tint, a base and a dark shade, and that neutrals have several steps.
- Severity when broken: major
- Source: "You need more colors than you think" (free chapter); high.

### RUI-28 Shades are predefined, not generated ad hoc
- Rule: Every colour in the UI is one of the predefined shades (nine per colour, 100 lightest to 900 darkest, base at 500, with 100 fit for a tinted background and 900 fit for text). Fail on one-off colours and on shades made at runtime with lighten, darken or opacity.
- Why: Ad hoc shades multiply into dozens of near-identical colours and the system dissolves.
- Applies to: colour
- Check by eye: Slightly different blues or greys across screens.
- Check by tool: Count distinct colour values; flag pairs with a very small colour difference (delta E under about 3) and any value absent from the token list.
- Severity when broken: major
- Source: "Define your shades up front" (free chapter); high.

### RUI-29 Keep light and dark shades saturated, and shift hue to change brightness
- Rule: The lightest and darkest shades of a colour are not washed out: saturation rises as lightness moves away from 50%, and a shade may rotate hue by up to 20 to 30 degrees toward a bright hue (yellow 60, cyan 180, magenta 300) to lighten or toward a dark hue (red 0, green 120, blue 240) to darken.
- Why: In HSL, saturation reads weaker at the extremes of lightness, and perceived brightness depends on hue.
- Applies to: colour
- Check by eye: Chalky pale tints and muddy dark shades that no longer look like the brand colour.
- Check by tool: Convert each shade ramp to HSL; flag ramps where saturation falls at both ends or where the lightest tint has saturation far below the base.
- Severity when broken: minor
- Source: "Don't let lightness kill your saturation"; high.

### RUI-30 No pure black; tint the greys
- Rule: The darkest text and surfaces use a very dark grey, not `#000`, and the grey ramp carries a slight consistent temperature (a little blue for cool, a little yellow or orange for warm), with saturation raised at the light and dark ends so the temperature stays constant.
- Why: True black looks unnatural on screens, and tinted greys give the interface a deliberate personality.
- Applies to: colour
- Check by eye: Harsh black text; greys of mixed temperatures (a blue-grey sidebar beside a warm-grey card).
- Check by tool: Flag computed colours equal to `rgb(0,0,0)` for text or backgrounds; compute hue of all neutrals and flag mixed hues across the grey set.
- Severity when broken: minor
- Source: "Greys don't have to be grey"; high.

### RUI-31 Meet contrast: 4.5:1 for normal text, 3:1 for large text
- Rule: Normal text (under about 18px) has at least 4.5:1 contrast against its background and large text at least 3:1.
- Why: The book adopts the WCAG ratios as the floor for legibility.
- Applies to: accessibility, colour, typography
- Check by eye: Light grey placeholder and helper text on white; white text on yellow, light green or light blue.
- Check by tool: Compute contrast ratio for every text node against its effective background.
- Severity when broken: blocker for essential text, major otherwise.
- Source: "Accessible doesn't have to mean ugly"; high.

### RUI-32 Flip the contrast instead of darkening the colour
- Rule: Where white text on a colour would need the colour so dark that the element dominates the page (badges, alerts, secondary panels), the treatment is flipped: dark text of that hue on a light tint. On dark coloured backgrounds, secondary text is made by rotating hue toward a brighter colour (cyan, magenta, yellow), not by pushing towards white.
- Why: It keeps the contrast ratio without making secondary elements the loudest thing on the page.
- Applies to: colour, accessibility, visual hierarchy
- Check by eye: Heavy dark-coloured pills and banners everywhere; or pale buttons with unreadable white text.
- Check by tool: Flag white-on-colour text under 4.5:1; flag multiple large saturated dark fills in secondary components.
- Severity when broken: minor
- Source: "Accessible doesn't have to mean ugly"; high.

### RUI-33 Never rely on colour alone
- Rule: Any meaning carried by colour (status, positive or negative trend, error, chart series, selection) also has an icon, text, shape or a clear lightness difference; for chart series, light versus dark is preferred to different hues.
- Why: Red-green colour blindness makes hue-only distinctions invisible; contrast differences survive.
- Applies to: accessibility, colour, feedback and state, errors
- Check by eye: View in greyscale: can you still tell up from down, error from success, one series from another?
- Check by tool: Render with a greyscale or deuteranopia filter and diff; flag status elements with no icon or text; flag error fields whose only change is border colour.
- Severity when broken: major
- Source: "Don't rely on color alone"; high.

### Depth

### RUI-34 One light source, from above
- Rule: All shadows and edge highlights are consistent with light from above: raised elements have a lighter top edge and a shadow below with a small vertical offset; inset elements (wells, inputs, checkboxes) have an inner shadow at the top and a lighter bottom edge. Fail on shadows pointing in different directions or on symmetric glows around raised elements.
- Why: People read depth from light cues; inconsistent cues look wrong.
- Applies to: visual hierarchy, other
- Check by eye: Shadows that spread evenly on all sides or go upwards; mixed directions in one view.
- Check by tool: Parse computed `box-shadow`; flag outer shadows with zero or negative y-offset and non-zero blur, and a mix of offset signs across elements.
- Severity when broken: minor
- Source: "Emulate a light source"; high.

### RUI-35 Use a fixed elevation scale and map it to the z-axis
- Rule: Shadows come from a set of about five; small tight shadows for slightly raised things (buttons), medium for dropdowns and popovers, the largest for modals. An element nearer the user never has a smaller shadow than one it sits on top of.
- Why: Shadow size is the position on the z-axis; an arbitrary or inverted scale breaks the layering model.
- Applies to: visual hierarchy, feedback and state
- Check by eye: A card with a bigger shadow than the dialog above it; every element with the same heavy shadow.
- Check by tool: Collect distinct `box-shadow` values (flag more than about 5 to 6); compare blur radius against `z-index` or stacking order and flag inversions. Example values cited by a third-party digest (0 1px 3px, 0 4px 6px, 0 5px 15px, 0 10px 24px, 0 15px 35px) are illustrative.
- Severity when broken: minor
- Source: "Use shadows to convey elevation"; high for the rule, medium for the example values.

### RUI-36 Change shadow on interaction
- Rule: Where shadows are used, state changes follow the physical model: a dragged item gains a larger shadow, a pressed button loses or reduces its shadow.
- Why: Movement on the z-axis is an immediate, wordless feedback signal.
- Applies to: feedback and state
- Check by eye: Drag a row or card and press a raised button; nothing changes.
- Check by tool: Compare computed `box-shadow` in `:active` and while dragging against rest state.
- Severity when broken: minor
- Source: "Use shadows to convey elevation"; high.

### RUI-37 Build shadows in two parts, and avoid heavy single shadows
- Rule: Prominent shadows combine a large, soft, offset shadow (direct light) with a small, tight, darker one (ambient occlusion), the tight one fading as elevation grows. Fail on a single dark, hard-edged or large-spread shadow.
- Why: One opaque blur looks dirty and dated; the two-part form matches how real objects shade.
- Applies to: other
- Check by eye: Muddy grey halos around cards.
- Check by tool: Flag `box-shadow` with alpha above about 0.25 to 0.3 and large blur, or with large spread; note whether elevated elements use a two-layer shadow.
- Severity when broken: minor
- Source: "Shadows can have two parts"; high for the rule, medium for the thresholds.

### RUI-38 Depth without shadows: lighter is closer; overlap creates layers
- Rule: In flat designs, raised elements are lighter than their background and inset elements darker; overlapping elements (a card crossing a section boundary, stacked avatars) are separated by an offset and, for images, a ring in the background colour.
- Why: Colour value alone signals distance, and overlap is the strongest layering cue.
- Applies to: visual hierarchy, layout
- Check by eye: Cards darker than the page on a light theme reading as holes; overlapping avatars that merge.
- Check by tool: Compare card background lightness to page background; flag overlapping images without a border or outline matching the background.
- Severity when broken: minor
- Source: "Even flat designs can have depth", "Overlap elements to create layers"; high.

### Images

### RUI-39 Text over images has consistent contrast
- Rule: Text placed on a photo sits on a treatment that evens out the background: a dark or light overlay, reduced image contrast, a colourised image (desaturated with a colour in multiply), or a soft text shadow with large blur and no offset. Fail if any part of the text crosses both light and dark image areas untreated.
- Why: Photos have dynamic light and dark regions, so no single text colour works across them.
- Applies to: accessibility, colour, content
- Check by eye: Hero headlines where some words disappear into the photo; check with several different images.
- Check by tool: Sample pixels behind the text's bounding box from a screenshot and compute min and max contrast against the text colour; flag when the minimum is below 4.5:1 (3:1 for large text) or no overlay or text-shadow exists.
- Severity when broken: major
- Source: "Text needs consistent contrast"; high.

### RUI-40 Show every asset at its intended size
- Rule: Icons drawn for 16 to 24px are not scaled up to 3 or 4 times as feature illustrations (put them at native size inside a shape with a tinted background instead); full-app screenshots are not shrunk until their text is unreadable (take them at a smaller viewport, crop a part, or simplify); logos and icons are redrawn simplified for favicon sizes.
- Why: Detail level is tied to size: enlarged small icons look chunky, shrunken screenshots look busy.
- Applies to: content, visual hierarchy
- Check by eye: Clunky giant line icons on marketing pages; screenshots with 4px text.
- Check by tool: Flag SVG icons rendered at more than about 2 times their viewBox size; flag raster images rendered below about 50% of natural size whose alt or context marks them as screenshots.
- Severity when broken: minor
- Source: "Everything has an intended size"; high.

### RUI-41 Contain user-uploaded images
- Rule: User-supplied images sit in fixed-size, fixed-ratio containers cropped with cover, and have a subtle inner shadow or semi-transparent inner border so an image that matches the page background does not bleed into it.
- Why: You cannot control the dimensions, quality or colours of uploads, so the layout must.
- Applies to: layout, content
- Check by eye: Grids whose rows jump in height; a white-background logo or photo with no visible edge on a white card.
- Check by tool: Flag `img` in lists or grids without fixed dimensions or `aspect-ratio` plus `object-fit: cover`; test with tall, wide and white images.
- Severity when broken: major
- Source: "Beware user-uploaded content"; high.

### RUI-42 Use good photography or none
- Rule: Photos are professional or good-quality stock; a design that depends on photography does not ship with placeholder or phone-snapshot imagery.
- Why: Poor photos drag down an otherwise sound design.
- Applies to: content
- Check by eye: Low-resolution, badly lit or generic placeholder images.
- Check by tool: Flag images whose natural size is below rendered size times device pixel ratio.
- Severity when broken: minor
- Source: "Use good photos"; high.

### Finishing touches

### RUI-43 Use fewer borders
- Rule: Separation between elements comes first from spacing, a background colour difference or a shadow; borders are the exception. Fail when nested boxes, rows and sections are all outlined.
- Why: Too many borders make a design busy and cluttered.
- Applies to: layout, visual hierarchy
- Check by eye: Boxes inside boxes; tables with full grid lines; every section ruled off.
- Check by tool: Count elements with a visible border as a share of visible containers; flag bordered elements nested three or more deep.
- Severity when broken: minor
- Source: "Use fewer borders"; high.

### RUI-44 Design the empty state
- Rule: A view with no user content yet shows an explanation, ideally an image or illustration, and a prominent call to action for the first step; controls that only make sense with data (filters, tabs, sort, bulk actions) are hidden until there is data.
- Why: The empty state is the first thing a new user sees of a feature, so it is the feature's first impression.
- Applies to: onboarding, feedback and state, content
- Check by eye: A blank table with headers and "No results", or a bare page with a filter bar and nothing else.
- Check by tool: Load each list view with zero records; assert a call-to-action element exists and filter or tab controls are absent.
- Severity when broken: major
- Source: "Don't overlook empty states"; high.

### RUI-45 Replace browser and convention defaults where they add nothing
- Rule: Recurring default treatments get a deliberate version: icons (checkmarks, arrows) for bullet lists where they fit, brand-coloured custom checkboxes and radios, styled quotation marks on testimonials, a considered link style.
- Why: Defaults are where an interface looks unfinished; small upgrades are cheap.
- Applies to: visual hierarchy, forms, content
- Check by eye: Raw browser checkboxes and disc bullets inside an otherwise styled product.
- Check by tool: Flag `input[type=checkbox|radio]` with default `appearance` and no `accent-color`.
- Severity when broken: minor
- Source: "Supercharge the defaults"; high.

### RUI-46 Bland surfaces get an accent or background treatment, in low contrast
- Rule: Where a screen feels flat, the fix is a restrained one: a coloured accent border (top of a card, side of an alert, under the active nav item, top of the page), a different background colour for a section, a gradient between hues no more than about 30 degrees apart, or a low-contrast pattern or shape. Fail when the decoration competes with content.
- Why: A small amount of colour adds finish without needing illustration skill, while loud decoration damages hierarchy.
- Applies to: visual hierarchy, colour
- Check by eye: Alerts indistinguishable from cards; gradients between clashing hues; patterns that reduce text legibility.
- Check by tool: Parse `linear-gradient` stops and flag hue difference over about 30 to 40 degrees; re-run text contrast over patterned backgrounds.
- Severity when broken: minor
- Source: "Add color with accent borders", "Decorate your backgrounds"; high.

### RUI-47 Enrich conventional components when content deserves it
- Rule: Dropdowns, tables and choice lists carry hierarchy where the content has it: two-line menu items with supporting text or icons, table cells that combine related columns (name with secondary line, avatar), radio groups for important choices presented as selectable cards.
- Why: A plain list of links or a one-datum-per-column table wastes the chance to rank information.
- Applies to: visual hierarchy, forms, navigation
- Check by eye: Wide tables where several low-value columns could merge under the primary column; a plan picker built from bare radio dots.
- Check by tool: none
- Severity when broken: minor
- Source: "Think outside the box"; high.

### Consistency and process

### RUI-48 One personality, applied consistently
- Rule: Border radius, typeface, colour and tone of copy agree with each other and are consistent across the product: one radius scale (no mix of square and pill corners), one typeface personality, copy tone matching the visuals.
- Why: Personality comes from these few choices; mixing them reads as unintentional.
- Applies to: visual hierarchy, copy, other
- Check by eye: Sharp-cornered cards with fully rounded buttons; playful rounded type with stiff legal copy.
- Check by tool: Collect distinct computed `border-radius` values on buttons, inputs and cards; flag more than about 3 to 4 values or a mix of 0 and large radii.
- Severity when broken: minor
- Source: "Choose a personality"; high.

### RUI-49 Constrain every stylistic property to a system
- Rule: Font size, font weight, line height, colour, margin, padding, width, height, box shadow, border radius, border width and opacity each draw from a short predefined list.
- Why: Deciding from a short list is faster and prevents drift; unlimited choice produces inconsistency.
- Applies to: other, research and process
- Check by eye: Slight inconsistencies between screens built at different times.
- Check by tool: For each listed property, count distinct computed values across the app and compare with the token list; report the off-system values.
- Severity when broken: major
- Source: "Limit your choices"; high.

### RUI-50 Do not ship UI for features that do not exist
- Rule: A screen contains no controls, nav items or placeholders for functionality that is not built ("coming soon" tabs, dead buttons), and a feature is designed around its real function, not around an app shell.
- Why: Design the smallest useful version; implied features are broken promises and clutter the hierarchy.
- Applies to: flows, navigation
- Check by eye: Disabled or dead items with no explanation; a full sidebar nav for a product with two working screens.
- Check by tool: Crawl for links and buttons with no handler, `href="#"` or permanent `disabled`.
- Severity when broken: major
- Source: "Start with a feature, not a layout", "Don't design too much"; high.

### RUI-51 The design must hold in greyscale
- Rule: With colour removed, the screen's hierarchy and grouping remain clear from spacing, size, weight and contrast.
- Why: The book advises designing without colour first so that hierarchy does not lean on it; a reviewer can use the same test in reverse.
- Applies to: visual hierarchy, colour, research and process
- Check by eye: Desaturate the screenshot and repeat the squint test.
- Check by tool: Apply `filter: grayscale(1)` and capture; compare contrast between primary action and its neighbours.
- Severity when broken: minor
- Source: "Detail comes later"; high for the practice, medium as a review test.

## Review questions

1. If I blur the screen, what are the first, second and third things I notice, and are they the right three?
2. Is hierarchy carried by weight and colour, or only by size?
3. How many text colours, weights and sizes are in this view, and is each on a defined scale?
4. Is there exactly one primary action here, and are secondary and tertiary actions visibly quieter?
5. Is any destructive action louder than its place in the flow justifies?
6. Could any label be removed, or merged into its value?
7. Is every gap inside a group smaller than the gap around the group?
8. Are all margins, paddings and sizes on the spacing scale, with no near-miss values?
9. Does anything stretch to fill width it does not need (inputs, paragraphs, cards)?
10. Are paragraphs 45 to 75 characters wide, with line height suited to their size and width?
11. Is any multi-line text centred, any numeric column left-aligned, any all-caps text untracked?
12. Is there grey text or reduced-opacity text on a coloured background?
13. Does every status colour have a tint, a base and a dark shade, and does anything depend on hue alone?
14. Does text meet 4.5:1 (3:1 large), including on tinted panels and over images?
15. Do shadows agree on one light direction and one elevation scale, and does the top layer have the biggest shadow?
16. Could spacing, a background change or a shadow replace this border?
17. What does this screen look like with zero data, and does it tell the user what to do next?
18. What happens to the layout with a tall, a wide and a white user-uploaded image?
19. Is any icon or screenshot displayed far from the size it was drawn for?
20. On mobile, did headings and padding shrink more than body text did?

## Anti-patterns

- Everything emphasised: equal size, weight and colour across all text.
- Size-only hierarchy: giant headings, tiny secondary text, one weight.
- Label-colon-value dumps of database fields.
- Document-outline styling: big `h1` page titles on app screens because they are `h1`.
- Semantic button styling: every action filled; red delete buttons everywhere.
- Grey (or semi-transparent white) text on coloured backgrounds.
- Ambiguous spacing: labels equidistant from two fields, headings equidistant from two sections.
- Magic numbers: 13px, 15px, 17px spacing and font sizes off any scale.
- Fill-the-screen layout: full-width forms and paragraphs on wide viewports.
- Percent-grid everything: sidebars and cards that scale with the viewport.
- Proportional scaling: `em`-based type and padding that keep desktop ratios on mobile.
- Centred long text; justified text without hyphenation; left-aligned number columns.
- One line-height for all sizes.
- Wall of blue: every link in a link-dense UI coloured.
- Five-swatch palette; lighten and darken on the fly; dozens of near-identical greys.
- Washed-out tints and muddy dark shades; pure black text.
- Colour-only status and trend indicators.
- Symmetric glows, inconsistent shadow directions, one heavy shadow for everything.
- Boxes within boxes; full-grid tables.
- Scaled-up 16px icons; shrunken full-page screenshots.
- Text straight on a photo.
- Uncontained user images that break grids or vanish into the background.
- Blank empty states with live filters and no call to action.
- Unstyled browser defaults in a styled product.
- UI for features that are not built.

## Dated or contested

- Contrast floor. The book uses WCAG 2.0 AA (4.5:1 and 3:1). Keep it, and add what the book leaves out: 3:1 for non-text UI such as input borders, focus indicators and icons (WCAG 2.1, 1.4.11). The authors' own illustrations sometimes use light grey tertiary and placeholder text that would fail 4.5:1; hold tertiary text to the ratio regardless. APCA is a contested successor and not yet a standard.
- "Use fewer borders" versus accessibility. Removing borders from inputs and relying on a faint background fill or shadow can fail the 3:1 non-text contrast requirement. Apply the rule to layout containers, not to the boundaries of form controls.
- "Not every link needs a colour" and hover-only underlines. Fine for nav and link-dense lists; for links inside body text WCAG 1.4.1 requires a non-colour cue, and hover-only cues do not exist on touch. Keep underlines in prose.
- Hiding labels and visually hiding headings. "Labels are a last resort" is about data display. Form inputs still need a visible, persistent label; placeholder-as-label is rejected by most usability sources. Hidden section headings must remain in the accessibility tree.
- Quiet destructive actions. Still sound, but pair it with a confirmation or undo, and never make the destructive option the visually primary one by accident.
- HSL. The book recommends HSL over hex. HSL is not perceptually uniform (which is why the book needs its saturation and hue-rotation corrections); today OKLCH or LCH gives even lightness steps directly. Keep the goal (hand-tuned, predefined shades), update the tool.
- "Never use `em`" and pixel thinking. The book's values are px on a 16px base. Use `rem` so user font-size preferences are respected (WCAG 1.4.4), and note that fluid `clamp()` type achieves "large elements shrink faster" without breakpoints, provided the minimum is hand-picked.
- "Grids are overrated" predates widespread CSS Grid, container queries and `minmax()`. The point (size by content need, use max-width) stands; the tooling to do it is now the grid itself.
- "Start around 400px" for mobile-first. Still a fair starting canvas, but test down to 320px (WCAG reflow) and at 200% zoom.
- "Helvetica or the system stack" and "ten or more styles" as a quality filter were heuristics for 2018 font directories; variable fonts make the count meaningless. Judge legibility at size directly.
- Custom checkboxes and radios ("supercharge the defaults"). Rebuilding native controls often breaks keyboard and screen reader behaviour; prefer `accent-color` or styling the native input.
- Decorative backgrounds, colourised photos and accent borders are style of their period. Treat them as optional remedies for a flat design, never as requirements, and re-check contrast after applying them.
- Selectable cards in place of radios must keep radio semantics (`role`, grouping, arrow-key behaviour, visible focus).
- Dark mode is barely covered by the book. Its depth rules ("lighter is closer") transfer; its shadow advice does not, since shadows are weak on dark surfaces and elevation is shown with lighter surface colours instead.
- The book is about visual design only. It says nothing on interaction flows, performance, motion or content strategy, and its accessibility coverage is limited to contrast and colour-blindness; do not treat a pass on these rules as a usability or accessibility pass.
