# Feedback, system state and errors rules

This file covers how an interface answers the user: acknowledging input, showing waits and progress, keeping the current state visible, confirming results, choosing between toasts, banners and modals, handling empty states, preventing errors, offering undo, and reporting failures so that people can recover. The mental model is a conversation with three deadlines (about 0.1 s to feel instant, 1 s to keep the train of thought, 10 s to hold attention) in which every turn is acknowledged, the state of things can be read off the screen without probing, and a mistake costs one step to reverse. A review must drive the loading, empty, error and slow-network states on purpose; the seeded happy path shows almost none of what these rules test.

## Acknowledgement and response time

### FB-01 Acknowledge every action within 0.1 second
- Rule: Every click, tap, key press, toggle or drop produces a visible response (pressed state, selection, busy indicator, optimistic change, message) within about 100 ms, even when the result takes longer. No action completes or fails silently, and no visible feedback of any kind arrives later than 400 ms.
- Why: About 0.1 s is the limit for perceiving cause and effect; past it people assume the click was lost and repeat it.
- By eye: On a throttled connection, click each control and ask how you know it registered. Any moment where the screen sits unchanged is a finding.
- By tool: `ack-latency`: for each scripted input, measure the time from the input event to the first paint that changes the target element, its attributes (`aria-pressed`, `aria-selected`, `aria-busy`, `disabled`) or a live region (Event Timing or a performance trace). Pass at 100 ms or less; fail above 400 ms; between the two is a minor finding. False positives: navigations where the acknowledgement is the browser's own loading state, and controls whose only effect is outside the page (download, new tab).
- Severity: major (blocker when a primary action gives no acknowledgement at all)
- Sources: NNG-06, NNG-28, NORMAN-15, MIND-54, COOPER-32, TIDWELL-51, LAWS-39, COPY-11
- Notes: LAWS-39 sets the limit at 400 ms (Doherty threshold); NNG-28, NORMAN-15 and MIND-54 set 0.1 s. The rule takes 0.1 s as the target for the acknowledgement and 400 ms as the outer bound.

### FB-02 Show the busy state on the control and stop double submission
- Rule: While a request started by a control is pending, that control (or the area beside it) shows a busy state, and a second activation does not send a second request.
- Why: Once the causality window has passed, a control that looks unchanged cannot be told from a broken one, and the natural reaction is to click again.
- By eye: Submit a form or press a primary button on a slow connection. Look for a disabled, spinning or relabelled button; double-click it and check for a duplicate result.
- By tool: `busy-state-on-pending`: throttle the network, activate the control, and assert that within 100 ms and until the response the control or an ancestor carries `aria-busy="true"`, `disabled`, `aria-disabled="true"` or contains a spinner or progressbar element. `double-submit-guard`: dispatch two clicks 50 ms apart and count matching mutating requests; pass at one. False positives: idempotent GET actions, and spinners drawn only with a background image and no attribute change.
- Severity: major
- Sources: MIND-56, TIDWELL-51, NORMAN-15, LAWS-39

### FB-03 Past one second show work in progress; past ten show how much remains
- Rule: An operation that takes more than about 1 s shows a working indicator at the point of action by then. One that runs past about 10 s shows determinate progress (percentage, step count or item count) with a rough time estimate, and never a frozen screen.
- Why: One second is the limit of an unbroken train of thought and ten seconds the limit of attention on the task; an unexplained wait past either reads as a hang.
- By eye: Count seconds after each action. Fail any wait over a second with no sign of life, and any long job (publish, upload, import, generate) shown only as an endless spinner.
- By tool: `pending-indicator`: for each scripted action record the time from input to settled state and whether a `role="progressbar"`, `aria-busy="true"` region or spinner element was visible from 1 s onwards; fail a settle time over 1 s with none. `long-wait-progress`: for waits over 10 s, assert a `progressbar` with a changing `aria-valuenow`, or visible text carrying a percentage, count or step. False positives: streamed results where the content itself is the progress.
- Severity: major
- Sources: NNG-28, NNG-29, COOPER-32, MIND-57, NORMAN-16, LAWS-41, TIDWELL-51
- Notes: MIND-57 asks for an estimate from 1 s; NNG-29 accepts a spinner or skeleton up to about 10 s and requires percent-done beyond it; LAWS-41 and TIDWELL-51 say "a few seconds" without a figure of their own. The rule follows NNG-29 and treats an earlier estimate as better when the duration is known.

### FB-04 Say in words what the wait is for
- Rule: A wait the user started that lasts more than about a second (reviewer threshold) shows text naming what is being done to what ("Publishing site", "Uploading 3 of 12"). A bare spinner, "Loading" or "Please wait" on its own fails for anything longer than a few seconds.
- Why: A named wait confirms that the right thing is under way, feels shorter, and reaches screen-reader users whom an animation does not.
- By eye: Trigger each slow action and read what is on screen during the wait.
- By tool: `generic-wait-text`: during pending requests collect the text of `role="status"`, `aria-live` and `progressbar` nodes and of the busy control; fail when it is empty or matches only the stoplist `Loading`, `Loading...`, `Please wait`, `Working`. False positive: a full-page skeleton on first load, where the layout itself says what is coming.
- Severity: minor (major for operations over a few seconds)
- Sources: COPY-32, MICRO-38, LAWS-41, NNG-29
- Notes: Neither COPY-32 nor MICRO-38 gives a duration of its own; the one-second trigger is borrowed from the response-time limits. The grammatical form of the text belongs to the copy topic.

### FB-05 Do not flash a loader, and choose the indicator by duration
- Rule: A wait under about 1 s shows no loader. From roughly 2 to 10 s a spinner serves a single module and a skeleton a full page; from 10 s a percent-done or step indicator replaces both. Skeletons are not used for uploads, conversions or other processes.
- Why: A loader that flashes distracts on a short wait, and a spinner with no progress loses people on a long one.
- By eye: Watch each load on a normal and a throttled connection for flickering spinners and for spinners that outstay ten seconds.
- By tool: `loader-flash`: record the on-screen duration of every loader element (`role="progressbar"`, `aria-busy`, spinner or skeleton classes); fail loaders visible for under 1 s on an unthrottled connection, and indeterminate loaders still visible after 10 s. False positives: loaders identified only by class name need a per-product selector list.
- Severity: minor
- Sources: NNG-29

### FB-06 Fill a page load with the shape of the content, and do not let it jump
- Rule: A page or panel load longer than about a second (reviewer threshold) shows a skeleton or placeholder that mirrors the real layout, or progressively loaded content, in place of a blank screen or a lone centred spinner. The layout does not shift when the content arrives.
- Why: A layout-shaped placeholder lets the user form a model of the page and makes the wait feel shorter; a jump on arrival moves targets from under the pointer.
- By eye: Throttle and reload. Compare the placeholder with the loaded page: a header and footer with nothing between them does not count.
- By tool: `layout-shift`: under throttling, screenshot at 500 ms and 1500 ms and measure Cumulative Layout Shift from first paint to settled; fail above 0.1 (reviewer threshold). Also flag `img` elements with no `width` and `height` attributes and no `aspect-ratio`. False positive: shift caused by the user's own expansion of a section.
- Severity: minor
- Sources: LAWS-40, NNG-29

### FB-07 Show the important part first and stay usable on a slow connection
- Rule: A slow view renders what the user needs first (text and structure before images, the visible part before the rest), accepts input while the remainder arrives, and is not blocked behind large images, scripts or a whole-page spinner.
- Why: Perceived speed depends on meeting the deadline for what the user is attending to, and many visits happen on poor mobile connections.
- By eye: Load on a throttled connection. Is there readable, usable content early, or a blank page until everything is in?
- By tool: `content-paint-timing`: on a throttled profile (Fast 3G or similar) measure first contentful paint, largest contentful paint, time to interactive and total transfer size; fail when largest contentful paint exceeds 2.5 s on an unthrottled desktop run or 4 s throttled (reviewer thresholds), or when a full-viewport loader covers the page past first contentful paint. False positive: authenticated apps whose first paint is deliberately a shell.
- Severity: major
- Sources: MIND-61, KRUG-51, COOPER-32

### FB-08 A long operation shows it is alive, how much remains, and whether the user may leave
- Rule: A lengthy process shows in the main surface, without a trapping modal where that can be avoided, that it is under way, that it is proceeding normally, how much remains, and how to stop it. For jobs of many seconds or more it also says whether the user must stay on the page and how they will learn that it finished.
- Why: Without these facts the user cannot tell working from hung, cannot plan, and does not know whether closing the tab destroys the job.
- By eye: Start an import, export, build or publish. Look for progress, an estimate, "you can leave this page" or its opposite, and a completion notice. Check whether the rest of the interface still works.
- By tool: `long-wait-progress`: as in FB-03; additionally assert that focusable elements outside the progress region remain enabled during the job. The "may I leave" statement is a judgment: none.
- Severity: major
- Sources: COOPER-33, COOPER-32, MICRO-39, NORMAN-16

### FB-09 Make long operations cancellable
- Rule: Any operation that runs past about 10 s offers a Cancel or Stop control beside its progress indicator that takes effect promptly and leaves data in a consistent prior state. User-started uploads, imports, generations and long searches offer it from a couple of seconds.
- Why: People start things by mistake or change their mind; a wait with no exit other than reloading breaks safe exploration.
- By eye: Start each long operation and look for Stop. Press it and check that the job stops and nothing is left half-done.
- By tool: `cancel-control`: while a request has been pending for more than 10 s, assert a visible button whose accessible name matches `cancel|stop|abort` inside or adjacent to the progress region; activate it and assert the request is aborted and the pre-operation state is restored. False positive: operations that are genuinely atomic on the server, which should say so.
- Severity: major
- Sources: TIDWELL-52, NNG-28, COOPER-32, COOPER-33
- Notes: TIDWELL-52 asks for cancel after a couple of seconds; NNG-28 and COOPER-32 tie it to the 10 s limit. The rule treats 10 s as the hard line and the shorter figure as the expectation for jobs the user starts on purpose.

### FB-10 Keep progress indicators truthful
- Rule: A progress indicator covers the whole operation (it does not restart for each sub-step), starts slightly above empty, moves steadily, does not sit at full for long, never moves backwards, and states remaining time in rounded terms and on the long side when a range is known.
- Why: People judge the wait by the indicator; one that resets, stalls at 100 percent or shows false precision reads as broken or dishonest.
- By eye: Watch one long operation end to end and note resets, stalls and a full bar that lingers.
- By tool: `progress-monotonic`: sample `aria-valuenow` of each `progressbar` every 250 ms; fail on any decrease, a value at maximum held for more than 2 s, or the minimum held for more than 1 s (reviewer thresholds). False positive: multi-file uploads that expose one bar per file by design.
- Severity: minor
- Sources: MIND-60, NORMAN-16

### FB-11 Give continuous feedback during drag, resize and reorder
- Rule: During direct manipulation the moved thing is visibly identified and stays under the pointer, valid drop targets show that they will accept it, the view scrolls at its edges, a small movement threshold prevents accidental drags, and Escape cancels the gesture. Where shadows are used, a dragged item gains elevation and a pressed one loses it.
- Why: Direct manipulation works only when the user can see what will happen before letting go, and the hand-eye loop breaks when the picture lags the hand.
- By eye: Start a drag and pause over targets: is the landing position unambiguous? Drag to the edge of a long list. Press Escape mid-drag.
- By tool: `drag-threshold`: simulate a pointer drag of 1 to 2 px and assert no drag starts; drag over a target and assert a class or attribute change on it; press Escape and assert the original order. `frame-interval`: record a performance trace during drag and scroll; fail long tasks over 50 ms or frame intervals over 100 ms. False positive: libraries that render the drag preview on a canvas or in a portal outside the list.
- Severity: major
- Sources: COOPER-36, MIND-55, RUI-36
- Notes: The size of the drag threshold (about three pixels) is recalled at medium confidence by COOPER-36; treat it as approximate. The need for a keyboard alternative to dragging belongs to the accessibility topic.

### FB-12 Apply the expected result at once when failure is rare, and roll back visibly
- Rule: Low-risk actions that nearly always succeed (toggle, like, rename, reorder, add a comment) update the interface immediately and reconcile in the background. If the request fails, the change is reverted in view and a message says so.
- Why: An optimistic update keeps the interaction inside the response-time limits whatever the network does; one that fails without reverting leaves the screen lying.
- By eye: On a throttled network, does a toggle wait for the server before it moves? Force a failure: does it move back and explain?
- By tool: `optimistic-rollback`: compare the time from click to DOM change with the time to the network response; then block the request and assert the element returns to its previous state and an error message appears. False positive: actions deliberately made pessimistic because they are costly or public.
- Severity: minor
- Sources: LAWS-42

### FB-13 Keep feedback motion brief, explanatory and never in the way
- Rule: Animation explains a change of state or place and nothing else. Simple feedback (toggle, checkbox) takes about 100 ms, a panel or modal 200 to 300 ms, and no routine transition reaches 500 ms; exits are a little faster than entrances, the user can act before the motion ends, and the reduced-motion preference is honoured.
- Why: A transition preserves the sense of place, but one the user must wait through is a delay imposed on every repetition.
- By eye: Repeat an interaction five times. Does the motion start to feel like waiting? Does each animation answer "what just changed"?
- By tool: `motion-duration`: read computed `transition-duration` and `animation-duration` on interactive elements and the containers they open; fail values over 500 ms and flag `linear` easing on movement. `reduced-motion`: emulate `prefers-reduced-motion: reduce` and assert those durations drop to near zero or the animation is removed. False positives: loading spinners, deliberate long-running illustrations, and progress bars.
- Severity: minor
- Sources: NNG-30, TIDWELL-29, COOPER-34
- Notes: NNG-30 gives the 100 to 500 ms range with high confidence; TIDWELL-29 gives about 400 ms for frequent interactions at medium confidence; COOPER-34 asserts no figure.

### FB-14 Prepare the likely next step while the user reads
- Rule: While the user reads or thinks, the product preloads or precomputes what they will most probably need next, so the obvious next action responds at once.
- Why: The machine is idle for most of a session; spending that time on the probable next move removes a wait altogether.
- By eye: Is the obvious next screen slow on first open and fast on the second?
- By tool: `action-settle-time`: measure the time from input to settled state for the most probable next step on a cold visit and on a repeat; flag a cold time over 1 s where the repeat is fast, and check for prefetch of the next route's data. False positive: next steps that depend on input not yet given.
- Severity: minor
- Sources: COOPER-22

### FB-15 Do not let weighty work look as if nothing happened, and add no fake delay
- Rule: Where an instant answer could make the user doubt the work was done (a scan, a search across sources, a calculation, saving something valuable), the result comes with an explicit statement of what was done. No artificial delay is added merely to hold attention.
- Why: A response that is too quick can lower trust in the result, and the honest remedy is to say what happened.
- By eye: After a weighty action, is there a statement of what was done, or did the screen only flicker?
- By tool: none
- Severity: minor
- Sources: LAWS-43
- Notes: Medium confidence in the source; treat as a prompt for judgment and never as a reason to recommend slowing a product down.

## Visibility of state

### FB-16 The current state can be read from the screen without interaction
- Rule: A single view shows where the person is, what is selected, which filters and mode are active, and whether work is saved, published, pending or failed. None of these requires a click, a hover or a refused action to discover.
- Why: Hidden state leaves people unable to evaluate what the system is doing or what their last action achieved.
- By eye: From one screenshot, name the current page, the selected item, the save or publish status and any active filter or mode. Each one you cannot name is a finding.
- By tool: `state-attributes`: assert `aria-current` on the active navigation item, `aria-selected` on tabs and options, `aria-pressed` or `aria-checked` on toggles, `aria-expanded` on disclosures, and that the element in each "on" state has a computed style (colour, weight, border or background) different from its "off" siblings. False positive: single-view pages with no navigation.
- Severity: major
- Sources: NORMAN-04, COOPER-29

### FB-17 Show an item's status on the item, with more than colour
- Rule: An item's condition (draft, published, changed since publish, shared, locked, processing, failed, unavailable) is visible on the item wherever it is listed, as text or an icon with a name, not only on its detail page. Items that become unavailable stay visible with their status in place of vanishing.
- Why: People should see the state of things at a glance and decide, not find out by opening each one or by trying an action.
- By eye: In lists and cards, can you tell which items are live, failed or unpublished without opening them? Does the distinction survive a greyscale screenshot?
- By tool: `row-status-text`: for each list row or card in a collection whose items have a lifecycle, assert an element with non-empty text or an accessible name drawn from the product's status vocabulary; flag rows where the only difference between states is a computed colour. False positive: collections whose items truly have one state.
- Severity: major
- Sources: COOPER-31, NNG-08

### FB-18 Avoid modes; make any that remain impossible to miss
- Rule: The same control or gesture does not mean different things in hidden states. Where a mode is needed (edit or preview, draft or live, staging or production, select or draw, acting as another user), the active mode is shown continuously and conspicuously where the user is working, and a temporary mode ends by itself.
- Why: People do not hold the current mode in working memory, so they act for the wrong one.
- By eye: Find every toggle that changes what other controls do. Scroll the toggle out of view: can you still tell which mode you are in?
- By tool: `mode-indicator-persistent`: for each toggle or view switch that is on (`aria-pressed="true"`, a selected segmented control), scroll to the bottom of the page and assert that an element stating the mode remains in the viewport (sticky or fixed element, or a distinctly styled container). False positive: modes that replace the whole screen, where the screen is the indicator.
- Severity: major
- Sources: MIND-29, NORMAN-42

### FB-19 Say so when the system acts or changes something by itself
- Rule: When state changes without the user's action (autosave, sync, a background job finishing or failing, session expiry, scheduled publishing, automated or AI-made edits), the interface shows what is happening and what was done, keeps a record of automated changes, and warns before handing a failure back to the user.
- Why: When automation works unseen, the person is out of the loop at exactly the moment it fails and is least able to recover.
- By eye: Look for a save or sync indicator in editors, a history or activity list for automated changes, and what appears when a background job fails.
- By tool: `failure-surfaced`: force a background request to fail (offline, 500 on save, 401 on a poll) and assert that a visible, persistent message or status appears within 2 s (reviewer threshold) and stays until resolved. False positive: non-essential telemetry or prefetch requests, which should fail silently.
- Severity: major
- Sources: NNG-08, NORMAN-49

### FB-20 Keep work automatically and show the saved state
- Rule: Editing surfaces keep the user's work continuously without relying on a Save step, show the saved state quietly in view, and offer history or versions as the way back. Where an explicit Save or Publish step is intended, leaving with unsaved changes warns and does not discard.
- Why: To the user there is one document and it is theirs; the split between a working copy and a stored copy is an implementation detail that should never cost them work.
- By eye: Is there a Save button whose omission loses work? Is a "saved" indicator visible? Edit and reload: is the edit still there?
- By tool: `edit-survives-reload`: change content, wait 5 s, reload without pressing Save and compare; pass when the edit persists or a restore prompt offers it. Also record whether a `beforeunload` prompt fires and whether a save-state element is visible. False positive: short settings forms with an explicit Save are acceptable when a failed or abandoned save loses nothing silently.
- Severity: major
- Sources: COOPER-40, TIDWELL-06, COOPER-20
- Notes: COOPER-40 treats any "unsaved changes" dialog as a sign of failure. The rule keeps autosave as the default and accepts the warning as the lesser harm where a deliberate commit step exists, such as publishing; mixing autosave and explicit Save in one settings area is the worst of both.

### FB-21 Make a changed screen look changed, near where the user is looking
- Rule: When an action changes the screen, the change is salient near the point of gaze (the control used, the heading, the affected item) or is announced, and it does not coincide with unrelated changes elsewhere. Two successive screens that look alike differ visibly in heading or step indicator.
- Why: Changes that are weakly cued, far from the gaze or simultaneous with others go unseen, and the user concludes that nothing happened.
- By eye: Compare the screenshots before and after each submit or step. If a glance cannot tell them apart, it fails.
- By tool: `change-in-viewport`: diff the DOM and a screenshot before and after an action; fail when every changed node is outside the viewport, when the changed pixel area is under 1 percent of the viewport and more than 400 px from the activated control (reviewer thresholds), or when the `h1` text is identical across two steps of a flow. Count separate regions that changed at once. False positive: actions whose intended effect is elsewhere and announced, such as a cart counter with a live region.
- Severity: major
- Sources: MIND-02, LAWS-30

### FB-22 Show progress through a multi-step process
- Rule: A sequence of three or more pages shows all the steps by name, which is current and which are done, and lets the user return to completed steps where that is safe. The number of steps does not change midway.
- Why: Knowing how much remains lets people decide to continue and lowers abandonment.
- By eye: On step two of any flow, can you tell how many steps remain and what they are?
- By tool: `step-indicator`: on each page of a flow of three or more steps, assert a list or `nav` with one element carrying `aria-current="step"`, and that the count of step items is equal on every page. False positive: branching flows, which should show a stable count for the chosen branch.
- Severity: minor
- Sources: TIDWELL-27
- Notes: An indicator on a two-step task adds noise and is not required.

### FB-23 Show the result of each small change at once in creation tools
- Rule: In an editor, builder or query tool, a small change shows its result immediately, an incomplete artefact can be saved, and no separate compile, publish or reload is needed to see what was made.
- Why: Makers work in small steps and steer by the result; a long edit-to-result loop breaks that.
- By eye: Change one property. How long until the canvas or preview reflects it? Can a half-built item be saved?
- By tool: `action-settle-time`: measure the time from the input event to the corresponding change in the preview DOM; fail above 1 s (reviewer threshold). Assert that a save with empty optional parts is accepted. False positive: previews that are costly by nature (video render), which should then show progress.
- Severity: major
- Sources: TIDWELL-06

### FB-24 Mark unfinished work so it can be resumed
- Rule: Where work spans sessions, drafts, unpublished changes, pending and unread items are distinguishable on return, and the product never clears such markers by itself.
- Why: People rely on traces in the environment to remember what they meant to do later.
- By eye: Leave something unfinished, sign out and back in. Does anything show what you were in the middle of?
- By tool: `row-status-text`: as in FB-17, applied to draft and pending states; additionally reload and assert the state markers persist. False positive: single-session tools.
- Severity: minor
- Sources: TIDWELL-09

## Success and confirmation

### FB-25 After a consequential action the user can tell it worked and what changed
- Rule: After save, publish, send, delete, pay or invite, the screen makes plain that it happened and shows the new state where the change occurred, naming the object ("Page published", "Invitation sent to" the address). A silent return to the same screen, or a bare "Done" or "Success" when several objects were in play, fails.
- Why: Silence after an action is the commonest reason people believe they finished when they did not, or repeat what already went through.
- By eye: After the action, can you tell from the screen alone that it worked, what changed and where, without navigating away to verify?
- By tool: `action-outcome-visible`: after each mutating action, diff the DOM, URL and live regions; fail when nothing visible changes inside the viewport within 1 s of the response (reviewer threshold). `generic-success-text`: flag confirmation text equal to `Success`, `Done`, `OK` or `Saved` alone. False positive: autosaved fields, where the persistent save indicator is the confirmation.
- Severity: major
- Sources: ROCKET-47, NORMAN-17, MICRO-23, COPY-33, COPY-11, FORMS-48
- Notes: ROCKET-47 is derived by its researcher and is not a named item in that book; the rule rests on NORMAN-17, MICRO-23 and COPY-33.

### FB-26 Do not interrupt to report that things went as expected
- Rule: Success is shown quietly in place or in a short transient message and never requires a click to dismiss. When the result is already plainly visible (the item appeared in the list), no extra message is shown at all.
- Why: A blocking report of normality interrupts for no information and trains people to dismiss messages unread.
- By eye: Look for any modal or must-dismiss banner whose whole content is that the requested thing happened, and for toasts that repeat what the screen already shows.
- By tool: `success-dialog`: after successful actions, flag any `role="dialog"` or `role="alertdialog"` whose only buttons are named `OK`, `Close`, `Done` or `Got it` and whose text contains `success|saved|updated|created|sent|published`; flag success toasts that never auto-dismiss. False positive: confirmation of a payment or submission that carries a reference the user must keep.
- Severity: major
- Sources: COOPER-30, COOPER-29, COPY-33

### FB-27 A confirmation says what happens next
- Rule: Where an action starts something (an order, a request, a verification email, a publication), the confirmation says what will happen and when, gives a reference or a place to check status where relevant, and offers a next step. A submitted form ends on a distinct confirmation view, not the same form.
- Why: The next question is always "and now?"; without an answer people resubmit or leave unsure.
- By eye: On each confirmation view, look for timing, a place to follow progress and a forward link or button.
- By tool: `confirmation-has-next-action`: after a successful submit, assert the URL or main heading differs from the form's, the success container has `role="status"`, `role="alert"` or receives focus, and the view contains at least one link or button other than close. False positive: in-place edits, covered by FB-25.
- Severity: major
- Sources: MICRO-24, FORMS-48

## Notifications, toasts and modals

### FB-28 Match the channel to the stakes
- Rule: Status and minor issues use inline text, a banner or a toast; a modal is used only when the user must decide or resolve something before continuing. An error the user has to fix is never delivered only by a brief self-dismissing toast, a field typo never by a modal, and an outage never by a faint line under a form.
- Why: The weight of the interruption tells the user how serious the matter is; a toast is easy to miss and a modal is expensive.
- By eye: List every message type the product shows and what each is used for. Look for mismatches in both directions.
- By tool: `error-in-autodismiss`: record nodes with `role="status"`, `role="alert"` or toast classes that are removed by a timer; fail when their text contains error language (`error|failed|could not|unable|not saved`) and no persistent copy of the message remains on the page. Also record `dialog` openings whose content has no input and a single button. False positive: a toast that duplicates a persistent inline error.
- Severity: major
- Sources: NNG-26, COPY-38, COOPER-29, MIND-20

### FB-29 Keep routine feedback quiet so that important feedback stands out
- Rule: Routine events get unobtrusive feedback and only important events interrupt. Errors look and are announced differently from routine confirmations, nothing blinks, loops or wiggles without news, and attention-getting motion is brief and used only for messages that must not be missed.
- Why: Too much feedback is as harmful as too little: people learn to ignore all of it and miss the one signal that mattered.
- By eye: Count notifications during a five-minute task. Look for looping animation, blinking badges and modals for news that is not critical.
- By tool: `notification-rate`: count toast and `aria-live` insertions per minute during a scripted flow and report the figure; flag more than one per completed action (reviewer threshold), and flag errors and successes that share the same role and computed colours. `infinite-attention-animation`: flag CSS animations with `animation-iteration-count: infinite` on elements that are not loaders or progress indicators. False positive: live data views where frequent updates are the content.
- Severity: major
- Sources: NORMAN-18, MIND-20
- Notes: MIND-20 puts attention-getting motion at a quarter to half a second with medium confidence; treat the figure as approximate.

### FB-30 Leave messages on screen long enough to be read
- Rule: A message the user must notice is not replaced or followed by another for at least about 1 s, two notices do not arrive at once, and important notices do not dismiss themselves before they can be read.
- Why: A second item shown within about half a second of the first is often not perceived, and reaction to an unexpected event takes most of a second.
- By eye: Watch for toasts that flash by, results that are instantly overwritten, and stacked notices.
- By tool: `toast-lifetime`: measure the time each auto-dismissing message stays in the DOM; fail under 4 s plus 1 s per 20 words beyond the first 20 (reviewer threshold), and fail any message replaced within 1 s of appearing. False positive: messages the user dismissed.
- Severity: minor
- Sources: MIND-58
- Notes: The 1 s figure is the source's at medium confidence; the toast lifetime formula is a reviewer threshold.

### FB-31 Keep the software's own problems to itself
- Rule: Internal conditions the product can handle (a retry, a cache refresh, background sync, a recoverable failure, missing optional data) are handled silently or shown without blocking. The product does not ask the user to fix what it could fix itself, or announce a failure before it has retried.
- Why: A blocking message about the system's internals makes the user do the software's job and teaches them to dismiss messages.
- By eye: Look for messages about sessions, tokens, connections or versions, and for "try again" prompts where an automatic retry was possible.
- By tool: `auto-retry-before-message`: fail one idempotent request once with a network error or a 503 and assert that the client retries before any error message is rendered. False positive: non-idempotent mutations, where an automatic retry could repeat the action and a message with a Retry control is right.
- Severity: major
- Sources: COOPER-19

### FB-32 A badge or notification says what needs doing and leads there
- Rule: Every badge, dot, banner or reminder states what needs attention and links to the place to deal with it, at a time when it can be acted on. A bare dot or count with no explanation fails.
- Why: A reminder needs both the signal that something wants attention and the message saying what; either alone is useless.
- By eye: For each badge, dot and banner, ask what it is about and whether one click takes you to it.
- By tool: `badge-accessible-name`: for elements matching badge or indicator patterns (a small element with numeric text or no text beside a link or button), assert an accessible name beyond the number; assert each notification item contains a link or button. False positive: purely decorative counts such as list totals.
- Severity: minor
- Sources: NORMAN-28

### FB-33 Survey and rating prompts wait until the task is done
- Rule: A survey, rating or feedback prompt never appears on arrival or in the middle of a primary task, never covers the content as a modal, and closes with one action.
- Why: An interrupting prompt damages the experience it asks about and hears only from the people willing to be interrupted.
- By eye: Note when the prompt appears relative to the user's goal and whether it blocks the page.
- By tool: `unprompted-modal`: record every `dialog` or overlay that opens without a user action on its trigger; fail those that contain rating inputs or survey wording and open before a task-completion event; assert a close control and that Escape dismisses it. False positive: consent dialogs required by law.
- Severity: major
- Sources: HALL-36

## Empty, loading and error as distinct states

### FB-34 Never show "empty" while still loading
- Rule: The empty message appears only after loading has finished. Loading, empty and failed-to-load are three visibly different states with different text.
- Why: A premature "No records" sends people away or into a refresh loop, and a failure dressed as an empty list hides the problem.
- By eye: Throttle the network and watch a list load; then block the request and compare what appears.
- By tool: `empty-before-loaded`: delay the data request by 3 s and assert the empty-state text is absent until the response arrives; then fail the request and assert the rendered text differs from the empty-state text. False positive: lists cached locally, which may rightly show known-empty at once.
- Severity: major
- Sources: NNG-46, MICRO-27

### FB-35 Every collection has a designed empty state that points forward
- Rule: Every list, table, dashboard, inbox, cart and result set has an empty state that says what belongs there and offers the action that fills it. A bare header over nothing, or "No data" alone, fails.
- Why: The empty view is often the first thing a new user sees of a feature; a blank one reads as broken and is a dead end.
- By eye: Open each collection with a fresh account and with filters that match nothing.
- By tool: `empty-state-actionless`: render each collection route with zero items; fail containers with no text, or with text matching only `No data|No results|Nothing here|0 items` and no link or button. False positive: read-only views, covered by FB-36.
- Severity: major
- Sources: MICRO-25, LAWS-49

### FB-36 Tell the kinds of empty apart
- Rule: First use, no results for this search or filter, everything cleared or done, and waiting on someone else each get their own text. A no-results state repeats the query and offers a way on (clear filters, check spelling, browse). A state the user cannot fill says what will appear and under what condition, and offers no action they cannot take.
- Why: Each kind has a different cause and next step, so one shared message is wrong for most of them.
- By eye: Produce each situation in one list and compare the messages. Look for a "Create" button on a view the user can only read.
- By tool: `empty-states-distinct`: capture the rendered empty text for zero items, filtered to zero and request failed; fail identical strings; assert the filtered-to-zero state exposes a control that clears the filter or query. False positive: collections with no search or filter.
- Severity: major
- Sources: MICRO-27, COPY-24
- Notes: The split into first use, no results and cleared is MICRO-27's at medium confidence; the failed-to-load case was added by that researcher and is covered by FB-34.

## Error prevention

### FB-37 Remove the cause of an error before writing its message
- Rule: For each error the product can show, the condition could not have been prevented by a bounded control, a default or a disabled state, absorbed by accepting and normalising the input, or resolved by the software. A message shown for a condition the interface could have ruled out is a finding against the design, not the wording.
- Why: Most error messages report the software's failure to cope; preventing the condition costs the user nothing, while a message costs a stop and a repair.
- By eye: Provoke the common errors. Could the interface have stopped you earlier, or simply handled it (spaces in a card number, a date picked outside the range, a file type offered and then refused)?
- By tool: none
- Severity: major
- Sources: COOPER-44, COOPER-19

### FB-38 Show unavailable actions as unavailable, and say why
- Rule: A command that cannot work in the current state is disabled (kept in place if it normally lives there, so the layout is stable) and the reason or the missing condition is discoverable beside it. A live-looking control that answers with "You can't do that", or a greyed one with no explanation, fails.
- Why: Preventing an impossible action is quiet feedback; an error after the click is a trap, and an unexplained lockout leaves the user guessing.
- By eye: Click enabled controls in incomplete states and see whether they error. Hover and focus each disabled control: is the reason given?
- By tool: `disabled-without-reason`: for each `[disabled]` and `[aria-disabled="true"]` control, assert an `aria-describedby` target, a `title`, or visible explanatory text within the same container. False positive: self-evident pairs such as Previous on the first page.
- Severity: minor
- Sources: COOPER-48, NORMAN-32
- Notes: COOPER-48 prefers disabling to hiding so that menus do not reshuffle; NORMAN-32 accepts either. "Say why" is at medium confidence in both sources. A form's submit button is a special case with its own guidance in the forms topic, and a natively disabled control cannot take focus, so the reason must be visible text and not only a tooltip.

### FB-39 Show the outcome before a costly or hard-to-reverse commitment
- Rule: Before an action that is slow, expensive, public, wide in scope or hard to undo (publish, send, import, bulk apply, payment, applying a theme), the user can see what the result will be. For light choices (fonts, colours, templates) the preview is live as they browse, with the previous state one step away.
- Why: A preview lets people catch a mistake by recognition and compare options without paying for them.
- By eye: At each commit point, is there a faithful picture of the outcome? Are options described only by name, with Apply as the only way to see them?
- By tool: none
- Severity: major (minor for light, easily reversed choices)
- Sources: TIDWELL-50, COOPER-50, NNG-17

## Undo, confirmation and destructive actions

### FB-40 Make every data-changing action reversible
- Rule: Any action that changes or removes the user's content (delete, move, archive, overwrite, bulk edit, apply a template) can be reversed through undo, a trash with restore, or version history. An action with no way back is acceptable only where reversal is truly impossible, and it is then guarded as in FB-43.
- Why: Undo makes slips cheap and exploration safe, and it is the precondition for removing confirmation dialogs.
- By eye: Delete, move, bulk-edit and replace things. For each, find the undo, the trash or the history.
- By tool: `undo-after-destructive`: after each destructive action, assert a visible control whose accessible name matches `undo|restore`, or that the item is retrievable from a trash or revisions view; where neither exists, assert the action opened a confirmation naming the object. False positive: the removal of items the user created seconds earlier and left empty.
- Severity: blocker when user data is lost with no recovery; otherwise major
- Sources: COOPER-41, NORMAN-37, MIND-46, TIDWELL-49, NNG-13

### FB-41 Confirm only what cannot be undone
- Rule: Reversible and routine actions proceed at once and offer undo. A confirmation dialog appears only before serious consequences that cannot be reversed, so that it is rare in normal use.
- Why: A confirmation arrives when the person is already sure and is answered by habit, so a frequent one protects nothing and hides the one that matters.
- By eye: Count confirmation dialogs and warnings in a normal task. Any that appears on most runs fails; for each, ask whether the action could have been made reversible.
- By tool: `confirm-count`: count `role="dialog"` and `role="alertdialog"` openings that ask for confirmation per completed scripted task; flag any before an action that FB-40's check finds reversible, and any count above one per task (reviewer threshold). False positive: confirmations required by regulation, such as payment authorisation.
- Severity: major
- Sources: NORMAN-38, MIND-03, TIDWELL-49, NNG-17, COOPER-44
- Notes: The sources agree. NORMAN-38 rates a habitual confirmation minor and MIND-03 major; the rule takes major because the damage is to every later warning.

### FB-42 A confirmation names the object, the consequence and the outcomes
- Rule: A confirmation restates the specific action and its scope (the item's name or the count, and whether it can be recovered), its buttons name the outcomes ("Delete 3 pages", "Keep pages") and never Yes, No or OK, and the destructive choice is not the default. The most dangerous rare actions require a deliberate step such as typing the item's name.
- Why: "Are you sure?" gives the user nothing by which to recognise a mistake.
- By eye: Read each dialog without its context. Do you know what you would lose?
- By tool: `generic-confirm-text`: in confirmation dialogs, fail text matching `are you sure|cannot be undone` that contains no interpolated object name or count, and buttons named `Yes`, `No`, `OK` or `Confirm`. `confirm-default-focus`: assert the element holding initial focus, and the one Enter activates, is not the destructive button. False positive: object names that happen to be generic words.
- Severity: major
- Sources: NNG-17, MIND-49, TIDWELL-49, MIND-46

### FB-43 Undo is easy to find and stays available
- Rule: The way to reverse an action is visible at the point of action and still reachable after a transient message has gone (a menu item, a trash, a history panel). Editing surfaces support multi-level undo and redo through the standard shortcuts for every content-changing operation, and Reset is not presented as Undo.
- Why: An undo that vanishes in a few seconds, or that skips some operations, is as good as none.
- By eye: Delete something and wait ten seconds: is there still a way back? In an editor press undo ten times: does each step reverse one sensible unit of work?
- By tool: `undo-lifetime`: after a destructive action, measure how long the undo control stays in the DOM; fail under 10 s (reviewer threshold) unless a trash or history route also restores the item. `undo-shortcut`: in editing surfaces, make three changes, send Ctrl/Cmd+Z three times and assert the original state; send the redo shortcut and assert the changes return. False positive: plain form fields, where the browser's own undo applies.
- Severity: major
- Sources: NNG-13, TIDWELL-49, COOPER-41, NORMAN-37

## Error reporting and recovery

### FB-44 Never lose what the user entered
- Rule: When something goes wrong (a validation failure, a server error, a network drop, an expired session, Back, a reload), everything the user entered is still there, including the faulty value so that it can be edited. A failure that clears a form or discards edits fails.
- Why: Re-entering work is the costliest part of any error, and losing it is the most damaging thing software does.
- By eye: Fail a long form on one field, go offline mid-edit, let the session expire, press Back. See what survives.
- By tool: `input-preserved-after-error`: fill every field, force a validation error and then a 500, a 401 and an offline response, and compare field values before and after; repeat across Back and Forward. Pass when all values persist. False positives: password and card security fields, which are cleared on purpose.
- Severity: blocker when a long form or an editor loses work; otherwise major
- Sources: COOPER-20, NNG-25, KRUG-45, NORMAN-45, TIDWELL-60
- Notes: NNG-25 adds that where the system can guess the fix it should offer it as a one-click choice.

### FB-45 Report a failure at once; nothing fails silently
- Rule: A problem is reported when and where it arises, not at the end of a long flow, on another screen, or never. When a save, send or load fails, the interface says so visibly and keeps saying so until it is resolved.
- Why: An error is easy to correct only when it is detected quickly and tied to the action that caused it; a silent failure leaves the user building on work that is not there.
- By eye: Enter a bad value early in a multi-step flow and see when it is caught. Disconnect the network and act: does the interface admit that the save failed?
- By tool: `failure-surfaced`: block or fail each mutating request and assert that a visible error message or error state appears within 2 s (reviewer threshold) and persists. False positive: requests the client retries successfully in the background.
- Severity: blocker
- Sources: NORMAN-47, NNG-08, MICRO-22, COOPER-20

### FB-46 Put the message at its cause, inside the user's view
- Rule: An error or result message appears next to the control or field it concerns and inside the viewport. A distant corner, a page-top banner scrolled out of view, a status bar, a hover tooltip or a toast is never the only place a field error lives; a summary at the top comes in addition to the inline messages.
- Why: Outside the small area of sharp vision a static message is effectively invisible, and the user must connect message and cause without searching.
- By eye: Trigger each error. Note the distance from the control you used to the message and whether you had to scroll to find it.
- By tool: `error-adjacent-to-field`: after an invalid submit, assert each invalid control has `aria-invalid="true"` and a visible, non-empty message referenced by `aria-describedby` or `aria-errormessage` whose bounding box lies within 100 px of the control's (reviewer threshold). `message-distance`: for other actions, measure the distance from the activated element to newly inserted message text; fail when it is outside the viewport or more than 400 px away with no focus move or live-region announcement (reviewer threshold). False positive: page-level errors that concern no single control.
- Severity: major (blocker when the only message is off screen)
- Sources: MIND-18, NNG-24, MICRO-21, NORMAN-47, LAWS-30, TIDWELL-60, FORMS-40
- Notes: FORMS-40 places the message above the control, between label and input, and FORMS-38 requires a focused summary; NNG-24, MICRO-21 and TIDWELL-60 ask only for adjacency. This file requires adjacency; the exact position, the summary and focus handling are decided in the forms topic.

### FB-47 Mark errors with more than colour, and keep red for errors
- Rule: An error carries at least two cues (text plus an icon, plus a field outline) and never colour alone. The error colour is used for errors and danger only, not for decoration, emphasis or normal states.
- Why: A familiar symbol and a reserved colour let peripheral vision flag the problem, and many people cannot rely on red.
- By eye: Submit an empty form and look at a greyscale screenshot: can you find every problem? Count uses of red on a healthy screen.
- By tool: `error-non-colour-cue`: for each error container or invalid field, assert an icon element (`svg`, `img` or an icon-font node) or a text prefix in addition to the colour change. `error-colour-reserved`: resolve the error colour from an error message's computed colour and list elements using it outside error, destructive and required-marker contexts. False positive: a brand whose primary colour is red.
- Severity: major
- Sources: MIND-19, NNG-24, FORMS-40
- Notes: A red brand colour makes the reservation impossible as written (flagged by MIND-19's researcher); in that case require that errors differ from brand elements by icon, weight and placement.

### FB-48 Every error says what happened and offers the way forward
- Rule: An error message states in plain language what went wrong and its scope, and what the user can do next, with that action available in or beside the message (retry, a link to the fix, contact). If nothing can be done now, it says so and says when or what would change it. A message that only reports a failure, or whose only button is OK, fails.
- Why: At the moment of failure the user needs orientation and options; a message without a way forward is a dead end.
- By eye: Trigger each error you can (empty submit, bad input, offline, expired session, no permission). Does each answer what, how bad and what now?
- By tool: `error-without-action`: during fault injection, capture `role="alert"` regions, error dialogs and full-page error views; fail those with no link or button other than `OK`, `Close` or `Dismiss` when the fault is recoverable. `generic-error-text`: fail message text that matches only `Something went wrong|An error occurred|Error|Failed|Unknown error|Bad request|Request failed`, is a bare status code, or is under four words (reviewer threshold). False positive: inline field messages, whose action is the field itself.
- Severity: major (blocker when it ends a core flow)
- Sources: COOPER-45, COPY-37, MICRO-18, NORMAN-45, KRUG-45, NNG-23, LAWS-49
- Notes: Tone, blame, word lists and voice are handled in the copy topic.

### FB-49 A system failure owns the fault and says what was saved
- Rule: When the product fails (server, network, timeout), the message says the problem is on the product's side, whether the user's work is safe and whether the action went through, and what to do now. When the product cannot do what was asked, it says so plainly.
- Why: Without this the user assumes they did something wrong, or repeats an action that may have half-completed.
- By eye: Force a network failure during a save and a payment or send. Read the message for fault, data status and next step.
- By tool: `generic-error-text`: as in FB-48, applied to the message rendered for blocked and 5xx requests; whether it states what was saved is a judgment from the captured text.
- Severity: major (blocker when the user cannot tell whether a payment, send or save went through)
- Sources: MICRO-22, COOPER-45, KRUG-45
- Notes: MICRO-22 is at medium confidence and rates this blocker throughout; the rule narrows blocker to actions whose repetition is harmful.

### FB-50 Error pages keep the site around them and offer ways on
- Rule: A not-found or server-error page says in plain language what happened, keeps the site navigation, and offers at least two exits (home, search, related pages, contact, retry). Any joke or illustration is no more prominent than the explanation and the exits.
- Why: The visitor did nothing wrong and still wants what they came for; a bare "404 Not Found" ends the visit.
- By eye: Load a nonsense URL and look for a human sentence, the normal header and exits. Check what dominates the page.
- By tool: `not-found-exits`: request a random path; assert status 404, that the body contains the site's navigation landmark, at least two internal links or a search input in the main region, and text beyond `404` and `Not found`. Repeat with a forced 5xx where possible. False positive: API and asset paths.
- Severity: major
- Sources: MICRO-36, MICRO-37, LAWS-49

## Quick pass

- FB-01 Acknowledge every action within 0.1 second
- FB-02 Show the busy state on the control and stop double submission
- FB-03 Past one second show work in progress; past ten show how much remains
- FB-25 After a consequential action the user can tell it worked and what changed
- FB-44 Never lose what the user entered
- FB-45 Report a failure at once; nothing fails silently
- FB-46 Put the message at its cause, inside the user's view
- FB-48 Every error says what happened and offers the way forward
- FB-40 Make every data-changing action reversible
- FB-41 Confirm only what cannot be undone
- FB-42 A confirmation names the object, the consequence and the outcomes
- FB-16 The current state can be read from the screen without interaction
- FB-28 Match the channel to the stakes
- FB-34 Never show "empty" while still loading
- FB-35 Every collection has a designed empty state that points forward

## Checks index

| id | what it measures | threshold | rules |
| --- | --- | --- | --- |
| `ack-latency` | Time from input event to first paint changing the target, its state attributes or a live region | pass at 100 ms or less; fail above 400 ms | FB-01 |
| `busy-state-on-pending` | Presence of `aria-busy`, `disabled` or a spinner on the triggering control while its request is pending | present within 100 ms and until the response | FB-02 |
| `double-submit-guard` | Number of mutating requests sent by two clicks 50 ms apart | exactly one | FB-02 |
| `pending-indicator` | Whether a progressbar, busy region or spinner is visible once an action has been pending 1 s | indicator present for every settle time over 1 s | FB-03 |
| `long-wait-progress` | Determinate progress (changing `aria-valuenow`, percentage, count or step text) on waits over 10 s; rest of the page still enabled | present for every wait over 10 s | FB-03, FB-08 |
| `generic-wait-text` | Text of status, live and progress nodes during a pending request | non-empty and not only the stoplist (Loading, Please wait, Working) | FB-04 |
| `loader-flash` | On-screen duration of each loader element | not under 1 s unthrottled; no indeterminate loader past 10 s | FB-05 |
| `layout-shift` | Cumulative Layout Shift from first paint to settled; images without reserved dimensions | 0.1 or less (reviewer threshold) | FB-06 |
| `content-paint-timing` | First and largest contentful paint, time to interactive and transfer size on a throttled profile | largest contentful paint 2.5 s unthrottled, 4 s throttled (reviewer thresholds) | FB-07 |
| `cancel-control` | A cancel or stop button beside progress on requests pending over 10 s, and that it aborts cleanly | present and effective | FB-09 |
| `progress-monotonic` | Sampled `aria-valuenow` over time | no decrease; maximum held 2 s or less; minimum held 1 s or less (reviewer thresholds) | FB-10 |
| `drag-threshold` | Whether a 1 to 2 px pointer movement starts a drag; drop-target state change; Escape cancels | no drag under threshold; target changes; Escape restores | FB-11 |
| `frame-interval` | Long tasks and frame intervals during drag and scroll | no long task over 50 ms; no frame interval over 100 ms | FB-11 |
| `optimistic-rollback` | Click-to-change time against response time; state after a blocked request | change before response; revert plus message on failure | FB-12 |
| `motion-duration` | Computed transition and animation durations and easing on interactive elements | 500 ms or less; no linear easing on movement | FB-13 |
| `reduced-motion` | The same durations with `prefers-reduced-motion: reduce` emulated | near zero or animation removed | FB-13 |
| `action-settle-time` | Time from input to settled state, cold and repeat, or to the preview DOM change | 1 s or less (reviewer threshold) | FB-14, FB-23 |
| `state-attributes` | `aria-current`, `aria-selected`, `aria-pressed`, `aria-checked`, `aria-expanded` present and styled distinctly | each present with a computed style difference | FB-16 |
| `row-status-text` | A status element with text or accessible name on each list row; persists across reload | present; not colour alone | FB-17, FB-24 |
| `mode-indicator-persistent` | A mode indicator still in the viewport after scrolling while a mode toggle is on | present | FB-18 |
| `failure-surfaced` | A visible, persistent message or status after a forced request failure | appears within 2 s and persists (reviewer threshold) | FB-19, FB-45 |
| `edit-survives-reload` | Content after an edit, a 5 s wait and a reload without Save | edit persists or is offered for restore | FB-20 |
| `change-in-viewport` | DOM and screenshot diff around an action: location, size and count of changed regions; heading text across steps | change inside viewport, near the control or announced; headings differ between steps | FB-21 |
| `step-indicator` | A step list with `aria-current="step"` and a stable step count across a flow | present on flows of three or more steps; count constant | FB-22 |
| `action-outcome-visible` | Visible DOM, URL or live-region change inside the viewport after a mutating action | within 1 s of the response (reviewer threshold) | FB-25 |
| `generic-success-text` | Confirmation text equal to Success, Done, OK or Saved alone | none | FB-25 |
| `success-dialog` | Dialogs with a single dismiss button and success wording; success toasts that never dismiss | none | FB-26 |
| `confirmation-has-next-action` | Post-submit view differs from the form, is announced or focused, and holds a link or button other than close | all three | FB-27 |
| `error-in-autodismiss` | Error wording inside messages removed by a timer with no persistent copy | none | FB-28 |
| `notification-rate` | Toast and live-region insertions per minute and per completed action; role and style distinction between error and success | one or fewer per action (reviewer threshold); distinct roles and colours | FB-29 |
| `infinite-attention-animation` | Infinite CSS animations on elements that are not loaders | none | FB-29 |
| `toast-lifetime` | Time an auto-dismissing message stays in the DOM, against its word count | at least 4 s plus 1 s per 20 extra words; not replaced within 1 s (reviewer threshold) | FB-30 |
| `auto-retry-before-message` | Whether a failed idempotent request is retried before an error is rendered | at least one retry | FB-31 |
| `badge-accessible-name` | Accessible name of badges beyond a number; link or button inside notifications | present | FB-32 |
| `unprompted-modal` | Dialogs and overlays that open without a user action, their content, timing and dismissal | no survey or rating modal before task completion; closes on Escape | FB-33 |
| `empty-before-loaded` | Empty-state text during a delayed request and after a failed one | absent until the response; differs on failure | FB-34 |
| `empty-state-actionless` | Text and controls of a collection rendered with zero items | non-generic text plus a link or button | FB-35 |
| `empty-states-distinct` | Rendered text for zero items, filtered to zero and request failed; clear-filter control | strings differ; clear control present | FB-36 |
| `disabled-without-reason` | Description, title or adjacent text for disabled controls | present | FB-38 |
| `undo-after-destructive` | An undo or restore control, or a trash or revision entry, after a destructive action | present, or a specific confirmation preceded the action | FB-40 |
| `confirm-count` | Confirmation dialog openings per completed task, and those preceding reversible actions | none on reversible actions; one or fewer per task (reviewer threshold) | FB-41 |
| `generic-confirm-text` | Confirmation text without an object name or count; buttons named Yes, No, OK or Confirm | none | FB-42 |
| `confirm-default-focus` | Which button holds initial focus and answers Enter in a confirmation | not the destructive one | FB-42 |
| `undo-lifetime` | How long the undo control stays in the DOM after the action | 10 s or more, or a lasting restore route (reviewer threshold) | FB-43 |
| `undo-shortcut` | State after three edits, three undo shortcuts and three redo shortcuts in an editing surface | original state, then edits restored | FB-43 |
| `input-preserved-after-error` | Field values before and after validation, 500, 401, offline, Back and Forward | all persist except password and security-code fields | FB-44 |
| `error-adjacent-to-field` | `aria-invalid` plus an associated visible message positioned near each invalid control | message within 100 px of the control (reviewer threshold) | FB-46 |
| `message-distance` | Distance from the activated element to a newly inserted message, and whether it is in the viewport or announced | in viewport and within 400 px, or focus moved or announced (reviewer threshold) | FB-46 |
| `error-non-colour-cue` | An icon or text prefix in each error container besides the colour | present | FB-47 |
| `error-colour-reserved` | Elements using the error colour outside error and destructive contexts | none | FB-47 |
| `error-without-action` | Links or buttons other than a dismiss inside error regions, dialogs and pages | at least one when the fault is recoverable | FB-48 |
| `generic-error-text` | Error text that is only a generic phrase, a bare code or under four words | none | FB-48, FB-49 |
| `not-found-exits` | Status, navigation landmark, internal links or search, and text on a random path | 404 with navigation and two or more exits | FB-50 |

## Handed to other topics

- FORMS-38, FORMS-39 (error summary at the top with focus moved to it, error count in the page title): forms.
- FORMS-40 (message above the control, group errors on the fieldset, clearing old errors on resubmit): forms; only adjacency and the non-colour cue are kept here in FB-46 and FB-47.
- TIDWELL-60 (when validation runs, moving focus to the first problem): forms; its placement and keep-the-input parts are kept in FB-44 and FB-46.
- MICRO-19 (a different message for each cause on one field): forms, with the wording in copy-content.
- MICRO-15 (login failure and password recovery messages): forms.
- COPY-11 (never ask again for something already given): forms and navigation-flows; its acknowledgement part is kept in FB-01 and FB-25.
- COPY-38 (inline errors phrased as the instruction; detour and blocking error anatomy): copy-content; the channel choice is kept in FB-28.
- NNG-23, COPY-39, MICRO-20, FORMS-41 (blame, alarm, word deny-lists, codes and jargon in error text): copy-content.
- COPY-40 (errors in the product's voice, native validation bubbles, untranslated messages): copy-content.
- COPY-32, COPY-33 (tense and form of waiting and confirmation text): copy-content; the presence of the text is kept in FB-04 and FB-25.
- MICRO-37 (personality on a 404): copy-content; its prominence limit is kept in FB-50.
- MIND-49 (concrete wording of consequences): copy-content; the checkable part is kept in FB-42.
- HALL-24 (review empty, loading, error, partial and long-content states on two viewports and report coverage): method; it is a rule for the reviewer, not the interface.
- COOPER-36 (keyboard alternative to drag and reorder), NNG-24 and FORMS-40 (`aria-invalid`, described-by wiring), NORMAN-18 (`alert` versus `status` roles), COOPER-34 and TIDWELL-29 (reduced-motion preference): accessibility owns the assistive-technology detail; this file uses those attributes only as measurement hooks.
- RUI-36 (shadow change on press and drag): visual; mentioned in FB-11.
- TIDWELL-27 (step indicator as a navigation pattern, revisiting steps): navigation-flows may own the pattern; the state-visibility part is kept in FB-22.
- MICRO-36 (404 page exits and navigation): navigation-flows may own the link structure; kept here in FB-50 as error recovery.
- LAWS-49 (listing the negative peaks of each journey before inspecting them): method; the per-state rules are FB-35, FB-48 and FB-50.
