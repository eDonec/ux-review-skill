# Checks

The rule files name 452 tool checks. `scripts/checks.mjs` computes 127 of them, fully or in part, from one page snapshot with 77 checks of its own (several rule-file names map to one computation, and where a rule asks for more than a snapshot can show, the script covers only the static part); axe-core adds its own rules. The other 325 are recipes: the rule's By tool line says what to measure, and the reviewer measures it from the snapshot JSON or by adding flow steps (many need an interaction, a second route or a forced failure, which a single snapshot cannot show).

## Automated

| Check in the rule files | Computed by | Rules |
| --- | --- | --- |
| `accessible-name-present` | `iframe-title` | A11Y-02 |
| `action-group-size` | `options-per-level` | VIS-13 |
| `action-settle-time` | `content-paint-timing` | FB-14, FB-23 |
| `all-caps-text` | `all-caps-text` | COPY-14, COPY-19 |
| `autocomplete-token-present` | `autocomplete-token-present` | FORM-26, FORM-42 |
| `badge-accessible-name` | `accessible-name-present` | FB-32 |
| `blame-words` | `blame-words` | COPY-19 |
| `broken-assets` | `broken-assets` | VIS-50 |
| `button-word-count` | `button-word-count` | COPY-12 |
| `capitalisation-style` | `capitalisation-style` | COPY-14 |
| `centered-multiline` | `centered-multiline` | VIS-29 |
| `color-near-duplicates` | `color-near-duplicates` | VIS-33 |
| `content-paint-timing` | `content-paint-timing` | FB-07 |
| `contrast-text` | `contrast-text` | A11Y-40, VIS-25, VIS-34, VIS-40 |
| `contrast-text-over-image` | `text-over-image` | A11Y-40, A11Y-43 |
| `cta-above-fold` | `first-viewport-h1-cta` | VIS-04 |
| `dead-controls` | `disabled-without-reason` | NAV-12 |
| `dialog-accessible-name` | `dialog-accessible-name` | NAV-02 |
| `dialog-exit` | `dialog-accessible-name` | NAV-30 |
| `disabled-without-reason` | `disabled-without-reason` | FB-38 |
| `dom-visual-order-match` | `focus-order-matches-visual` | VIS-13 |
| `duplicate-confirm-field` | `duplicate-confirm-field` | FORM-02, FORM-42 |
| `duplicate-label-different-target` | `generic-link-name` | COPY-08, COPY-09 |
| `duplicate-sentences` | `duplicate-sentences` | COPY-32 |
| `dynamic-text-defects` | `leaked-internals` | COPY-05 |
| `emphasis-count` | `infinite-animation` | VIS-03 |
| `exclamation-count` | `exclamation-count` | COPY-19, COPY-28 |
| `field-width-vs-answer` | `field-width-vs-answer` | FORM-24 |
| `filler-openers` | `formal-word-list` | COPY-30, COPY-50 |
| `first-viewport-cta-count` | `first-viewport-h1-cta` | NAV-24 |
| `first-viewport-h1-cta` | `first-viewport-h1-cta` | COPY-50 |
| `focus-order-matches-visual` | `focus-order-matches-visual` | A11Y-11, FORM-06 |
| `focus-visible-indicator` | `focus-visible-indicator` | A11Y-10, A11Y-44 |
| `font-family-count` | `font-family-count` | VIS-30 |
| `font-size-count` | `font-size-count` | VIS-28 |
| `font-size-min` | `font-size-min` | VIS-25 |
| `font-weight-count` | `font-weight-count` | VIS-28 |
| `font-weight-thin` | `font-weight-count` | VIS-30 |
| `form-field-count` | `form-field-count` | FORM-01 |
| `form-single-column` | `form-single-column` | FORM-06 |
| `formal-word-list` | `formal-word-list` | COPY-26 |
| `generic-dialog-title` | `dialog-accessible-name` | COPY-11 |
| `generic-error-text` | `blame-words` | FB-48, FB-49 |
| `generic-label-stoplist` | `generic-link-name` | COPY-07, COPY-08, COPY-17 |
| `generic-link-name` | `generic-link-name` | A11Y-03, A11Y-32 |
| `group-has-legend` | `group-has-legend` | FORM-14 |
| `heading-density` | `word-count-per-block` | COPY-33 |
| `heading-outline` | `heading-outline` | A11Y-16 |
| `heading-style-order` | `heading-style-order` | VIS-08 |
| `hero-word-count` | `word-count-per-block` | COPY-50 |
| `hit-area-covers-visual` | `target-size-min` | A11Y-46 |
| `html-lang` | `html-lang` | A11Y-19 |
| `icon-button-no-label` | `icon-only-visible-label` | VIS-41 |
| `icon-only-controls` | `icon-only-visible-label` | NAV-15 |
| `img-alt` | `img-alt` | A11Y-36 |
| `img-upscaled` | `img-upscaled` | VIS-42, VIS-50 |
| `infinite-animation` | `media-autoplay` | A11Y-49 |
| `infinite-attention-animation` | `infinite-animation` | FB-29 |
| `input-font-size-min` | `input-font-size-min` | FORM-23 |
| `input-type-matches-purpose` | `input-type-matches-purpose` | FORM-27 |
| `interactive-undistinguished` | `native-interactive-element` | VIS-36 |
| `justify-without-hyphens` | `justify-without-hyphens` | VIS-29 |
| `keyboard-reachable` | `keyboard-reachable` | A11Y-09 |
| `label-for-every-field` | `label-for-every-field` | FORM-11 |
| `label-nearest-own-field` | `label-position-proximity` | VIS-09 |
| `label-not-placeholder-only` | `label-for-every-field` | FORM-11 |
| `label-position-proximity` | `label-position-proximity` | FORM-12 |
| `landmark-inventory` | `main-landmark-single` | A11Y-20 |
| `landmark-roles` | `main-landmark-single` | NAV-16 |
| `landmarks-present` | `main-landmark-single` | VIS-12 |
| `layout-shift` | `img-dimensions-missing` | FB-06, VIS-15 |
| `leaked-internals` | `leaked-internals` | COPY-02, COPY-05, COPY-41 |
| `line-height-ratio` | `line-height-ratio` | VIS-27 |
| `line-length` | `line-length` | VIS-24, VIS-26 |
| `link-button-semantics` | `native-interactive-element` | NAV-17 |
| `link-distinguishable` | `link-underline` | VIS-35 |
| `link-treatment-consistency` | `link-underline` | VIS-35 |
| `link-underline` | `link-underline` | A11Y-42 |
| `main-landmark-single` | `main-landmark-single` | A11Y-17 |
| `marketese-terms` | `formal-word-list` | COPY-30 |
| `max-content-width` | `field-width-vs-answer` | VIS-24 |
| `name-from-title-only` | `name-from-title-only` | A11Y-04 |
| `native-interactive-element` | `native-interactive-element` | A11Y-01, A11Y-09 |
| `new-tab-warning` | `new-tab-warning` | A11Y-08 |
| `no-horizontal-scroll` | `no-horizontal-scroll` | VIS-46 |
| `number-type-misuse` | `input-type-matches-purpose` | FORM-27 |
| `numeric-cell-align` | `numeric-cell-align` | VIS-29 |
| `options-per-level` | `options-per-level` | NAV-11 |
| `overflow-clipping` | `no-horizontal-scroll` | VIS-48 |
| `overlays-on-load` | `overlays-on-load` | NAV-39, NAV-42 |
| `page-h1` | `heading-outline` | NAV-02 |
| `page-title-unique` | `page-title-unique` | A11Y-18 |
| `paragraph-length` | `sentence-length` | COPY-33 |
| `placeholder-carries-rule` | `placeholder-repeats-label` | FORM-17 |
| `placeholder-repeats-label` | `placeholder-repeats-label` | FORM-17 |
| `playful-in-serious` | `exclamation-count` | COPY-25 |
| `prechecked-consent` | `prechecked-consent` | FORM-31, NAV-48 |
| `pure-black` | `color-near-duplicates` | VIS-33 |
| `radius-count` | `radius-count` | VIS-10 |
| `reading-grade` | `sentence-length` | COPY-35 |
| `recurring-ui-word-count` | `button-word-count` | COPY-28 |
| `reflow-320` | `viewport-meta-missing` | A11Y-48 |
| `required-optional-marking` | `required-optional-marking` | FORM-30 |
| `reset-button-present` | `reset-button-present` | FORM-40 |
| `select-option-count` | `select-option-count` | FORM-19 |
| `sentence-length` | `sentence-length` | COPY-27, COPY-35 |
| `shadow-scale` | `shadow-scale` | VIS-39 |
| `skip-link-first` | `skip-link-first` | A11Y-17 |
| `spacing-scale` | `spacing-scale` | VIS-22, VIS-50 |
| `style-variants-per-role` | `radius-count` | VIS-10 |
| `style-variety-count` | `font-size-count` | VIS-20, VIS-50 |
| `submit-disabled-initial` | `disabled-without-reason` | FORM-38 |
| `submit-label-generic` | `submit-label-generic` | FORM-37 |
| `tab-count-wrap` | `options-per-level` | VIS-21 |
| `tabindex-positive` | `tabindex-positive` | A11Y-11 |
| `table-headers` | `table-headers` | A11Y-37 |
| `target-gap` | `target-spacing` | VIS-49 |
| `target-size-min` | `target-size-min` | A11Y-46, FORM-23 |
| `target-spacing` | `target-spacing` | A11Y-46 |
| `text-over-image` | `text-over-image` | VIS-25 |
| `text-restates-neighbour` | `duplicate-sentences` | COPY-36, COPY-38 |
| `text-style-distribution` | `font-size-count` | VIS-01 |
| `unprompted-modal` | `overlays-on-load` | FB-33 |
| `uppercase-long` | `all-caps-text` | VIS-30 |
| `vague-link-text` | `generic-link-name` | NAV-07 |
| `viewport-zoom` | `viewport-zoom` | A11Y-47 |
| `word-count-per-block` | `word-count-per-block` | COPY-32 |

Checks the script runs that no rule file names: `icon-only-visible-label`, `img-dimensions-missing`, `viewport-meta-missing`, `media-autoplay`, `iframe-title`.

## Recipes (not automated)

| Check | What it measures | Rules | File |
| --- | --- | --- | --- |
| `accent-color` |  | VIS-40 |  |
| `accept-decline-prominence` | Size, font size and contrast of decline against accept controls | NAV-48 | navigation-flows.md |
| `accordion-all-closed` | Disclosure sets fully closed at load | VIS-21 | visual.md |
| `ack-latency` | Time from input event to first paint changing the target, its state attributes or a live region | FB-01 | feedback-errors.md |
| `acronym-unexpanded` | All-caps tokens with no expansion at first occurrence in the view | COPY-01 | copy-content.md |
| `action-outcome-visible` | Visible DOM, URL or live-region change inside the viewport after a mutating action | FB-25 | feedback-errors.md |
| `action-outside-container` | Action button outside the container of its fields | VIS-11 | visual.md |
| `action-position-consistency` | Order, labels and position of recurring actions across dialogs and routes | NAV-16 | navigation-flows.md |
| `action-scope-text` | Count or target name in bulk and destructive action labels or dialogs | NAV-33 | navigation-flows.md |
| `action-status-stem-match` | Shared stem between a clicked button's name and the status text that follows | COPY-18 | copy-content.md |
| `action-visible-with-keyboard` | Focused input and label inside a halved mobile visual viewport | FORM-41 | forms.md |
| `add-another-focus` | Focus after add and remove; unique ids; distinct remove names | FORM-50 | forms.md |
| `address-form-mix` | Distinct forms of address for the user and for the product across all strings | COPY-24 | copy-content.md |
| `animation-duration` |  | A11Y-49, FB-13 |  |
| `aria-busy` |  | FB-01, FB-05, FORM-39 |  |
| `aria-checked` |  | A11Y-05, FB-16, FORM-14 |  |
| `aria-current` |  | FB-16, NAV-01, NAV-04, NAV-18, VIS-03, VIS-43 |  |
| `aria-current-page` | One `aria-current=page` item matching location, styled by more than colour | A11Y-21 | accessibility.md |
| `aria-describedby` |  | A11Y-29, COPY-39, COPY-48, FB-38, FB-46, FORM-03, FORM-15, FORM-16, FORM-34, NAV-07 |  |
| `aria-disabled` |  | FORM-39 |  |
| `aria-errormessage` |  | FB-46, FORM-34 |  |
| `aria-expanded` |  | A11Y-05, A11Y-30, FB-16, NAV-14, VIS-17 |  |
| `aria-keyshortcuts` |  | NAV-19 |  |
| `aria-label` |  | A11Y-20, A11Y-37, COPY-08, FORM-10, FORM-11, NAV-02 |  |
| `aria-labelledby` |  | A11Y-03, A11Y-20, A11Y-27, A11Y-29, A11Y-37, COPY-08, COPY-10, FORM-10, FORM-11, NAV-02 |  |
| `aria-live` |  | FB-04, FB-29 |  |
| `aria-pressed` |  | A11Y-05, FB-01, FB-16, FORM-14 |  |
| `aria-required` |  | FORM-01, FORM-30 |  |
| `aria-selected` |  | FB-01, FB-16, VIS-43 |  |
| `aria-sort` |  | NAV-23, VIS-45 |  |
| `aria-valuenow` |  | FB-03, FB-10, FORM-22 |  |
| `aspect-ratio` |  | FB-06, VIS-42 |  |
| `asterisk-fine-print` | Asterisks or daggers outside form labels; sub-body-size text with qualifying terms | COPY-44 | copy-content.md |
| `auth-verb-consistency` | Terms used for sign-in, sign-up, sign-out; cross-links | FORM-43 | forms.md |
| `auto-retry-before-message` | Whether a failed idempotent request is retried before an error is rendered | FB-31 | feedback-errors.md |
| `autofocus-on-load` | Input focused at page load | FORM-29 | forms.md |
| `back-restores-state` | URL, form values, scroll and overlays after Back or Escape | NAV-28, NAV-34 | navigation-flows.md |
| `baseline-alignment` | Baselines of mixed-size text in one row | VIS-23 | visual.md |
| `bday-year` |  | FORM-24 |  |
| `block-link` | Links wrapping heading plus body content, long link names, duplicate `href` in one card | A11Y-06 | accessibility.md |
| `blocking-dialogs-on-key-path` | Modal dialogs, question prompts and unskippable required steps before a command takes effect or before first use | NAV-38 | navigation-flows.md |
| `bold-share` | Share of a block's text in bold | COPY-33 | copy-content.md |
| `boolean-filter-controls` | Controls named AND, OR, NOT; operator syntax in search hints | FORM-45 | forms.md |
| `border-radius` |  | FORM-22 |  |
| `border-share` | Share of containers with visible borders | VIS-38 | visual.md |
| `box-shadow` |  | A11Y-10, A11Y-44, VIS-39 |  |
| `breadcrumb-structure` | Breadcrumb presence, position, first and last item, single line on a phone | NAV-05 | navigation-flows.md |
| `bulk-actions-present` | Row selection and a bulk action bar on lists with row actions | NAV-19 | navigation-flows.md |
| `busy-state-on-pending` | Presence of `aria-busy`, `disabled` or a spinner on the triggering control while its request is pending | FB-02 | feedback-errors.md |
| `cancel-control` | A cancel or stop button beside progress on requests pending over 10 s, and that it aborts cleanly | FB-09 | feedback-errors.md |
| `cancel-vs-signup-steps` | Clicks and screens to cancel against those to sign up | NAV-49 | navigation-flows.md |
| `card-structure-consistency` | Child structure and action position of sibling cards | VIS-43 | visual.md |
| `cc-csc` |  | FORM-24 |  |
| `cc-number` |  | FORM-02 |  |
| `change-in-viewport` | DOM and screenshot diff around an action: location, size and count of changed regions; heading text across steps | FB-21 | feedback-errors.md |
| `change-triggers-submit` | Submit or navigation on `change` of selects and radios | FORM-29 | forms.md |
| `char-count-live` | Live count in a polite region on limited textareas | FORM-28 | forms.md |
| `chart-series-count` | Series and colours per chart, shared axes | VIS-45 | visual.md |
| `clean-start-state` | Cookies, localStorage, sessionStorage, viewport, locale and entry URL at the start of a task | METHOD-08 | method.md |
| `click-depth` | Shortest click path from home to key pages | NAV-10 | navigation-flows.md |
| `close-x` |  | A11Y-02 |  |
| `color-coded-size` | Size of colour-coded marks | VIS-32 | visual.md |
| `color-only-state` | States differing only in colour | A11Y-41, VIS-31 | visual.md |
| `color-pair-distance` | Perceptual distance of meaningful colour pairs, with simulation | VIS-32 | visual.md |
| `colored-link-share` | Share of text that is coloured anchors | VIS-35 | visual.md |
| `commitment-help-links` | Links to pricing, help, terms, privacy, refund or contact on decision and commitment screens | COPY-42, COPY-45 | copy-content.md |
| `comparison-attribute-order` | Attribute order across compared options | VIS-44 | visual.md |
| `completion-confirmation` | Specific confirmation, onward link and pending-state prompt after final submit | NAV-31 | navigation-flows.md |
| `confirm-count` | Confirmation dialog openings per completed task, and those preceding reversible actions | FB-41 | feedback-errors.md |
| `confirm-default-focus` | Which button holds initial focus and answers Enter in a confirmation | FB-42 | feedback-errors.md |
| `confirm-missing-object-or-consequence` | Destructive confirmation text lacking the object's name or a consequence phrase | COPY-17 | copy-content.md |
| `confirmation-has-next-action` | Post-submit view differs from the form, is announced or focused, and holds a link or button other than close | FB-27 | feedback-errors.md |
| `confirmshaming-decline` | Decline labels with a first-person self-deprecating clause | COPY-43 | copy-content.md |
| `constraint-has-hint` | Visible described-by text on constrained inputs before validation | FORM-15, FORM-42 | forms.md |
| `contrast-non-text` | Contrast of control boundaries and state indicators | A11Y-41 | accessibility.md |
| `control-semantics-mismatch` | Type or role against behaviour, shape and direction | FORM-22 | forms.md |
| `convention-placement` | Position of logo, navigation and search | VIS-14 | visual.md |
| `countdown-timer-reset` | Countdown timers that restart on reload | NAV-50 | navigation-flows.md |
| `current-item-distinct` | Style difference between current or selected item and siblings | VIS-03 | visual.md |
| `current-password` |  | FORM-42 |  |
| `dashboard-tiles` | Heading and detail link per widget | VIS-45 | visual.md |
| `data-state` |  | A11Y-05 |  |
| `date-control-type` | Control used for known dates and found dates | FORM-21 | forms.md |
| `default-form-controls` | Unstyled native checkboxes and radios | VIS-40 | visual.md |
| `dependent-field-reveal` | DOM position and focusability of revealed and hidden branch inputs | FORM-07 | forms.md |
| `derivable-field` | A card-type control beside a card number input | FORM-02 | forms.md |
| `description-lines` | Rendered lines and characters per line of UI descriptions | COPY-36 | copy-content.md |
| `destructive-action-guard` | Specific confirmation or undo on destructive, sending and publishing actions | NAV-32 | navigation-flows.md |
| `destructive-adjacent` | Distance, style, default and focus of destructive controls | VIS-06 | visual.md |
| `destructive-solid-outside-confirm` | Solid red buttons outside confirmation views | VIS-06 | visual.md |
| `dialog-focus-contained` | Dialog role and name, focus on open, containment, Escape, focus return | A11Y-24 | accessibility.md |
| `dialog-trigger-audit` | Trigger of each modal (user or system) and nesting | NAV-40 | navigation-flows.md |
| `dialog-verb-collision` | Dismiss button sharing a verb stem with the dialog heading or confirming button | COPY-09 | copy-content.md |
| `disclosure-button` | Accordion trigger element, heading parent, hidden collapsed panel | A11Y-26 | accessibility.md |
| `disclosure-depth` | Nesting of expanders, submenus and dialogs | VIS-17 | visual.md |
| `dismissed-prompt-reappears` | Return of a dismissed prompt within one session | NAV-39 | navigation-flows.md |
| `double-submit-guard` | Requests sent on two quick clicks; busy state | FB-02, FORM-39 | forms.md |
| `drag-threshold` | Whether a 1 to 2 px pointer movement starts a drag; drop-target state change; Escape cancels | FB-11 | feedback-errors.md |
| `edit-survives-reload` | Content after an edit, a 5 s wait and a reload without Save | FB-20 | feedback-errors.md |
| `empty-before-loaded` | Empty-state text during a delayed request and after a failed one | FB-34 | feedback-errors.md |
| `empty-state-actionless` | Text and controls of a collection rendered with zero items | FB-35 | feedback-errors.md |
| `empty-state-content` | Text, create control and data-only controls in zero-item views | NAV-41 | navigation-flows.md |
| `empty-states-distinct` | Rendered text for zero items, filtered to zero and request failed; clear-filter control | FB-36 | feedback-errors.md |
| `enumerable-text-input` | Free-text inputs for enumerable data; unbounded number inputs | FORM-18 | forms.md |
| `error-adjacent-to-field` | `aria-invalid` plus an associated visible message positioned near each invalid control | FB-46 | feedback-errors.md |
| `error-before-input-complete` | Error state after focus, blur of empty field, or one character | FORM-33 | forms.md |
| `error-colour-reserved` | Elements using the error colour outside error and destructive contexts | FB-47 | feedback-errors.md |
| `error-in-autodismiss` | Error wording inside messages removed by a timer with no persistent copy | FB-28 | feedback-errors.md |
| `error-non-colour-cue` | An icon or text prefix in each error container besides the colour | FB-47 | feedback-errors.md |
| `error-persists-until-fixed` | Error node lifetime | FORM-34 | forms.md |
| `error-summary-on-submit` | Alert or focused summary in viewport after failed submit | FORM-35 | forms.md |
| `error-without-action` | Links or buttons other than a dismiss inside error regions, dialogs and pages | COPY-20, FB-48 | feedback-errors.md |
| `escape-hatch-link` | Link to root or parent on pages without global navigation | NAV-30 | navigation-flows.md |
| `expectation-diff` | The expectation written before an action against the actual URL, title, first heading and DOM change after it | METHOD-11 | method.md |
| `failure-surfaced` | A visible, persistent message or status after a forced request failure | FB-19, FB-45 | feedback-errors.md |
| `false-affordance` | Static elements with pointer, link or button styling | VIS-37 | visual.md |
| `false-floor` | Section edge coinciding with viewport height | VIS-04 | visual.md |
| `faux-bold` | Weights used with no loaded face | VIS-30 | visual.md |
| `field-error-association` | `aria-invalid`, linked message, position and non-colour cue | FORM-34 | forms.md |
| `file-input-has-hint` | Name, format and size hint, focusability and error on file inputs | FORM-48 | forms.md |
| `filter-controls-audit` | Filter markup, applied-filter chips and clear-all control | NAV-22 | navigation-flows.md |
| `filter-update-visible` | Scroll, focus, count change and result visibility after toggling a filter | NAV-22 | navigation-flows.md |
| `finding-locator-resolves` | Whether each finding's cited URL, selector and quoted UI text resolve on the page in the stated state | METHOD-22 | method.md |
| `fixed-chrome-share` | Fixed and sticky height over viewport height on a phone | VIS-47 | visual.md |
| `focus-lost-after-action` | Active element after a destructive or dismissing action | A11Y-12 | accessibility.md |
| `focus-not-obscured` | Focused element covered by fixed or sticky elements, or clipped | A11Y-10 | accessibility.md |
| `focusable-in-hidden` | Tabbable elements in `aria-hidden`, clipped or off-screen containers | A11Y-13 | accessibility.md |
| `font-size` |  | A11Y-47, FORM-23 |  |
| `forced-colors-diff` | State and focus visibility under forced-colours emulation; hard-coded icon colours | A11Y-44 | accessibility.md |
| `form-has-heading` | Heading or accessible name for the form | FORM-10 | forms.md |
| `format-variants-accepted` | Validation result for formatted variants of valid values | FORM-25 | forms.md |
| `fragment-opens-disclosure` | Loading a fragment inside a collapsed panel expands it | A11Y-32 | accessibility.md |
| `frame-interval` | Long tasks and frame intervals during drag and scroll | FB-11 | feedback-errors.md |
| `gendered-address` | Gendered pronouns in English, gendered participles addressed to the user in French | COPY-31 | copy-content.md |
| `generic-confirm-text` | Confirmation text without an object name or count; buttons named Yes, No, OK or Confirm | FB-42 | feedback-errors.md |
| `generic-form-heading` | Form headings equal to a generic label with no descriptive text beside them | COPY-47 | copy-content.md |
| `generic-success-text` | Confirmation text equal to Success, Done, OK or Saved alone | FB-25 | feedback-errors.md |
| `generic-wait-text` | Text of status, live and progress nodes during a pending request | FB-04 | feedback-errors.md |
| `gradient-hue-span` | Hue difference between gradient stops | VIS-40 | visual.md |
| `grey-on-color` | Neutral or translucent text on saturated backgrounds | VIS-34 | visual.md |
| `guest-path-text` | Guest or no-account option at the entry of a transaction flow | NAV-46 | navigation-flows.md |
| `heading-body-ratio` | Heading to body size ratio at 375 and 1440 | VIS-46 | visual.md |
| `heading-gap-above-below` | Space above against space below a heading | VIS-09 | visual.md |
| `help-entry-point` | Help control on every page and search in documentation | NAV-44 | navigation-flows.md |
| `help-hover-only` | Help reachable only by hover or `title` | FORM-16 | forms.md |
| `helper-text-length` | Words in hints and tooltips | COPY-38 | copy-content.md |
| `hint-coverage-ratio` | Share of fields with a hint on forms of five or more fields | COPY-38 | copy-content.md |
| `hint-length` | Words per hint; share of fields with hints | FORM-16 | forms.md |
| `hint-linked-describedby` | Help text programmatically tied to its control | FORM-16 | forms.md |
| `hover-menu-timing` | Open and close delay and render time of hover-opened menus | NAV-14 | navigation-flows.md |
| `hover-only-reveal` | Interactive content shown only on hover | VIS-36 | visual.md |
| `hover-only-submenu` | Nav submenus shown only by `:hover`; nav list depth | A11Y-31 | accessibility.md |
| `hover-revealed-controls` | Controls hidden until an ancestor is hovered, with no visible equivalent | NAV-15 | navigation-flows.md |
| `hover-without-focus` | `:hover` rules with no focus twin | A11Y-10 | accessibility.md |
| `idiom-list-match` | Visible strings matched against a common-idiom list | COPY-06 | copy-content.md |
| `img-container-fixed` | Dimensions and object-fit of list and grid images | VIS-42 | visual.md |
| `implausible-value-warning` | Warning on extreme but valid values | FORM-36 | forms.md |
| `inactive-branch-submitted` | Request payload values from an unselected branch | FORM-07 | forms.md |
| `infinite-scroll-footer` | Reachability of the footer below auto-loading lists | NAV-50 | navigation-flows.md |
| `inline-validation-hard-fields` | Feedback on blur for username, new password, codes | FORM-33 | forms.md |
| `input-border-visible` | Border width on four sides and border contrast | FORM-23 | forms.md |
| `input-preserved-after-error` | Field values before and after validation, 500, 401, offline, Back and Forward | FB-44 | feedback-errors.md |
| `instruction-auto-dismiss` | Instructional toasts and tooltips that vanish on a timer or first interaction | NAV-44 | navigation-flows.md |
| `instruction-block-length` | Words in text blocks inside or directly above a form | COPY-37 | copy-content.md |
| `jargon-list-match` | Visible text and accessible names matched against a supplied list of internal terms | COPY-01 | copy-content.md |
| `key-action-in-aside` | Key actions existing only in an aside or the right 30% | VIS-05 | visual.md |
| `known-value-prefill` | Input value on opening an edit or rename dialog | FORM-02 | forms.md |
| `label-in-name` | Accessible name contains the visible text | A11Y-03 | accessibility.md |
| `label-inside-field` | Label box overlapping the control at rest; size change on focus | FORM-11 | forms.md |
| `label-length` | Word count, double questions, mixed case and colons in labels | FORM-13, FORM-47 | forms.md |
| `label-outranks-value` | Label heavier, larger and higher contrast than value | VIS-07 | visual.md |
| `label-value-colon` | Label and value pairs whose value is self-identifying | COPY-40 | copy-content.md |
| `label-value-hint-styles-distinct` | Computed style of label, value and description | FORM-17 | forms.md |
| `layout-shift-on-reveal` | Displacement of sibling options when a branch opens | FORM-07 | forms.md |
| `left-edge-count` | Distinct left edges of blocks in a region | VIS-23 | visual.md |
| `linear-gradient` |  | VIS-40 |  |
| `link-destination-match` | Overlap between navigation link text and the destination heading and title | NAV-02 | navigation-flows.md |
| `list-in-prose` | Sentences with four or more comma-separated items | COPY-33 | copy-content.md |
| `list-same-opening` | Lists or heading sets where every item starts with the same two words | COPY-33, COPY-34 | copy-content.md |
| `list-semantics` | Three or more like siblings outside a list; lists whose role was stripped | A11Y-07 | accessibility.md |
| `live-feedback-debounce` | Message mutations per keystroke | FORM-33 | forms.md |
| `live-region-noise` | Live-region mutations per minute; oversized or atomic live containers | A11Y-35 | accessibility.md |
| `live-region-on-update` | Live-region mutation after save, filter, sort, load or failed submit | A11Y-33 | accessibility.md |
| `loader-flash` | On-screen duration of each loader element | FB-05 | feedback-errors.md |
| `login-wall-crawl` | Key pages that redirect to sign-in when signed out; state kept across sign-up | NAV-45 | navigation-flows.md |
| `logo-links-home` | Header logo or site name wrapped in a link to the home route | NAV-03 | navigation-flows.md |
| `long-form-has-groups` | Fieldset, heading or step structure in long forms | FORM-08 | forms.md |
| `long-list-tools` | Search, sort and filter indication on long lists | NAV-23 | navigation-flows.md |
| `long-wait-progress` | Determinate progress (changing `aria-valuenow`, percentage, count or step text) on waits over 10 s; rest of the page still enabled | FB-03, FB-08 | feedback-errors.md |
| `main-area-share` | Main region area over viewport area | VIS-16 | visual.md |
| `maximum-scale` |  | A11Y-47 |  |
| `maxlength-silent-truncate` | Value cut at a limit with no message | FORM-28 | forms.md |
| `media-list-no-thumbnail` | Visual-item lists without images | VIS-41 | visual.md |
| `menu-depth` | Nested menu tiers, links per panel, headings, panel height, duplicates, inputs | NAV-14 | navigation-flows.md |
| `menu-keyboard` | `role=menu` children, single tab stop, arrow keys, Escape, `aria-expanded` sync | A11Y-30 | accessibility.md |
| `menu-trigger-semantics` | Menu triggers as buttons with `aria-expanded`, toggled by click and Enter | NAV-14 | navigation-flows.md |
| `message-distance` | Distance from the activated element to a newly inserted message, and whether it is in the viewport or announced | FB-46 | feedback-errors.md |
| `meter-semantics` | Quotas and progress drawn as meters | VIS-45 | visual.md |
| `min-padding` | Padding of text containers and gaps between siblings | VIS-18 | visual.md |
| `mixed-save-model` | Immediate controls beside a Save; inputs per submit; orphaned child settings | FORM-46 | forms.md |
| `mobile-reachability-diff` | Links and actions reachable at 1440 but not 375 | VIS-47 | visual.md |
| `mode-indicator-persistent` | A mode indicator still in the viewport after scrolling while a mode toggle is on | FB-18 | feedback-errors.md |
| `motion-duration` | Computed transition and animation durations and easing on interactive elements | FB-13 | feedback-errors.md |
| `native-validation-bubbles` | Browser validation with no rendered error nodes | FORM-34 | forms.md |
| `nav-consistent-across-pages` | Order, membership and position of primary navigation across routes | NAV-03 | navigation-flows.md |
| `nav-current-marker` | Current-item marker in each navigation and its style difference from siblings | NAV-01 | navigation-flows.md |
| `nav-label-audit` | Duplicate, overlapping and catch-all labels among siblings | NAV-09 | navigation-flows.md |
| `nav-list-of-links` | `nav` structure, menu roles in navigation, navigating selects | A11Y-22 | accessibility.md |
| `nav-order-consistent` | Order of primary-nav item names across pages | A11Y-11 | accessibility.md |
| `nav-toggle-expanded` | Nav toggle element, name, `aria-expanded` behaviour, hidden collapsed list | A11Y-25 | accessibility.md |
| `negative-optout-label` | Checkbox labels with negated or double-negated opt-out wording | COPY-43 | copy-content.md |
| `nested-container-depth` | Nesting of bordered or filled containers | VIS-11, VIS-38 | visual.md |
| `nested-interactive` | Interactive elements inside a link or button | A11Y-06 | accessibility.md |
| `nested-scroll` | Same-axis scroll containers inside scroll containers | VIS-19 | visual.md |
| `new-password` |  | FORM-33, FORM-42 |  |
| `no-js-content` | Visible text and links with JavaScript disabled against the scripted load | A11Y-23 | accessibility.md |
| `not-found-exits` | Status, navigation landmark, internal links or search, and text on a random path | FB-50 | feedback-errors.md |
| `notification-generic` | Notification strings in a generic stoplist or with no identifying object | COPY-23 | copy-content.md |
| `notification-no-action` | Notifications with no link, button or imperative opening | COPY-22 | copy-content.md |
| `notification-rate` | Toast and live-region insertions per minute and per completed action; role and style distinction between error and success | FB-29 | feedback-errors.md |
| `notification-title-length` | Characters in notification, banner and toast titles | COPY-22 | copy-content.md |
| `number-without-unit` | Standalone numbers with no unit, currency or period nearby | COPY-41 | copy-content.md |
| `one-time-code` |  | FORM-27 |  |
| `opponent-saturated-pair` | Saturated opposing hues as text and background | VIS-32 | visual.md |
| `optimistic-rollback` | Click-to-change time against response time; state after a blocked request | FB-12 | feedback-errors.md |
| `option-attribute-parity` | Attribute rows, price period and currency across sibling options | COPY-49 | copy-content.md |
| `overflow-x` |  | A11Y-39 |  |
| `overlay-separation` | Backdrop, shadow or border on overlays | VIS-39 | visual.md |
| `palette-coverage` | Shades available per semantic hue and neutral steps | VIS-33 | visual.md |
| `panel-overlaps-target` | Open panel intersecting the element it edits | VIS-19 | visual.md |
| `passive-candidates` | Passive and impersonal constructions in UI strings | COPY-27 | copy-content.md |
| `password-reveal-control` | Named control toggling the password input type | FORM-42 | forms.md |
| `paste-blocked` | Paste changing the value; handlers preventing it | FORM-28, FORM-42 | forms.md |
| `pattern-length-outlier` | Word count of a pattern instance against the pattern's median | COPY-32 | copy-content.md |
| `pending-indicator` | Whether a progressbar, busy region or spinner is visible once an action has been pending 1 s | FB-03 | feedback-errors.md |
| `persistent-position-stable` | Bounding boxes of persistent elements across routes and states | VIS-15 | visual.md |
| `placeholder-contrast` | Placeholder colour against input background and value colour | FORM-17 | forms.md |
| `postal-code` |  | FORM-24 |  |
| `primary-action-count` | Solid primary-style buttons per dialog, form, toolbar or main region | NAV-25, VIS-02 | visual.md |
| `primary-button-count` | Buttons using the strongest style per form | COPY-21, FORM-37 | forms.md |
| `primary-nav-visible` | Visibility of top-level navigation by viewport | NAV-13 | navigation-flows.md |
| `progress-monotonic` | Sampled `aria-valuenow` over time | FB-10 | feedback-errors.md |
| `promo-above-cta` | Promotional blocks before the primary action | VIS-04 | visual.md |
| `proximity-ratio` | Between-group gap over within-group gap | VIS-09 | visual.md |
| `radio-group-default` | Radio groups and option sets with no default or recommended item | NAV-38 | navigation-flows.md |
| `reassurance-near-commit` | A short text node before the commit button in its group | COPY-46 | copy-content.md |
| `reduced-motion` | The same durations with `prefers-reduced-motion: reduce` emulated | FB-13 | feedback-errors.md |
| `reduced-motion-respected` | Animation and transition durations under reduced-motion emulation | A11Y-49 | accessibility.md |
| `revealed-follows-trigger` | Next tabbable element after an expanded trigger | A11Y-15 | accessibility.md |
| `review-before-commit` | Review page with every entered value and an edit link per item | NAV-33 | navigation-flows.md |
| `root-font-size-px` | Body text size responds to the browser's default font size | A11Y-47 | accessibility.md |
| `route-change-focus` | Active element after a client-side navigation | A11Y-28 | accessibility.md |
| `route-changes-on-key-path` | Route changes and page loads on a key path; values shown on one route and typed on another | NAV-26 | navigation-flows.md |
| `row-status-text` | A status element with text or accessible name on each list row; persists across reload | FB-17, FB-24 | feedback-errors.md |
| `scale-point-count` | Points per rating scale; opt-out on required groups | FORM-47 | forms.md |
| `scenario-label-leak` | Content words shared between the scenario text and the visible labels of links, buttons, headings, tabs and menu items on the path | METHOD-06 | method.md |
| `scroll-region-focusable` | Overflowing containers that cannot take focus; focusable wrappers that do not overflow | A11Y-39 | accessibility.md |
| `scroller-cue` | Overflowing scrollers with a clipped child or controls | VIS-04 | visual.md |
| `search-form-structure` | Search form presence, name, submit control and absence of scope controls | NAV-20 | navigation-flows.md |
| `search-results-echo` | Query kept in the field, query and count in text, zero-result message with onward links | NAV-21 | navigation-flows.md |
| `select-no-default` | Required selects with a placeholder where locale could fill | FORM-31 | forms.md |
| `selected-row-marked` | Selected state on the row whose detail is open | VIS-43 | visual.md |
| `sensitive-field-has-hint` | Description on phone, birth date and identity fields | FORM-03 | forms.md |
| `sensitive-field-without-reason` | Phone, birth date, address and id inputs without a description | COPY-48 | copy-content.md |
| `sensory-instruction-text` | UI strings that refer to controls by direction, colour or shape | A11Y-45 | accessibility.md |
| `setting-without-description` | Switches and checkboxes on settings routes with a short label and no description | COPY-39 | copy-content.md |
| `shortcut-hints` | Shortcut hints in menus and tooltips | NAV-19 | navigation-flows.md |
| `sibling-form-mismatch` | First-word part of speech across sibling menu, tab and option items | COPY-16 | copy-content.md |
| `sibling-links-on-detail` | Next and previous links on detail pages | NAV-10 | navigation-flows.md |
| `signup-reassurance-text` | Reassurance words in trial or paid sign-up forms | FORM-44 | forms.md |
| `size-only-hierarchy` | Size varies while weight and colour do not | VIS-07 | visual.md |
| `sortable-headers` | Sort controls on data table headers | VIS-45 | visual.md |
| `split-single-value-inputs` | Adjacent short inputs under one label | FORM-20 | forms.md |
| `state-attributes` | `aria-current`, `aria-selected`, `aria-pressed`, `aria-checked`, `aria-expanded` present and styled distinctly | FB-16 | feedback-errors.md |
| `state-coverage` | Which of loading, empty, error, partial, full and no-permission were triggered and captured per screen, and at which viewports | METHOD-14 | method.md |
| `state-survives-reload` | Form and flow state after reload, session expiry, offline and return | NAV-29, NAV-36 | navigation-flows.md |
| `status-label-form` | Non-interactive badge or label text over 4 words or equal to a button name on the screen | COPY-13 | copy-content.md |
| `step-indicator` | Step list or "step N of M", truthfulness of M, forward button text, steps and fields per step | FB-22, NAV-27, NAV-34 | navigation-flows.md |
| `step-indicator-present` | Progress element or step text on multi-page flows; review shows values | FORM-09 | forms.md |
| `step-order-guard` | Direct navigation to later steps | NAV-35 | navigation-flows.md |
| `steps-before-first-value` | Navigations and required inputs before the first result of the primary action | NAV-43 | navigation-flows.md |
| `submit-aligned-with-inputs` | Submit left edge and distance from last field; position across steps | FORM-41 | forms.md |
| `submit-button-semantics` | Submit count, button types, link and button elements, tab stop after last field | FORM-40 | forms.md |
| `success-dialog` | Dialogs with a single dismiss button and success wording; success toasts that never dismiss | FB-26 | feedback-errors.md |
| `survey-question-patterns` | Question text matching prediction, long-recall and abstract-rating patterns | COPY-51 | copy-content.md |
| `tab-changes-location` | `role=tab` whose activation changes the path | A11Y-28 | accessibility.md |
| `tab-stop-non-interactive` | `tabindex="0"` on elements that do nothing | A11Y-13 | accessibility.md |
| `table-display-intact` | Table parts whose `display` change removed table roles | A11Y-39 | accessibility.md |
| `table-sort-state` | Sort button inside `th`; `aria-sort` on one column, updating on click | A11Y-38 | accessibility.md |
| `tablist-overflow` | Tablist overflow at 320 px without a cue; roles changing by breakpoint | A11Y-27 | accessibility.md |
| `tabs-roles` | Tablist roles, selection, roving `tabindex`, panel labelling, arrow keys | A11Y-27 | accessibility.md |
| `tabs-structure` | Tab roles, single selection, selected-tab styling, single row | NAV-18 | navigation-flows.md |
| `tagline-word-count` | Words in the text beside the logo on the home page | COPY-50 | copy-content.md |
| `task-end-state` | Presence of the scenario's declared end marker (URL pattern, DOM marker, confirmation text, record read back) after the walk | METHOD-07, METHOD-36 | method.md |
| `term-synonym-clusters` | Members of known synonym sets present across all strings; one label on controls with different targets | COPY-03 | copy-content.md |
| `text-assist-off-for-codes` | Capitalisation, correction and spell-check on non-prose fields | FORM-27 | forms.md |
| `text-clipped` | Labels and buttons with clipped overflow, ellipsis or unintended wrapping, per locale | COPY-06, COPY-12 | copy-content.md |
| `text-decoration-line` |  | A11Y-42 |  |
| `toast-lifetime` | Time an auto-dismissing message stays in the DOM, against its word count | A11Y-34, FB-30 | feedback-errors.md |
| `toast-steals-focus` | Active element changes when a toast appears | A11Y-33 | accessibility.md |
| `toggle-label-state` | Name and state before and after a toggle click | A11Y-05 | accessibility.md |
| `toggle-name-state` | Name and exposed state of toggles; negative names; captions that flip | FORM-14 | forms.md |
| `toggle-state-exposed` | A state attribute changes when a toggle is clicked, with an explicit value | A11Y-05 | accessibility.md |
| `tooltip-hover-only` | Tips absent on keyboard focus, unreferenced or interactive tooltips, Escape, help triggers | A11Y-29 | accessibility.md |
| `total-before-confirm` | A labelled total present on a step before the final commit | COPY-42 | copy-content.md |
| `tour-skip-control` | Skip control, step count and persistence of dismissal for first-run tours | NAV-42 | navigation-flows.md |
| `transition-duration` |  | A11Y-49, FB-13 |  |
| `trigger-title-button-match` | Shared verb and noun stems among trigger name, dialog heading and primary button | COPY-10 | copy-content.md |
| `trunk-test-landmarks` | Six orientation items on deep pages | NAV-04 | navigation-flows.md |
| `typing-integrity` | Final value, caret and focus after rapid scripted typing | FORM-29 | forms.md |
| `unbroken-digit-run` | Visible runs of consecutive digits | FORM-25 | forms.md |
| `undo-after-destructive` | An undo or restore control, or a trash or revision entry, after a destructive action | FB-40 | feedback-errors.md |
| `undo-lifetime` | How long the undo control stays in the DOM after the action | FB-43 | feedback-errors.md |
| `undo-shortcut` | State after three edits, three undo shortcuts and three redo shortcuts in an editing surface | FB-43 | feedback-errors.md |
| `ungrouped-controls` | Interactive elements in a region with no group name | VIS-12 | visual.md |
| `unrequested-focus-change` | Focus or scroll changes with no preceding user input | A11Y-14 | accessibility.md |
| `unsaved-changes-guard` | Prompt, `beforeunload` handler or autosave when leaving a dirty form | NAV-29 | navigation-flows.md |
| `upload-per-file-status` | Picker inside drop zone; per-file progress, status and named remove | FORM-49 | forms.md |
| `url-reflects-state` | URL change on state-changing interactions and state restored from the URL | NAV-37 | navigation-flows.md |
| `values-survive-error` | Field values and location after error, Back and dialog close | FORM-32 | forms.md |
| `viewport-link-inventory` | Routes and controls reachable at wide against narrow viewports | NAV-47 | navigation-flows.md |
| `visited-link-style` | Stylesheet rule distinguishing visited links on content pages | NAV-06 | navigation-flows.md |
| `voice-metrics-outlier` | Per-screen pronoun share, exclamation rate, contraction rate, sentence length against the product mean | COPY-24 | copy-content.md |
| `walk-detour-count` | Back navigations, repeat URL visits, dead clicks, validation errors and steps beyond the shortest path in one task trace | METHOD-10, METHOD-36 | method.md |
| `weak-openers` | Headings, list items and descriptions starting with filler or system-first words | COPY-34 | copy-content.md |
