# Anti-patterns

Named failures, merged across the sixteen resources. One line each: the name, how to recognise it, the sources. Where resources use different names for the same failure, the names are joined with a slash. Source names are the ones listed at the top of `principles.md`.

The last section, "The review itself", holds failures of the reviewer and of the reasoning behind a flow, which fit none of the eight product areas.

## First glance

- **Getting off on the wrong foot**: the entry screen does not say what this is, what can be done or where to start. KRUG, ROCKET
- **Mission statement as welcome / motto as tagline**: aspiration or a slogan sits where a plain description of the product should be. KRUG
- **Home page land grab**: promotions from every department crowd out identity and starting points. KRUG
- **Sizzle in the way**: splash screen, hero imagery or animation stands before the task. KRUG
- **Popup on arrival**: a modal appears before the content, straight after sign-in or on top of another modal. NNG
- **Sign-up wall / login wall / setup wall**: registration, configuration or account creation is demanded before any value is shown, including forced registration at checkout. TIDWELL, LUKEW, NNG, FORMS
- **Manual first / deck-of-cards tutorial**: swipe-through slides, a mandatory tour or instructions come before first use. LAWS, NNG, TIDWELL
- **Push revelation**: tips, help or "what's new" are thrown at launch with no relation to the task in hand. NNG
- **Interrogation / premature questions**: wizards and prompts ask what could be defaulted, remembered or judged only later. COOPER, TIDWELL
- **Unclassifiable screen**: overview, detail and editing get equal weight, so the screen has no main job. TIDWELL
- **Metric dump dashboard**: everything measurable is shown and nothing is actionable. TIDWELL
- **Featuritis**: accumulated additions bury the primary tasks. NORMAN
- **Edge-case-driven design**: rare cases carry the same visual and structural weight as the daily path. COOPER
- **Implementation-model interface / incoherent system image**: screens, labels and steps mirror the database, API or file system, or different screens imply different models of the same objects. COOPER, NORMAN
- **Metaphor straitjacket**: behaviour is bent to fit a real-world analogy. COOPER
- **Reinventing the wheel / mental model conflict**: a familiar pattern is replaced or relocated for novelty. KRUG, LAWS, COOPER
- **Mixed conventions**: a new pattern appears in one place while the old one remains elsewhere. NORMAN
- **Consistency worship**: something unclear is kept because it matches the rest. KRUG
- **Sudden redesign**: the interface changes with no opt-in, preview or way back. LAWS
- **False floor / false bottom**: the first screenful looks like the whole page and nothing signals more below. NNG, LAWS
- **Hidden in plain sight**: the needed control is present but too subtle, too low or too ad-like to be noticed. ROCKET
- **Banner blindness bait**: real content is styled or placed like an advert, or essentials sit in the right rail. NNG, LAWS
- **Hidden costs and hidden phone number**: price, totals, limits or contact details are buried or delayed. KRUG
- **Beauty masking**: polish is accepted as proof that the screen is usable. LAWS

## Navigation

- **Lost in place / faint "you are here"**: no page title, no current-item highlight, no breadcrumbs, or a cue too subtle to notice. KRUG, TIDWELL, NORMAN
- **Name mismatch**: the page heading differs from the link that led to it. KRUG
- **Lost in the lower levels**: careful top-level navigation, improvised deeper levels. KRUG
- **Hamburger on desktop**: navigation hidden behind an icon where there is room to show it. NNG
- **Hover mega-nav / multilevel cascading menu / collapsing cascade**: nested menus that open on hover, need precise steering and close when the pointer cuts a corner. NNG, A11Y, MIND, FORMS
- **Hover-dependent UI**: controls, labels or content that appear only on mouse-over, so touch and keyboard users never meet them. KRUG, NNG, TIDWELL
- **Select as navigation / submit on change**: a select or radio navigates or submits the moment its value changes. A11Y, FORMS
- **Tabs that are not tabs / fake tabs**: no selected state, a selected tab detached from its panel, or tab-styled links that load pages. KRUG, A11Y
- **Tabs for comparison**: content people need side by side is split across tabs, or tab rows are stacked. NNG
- **Hidden essentials**: content most users need sits in a closed accordion, a later tab or a later carousel slide. TIDWELL
- **Junk-drawer category**: "Other", "Misc" or "More" holds important items. TIDWELL
- **Navigational excise / pogo-sticking**: one job requires hopping between pages, tabs and panes, or returning to a hub between every sibling. COOPER, TIDWELL
- **Dead-end page**: a reduced-navigation page with no way out but the browser. TIDWELL
- **Broken Back**: Back restarts the flow, skips a level or is disabled. NNG
- **Stateless URL**: a view that cannot be linked, bookmarked or reached again by Back. TIDWELL
- **Session-history breadcrumbs**: a trail that repeats the visit history where it should show the hierarchy. NNG
- **Fancy search**: search is renamed, carries options or instructions, has an icon and no button, sends users to a separate advanced page, or returns results that forget the query. KRUG, FORMS
- **Infinite scroll by default**: a goal-directed list with no "load more", an unreachable footer and a lost position. A11Y, FORMS
- **Wandering controls / swapped buttons**: the same actions change order or position between states or sibling screens. TIDWELL, MIND
- **Split-personality shortcut**: one key, gesture or position does different things in different contexts. TIDWELL
- **Scattered settings**: settings spread across places with mixed save models. TIDWELL
- **Expert-only cockpit**: unlabelled icons and shortcuts with no learnable, browsable route. COOPER
- **Training wheels left on**: beginner scaffolding that regular users cannot remove. COOPER
- **Three-click rule**: steps are counted and capped while the thought each click takes goes unmeasured. KRUG
- **Magic number seven**: a menu is capped at seven items on the authority of Miller. LAWS
- **Mobile amputation**: features are removed on small screens when they should be reprioritised. KRUG
- **Shrunken desktop**: multi-column layout, tiny targets and heavy typing on a phone. TIDWELL
- **Chrome-heavy mobile screen**: bars and banners leave little room for content. NNG
- **Zoom lock and deep-link bounce**: pinch zoom is disabled, or a deep link redirects to a mobile home page. KRUG, A11Y

## Forms

- **Placeholder as label / disappearing label**: the field's only name vanishes on focus or first keystroke. KRUG, NNG, A11Y, COPY, FORMS, TIDWELL, LUKEW, MICRO
- **Rule-in-placeholder**: format or constraints sit in the placeholder and vanish while typing. MICRO
- **Echo placeholder**: the placeholder repeats the label or says "Enter your ...". MICRO
- **Float label**: a placeholder that shrinks and moves, leaving no room for a hint or an error. FORMS
- **Bottom-border or borderless field**: an input that does not look like one. FORMS
- **Decorated form**: boxes, rules and backgrounds are louder than the labels and inputs. LUKEW
- **Multi-column form**: unrelated fields side by side, breaking the single path down the page. FORMS, LUKEW
- **Database-driven form**: fields in schema order with schema names. LUKEW
- **Nosy form / unexplained ask**: data the task does not need, or a phone number, birth date or permission requested with no reason. KRUG, MICRO
- **Arbitrary completeness**: fields are required that the task does not need now. COOPER
- **Asterisk soup**: every field starred, a legend to explain the stars, or optional fields unmarked beside starred ones. FORMS, LUKEW
- **Unexplained optional field**: a field people read as required and abandon at. LUKEW
- **Tooltip help**: essential guidance behind a hover or a question-mark icon. FORMS, A11Y
- **Help everywhere**: every field carries help text because the labels are unclear. LUKEW
- **Hidden rule**: password or format requirements are revealed only by an error. MICRO
- **Confirm-password or confirm-email field**: typing twice where a reveal or a read-back would do. FORMS, LUKEW, A11Y
- **Masked password with no reveal**: the user cannot check what they typed. LUKEW, A11Y
- **Disabled submit**: a greyed button that will not say what is missing. FORMS
- **Premature validation / live validation**: errors on focus, on an empty blur or mid-typing, or green ticks while typing. NNG, LUKEW, FORMS
- **Inconsistent ticks**: success marks on some valid fields and not on others. LUKEW
- **Native validation bubbles**: browser-worded messages, one at a time, inconsistent across browsers. FORMS
- **Error page**: validation failures reported on a separate page or with the answers cleared. LUKEW
- **Validate-and-reject**: any input is accepted and then refused, where a constraint or a picker could have prevented it. NORMAN
- **Data-integrity bullying**: input is rejected and the flow halted to protect the database. COOPER
- **Meek compliance**: an absurd value is executed without question. NORMAN
- **Format police**: valid input rejected over spaces, dashes or case; "no dashes or spaces" instructions. KRUG, TIDWELL, LUKEW
- **maxlength wall and input masks**: keystrokes silently ignored or rewritten. FORMS
- **Split inputs for one value**: several boxes for a card number, code or date that break paste and autofill. FORMS, LUKEW
- **Number input for a code**: spinners, lost leading zeros and dropped characters. FORMS
- **Dropdown by default**: a select for two to four options, for a date, for card type or for 200 countries. FORMS, LUKEW
- **Recall and type**: a text box where known values could have been listed. MIND
- **Complexity pushed to the user**: asking for what the system knows, strict formats, no defaults. LAWS
- **Autofocus on load**: the page jumps past its own title. FORMS
- **Auto-tabbing**: focus is moved for the user between parts of a value. FORMS
- **Forgot-password link in the tab path**: it sits between the password field and the sign-in button. FORMS
- **Competing submit buttons**: several submits in one form, so Enter fires the wrong one. FORMS
- **Reset button**: one click destroys the whole form. NNG, FORMS, LUKEW
- **Equal-weight buttons**: Submit and Cancel look identical, or Cancel comes first. LUKEW
- **Wandering or far-flung primary button**: the primary action is off the line of the fields, far from the last field, or moves between steps. FORMS, LAWS
- **Controls that lie**: round checkboxes, links dressed as buttons, buttons dressed as links. FORMS
- **Nested fieldsets**: the outer question is never announced. FORMS
- **The everything page**: one long form for a multi-part task, with sections that apply only to some users. FORMS
- **Paginated sign-up posing as onboarding**: the same fields spread over screens with no gain. LUKEW
- **Everything exposed**: all branches of a choice shown at once, disabled. LUKEW
- **Ambiguous tabs**: mutually exclusive groups of fields with no sign of which will be submitted. LUKEW
- **Silent account**: an account created behind the scenes that the person cannot find again. LUKEW
- **Inner scroll area**: a scrolling region inside a filter panel or form. FORMS
- **`accept` as error prevention**: greyed-out files in the picker with no explanation. FORMS
- **Drop zone with no file picker**: or an upload with no per-file progress and no remove. FORMS
- **Add-another that loses focus**: a repeating group that leaves focus nowhere or duplicates ids. FORMS
- **Sticky bars and animation over a long form**: decoration used to paper over length. FORMS

## Feedback and errors

- **Silent action / dead click**: no visible acknowledgement within a tenth of a second, followed by repeated clicks and double submission. NORMAN, MIND
- **Silent wait / naked spinner / dead air**: a frozen interface, a blank screen, or an indeterminate loader on a wait of many seconds with no words, estimate or cancel. COOPER, MIND, NNG, TIDWELL, COPY, MICRO, LAWS
- **Lying progress bar**: it resets per phase, stalls at 100 percent or reports false precision. MIND
- **Suspiciously instant**: a consequential result with no sign that any work was done. LAWS
- **Frame-only skeleton**: header and footer around a blank middle that looks broken. NNG
- **Premature "No results"**: the empty message shows while data is still loading. NNG
- **Blank slate / blank empty state**: an empty list or canvas with nothing, or "No data", that cannot be told from loading or failure and offers no first action. COOPER, NNG, COPY, MICRO, RUI
- **Silent success / flat ending**: an action or flow completes with no confirmation, no visible change and no next step. COPY, MICRO, LAWS
- **Looks-the-same next page**: the result is so like the previous screen that users think nothing happened. MIND
- **Change blindness**: an update happens far from the user's focus, or several happen at once. LAWS, MIND
- **Reporting normalcy**: "Operation completed successfully. OK". COOPER
- **Stopping the proceedings**: a blocking message for something trivial, normal or the software's own problem. COOPER
- **Burdening the user with internals**: tokens, timeouts, sync state and internal status surfaced as the user's problem. COOPER
- **Backseat-driver feedback**: so many notifications that all are ignored. NORMAN
- **Signal without message**: a badge or alert that does not say what or where. NORMAN
- **Uninformative feedback**: "Done", "Error", a beep, a bare status code. NORMAN
- **Generic error**: "An error occurred", "Invalid input", or one catch-all message for every failure. NNG, FORMS, MICRO, TIDWELL
- **Blaming error**: "invalid", "illegal", "you failed to", exclamation marks, an OK button and no route to recovery. COOPER, NORMAN, COPY, MICRO
- **Far-corner error**: the message sits away from the control that caused it, in muted colour. MIND, TIDWELL
- **Error by tooltip or toast only / fading feedback**: a must-fix error, or the only copy of some information, that is hidden or vanishes on a timer. NNG, LUKEW, FORMS, A11Y
- **Dead-end error**: "Something went wrong" with no way forward and no statement that there is none. COPY, MICRO
- **Bare 404**: status text with no explanation, navigation or links. MICRO
- **Routine confirmation / cry-wolf confirmation**: "Are you sure?" on frequent or reversible actions, dismissed by reflex. COOPER, MIND, TIDWELL, NORMAN, NNG
- **Yes/No confirmation that hides the object**: the dialog restates nothing, and its buttons can only be understood by reading the body. NNG, NORMAN, MICRO
- **No undo**: a destructive action whose reversal is feasible and absent. NORMAN
- **Fleeting undo**: the only way back is a snackbar that vanishes in seconds. NNG
- **Punished exploration**: a curious click costs data or leaves no way back. TIDWELL
- **Commit to see**: no preview before publish, send or bulk apply. TIDWELL
- **Timeout that eats work / software amnesia**: session expiry, navigation or a failed submit discards input; preferences and last-used values are forgotten. NORMAN, COOPER
- **Unsaved-changes dialog**: the user is made to manage the copy in memory against the copy on disk. COOPER
- **Typing hijack**: autosave or validation drops keystrokes, moves the caret or takes focus. MIND
- **Hidden mode**: the same control does different things with no strong indicator. NORMAN, MIND
- **Invisible state**: no indication of saved, selected, current location or mode. NORMAN
- **Flip-flop button**: a caption that might be the current state or the action. COOPER
- **Capture trap**: a rare, consequential flow begins exactly like a frequent one. NORMAN
- **Silent automation**: the system acts or fails in the background and says nothing. NORMAN
- **Modal excise / trapping mode / flow breakers**: the main work sits in dialogs, dialogs spawn dialogs, or a modal locks out the product and loses work on exit. COOPER, TIDWELL, LAWS
- **Vanishing instructions**: guidance closes as soon as the user starts following it. MIND
- **Memory test / memory burden**: a value shown on one screen is required on another, or the user must recall codes and formats the system knows. MIND, LAWS, NORMAN

## Copy

- **Happy talk / marketese**: welcome, self-praise and superlatives the user has to filter. KRUG, NNG
- **Cute or clever naming**: a coined label where the plain word exists. KRUG
- **Geek speak / internal vocabulary leak**: code names, enum values, error codes and database terms in user-facing text. MIND, COPY, MICRO
- **Robot voice**: "Authentication failed", "Operation completed successfully". MICRO
- **Synonym drift**: two words for one concept, or one word for two. MIND, COPY, MICRO
- **Generic buttons**: "OK", "Submit", "Yes", "Next", "Done", "Continue" where a specific verb and object exist. COPY, MICRO, FORMS
- **Title and button mismatch**: the dialog is called one thing and its button says another; "Cancel / Cancel" on a cancel action. COPY, MICRO
- **Negative toggles**: "Don't show" or "Disable" labels whose on state means off. COPY
- **"Learn more" / "Click here"**: links and buttons with no meaning out of context. NNG, MICRO
- **Clickbait or insincere link**: the label promises one thing and delivers another. NNG
- **Wall of text**: unstructured prose where a list, table or headings were needed, skimmed down the left edge. MIND, NNG, LAWS
- **Wall of instructions / wall of words**: a paragraph nobody reads standing in for a better interaction. KRUG, COPY
- **Telegraphic text**: cut for concision and never made conversational again. COPY
- **Voice whiplash**: a friendly product whose errors, billing and legal screens sound like another company, or brand voice forced into a tense moment. COPY
- **Forced cool**: jokes in errors, cute loaders seen daily, cleverness that hides the message. MICRO
- **Reflexive apology**: "Sorry" and "please" on every field error. COPY
- **Faux sincerity**: "your call is important to us". KRUG
- **Company-centred motivation / organisation-only text**: "Help us improve", "Subscribe to our newsletter", or copy that pushes the company's goal against the person's. MICRO, COPY
- **Fine print after the button / asterisk distrust**: conditions, reassurance or qualifiers placed below the commit control or in a footnote. MICRO, COPY
- **Text in an image**: instructions or labels a screen reader cannot read and a translator cannot reach. MICRO
- **Interrupting without value**: notifications that announce where they should help the person act. COPY
- **Shouting caps and centred paragraphs**: typography that defeats automatic reading. MIND

## Visual

- **Everything emphasised / flat page**: equal size, weight and colour across the screen, or emphasis so widespread that nothing stands out. RUI, KRUG, LAWS, TIDWELL
- **Size-only hierarchy**: giant headings, tiny secondary text, one weight. RUI
- **Document-outline styling**: a big page title on an app screen because it is an `h1`. RUI
- **Twin primaries / competing primaries**: two or more equally loud calls to action, or a destructive default. TIDWELL, LAWS
- **Semantic button styling**: every action filled; red delete buttons everywhere. RUI
- **Delete beside save / ejector seat lever**: a destructive control touching a routine one. COOPER, MIND, NORMAN, LAWS
- **Lookalike controls**: rows of identical buttons or icons that differ only by a small label. NORMAN
- **Mystery clickability / hidden pliancy / Norman door**: clickable things that look inert, inert things that look clickable, or a control whose look suggests the wrong action. KRUG, COOPER, NORMAN, TIDWELL
- **Mystery icon / mystery meat**: an unlabelled pictogram with no established meaning, or core actions simplified into abstraction. MIND, NNG, LAWS, TIDWELL
- **Ambiguous spacing / floating heading / false grouping**: a label or heading equidistant between two blocks, uniform gaps, or boxes and styles that group unrelated things. RUI, KRUG, LAWS, TIDWELL
- **Arbitrary mapping**: controls far from, or ordered differently from, what they control. NORMAN
- **Off-scale values**: 13px, 15px, 17px spacing and type that sit on no scale. RUI
- **Fill-the-screen layout**: full-width forms, paragraphs and cards on wide viewports; percentage grids that scale sidebars with the window. RUI
- **Proportional scaling**: desktop ratios of type and padding kept on mobile; icons scaled up or screenshots shrunk far from their drawn size. RUI
- **Centred long text**: also justified text without hyphenation, left-aligned number columns and one line-height for every size. RUI, MIND
- **Small pale type**: undersized, low-contrast body text. KRUG
- **Grey text on colour**: grey or semi-transparent white text on a coloured background. RUI
- **Wall of blue**: every link coloured in a link-dense interface. RUI
- **Starved palette**: five swatches, shades lightened and darkened on the fly, dozens of near-identical greys, washed-out tints. RUI
- **Decorative red**: the error colour spent on ordinary emphasis. MIND
- **Shimmering pair**: saturated opponent colours as text and background. MIND
- **Incoherent depth**: symmetric glows, shadows from different directions, one heavy shadow for everything. RUI
- **Boxes within boxes / visual noise**: borders, full-grid tables and decoration that must be decoded or ignored. RUI, COOPER
- **Text straight on a photo**: no overlay or treatment to hold contrast. RUI
- **Uncontained user images**: uploads that break the grid or vanish into the background. RUI
- **Label-colon-value dump**: database fields listed as label and value with no hierarchy. RUI
- **Unstyled browser defaults**: default bullets, borders and controls in an otherwise styled product. RUI
- **Postage-stamp target**: a small or crowded control, or one whose label or padding is not clickable. MIND, NNG, LAWS
- **Blink and wiggle**: continuous or gratuitous motion pulling the eye to non-urgent content. MIND, LAWS
- **Brittle design**: a layout that breaks with long text, translation, zoom or empty data. LAWS
- **Static chart**: values that can only be estimated by eye. TIDWELL
- **UI for features that are not built**: placeholders and disabled areas for future work. RUI

## Accessibility

- **Div button**: a `div` or `span` with a click handler; no focus, no role, no keyboard. A11Y
- **Link as button / button as link**: `href="#"` actions, or buttons that navigate. A11Y, FORMS
- **Heading turned button**: `role="button"` on a heading, which destroys the heading. A11Y
- **ARIA menu on site navigation**: `role="menu"` and `menuitem` on a list of links. A11Y
- **Hamburger with no name or state**: an icon-only toggle without a label or `aria-expanded`, or placed outside the nav. A11Y
- **Label and state both change**: a toggle announced as "Pause, pressed". A11Y
- **Colour-only state / hue-only coding**: status, error, link, trend or current item told by colour alone, or by two near-identical tints. A11Y, MIND, RUI, LAWS
- **Tabs that become an accordion at a breakpoint**: the pattern and its semantics change with width. A11Y
- **Block-link card**: a whole card wrapped in one anchor, or a card with several links to the same place. A11Y
- **Title-attribute tooltip**: help or a name in `title`, a hover-only tooltip, or interactive content inside a tooltip. A11Y
- **Toggletip wired as a description**: click-to-reveal help attached with `aria-describedby` so it is never announced on reveal. A11Y
- **Focus theft**: focus moves to a notification or on input without the user choosing a change of context. A11Y
- **Focus loss**: the focused element is removed and focus falls to `body`. A11Y
- **Tab stop on nothing**: `tabindex="0"` on static text or containers; positive `tabindex`. A11Y
- **`outline: none` with no replacement**: focus is invisible. A11Y
- **Mouse-only function**: a feature unreachable by keyboard. TIDWELL
- **Chatty live regions**: `aria-live` on a large container, or every change announced. A11Y
- **Live region added and populated at once**: so nothing is announced. A11Y
- **Layout table / data in divs**: tabular data without table semantics, `th` without `scope`, a clickable `th` with no button, or a table reflowed by CSS that drops its semantics. A11Y
- **Unfocusable overflow region**: horizontally scrolling content that keyboard users cannot scroll. A11Y
- **Autoplaying carousel**: or a carousel where a static list would do. A11Y
- **Meaningful background image**: also `img` without `alt`, and an icon font or SVG with no text alternative. A11Y
- **Unlabelled section / generic disclosure labels**: a `section` with no heading or name; "Section 1", "More". A11Y
- **Notification permission prompt with no justification**: the browser prompt fires before the user has a reason to say yes. A11Y

## Flow and outcome

- **Dark patterns**: confirmshaming, sneaking, preselection, nagging, obstruction, false urgency or scarcity, fake progress, hard-to-cancel flows, endless feeds with no stopping point. KRUG, NNG, LAWS, MIND, MICRO
- **Loaded choice / self-serving defaults**: pre-ticked extras, a buried cancel, preselected options that favour the business. MIND, TIDWELL
- **Outcome at any cost**: the number is moved by working against the customer. DISCO
- **Output as success**: a flow is declared done because it shipped or because people clicked it. DISCO
- **Traction metric as outcome**: use of one feature is optimised in place of the behaviour it was meant to change. DISCO
- **Too many outcomes**: one screen pulled toward several goals. DISCO
- **Orphan solution**: a feature that answers no identified need. DISCO
- **Solution in disguise / company-framed opportunity**: a "need" only the proposed feature can satisfy, or a business goal written as a customer need. DISCO
- **Made-up opportunity / overreacting to one voice**: a need nobody was seen to have, or a prominent feature built on one interview, sales call or ticket. DISCO
- **Feature request taken literally**: the request is built, not the need behind it. DISCO, ROCKET
- **First idea shipped / single-solution thinking**: the backlog item built as written, with no alternative considered. DISCO
- **Skipped ethics**: no look at harm, exclusion or data the task does not need. DISCO
- **The elastic user / self-referential design**: designing for a "user" who stretches to justify any feature, or for the team's own skills. COOPER
- **Fictional personas**: demographic sketches invented without observation. HALL
- **Post-completion step / forgotten loose end**: a required action is left after the goal feels achieved, with nothing forcing it. NORMAN, MIND
- **User as calculator, user as debugger**: sums, conversions and fault-finding left to the person. MIND
- **Click-heavy repetition**: a dialog or page load per item in a bulk task. TIDWELL
- **Wizard for experts**: a frequent task chopped into forced steps. TIDWELL
- **Blind flow**: a multi-step process with no progress indication, or a dishonest one. LAWS

## The review itself

- **The big honkin' report**: a long, complete, unranked inventory, delivered after the decision, that buries the serious problems. ROCKET, HALL
- **Low-hanging fruit first**: easy fixes fill the list while the hard, serious problems stay. ROCKET
- **Kayak hunting**: momentary slips the user corrected unaided are reported as problems. ROCKET
- **The word hunt**: the task is written with the screen's own labels, so the walk only tests text matching. ROCKET
- **The guided tour / the expert participant**: the scenario gives the route, or the reviewer uses inside knowledge to pass a stall and concludes it is easy. ROCKET
- **The opinion poll / religious debate**: "like" and "users like" are treated as findings, with nothing observed. ROCKET, HALL, KRUG
- **Asking instead of observing**: "would you use this?" put to a participant, or its answer cited as evidence. HALL, DISCO
- **Blaming the user / stopping at human error**: a stall is dismissed with "they should have seen it", "it is in the docs" or "needs training". ROCKET, NORMAN
- **Explaining the design**: defending why something is as it is when the record should say it did not work. ROCKET, HALL
- **Heuristics as verdict**: an expert review presented as if it were a usability test. HALL
- **Statistics from three walks / the seductive number**: percentages quoted from a tiny sample, or one statistic that circulates unquestioned. ROCKET, HALL, DISCO
- **No line in the sand**: success is defined after seeing the result. DISCO
- **Correlation told as cause**: an analytics movement explained by a story nobody observed. HALL
- **Assumptions as facts / map treated as truth**: an unchecked belief, map or review opinion repeated until it passes for knowledge. HALL, DISCO
- **Method first / the fuzzy mandate**: choosing a survey, test or audit before deciding what must be learned, or a brief with no finish line. HALL
- **Research as ammunition**: evidence collected to win an argument already decided. HALL
- **Fixing by redesign**: a specific observed problem is answered with a proposal to rework the page or flow. ROCKET
- **Fixing by adding**: one more hint, banner or tooltip laid over a problem caused by clutter. ROCKET
- **Waiting for the perfect fix / waiting for more data**: a small, reversible, good-enough change is held back. ROCKET, DISCO
- **Never re-testing / one-test verdict**: a fix is assumed to work because it shipped, or a design is approved or killed on a single result. ROCKET, DISCO
- **Testing too late / big-bang testing / "we will learn it in beta"**: one large review at the end, when nothing can change, and rough work is never looked at. ROCKET, KRUG, HALL
- **Testing the whole idea**: build first and learn later, where one risky assumption could have been tested alone. DISCO
- **Local maximum**: small variations are split-tested on a design whose premise is wrong; three versions of one idea pose as alternatives. HALL, DISCO
- **Wrong audience**: testing with colleagues or with people who lack the need. DISCO
- **NPS as a health metric / the pop-up survey**: a hypothetical question steering product decisions, or the experience degraded in order to ask about it. HALL
- **The focus group**: group opinion in an artificial setting standing in for individual behaviour. HALL
- **Measuring everything / unverified link**: instrumentation with no question behind it, or never checking that the product outcome moves the business one. DISCO
- **Analysis alone / telling instead of showing**: one person interprets in private and hands down conclusions without the reasoning. HALL, DISCO
- **Happy-path-only review / confirmation bias**: only the success path and the expected states are looked at. LAWS
- **Reviewing strings out of context / lab-reading bias**: copy judged in a spreadsheet, or judged to work because test participants read it carefully when asked. COPY
