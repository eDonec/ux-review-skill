# UX review ruleset (chat edition)

A self-contained ruleset for reviewing a web UI or flow from screenshots or a description, with no tools. It is distilled from fifteen UX books and the Nielsen Norman Group articles; rule ids point into the full rule files of the ux-review skill. Give this file to an assistant as project knowledge or paste it into the conversation, then ask for a review.

## How to run a review

1. Ask, or state as an assumption, who the user is, what they are trying to do, where they arrive from, and what decision the review informs. One line each.
2. Write the task as a scenario in the user's words, before reading the screen's labels closely.
3. First glance: say what the screen is, what it is for and what the main action is, as a newcomer would after five seconds. If you cannot, that is the first finding.
4. Walk the task step by step using only what is visible. At each step note what you look at, what you expect and where you would hesitate. Stop where a real user would give up.
5. Then apply the rules below, the areas the screen touches first. Judge only what you can see; do not guess at hover, focus, motion, timing, error states or anything off screen.
6. Keep the ten worst problems, rate each, tag its evidence, and give the smallest fix for each.
7. Name what you could not see and the two or three riskiest assumptions.

Ask for more screenshots when the task needs a state you were not shown (the error state, the empty state, the phone layout, the next step). A review of one screenshot covers one state.

## Report format

Write the report in this shape, in the language the person wrote in. Lead with the answer; a reader who stops after the first section still knows what to fix.

```
# UX review: <screen or flow>

**Verdict.** Two to four sentences: can the named user finish the named task, the two or three problems that matter most, and the first thing to fix.

**Reviewed.** What was looked at (URL, screenshots, viewports, states, mode: tool or chat), for which user and task, and the decision this review informs.
**Kind of review.** Expert review against a ruleset, not a test with users. Findings marked inferred are predictions.

## Top problems

### 1. <Short problem title> — <blocker | major | minor>
- Where: step or screen, and the element (selector or visible label, quoted exactly).
- What happens: what the user meets, in terms of the task.
- Why it matters: the effect on the user, and the rule id(s), e.g. FORM-11, A11Y-02.
- Evidence: observed | inferred | assumed, with the measurement or screenshot detail.
- Smallest fix: one change to one element.

(At most ten, worst first. Group findings that share a cause.)

## Quick fixes
One line each: small faults that take minutes (label wording, a missing attribute, a contrast value), with rule ids.

## Checks
Tool mode only: automated findings not covered above, one line each, and the checks that passed that are worth knowing.

## Riskiest assumptions
Two or three things that must be true for this design to work and are not evidenced, each with a cheap test: who, what task, and the pass line as a count.

## Not covered
Tasks, states (empty, loading, error, signed-out), viewports and behaviours (hover, focus, motion, timing) the review could not see, and the next cheapest thing to check with real users.
```

### Rules for findings

- One severity scale. Blocker: the user cannot finish, finishes wrongly while believing it right, loses data or money, or a whole group (keyboard, screen reader, small screen) is shut out. Major: the task completes with real difficulty (a long detour, repeated errors, outside help, likely abandonment). Minor: a brief pause, an irritation or a cosmetic fault.
- Tag the evidence. Observed: measured by a script or plainly visible in the material. Inferred: a prediction from a rule about what users will do. Assumed: rests on something not seen (a state, a later step, who the user is). Opinion is taste; rewrite it as one of the other three or drop it.
- Cite the rule id for every finding. A finding with no rule is either a new observation, said so, or taste.
- Do not report a finding that rests only on the losing side of an entry in the Contested advice section; where sources disagree, say so and give the default.
- Never state a number (a percentage of users, a conversion effect) without its source. The rule files mark thresholds that are the reviewers' own as "(reviewer threshold)"; present those as guidance, not as research findings.
- Say what works, briefly, when it bears on the decision: a design that passes the walk on its main task should hear so.
- Remove personal data from quotes and screenshots.


## Principles

1. **Goals, not tasks.** A screen is judged by whether one specific person reaches the end state they came for, not by whether every step has a control. Name the user, the goal and where they arrive from before judging anything. Sources: COOPER, HALL, TIDWELL, LUKEW, DISCO.

2. **Outcome over output.** A flow succeeds when people behave differently because it exists, and shipping it or getting clicks on it proves nothing. Every screen rests on a line of reasoning (outcome, need, solution, assumptions), and each link can be wrong. Sources: DISCO, HALL, COPY.

3. **People scan, satisfice and muddle through.** They look at headings, first words and whatever resembles their goal, then take the first option that seems good enough. Design and review for the glance, because most interface text is never read. Sources: KRUG, NNG, TIDWELL, MIND, COPY.

4. **Self-evident beats explained.** Each moment where a user has to stop and work out what something is or whether it can be clicked is a cost, and the costs add up. A screen that needs a paragraph to be usable has an interaction problem, not a copy problem. Sources: KRUG, COPY, MICRO, LUKEW.

5. **Convention is knowledge the user already has.** People spend most of their time in other products, so a familiar pattern costs them nothing and a novel one must be clearly better to repay the learning. When a convention is changed, it is changed everywhere, because a mixed system confuses everyone. Sources: NNG, LAWS, KRUG, NORMAN, COOPER, FORMS.

6. **Two gulfs.** Every usability defect sits either in the gulf of execution (how do I do what I want here) or in the gulf of evaluation (what happened, and is it what I wanted). When a person fails, find which of the stages broke: goal, plan, specify, perform, perceive, interpret, compare. Sources: NORMAN, MIND.

7. **Signifiers carry the interface.** On a screen almost anything can be made clickable, so what matters is the visible cue that says where and how to act. A control with no cue is undiscoverable, and a cue with nothing behind it is a lie. Sources: NORMAN, COOPER, KRUG, FORMS, TIDWELL.

8. **Show the user's model, not the system's.** The user only ever meets what the product shows, says and does, and builds their idea of how it works from that. Wherever the interface mirrors the database, the API or the organisation chart, the implementation is leaking and the user will form the wrong model. Sources: COOPER, NORMAN, LUKEW, HALL, MIND.

9. **Recognition over recall.** Working memory holds about four unrelated things for a few seconds and is wiped by any interruption. Put state, options and earlier values on the screen at the point of action, and let people pick what they would otherwise have to remember and type. Sources: MIND, NORMAN, NNG, LAWS.

10. **Feedback on human deadlines.** Every action needs a visible acknowledgement within about a tenth of a second, a result or progress sign within about a second, and progress with an estimate and a cancel once a wait passes about ten seconds. Responsive means keeping the user informed on time, not being fast. Sources: MIND, NNG, NORMAN, LAWS, COOPER, TIDWELL.

11. **State is visible without asking.** Where I am, what is selected, which mode I am in and whether my work is saved or live belong on the main surface, not in a dialog and not in memory. A change the user is not looking at goes unseen, so it must happen near their focus or be announced. Sources: COOPER, NORMAN, MIND, LAWS, A11Y.

12. **Errors are the design's fault.** The order of preference is to make the error impossible, then to absorb it, then to report it beside its cause in plain words with a fix, no blame and the input kept. Slips (right intention, wrong action) call for distinct controls, visible modes and undo, while mistakes (wrong plan) call for a clearer model and better information. Sources: NORMAN, NNG, COOPER, LUKEW, FORMS, MICRO.

13. **Undo beats confirmation, and exploration must be safe.** People learn by trying things and stop trying the first time a curious click costs them work. A confirmation shown routinely is dismissed by reflex, so make actions reversible and keep a specific confirmation for the rare act that cannot be undone. Sources: COOPER, TIDWELL, NORMAN, NNG, MIND.

14. **Every interaction is work or tax.** Navigation, re-entering known data, confirming, and dismissing modals, tours and popups are tax, so each one needs a reason the user would accept at that moment, and help is pulled at the point of need, not pushed at launch. Complexity that is not removed lands on the system or on the user, and the system should carry it: remember, default, infer, calculate and diagnose. Sources: COOPER, LAWS, NNG, MIND, TIDWELL, KRUG.

15. **Hierarchy is the main visual lever, and emphasis is a budget.** A screen reads as designed when each element has an obvious rank, and one thing stands out only because the rest does not. Rank is set with weight and colour before size, often by quieting the neighbours. Sources: RUI, LAWS, KRUG, TIDWELL, LUKEW.

16. **Layout always asserts relationships.** The eye groups by proximity, similarity, shared region and alignment before it reads a word, so spacing and styling must tell the truth about what belongs together. There is always more space around a group than inside it, and every value comes from a defined scale. Sources: MIND, LAWS, RUI, TIDWELL.

17. **The interface is a conversation in the user's words.** Titles, labels, buttons and messages are one side of a dialogue, so anything a helpful person would not say across a counter is wrong on screen, and tone follows the user's situation while the voice stays constant. One concept gets one word everywhere, taken from the user's vocabulary, and each label predicts what is behind it when read alone. Sources: COPY, MICRO, LUKEW, MIND, NNG, HALL, KRUG.

18. **A form is a toll.** Nobody wants to fill one in, so every question has to earn its place: keep, cut, postpone or explain. Everything needed to answer sits in visible text outside the field, and the control itself shows what kind of answer and how much of it is expected. Sources: FORMS, LUKEW, TIDWELL, KRUG.

19. **Native first, and structure is the accessible interface.** A real button, link, labelled input, heading, list and landmark bring role, keyboard behaviour and focus for free, and ARIA only reports state. Focus is the user's place in the page: it is always visible, never lost and never moved without the user asking. Sources: A11Y, FORMS, COPY, MICRO.

20. **Never by one channel alone, and tolerate everything.** Meaning carried only by colour, position, hover, motion or sight fails someone. Accept any reasonable input, device, zoom level, language and text length, and return something predictable. Sources: A11Y, MIND, LAWS, RUI, KRUG, FORMS.

21. **Context decides the pattern.** The same wizard, accordion, dense table or carousel is right on one screen and a defect on another, depending on whether the surface is lived in for hours or visited briefly, and whether the user is new, a regular or an expert. Most users of a product they return to are regulars in the middle, and a phone changes the trade-offs without changing the principles. Sources: TIDWELL, COOPER, KRUG, RUI, A11Y.

22. **Design the worst moments and the ending.** Empty, loading, error, not-found and success states are part of the product, and each says what happened and offers a next step. People remember the peak and the end, and they forget any cleanup step left after the goal is reached. Sources: LAWS, MICRO, NNG, COPY, NORMAN, MIND, RUI.

23. **Psychology can serve the user or work against them.** Defaults, framing, urgency, progress and polish all shift behaviour, so the reviewer asks whose interest each one serves. A good-looking screen is forgiven more than it deserves, by the reviewer included, and every obstacle drains goodwill that considerate behaviour refills. Sources: MIND, LAWS, NNG, KRUG, DISCO, COPY.

24. **An expert review is a hypothesis.** A reviewer, human or model, predicts likely problems and only watching representative people shows which are real. Keep what was seen or measured apart from what was inferred, assumed or preferred, and say which is which. Sources: HALL, ROCKET, NNG, DISCO, KRUG.

25. **Find the serious problems and fix the least.** Reviews turn up more problems than anyone will fix, so a short ranked list by severity beats a complete inventory. The best fix is the smallest change that removes the problem for most people, and taking something away comes before adding anything. Sources: ROCKET, NNG, HALL, KRUG.

## First questions

Sixty questions, grouped by area. Ask them of the screen the user would really land on and of each step of the task, including the empty, loading and failed states.

### First glance

1. In five seconds, touching nothing, can a newcomer say what this is, what can be done here and where to start? (KRUG, ROCKET, NNG)
2. Who exactly is this for, what end state are they after, and does the layout make that end state the easiest thing to reach? (COOPER, HALL, DISCO)
3. What is this screen's one job (show a set, show one thing, make something, complete a task), and do its density and loudness fit a surface that is lived in or one that is visited briefly? (TIDWELL, COOPER)
4. Blurred or squinted at, what are the first three things noticed, and are they the right three? (RUI, LAWS, MIND, TIDWELL)
5. What stands between arriving and doing (splash, tour, popup, sign-up, setup), and how soon does a new user get a first real result? (KRUG, NNG, TIDWELL, LUKEW)
6. Where does the design depart from what people know from other products, and is each departure clearly better? (KRUG, LAWS, NNG, NORMAN)
7. Is anything the user is likely to want now (price, total, limits, contact) hidden or delayed? (KRUG, MICRO)

### Navigation

8. Landing here from a search result or an emailed link, can I tell which product this is, which page, where I am in it, what my options are and how to get out? (KRUG, NNG, TIDWELL)
9. Does the page's name match the thing clicked to reach it, and is the current location marked strongly and by more than colour? (KRUG, A11Y, NNG)
10. Is the main navigation visible where there is room, does every expandable item show that it expands, and can most users afford to miss whatever sits in a closed tab, accordion, menu or later slide? (NNG, TIDWELL)
11. Does each link and menu label, read alone, say where it leads in words the user would use? (NNG, A11Y, MICRO)
12. How many jumps separate the things people use together, and does the daily task happen on the main surface? (TIDWELL, COOPER)
13. Do Back, refresh and a copied URL return the same view, and after opening one item of a long list do I keep my place? (NNG, TIDWELL)
14. Is every function reachable by a visible, labelled route, and does someone doing this fifty times a day have a faster one? (COOPER, NNG, TIDWELL, LAWS)

### Forms

15. Could each field be cut, inferred, defaulted or asked later, and is the form asking for anything the system already knows or the task does not need? (FORMS, LUKEW, COOPER, LAWS, KRUG)
16. Does every field have a visible label that stays while typing, with the format, the reason and where to find the value shown before the user types and without hovering? (FORMS, LUKEW, A11Y, COPY, MICRO)
17. Is each control the simplest native one that fits its data, and do its size, on-screen keyboard and autofill match the answer? (FORMS, LUKEW, TIDWELL)
18. Does the form accept what people naturally type or paste: spaces, dashes, another reasonable format, a long value? (FORMS, LUKEW, KRUG, LAWS)
19. What stops a nonsensical value or a wrong order of steps, a constraint or only an error afterwards, and would the system question a value a thousand times too large? (NORMAN, NNG, MIND)
20. Is validation timed after the user has answered, never on focus, on an empty field or mid-typing, and does an error clear as soon as it is fixed? (LUKEW, NNG, FORMS)
21. After a failed submit, is the problem impossible to miss, located at the field, worded as what to do, announced to a screen reader, and is every other answer kept? (FORMS, LUKEW, NNG, TIDWELL)
22. Is there one obvious primary action, enabled, labelled with its outcome and on the line of the fields, and does Enter do the expected thing? (FORMS, LUKEW, COPY)
23. For a long task, is the user told what they will need before starting, can they see honestly how much is left, leave and return, and review answers before the step that cannot be undone? (FORMS, LUKEW, LAWS, COOPER)
24. Are users shown questions that do not apply to them, and does anything happen that they did not ask for (on load, hover, change or blur)? (FORMS, LUKEW)

### Feedback and errors

25. After each action, how does the user know it worked, is working or failed, without a dialog and without looking away from where they acted? (NNG, COOPER, NORMAN, MIND)
26. Is every input acknowledged within about 0.1 s, and is the feedback right for a wait under 1 s, of 1 to 10 s and over 10 s (progress, a believable estimate, cancel, the option to keep working)? (MIND, NNG, NORMAN, LAWS, TIDWELL)
27. What does this view look like empty, loading, failed, with no search results and when everything is done, can the states be told apart, and does each say why and what to do next? (NNG, MICRO, COPY, RUI, LAWS)
28. For each error, could the condition have been made impossible or absorbed, and if it must be shown, is it beside its cause and does it say what happened, what was kept and what to do, without blame? (COOPER, NORMAN, NNG, MICRO, COPY)
29. For each destructive or public action, is there undo, and if not, does the confirmation name the action, the object and the consequence? Which confirmations appear routinely? (COOPER, NORMAN, NNG, TIDWELL)
30. If the network drops, the session expires, validation fails or the user is interrupted for ten minutes, is their work still there and can they see where they left off? (COOPER, NORMAN, TIDWELL, LAWS)
31. What interrupts the user here (modal, popup, tour, prompt, notification), who asked for it, is it worth it at this moment, and can they escape it? (NNG, COOPER, TIDWELL)
32. Is there a mode in which the same action does something different, and can the user tell the mode, the selection and whether work is saved or live without looking away? (NORMAN, MIND, COOPER)
33. Before committing, can the user see what will be affected and how widely? (NORMAN, TIDWELL)

### Copy

34. Read aloud as one side of a conversation, would a helpful service person say this, and does the tone fit what the user is feeling at this point? (COPY, MICRO, LUKEW)
35. Which words would an outsider have to ask about, and whose words are these: the user's, or the organisation's and the implementation's? (KRUG, HALL, MIND, MICRO)
36. Is each thing called by one name on every screen, button, message and email, and is each name used for one thing only? (COPY, MICRO, MIND, COOPER)
37. Does each button say what will happen, do a dialog's title and buttons share a verb, and does "[label]: on" mean what the user expects for every toggle? (COPY, MICRO, FORMS)
38. Could half of this text go without loss, and is any of it explaining an interaction that should be redesigned instead? (KRUG, COPY, MICRO, LUKEW)
39. At the commit button, what is the user most likely worried about (cost, commitment, spam, privacy, irreversibility), and are the answer and the benefit stated in eyeshot before the button? (MICRO, COPY)
40. If someone read only the headings and the first words of each line, would they get the message, and would a tired reader in a second language understand it on the first pass? (NNG, COPY)
41. Is any joke still acceptable on the hundredth reading and kept away from errors and losses, and is the decline option worded without guilt? (MICRO, NNG)

### Visual

42. Is there exactly one primary action styled as primary, are secondary and tertiary actions visibly quieter, and is any destructive action louder than its place in the flow justifies? (RUI, LAWS, LUKEW)
43. Is hierarchy carried by weight and colour and not only by size, and how many things are competing for emphasis? (RUI, LAWS, KRUG)
44. Is every gap inside a group smaller than the gap around it, and do spacing, borders and shared styles tell the truth about what belongs together? (RUI, LAWS, MIND, TIDWELL)
45. Are sizes, spacing, type, colours and shadows on a defined scale, with no near-miss values? (RUI)
46. Without hovering, does every interactive thing look interactive, and does nothing else? (NORMAN, COOPER, KRUG, FORMS)
47. Is each control on or beside the thing it changes, are frequent targets large and near the work, and are dangerous controls kept away from routine ones? (NORMAN, MIND, COOPER, LAWS)
48. Are paragraphs 45 to 75 characters wide, is multi-line text left-aligned and numeric columns right-aligned, and does anything stretch to fill width it does not need? (RUI, MIND)
49. Does the layout hold with zero data, long or translated text and tall, wide or white user images, and on a phone is it one column in the right order with headings and padding reduced more than body text? (RUI, LAWS, TIDWELL, COPY)

### Accessibility

50. Can the whole flow be completed with the keyboard alone, with focus always visible and in a sensible order, a skip link on the first Tab and exactly one main landmark? (A11Y, KRUG, FORMS, TIDWELL)
51. Is each control the native element for its job (link to go somewhere, button to do something, labelled input to enter), and is its state (pressed, expanded, selected, checked) exposed and correct after each click? (A11Y, FORMS)
52. Does the heading outline read as a table of contents for the screen, are repeated landmarks labelled, and are groups of like items lists and tabular data real tables? (A11Y, KRUG)
53. Is any meaning carried by colour alone, would every distinction survive greyscale and a red-green deficiency, and does text reach 4.5:1 (3:1 for large text and for control boundaries), including on tinted panels and over images? (A11Y, MIND, RUI, LAWS)
54. Are icon-only controls named, could they simply carry visible text, is any help hidden in a title attribute or a hover-only tooltip, and do link and button names make sense out of context? (A11Y, MICRO, COPY)
55. When something opens, is its content next in focus order; when it closes or is deleted, where does focus land; and is a change away from focus announced politely, once? (A11Y, FORMS)
56. Does the screen hold at 200% zoom, at 320px width, with a larger default font and in forced colours, and are touch targets finger-sized with space between them? (A11Y, LAWS, NNG, KRUG)
57. Does anything move, rotate, autoplay or take focus without the user asking, and does the page still deliver its content if the script fails? (A11Y, MIND, LAWS, FORMS)

### Flow and outcome

58. What should people do differently because this flow exists, what number would show it, and step by step (including steps off the screen) why would each actor be willing and able to do what the flow asks? (DISCO, HALL)
59. Walking the task as a newcomer, where did what happened differ from what was expected, where would a user hesitate or turn back, and what cleanup or easily forgotten step remains once the goal is reached? (ROCKET, NORMAN, MIND, LAWS)
60. Is any default, urgency, shaming or obstruction working against the user, is leaving as easy as joining, and for each finding: was it seen, measured, inferred or merely preferred, how severe is it, and what is the least change that would fix it? (MIND, LAWS, NNG, HALL, ROCKET, DISCO)

## Rules

The quick-pass rules of each area. Each gives the rule, what to look for, and the default severity.

### Navigation, flows and onboarding

**NAV-01 Mark the current location in every navigation level** (major)
- Rule: The current section, sub-section, tab and step are highlighted in each navigation level shown, strongly enough to be found at a glance. A faint shade difference, or no active state at all, fails.
- Look for: Cover the page title and try to name the section from the menu alone. On a deep page, find the highlighted item in each level without searching.

**NAV-02 Name every page and dialog, and match the name to the link that led there** (major)
- Rule: Each page shows its name as the most prominent heading above its unique content, each dialog and major section has a visible title, and the name matches or nearly matches the words of the link or button that opened it.
- Look for: Say the page name within a second of looking. Click each navigation item and compare its label with the heading you land on. Look for dialogs with no heading and pages whose only title is the logo.

**NAV-07 Label the path with the words the user has in mind** (major)
- Rule: Each navigation item, link and button on the way to a goal contains the term a user would use for that goal, with the key term first. Clever, branded, internal or indirect names fail, as do generic labels that say nothing about the destination.
- Look for: For each top task, write down the phrase a user would use and look for that word on screen. Check that each click lands somewhere that confirms it was the right choice.

**NAV-13 Show the main navigation; hide it only on small screens with many items** (major)
- Rule: At desktop widths the top-level navigation is visible across the top or down the side, never behind a hamburger. On a phone, four or fewer top-level links stay visible; with more, a hamburger is acceptable provided the key destinations are also reachable from links in the page.
- Look for: At a wide viewport, read the main sections without opening anything. On a phone, check whether the top destinations can be reached without the menu.

**NAV-15 Give every function a visible, labelled path** (major)
- Rule: Every function can be found through a visible control or menu item with a text label. Anything available by gesture, shortcut, right-click, double-click, long-press or hover also has a visible equivalent, a frequently used action is not hidden in an overflow menu, and icons that navigate or act carry a visible text label, with exceptions only for the few near-universal ones (home, search, print, close).
- Look for: Ask how a first-time user would find undo, duplicate, reorder, delete and multi-select; "they would have to know" is a failure. Count icon-only buttons and guess each one's function in five seconds. List the five most frequent actions and count the clicks and hovers needed to reveal each.

**NAV-24 Make the first screen say what this is and where to start** (blocker)
- Rule: On the first screen of a product, section, dashboard or wizard, without scrolling far or clicking, a newcomer can tell what this is, what they can do here and where to begin. It offers a small number of prominent starting points worded as user goals, with everything else visually secondary; a returning user can reach a known task from it in one or two steps. An entry page over a large body of content offers something featured, a search box and browsable categories together.
- Look for: Cover the logo and say what this is and what the first action would be. For the top two or three things people come to do, find the starting control in under five seconds each. Look for dozens of equal links or one vague "Get started" that does not say what will happen.
- Note: Blocker when a newcomer cannot tell what the product is or find any starting point; major when the purpose is clear and the starting points merely compete. The range of two to five entry points is a researcher's sharpening of Tidwell, not the author's figure.

**NAV-25 Make the next step evident at every screen** (major)
- Rule: Each screen of a flow has one evident primary action toward the main goal, the user can tell which option is theirs without deliberating, and each new screen confirms they went the right way. Empty, completed and error states each say what to do next. A dead end fails, and so does a step asked to drive several unrelated outcomes at once (finish the task, upgrade, answer a survey, invite a friend).
- Look for: Walk the flow asking at each screen: what can I do here, which option is mine, and after acting, what happened and am I done? Write down the first question with no answer on screen. Check success pages, error pages and the last step of a wizard for a next action.
- Note: Do not fail a flow only for having many steps, and do not pass one only for having few. Applying the one-outcome idea per screen is a researcher's extension of DISCO-04, which speaks of teams.

**NAV-28 Keep Back, Escape and close safe** (major)
- Rule: The browser Back button and any in-app Back return to the previous view with its state, scroll position and entered data intact; Back or Escape on an overlay closes the overlay; multi-step forms offer Back or clickable completed steps. Anything a newcomer might try out of curiosity (opening a panel, switching a view, applying a filter) can be reversed in one step with nothing lost.
- Look for: At each step press Back and note where you land and what was lost. Open an item from a long list and go back: are you where you were? Click every non-destructive control and try to return to exactly the prior state.

**NAV-29 Keep partly finished work through interruption** (major)
- Rule: A partly completed task (a long form, an editor session, a checkout, a wizard) keeps its state through a reload, a session timeout, a lost connection, or the user leaving to do something else and returning, and shows where they stopped. Leaving a screen with unsaved changes either autosaves or offers save, discard or stay. Global navigation stays reachable mid-task unless the task truly must finish first.
- Look for: Half-fill a flow, then reload, navigate elsewhere and back, close the tab, and let the session expire. Check the draft is there and the step is shown.
- Note: Blocker when substantial work in an editor or long form is lost silently. LAWS-47 is the researcher's inference from the book, though the other sources state the rule directly.

**NAV-31 End the flow at the moment of value, and surface any step that remains** (major)
- Rule: A completed task ends on a screen that says specifically what happened, shows the result or links to it, and offers the next sensible step; it never ends on a bare redirect, a generic success message or an unchanged page. Any step that must still follow (verify the email, publish after saving, connect the domain, download after generating) is done by the system, forced before completion, or prompted prominently at that moment.
- Look for: Finish the flow and ask whether the user now has what they came for and knows it. At each success screen, look for work that is saved but not live, or set up but not activated, with no prompt.

**NAV-32 Act at once and offer undo; confirm only the rare irreversible action** (major)
- Rule: A clear, reversible or frequent command is carried out immediately with an undo available, not interrupted by a confirmation. An action that destroys data, charges money, sends something to other people or cannot be reversed gets a deliberate check that names the object and the consequence, and for serious loss more than one independent safeguard (a constraint, a clear scope, a restore or backup). A generic confirmation on an everyday action fails, and so does an irreversible action with neither confirmation nor undo.
- Look for: List every confirmation dialog and for each ask: is the action reversible, how often is it triggered, and does the text name the object and what will be lost? Then try delete, bulk actions, send, publish and plan changes, and list the safeguards on each.
- Note: Conflict on confirmations. Cooper would replace nearly all of them with undo; the ethics chapter behind LAWS-56 and the microcopy source ask for deliberate friction on high-stakes actions. Default: undo wherever the action can be reversed, a specific confirmation only where it cannot. Blocker when irreversible loss is possible with neither. LAWS-56 and MICRO-46 are medium confidence.

**NAV-39 Show no popup before value, never stack them, and do not nag** (major)
- Rule: Nothing pops up on page load before the content has been seen, right after sign-in, or during a critical task; legally required consent and age checks are the exception, and consent is better as a non-modal bar. Requests for email, feedback, ratings or app installs come at a natural break after the user has got something, as a small dismissible non-modal element that states the benefit. Only one overlay shows at a time, and a prompt the user declined does not return in the same session.
- Look for: Load the page fresh and sign in fresh, and count what appears before you have done anything. Dismiss a prompt and keep working to see whether it returns.

**NAV-41 Give every empty area an explanation and a first action** (major)
- Rule: A list, table, canvas, search result or dashboard panel with no content says why it is empty (nothing yet, or no match for these filters), what will appear there and why it is worth having, and gives a direct control to create the first item or change the filter. Controls that only make sense with data (filters, sort, tabs, bulk actions) are hidden until there is data. Blank space, a lone illustration or a bare "No data" fails.
- Look for: Visit every list with a fresh account and with a filter or search that matches nothing. Look for the three parts: what this place is, the benefit, the action.

**NAV-45 Put no login wall before value** (major)
- Rule: A first-time visitor can see real content or try the core offer before being asked to register. The account is requested at the moment of commitment (save, publish, share, buy), work done before sign-up is kept after it, and each step before sign-up either teaches the product or produces something the person keeps; spreading the registration fields over several screens does not count. An account created behind the scenes is announced on screen with a way to get back in and to set a password. Services built around personal data, where an account is inherent, are the exception.
- Look for: Arrive signed out and note how far you get and what you have been given before the wall. Complete a lazy sign-up, close the browser and try to return.

**NAV-48 Preselect and sneak in nothing; make declining as easy and neutral as accepting** (blocker)
- Rule: No paid extra, marketing consent or subscription is ticked in advance or added automatically. The option that favours the user (decline, reject, skip, the cheaper plan) is as visible, as large and as neutrally worded as the one that favours the business; decline wording that shames, misleading emphasis, disguised adverts and forced steps with no way out all fail.
- Look for: In sign-up, checkout, upgrade and consent flows, check the basket and the tick boxes for anything you did not choose, compare the weight of accept and decline, and read the decline wording. At each step ask who benefits, the user or only the metric.
- Note: The principle is high confidence from NN/g and the ethics chapter of LAWS; the dark-pattern lists attached to Krug, MIND-48 and DISCO-05 are medium-confidence applications by the researchers. What counts as "markedly" lower prominence is a reviewer judgment.

### Forms and input

**FORM-01 Ask only what the task needs now** (major)
- Rule: Every field is needed to finish this task at this moment; a field that could be removed, inferred or asked later (after the person has had some value) fails. An optional field stays only if it has a stated benefit to the person, and a form where optional fields outnumber required ones fails.
- Look for: For each field ask what breaks if it is not asked here. Look for title, company, phone, date of birth, second phone, "how did you hear about us" on sign-up, contact or checkout forms; forced account creation before the first useful action; no "skip" or "do this later" on setup questions.
- Note: LUKEW reports an 11-field contact form cut to 4 fields raising submissions by 160 percent, and one unmarked optional phone field showing a 37 percent drop-off. FORMS asks the team to state, per field, who uses the answer, for what and why now.

**FORM-02 Never ask for what the system already knows or can work out** (major)
- Rule: Nothing the product holds (account email, saved address, an earlier answer in the same flow, the current name of the thing being renamed) or can derive (card type from the number, city from postcode, locale and timezone from the browser, a slug from a title) is asked again, and no value is typed twice ("confirm email", "confirm password").
- Look for: As a signed-in user, look for fields the profile could fill; a rename dialog that opens empty; a second address form that ignores the first; a card-type selector; paired identical fields.
- Note: Where a mistyped email is costly, LUKEW's alternative to a confirm field is a field wide enough to read and the address echoed back for checking.

**FORM-06 Use one column, in reading order** (minor)
- Rule: Fields stack in a single column sharing one left edge, and Tab moves through them in the order they read. Two fields share a row only when they are parts of one answer.
- Look for: Trace the path from the first field to the button; it should be a straight line down. Tab through and watch the focus ring.
- Note: The sources differ on which pairs may share a row. FORMS allows only the parts of one answer (day, month, year) and fails first name beside last name or city beside state; LUKEW and NNG also accept short, tightly related fields (first and last name, city, state and postcode, expiry and security code).

**FORM-11 Give every field a visible, persistent, linked label** (blocker when a control has no accessible name at all, otherwise major)
- Rule: Every input, select, textarea, checkbox and radio has a visible text label outside the control that stays visible while typing and after the field is filled, and is programmatically linked (`label[for]`, a wrapping label, or `aria-labelledby` to visible text). Placeholder-only, icon-only and `aria-label`-only fields fail.
- Look for: Fill the whole form, then try to tell what each field is. Click the text beside a checkbox: does it toggle?
- Note: Contested: FORMS rejects float labels and Material-style filled fields outright (no room for a hint or error, small low-contrast type, looks like a value). They are in wide use and keep the label visible, so report a float label as minor unless it also fails contrast, hides the hint or is mistaken for a value.

**FORM-15 State every rule, format and limit before the person types** (major)
- Rule: Any constraint on an answer (password rules, date or number format, units, character limit, allowed range, where to find a code, the meaning of a term of art) is visible at the field before the first attempt and stays visible while typing; a rule that can be learned only by failing fails. Arbitrary rules are dropped instead of explained.
- Look for: Does any field reveal its rules only through an error message? Are units missing beside numeric fields? Walk the form as a newcomer and mark each place you would have to leave the page to answer.

**FORM-17 Let no placeholder carry anything essential** (major when a rule or the label lives only in the placeholder, otherwise minor)
- Rule: A placeholder never holds the label, a format rule, a constraint or an instruction. If present at all it adds an example or prompt the label does not, is visibly different from an entered value and still readable, and does not repeat the label or say "Enter your ...". Labels, values, placeholders and help text are visually distinct, and the label is not weaker than the help.
- Look for: Look for grey in-field text carrying information printed nowhere else ("DD/MM/YYYY", "At least 8 characters"). Squint: does the empty form look already filled, or are placeholders invisible? With the form half filled, can you tell label, answer and hint apart?
- Note: FORMS says never use a placeholder even for an example; MICRO and TIDWELL allow one that adds an example, mostly for search and free text. Default: report an essential placeholder always, a redundant one as minor, and leave a genuine example alone when a persistent hint also exists.

**FORM-25 Accept any reasonable format and normalise it** (major)
- Rule: Fields for phone numbers, card numbers, dates, postcodes, codes, URLs and emails accept the variants people type (spaces, dashes, brackets, a country prefix, either letter case, leading and trailing whitespace, a missing protocol) and convert them; no answer is rejected for form alone, and no hint says "no spaces or dashes". Long numbers are shown back in conventional groups of three or four.
- Look for: Type a card number with spaces, a phone number with brackets and dashes, an email with a trailing space, a date three ways. Any rejection is a finding. Look for long identifiers shown as one unbroken run.

**FORM-26 Enable autofill with the right autocomplete tokens** (major)
- Rule: Fields for personal, address, credential and payment data carry the matching `autocomplete` value (`name`, `email`, `tel`, `street-address`, `postal-code`, `cc-number`, `cc-exp`, `cc-csc`, `username`, `current-password`, `new-password`, `one-time-code`), and autofill is never switched off on them.
- Look for: Focus the address and payment fields: does the browser offer saved details? Does a password manager offer to fill sign-in?
- Note: The token list comes from the HTML standard, not from the books; the source researchers marked it as prior knowledge.

**FORM-30 Mark optional fields with the word "optional"** (major when optional and required cannot be told apart, otherwise minor)
- Rule: A form marks required versus optional in one consistent way, on the minority of fields, with the indicator in the label: when most fields are required, the few optional ones say "(optional)". An unexplained asterisk, a legend placed after the form, marking every field, or unmarked optional fields beside asterisked ones fail.
- Look for: Can you tell which fields may be skipped without hunting for a legend? Look for a lone asterisk, or a mix of asterisks and "(optional)".
- Note: Conflict. FORMS says never mark required fields (no asterisk at all) and mark only optional ones, preferably replacing an optional field with a yes or no question that reveals the follow-up. LUKEW, MICRO and TIDWELL say mark whichever group is the minority, so a mostly optional form marks its few required fields.

**FORM-32 Keep every answer and let the error be fixed in place** (blocker)
- Rule: Answers survive a failed submit, a step back, opening and closing a dialog over the form and, on a long form, a reload or session break; errors are corrected on the same form, not on a separate error page or back at step one. A form that clears on error fails outright.
- Look for: Submit with one error, go back a step, reload. See where you land and what you must redo.
- Note: The source researcher rated LUKEW-10 and LUKEW-39 medium confidence and LUKEW-49 (dialogs) low; the blocker rating reflects the reviewer's judgment of the cost. LUKEW accepts re-presenting only the failed fields of a long form.

**FORM-33 Never show an error before the answer is finished, then choose timing by how hard the field is** (major)
- Rule: No error appears on focus, on the first keystrokes of an unfinished answer, or on leaving an untouched empty field. By default errors are shown on submit; fields whose validity the person cannot know in advance (username availability, password rules, coupon or domain codes, character limits) also give feedback before submit, when the field is left or after a pause in typing, never on every keystroke.
- Look for: Tab through the empty form without typing; nothing should turn red. Type one letter in the email field; nothing should appear. Type a taken username or weak password: do you learn before pressing the button? Type quickly in the password field: feedback should settle, not flicker.
- Note: This is a direct conflict and both positions are high confidence. FORMS says validate on submit only: validation on blur fires when people switch windows or open a password manager, shifts the layout, cannot handle grouped fields, implies correctness it has not checked and is noisy for screen readers, and no green ticks should appear.

**FORM-34 Put each error at its field, say how to fix it, and keep it until fixed** (major)
- Rule: Every failing field is marked at the field itself with a message, rendered by the page and linked to the input, that names the problem and the remedy and uses more than colour alone; the message stays until the error is fixed, then clears, and sits beside or under the field, not inside it or in a browser bubble or alert dialog. If any field shows a success mark, every validated field does.
- Look for: For each error, can you fix it from the message alone? Look for red-only borders, "Invalid input", a small browser tooltip saying to fill out the field, messages that fade, and ticks on some valid fields but not others.
- Note: FORMS-37 (replace native browser validation with the page's own, run on the form's submit event and again on the server) is a single-source rule; native bubbles show one error at a time and cannot be worded or styled. The wording of error messages is covered in the feedback and errors topic.

**FORM-37 Give each form one obvious primary action, named for what it does** (major)
- Rule: Each form or step has exactly one primary action, visually the strongest control in it, whose label states the outcome in the person's terms ("Create account", "Place order", "Save changes"). Two buttons of equal weight fail, as do "Submit", "OK" and "Register" where no account is needed.
- Look for: Squint at the bottom of the form: one button should stand out. Read it alone: does it say what will happen?

**FORM-38 Keep the submit button enabled** (major)
- Rule: The submit button is enabled whenever the form is shown; pressing it with missing or invalid answers shows the errors. Where a control is disabled anyway, the reason is visible beside it.
- Look for: Load the empty form: is the button greyed out? If so, can you tell what would enable it?
- Note: Conflict. FORMS says never disable the submit button, and applies the same to bulk action buttons (enabled, with an error when nothing is selected). NNG and TIDWELL accept a disabled control when the reason is visible or discoverable. Default: enabled; report a disabled submit with a visible reason as minor and one with no reason as major.

**FORM-42 Make passwords easy to enter, check and store** (major)
- Rule: A password field offers a show and hide control with an accessible name, allows paste and password managers, is entered once (no confirm field), accepts long passphrases, and has few rules, all stated before typing. Forced composition rules, short maximum lengths, frequent forced changes and fixed security questions are flagged.
- Look for: Look for a show control at each password field, two password boxes on sign-up, rules that appear only after submit, and an unlabelled eye icon. Read the rules and the recovery path; try pasting.
- Note: Contested: LUKEW accepts showing the password by default on touch devices with an easy hide; the other sources assume hidden by default. Rules that tick off as they are met are a passive aid and pass under every source.

### Feedback, system state and errors

**FB-01 Acknowledge every action within 0.1 second** (major (blocker when a primary action gives no acknowledgement at all))
- Rule: Every click, tap, key press, toggle or drop produces a visible response (pressed state, selection, busy indicator, optimistic change, message) within about 100 ms, even when the result takes longer. No action completes or fails silently, and no visible feedback of any kind arrives later than 400 ms.
- Look for: On a throttled connection, click each control and ask how you know it registered. Any moment where the screen sits unchanged is a finding.
- Note: LAWS-39 sets the limit at 400 ms (Doherty threshold); NNG-28, NORMAN-15 and MIND-54 set 0.1 s. The rule takes 0.1 s as the target for the acknowledgement and 400 ms as the outer bound.

**FB-02 Show the busy state on the control and stop double submission** (major)
- Rule: While a request started by a control is pending, that control (or the area beside it) shows a busy state, and a second activation does not send a second request.
- Look for: Submit a form or press a primary button on a slow connection. Look for a disabled, spinning or relabelled button; double-click it and check for a duplicate result.

**FB-03 Past one second show work in progress; past ten show how much remains** (major)
- Rule: An operation that takes more than about 1 s shows a working indicator at the point of action by then. One that runs past about 10 s shows determinate progress (percentage, step count or item count) with a rough time estimate, and never a frozen screen.
- Look for: Count seconds after each action. Fail any wait over a second with no sign of life, and any long job (publish, upload, import, generate) shown only as an endless spinner.
- Note: MIND-57 asks for an estimate from 1 s; NNG-29 accepts a spinner or skeleton up to about 10 s and requires percent-done beyond it; LAWS-41 and TIDWELL-51 say "a few seconds" without a figure of their own. The rule follows NNG-29 and treats an earlier estimate as better when the duration is known.

**FB-16 The current state can be read from the screen without interaction** (major)
- Rule: A single view shows where the person is, what is selected, which filters and mode are active, and whether work is saved, published, pending or failed. None of these requires a click, a hover or a refused action to discover.
- Look for: From one screenshot, name the current page, the selected item, the save or publish status and any active filter or mode. Each one you cannot name is a finding.

**FB-25 After a consequential action the user can tell it worked and what changed** (major)
- Rule: After save, publish, send, delete, pay or invite, the screen makes plain that it happened and shows the new state where the change occurred, naming the object ("Page published", "Invitation sent to" the address). A silent return to the same screen, or a bare "Done" or "Success" when several objects were in play, fails.
- Look for: After the action, can you tell from the screen alone that it worked, what changed and where, without navigating away to verify?
- Note: ROCKET-47 is derived by its researcher and is not a named item in that book; the rule rests on NORMAN-17, MICRO-23 and COPY-33.

**FB-28 Match the channel to the stakes** (major)
- Rule: Status and minor issues use inline text, a banner or a toast; a modal is used only when the user must decide or resolve something before continuing. An error the user has to fix is never delivered only by a brief self-dismissing toast, a field typo never by a modal, and an outage never by a faint line under a form.
- Look for: List every message type the product shows and what each is used for. Look for mismatches in both directions.

**FB-34 Never show "empty" while still loading** (major)
- Rule: The empty message appears only after loading has finished. Loading, empty and failed-to-load are three visibly different states with different text.
- Look for: Throttle the network and watch a list load; then block the request and compare what appears.

**FB-35 Every collection has a designed empty state that points forward** (major)
- Rule: Every list, table, dashboard, inbox, cart and result set has an empty state that says what belongs there and offers the action that fills it. A bare header over nothing, or "No data" alone, fails.
- Look for: Open each collection with a fresh account and with filters that match nothing.

**FB-40 Make every data-changing action reversible** (blocker when user data is lost with no recovery; otherwise major)
- Rule: Any action that changes or removes the user's content (delete, move, archive, overwrite, bulk edit, apply a template) can be reversed through undo, a trash with restore, or version history. An action with no way back is acceptable only where reversal is truly impossible, and it is then guarded as in FB-43.
- Look for: Delete, move, bulk-edit and replace things. For each, find the undo, the trash or the history.

**FB-41 Confirm only what cannot be undone** (major)
- Rule: Reversible and routine actions proceed at once and offer undo. A confirmation dialog appears only before serious consequences that cannot be reversed, so that it is rare in normal use.
- Look for: Count confirmation dialogs and warnings in a normal task. Any that appears on most runs fails; for each, ask whether the action could have been made reversible.
- Note: The sources agree. NORMAN-38 rates a habitual confirmation minor and MIND-03 major; the rule takes major because the damage is to every later warning.

**FB-42 A confirmation names the object, the consequence and the outcomes** (major)
- Rule: A confirmation restates the specific action and its scope (the item's name or the count, and whether it can be recovered), its buttons name the outcomes ("Delete 3 pages", "Keep pages") and never Yes, No or OK, and the destructive choice is not the default. The most dangerous rare actions require a deliberate step such as typing the item's name.
- Look for: Read each dialog without its context. Do you know what you would lose?

**FB-44 Never lose what the user entered** (blocker when a long form or an editor loses work; otherwise major)
- Rule: When something goes wrong (a validation failure, a server error, a network drop, an expired session, Back, a reload), everything the user entered is still there, including the faulty value so that it can be edited. A failure that clears a form or discards edits fails.
- Look for: Fail a long form on one field, go offline mid-edit, let the session expire, press Back. See what survives.
- Note: NNG-25 adds that where the system can guess the fix it should offer it as a one-click choice.

**FB-45 Report a failure at once; nothing fails silently** (blocker)
- Rule: A problem is reported when and where it arises, not at the end of a long flow, on another screen, or never. When a save, send or load fails, the interface says so visibly and keeps saying so until it is resolved.
- Look for: Enter a bad value early in a multi-step flow and see when it is caught. Disconnect the network and act: does the interface admit that the save failed?

**FB-46 Put the message at its cause, inside the user's view** (major (blocker when the only message is off screen))
- Rule: An error or result message appears next to the control or field it concerns and inside the viewport. A distant corner, a page-top banner scrolled out of view, a status bar, a hover tooltip or a toast is never the only place a field error lives; a summary at the top comes in addition to the inline messages.
- Look for: Trigger each error. Note the distance from the control you used to the message and whether you had to scroll to find it.
- Note: FORMS-40 places the message above the control, between label and input, and FORMS-38 requires a focused summary; NNG-24, MICRO-21 and TIDWELL-60 ask only for adjacency. This file requires adjacency; the exact position, the summary and focus handling are decided in the forms topic.

**FB-48 Every error says what happened and offers the way forward** (major (blocker when it ends a core flow))
- Rule: An error message states in plain language what went wrong and its scope, and what the user can do next, with that action available in or beside the message (retry, a link to the fix, contact). If nothing can be done now, it says so and says when or what would change it. A message that only reports a failure, or whose only button is OK, fails.
- Look for: Trigger each error you can (empty submit, bad input, offline, expired session, no permission). Does each answer what, how bad and what now?
- Note: Tone, blame, word lists and voice are handled in the copy topic.

### Interface copy and content

**COPY-01 Use the words the audience uses** (major)
- Rule: Navigation, buttons, headings, labels and messages use the everyday term the target users use for the thing, not an internal, branded, coined, legal or developer term. An acronym is spelled out at first use.
- Look for: Read every label as a first-time customer and list each word they would have to ask about (code names, "entity", "instance", "record", "payload", "slug", coined feature names). For each task, write the word a newcomer would look for and check that it, or an obvious synonym, is visible on the path. Without user research, tag each finding as inferred.
- Note: A term of art is correct when the audience is the profession that uses it (COPY-src-43). ROCKET-46's attribution to its book is medium confidence; the rule rests on the other sources.

**COPY-02 Keep identifiers and raw system values out of visible text** (major)
- Rule: No visible string shows a UUID or record id as a primary label, a snake_case or camelCase token, a raw enum or status code, an HTTP status code without a plain explanation, a stack trace, `null`, `undefined`, `NaN`, object notation or an unformatted machine timestamp.
- Look for: Look at status chips, table cells, error messages and empty or loading values for anything that looks copied from a database or a log.

**COPY-03 One term per concept, one concept per term** (major)
- Rule: Each object and each action has exactly one name across navigation, headings, buttons, confirmations, messages, help and emails, and no word is used for two different things. A reviewer can state the product's objects and their relations in two sentences and find no screen that contradicts it.
- Look for: Follow one object through list, detail, dialog and message and note every name it gets ("site", "website", "project"; "page", "document", "entry"). Do the same for the core verbs ("delete", "remove", "trash"). Check the button's verb against the confirmation that follows it.
- Note: NORMAN-07 rates an incoherent object model a blocker when screens imply conflicting models (a "Save" that sometimes publishes); raise the severity when the naming conflict hides a behaviour difference. NORMAN-09 and MICRO-53 are medium confidence; MIND-43 and COPY-src-06 are high.

**COPY-07 Buttons name the specific action, verb first** (major)
- Rule: A button or command names what will happen or what the user gets, with a specific verb and its object where needed ("Create account", "Publish page", "Pay"). "OK", "Submit", "Yes", "No", "Done", "Go" and "Send" alone fail when a specific verb exists.
- Look for: Read each button on its own, away from the screen: is the result clear? Dialog pairs such as "Yes/No" or "OK/Cancel" under a question fail.
- Note: Sources disagree on "Continue" and "Next". COPY-src-16 and MICRO-32 list them as generic; FORMS-30 prescribes "Continue" for the intermediate steps of a linear flow, with the final step naming the commitment. Default: accept "Continue" or "Next" on intermediate steps of a stepped flow, fail them on a final or single step.

**COPY-08 Link labels stand alone and keep their promise** (major)
- Rule: A link read out of context tells the user what they will get, repeated generic labels ("Learn more", "Read more", "Click here", "More", "Get started") do not appear several times on one page, and the destination delivers exactly what the label promised.
- Look for: Read only the links and buttons on the page; predict each destination, then follow it. A "Book now" that opens a contact form fails.

**COPY-09 Paired actions have clearly different, predictable results** (blocker for destructive or paid actions, otherwise major)
- Rule: Before clicking, the user can tell what each action does and whether it can be undone: the label separates "Save" from "Save and publish" and "Remove from page" from "Delete permanently", and no dialog offers a "Cancel" button when the action being confirmed is itself a cancellation.
- Look for: Look for "Cancel" beside "Discard" beside "Close"; a cancel-subscription dialog whose buttons are "Cancel" and "OK"; two buttons with the same name on one screen that do different things.

**COPY-17 A confirmation names the action, the object and the consequence** (major)
- Rule: A warranted confirmation states what will be done, to which named thing, and what follows from it, and its buttons are the action and its alternative ("Delete page", "Cancel" or "Keep page"), not "Yes/No" or "OK/Cancel".
- Look for: Trigger delete, discard, unpublish and cancel-subscription. Read only the buttons, then read the dialog without the screen behind it: do you know exactly what is affected and whether it can be undone?
- Note: NORMAN-39 accepts "Cancel" as the opposite button; MICRO-35 prefers naming the alternative ("Keep page"). Default: "Cancel" is acceptable, and a named alternative is required when the action is itself a cancellation or when "Cancel" could be read as the action (COPY-09). MICRO-35 is medium confidence.

**COPY-19 Messages never blame or alarm the user** (major)
- Rule: No error, validation message, empty state or warning accuses the user or shouts: "invalid", "illegal", "forbidden", "bad", "wrong", "failed to", "you must" and "you cannot" aimed at the user fail, as do exclamation marks and capitals in such messages.
- Look for: Read every error, empty state and validation message aloud as if a colleague had said it. Is it accusatory, cryptic or alarmed?

**COPY-20 A failure message gives the cause and the next step** (major)
- Rule: A message about something that went wrong says, in plain words, what happened, why where it is known, and what the user can do next; it never leaves the user to diagnose a bare symptom.
- Look for: For each error, ask: do I know what to do now? Messages that only name a symptom ("Upload failed", "Something went wrong") with no cause, remedy or action fail.

**COPY-25 Tone follows the user's situation** (major)
- Rule: Errors, destructive confirmations, payment, security and data-loss messages are plain and calm, with no jokes, mascots, interjections or exclamation marks; warmer wording appears only at success and low-stakes moments.
- Look for: Read each error, destructive confirmation and payment message and ask whether anything in it is playing.

**COPY-32 Every string earns its place** (major)
- Rule: Each sentence on a screen carries something the user needs there, serves the user's goal or the organisation's without undermining the other, and is said once; anything that can be struck without loss is removed. Sibling screens of the same kind carry similar amounts of text.
- Look for: Strike each sentence in turn and ask what is lost. Look for intro paragraphs before the first action, instructions for what the UI already makes obvious, and the one settings page with three paragraphs among one-liners or the one bare icon among explained peers.
- Note: NN/g measured concise text at 58 per cent better usability and recommends about half the word count of a print-style draft (NNG-33, high). KRUG-19 says cut; COPY-src-07 adds that verbosity is a decision and too few words also block, so judge against sibling screens, not against zero.

**COPY-33 Break text so it can be scanned** (major)
- Rule: Any text longer than a few lines is broken into headed sections, short paragraphs with one idea each, lists for anything list-like or sequential, and bold on a few key phrases; headings are informative, not clever, and repeated words down a list are factored out.
- Look for: Blur the page: are headings and chunks visible? Read only the headings and bold terms: do they outline the content and let you find a given fact?
- Note: NN/g measured a scannable layout at 47 per cent better usability, and 124 per cent when combined with concise and objective writing (NNG-32, NNG-33, high). The numeric limits come from the source researchers: KRUG-16 and LAWS-15 use about 80 words, MIND-10 about 100; 80 is used here.

**COPY-42 Prices, limits and a way to get help are findable before commitment** (major)
- Rule: Prices, fees, shipping or plan costs, limits and a route to support are easy to find from the page where the decision is made, and the total appears before the final confirm step, not at or after it.
- Look for: From the decision page, try to find the price, the total cost and a contact route.

**COPY-43 Choices are worded straight and persuasion is truthful** (blocker for trick wording and false claims, major for guilt wording)
- Rule: A decline option is neutral ("No thanks", "Not now") and never makes the user say something shameful about themselves; no choice uses a double negative or trick wording; and any urgency, scarcity or social-proof claim is factually true.
- Look for: Read each choice on pop-ups, upsells and cancel flows as a rushed reader with low literacy: could you misread it, or feel guilty declining?
- Note: NNG-56 (high) rates the cluster a blocker; MICRO-34 (medium, passage not verified by its researcher) rates guilt wording major. The visual weight of accept against decline and resetting countdown timers are handed to other topics.

**COPY-50 The first screen says what this is and what you can do here** (blocker when a newcomer cannot tell what the product is, otherwise major)
- Rule: The home page, landing page or first-run screen lets a first-time visitor answer, without scrolling far or reading much: what is this, what can I do here, what do they have, and why here and not elsewhere. The most prominent area carries a terse concrete description, not a mission statement, and a tagline beside the site identity names what the product does in about six to eight words that a competitor could not reuse unchanged.
- Look for: Look at the first viewport for a few seconds as a stranger and ask the four questions. Cover the logo: does the tagline alone say what the product does? Is the hero text a description or an aspiration?
- Note: Six to eight words is Krug's guidance for a tagline; the 4 to 12 tool range is the source researcher's. Krug's "welcome blurb" means a short description of the site, not a greeting; "Welcome to..." filler still fails COPY-30.

### Layout, visual hierarchy, colour and typography

**VIS-01 Make the most important element the most prominent** (major)
- Rule: On every screen the element that matters most for the user's goal is the most prominent by size, weight, contrast, position or surrounding space, and a reviewer can name primary, secondary and tertiary content from styling alone. Fail when most text shares one size, weight and colour, or when a minor element outranks the main one.
- Look for: Squint or blur the screenshot, then repeat in greyscale. Note what stands out first, second and third and compare with the order of importance. After five seconds, can you state what the screen is for and what its main action is? Is the next step low contrast, below the fold, in a corner or lost among look-alikes?

**VIS-02 One primary action per view** (major)
- Rule: Each view, dialog or form has exactly one visually dominant action, the one that completes or advances the task; secondary actions are outlined or lower in contrast and tertiary actions look like links. It sits at the end of the visual flow and in the same place on every screen.
- Look for: Squint: does exactly one button stand out? Look for two filled buttons side by side, Cancel as loud as Save, a destructive action styled as the default, and a primary button that scrolls out of reach on a long page with no sticky alternative.

**VIS-03 Ration emphasis so the target pops out** (major)
- Rule: The thing a user must find among many (current item, selected row, error, primary action) differs from its neighbours in one strong feature, and no more than about three elements in a view use the strongest emphasis treatment (reviewer threshold). When something is overlooked, the fix is to quieten its competitors or raise its prominence, not to add a tooltip, arrow or instruction pointing at it.
- Look for: Count accent fills, badges, bold runs, highlights and moving elements. Check whether the active navigation item is clearly different from inactive ones. Look for helper text or coach marks whose only job is to point at a control.

**VIS-04 Put the purpose and main action in the first screenful, and show that more follows** (major)
- Rule: The page's identity, key content and primary call to action are in the first viewport at desktop and phone sizes and are not pushed out by promotions, announcements or stacked banners. Where content continues (below the fold, in a horizontal scroller, in truncated text), a cue shows it: a partly visible item, a count, arrows or a "show more" control.
- Look for: Look at the first viewport only. Do you know what this is and what to do? Estimate the share taken by promotion against orientation and starting points. Look for a hero that exactly fills the viewport with a hard edge, and carousels showing whole cards with no peek, arrows or dots.

**VIS-06 Keep destructive controls apart from routine ones, and quiet** (major)
- Rule: A drastic or hard-to-reverse control is separated from frequent controls by distance or a divider, differs from them in appearance and position, is last in a menu, and is never the default or autofocused button. Outside a confirmation step it is styled as secondary or tertiary; the solid red treatment is kept for the confirmation where deleting is the primary action.
- Look for: Delete beside Edit or Save, the same size and shape; destructive items in the middle of a routine menu; red filled buttons repeated down a list; Save and Cancel swapping sides between dialogs.

**VIS-09 Let spacing encode what belongs together** (major)
- Rule: Related items sit closer to each other than to unrelated items: the gap between groups is clearly larger than the gap within a group, every label is nearer its own control than any other, and every heading has more space above it than below it.
- Look for: Squint: the groups that emerge should match the logical groups. Look for labels floating midway between two fields and headings equidistant from the blocks above and below.

**VIS-10 Same function, same look; different function, different look** (major)
- Rule: Elements that do the same job share colour, shape, size and position across the product, and elements that do different jobs differ visibly; adjacent controls with different effects are not identical except for a small label. Corner radius, typeface and component styling follow one scheme.
- Look for: Lay several screens side by side. Three button styles for the same rank of action; a status badge shaped like a button; a tag that looks like a filter chip; sharp-cornered cards with pill buttons; near-identical icon buttons in a row.

**VIS-25 Keep text large enough and dark enough to read** (major)
- Rule: Text that carries information meets WCAG AA contrast (4.5:1 for normal text, 3:1 for large text) and a comfortable size, and sits on a plain background or a solid scrim, never straight over a photograph or pattern. Small and pale together is always a failure.
- Look for: Grey-on-grey captions, tiny legal text that still matters, text over images. Read the smallest text at arm's length.
- Note: The pixel floors are reviewer thresholds; the sources name no size.

**VIS-26 Keep line length between about 45 and 75 characters** (major)
- Rule: Running text of two or more lines is held to roughly 45 to 75 characters per line (about 20 to 35 em), even when its container is wider.
- Look for: Paragraphs running the full width of a desktop content area; narrow columns with three words per line.
- Note: RUI-21 gives 45 to 75; TIDWELL-36 allows up to about 90 as general typographic guidance. Treat 75 as the target and report 76 to 90 as minor.

**VIS-31 Never signal with colour alone** (major)
- Rule: Every state, status, category or required marker shown in colour also has a second cue: text, icon, shape, pattern, position or weight.
- Look for: View the screen in greyscale; every distinction must survive. Look for red and green status dots, red error text inside black text with no marker, and charts keyed by hue only.

**VIS-36 Make everything interactive look interactive without hover** (major)
- Rule: Every element a person can click, drag, edit, expand or dismiss is recognisable as such at rest (bounded button shape, link treatment, handle, edit cue), responds on hover and focus, and never depends on hover to be discovered or used. A card's image, title and text form one target.
- Look for: On a static screenshot mark what you believe is clickable, then compare with what is. Look for flat text that is a button, cards that are secretly links, editable text with no cue, and row actions or drag handles that appear only on mouse-over.

**VIS-37 Let nothing static look interactive** (major)
- Rule: Non-interactive elements do not borrow link colour, underline, button shape, pointer cursor or hover lift, and disabled and read-only states look different from enabled ones. A toggle's label cannot be read as either the current state or the result of pressing it.
- Look for: Find everything styled like a button, link, tab or input and confirm it responds. Look for button-shaped badges, headings in the link colour and cards that lift on hover but do nothing.

**VIS-46 Linearise into one column on small screens** (blocker)
- Rule: On a narrow viewport the page is a single scrolling column in priority order with no horizontal scrolling of the page; side-by-side panels become stacked sections or separate screens, and sizes are not scaled in proportion: a headline about 2.5 times body size on desktop is nearer 1.5 to 2 times on a phone.
- Look for: At 360 to 390 wide: one column? Anything cut off at the right? What fills the first screen? Headlines wrapping onto four lines?
- Note: The blocker rating applies to page-level horizontal scroll or clipped content; the scaling point alone is minor. The phone ratio is medium confidence in the source.

**VIS-48 Make the layout survive real content** (major)
- Rule: Each view holds up with long and short text, translated strings (allow about 30 to 40% expansion over English), missing images, zero, one and thousands of items, 200% text zoom and a 320 px viewport, without clipped, overlapping or truncated-without-recourse content.
- Look for: Truncated or overflowing labels; buttons clipped in another language; a grid broken by one long title; a blank screen with no data.
- Note: The expansion figure is medium confidence in the source.

**VIS-50 Look finished** (major)
- Rule: The product, and above all its first screen, is aligned, consistent and free of visible defects: broken or low-resolution images, placeholder text, clipped text, mixed icon styles and stale content.
- Look for: A five-second look: does it read as orderly and deliberate? Any lorem ipsum, outdated dates, mismatched icons or element that looks unfinished?

### Accessibility and inclusive markup

**A11Y-01 Use links to navigate and buttons to act** (blocker)
- Rule: Anything that changes location is an `<a href>` and anything that changes state or submits is a `<button>`; there is no `div` or `span` with a click handler, no `<a>` without `href`, and no `href="#"` or `javascript:` link acting as a button. A button inside a form that does not submit it carries `type="button"`.
- Look for: Tab through the screen; every clickable thing takes focus and responds to Enter or Space. In a screenshot, note controls that look clickable and ask what element they are.

**A11Y-02 Give every control an accessible name** (blocker)
- Rule: Every button, link and form control has a non-empty accessible name; an icon-only control is named through visually hidden text or `aria-label`, with the same specific, verb-first wording a visible label would have, never an icon identifier.
- Look for: List the icon-only buttons (close crosses, hamburger, row actions, social icons) and ask what a screen reader would say for each.

**A11Y-03 Write link and button names that make sense alone** (major)
- Rule: No link or button has "click here", "read more", "learn more", "more" or a bare URL as its whole accessible name; two links with the same name go to the same place; a repeated action names its object ("Delete invoice 12"); and the accessible name contains the visible text.
- Look for: Read only the link and button labels as a list; each should say where it goes or what it does.

**A11Y-09 Make every function work from the keyboard** (blocker)
- Rule: Every function on the key path can be reached and operated with the keyboard alone, using standard keys (Tab, arrows, Enter, Space, Escape), with Enter triggering the default action in forms and dialogs, an alternative to drag-and-drop, and no place where focus gets stuck.
- Look for: Put the mouse aside and complete the main task. Note every control that could not be reached, could not be activated, or trapped focus.

**A11Y-10 Show a clear focus indicator on every focusable element** (blocker)
- Rule: No element removes its outline without a replacement; the indicator is visible on every background the element sits on, does not shift layout, is not clipped by `overflow: hidden` or covered by a sticky bar, and every hover affordance has a matching focus style.
- Look for: Tab through the whole screen; at every stop you must be able to say where focus is within a second.

**A11Y-12 Never drop focus when the focused element disappears** (major)
- Rule: When an action removes or hides the element that has focus (delete a row, dismiss a notification, close a panel), script moves focus to a sensible neighbour: the next or first remaining item, or the section heading with `tabindex="-1"` when the list is now empty.
- Look for: Delete or dismiss something by keyboard, then press Tab; focus should continue from the same area.

**A11Y-16 Use headings to describe structure, not size** (major)
- Rule: The page has one `<h1>` naming it; levels descend without skipping; sibling items share one level; bold text or a tagline is not a heading, and a real section title is not a styled paragraph.
- Look for: Read the headings alone; they should work as a table of contents for the screen. Flag visual titles and compare with the outline when the DOM is available.

**A11Y-17 Provide one main landmark and a skip link as the first tab stop** (major)
- Rule: Each page has exactly one `<main>`, and the first Tab stop is a skip link that becomes visible on focus and moves focus into the main content.
- Look for: Press Tab once after load; a skip link appears. Activate it and press Tab again; focus is inside the content.

**A11Y-24 Build a modal as a real dialog, and only when the task must interrupt** (blocker)
- Rule: A modal is a `<dialog>` opened with `showModal()` or a `role="dialog"` with `aria-modal="true"`, named by its heading; focus moves into it on open, the page behind is inert, Escape and a visible named close button dismiss it, and focus returns to the control that opened it. Its actions are named with verbs, not "OK".
- Look for: Open a modal, press Tab repeatedly, then Escape; watch where focus goes at each step. Ask whether the interruption was needed at all.
- Note: The source researcher worked from memory of a book-only chapter and marked the specifics low confidence; the behaviour listed here is the standard dialog pattern and carries no author-specific number.

**A11Y-33 Announce status changes through a live region, without moving focus** (major)
- Rule: Toasts, saved confirmations, error and success messages, and the result of filtering, sorting or loading ("12 results", "sorted by price") are written into a container with `role="status"` or `aria-live="polite"` that already exists in the DOM, and focus stays where the user was. `role="alert"` is kept for urgent errors, and focus moves only to a message that requires action, such as a dialog.
- Look for: After saving or filtering, a confirmation or a changed result count appears and typing can continue uninterrupted. In a screenshot, ask how each visible status would be heard.
- Note: MICRO-50 allows either a live region or moved focus for errors; the default here is a live region, with moved focus reserved for a failed form submit (focus to the error summary or first invalid field), which the forms topic covers. The ARIA specifics in MICRO-50 are the source researcher's, not the book's.

**A11Y-36 Give every image a deliberate text alternative** (major (blocker when the image is the only content of a control, see A11Y-02))
- Rule: No `<img>` lacks `alt`; a decorative image has `alt=""`; a meaningful image describes its content or function without "image of"; an icon beside its text label is hidden with `aria-hidden="true"`. No instruction, label or message exists only as text inside an image or as a CSS background.
- Look for: Find photos, charts and banners that carry information and ask what replaces them in words; look for badges and buttons whose wording is part of a picture.

**A11Y-40 Meet text contrast: 4.5:1, or 3:1 for large text** (blocker for essential text, major otherwise)
- Rule: Text, placeholder and helper text included, has at least 4.5:1 contrast against its background, or 3:1 for large text (24 CSS px, or about 19 px bold, and above).
- Look for: Look for pale grey text, placeholder and helper text on white, and white text on yellow, light green or light blue.
- Note: RUI-31 draws the large-text line at about 18 px and A11Y-src-07 at 24 px or 19 px bold; the check uses the WCAG definition, which the second matches. For long reading, an off-black on off-white pairing avoids glare for some readers; the source rated that advice medium confidence and it is not a failure condition.

**A11Y-41 Never signal by colour alone** (major)
- Rule: Every state or distinction carried by colour (error, success, selected, on or off, required, status type, trend, chart series) also has a second cue: text, icon, shape, weight, underline or position. For chart series, a clear light-versus-dark difference is preferred to different hues.
- Look for: View the screenshot in greyscale; errors, selections, statuses, trends and series must still be distinguishable.
- Note: NORMAN-20 extends the point to sound: feedback given by audio alone needs a visual equivalent. The colour application of Norman's principle is the source researcher's own.

**A11Y-46 Make targets big enough, spaced apart and active over their whole shape** (major (blocker for a primary action on mobile))
- Rule: No interactive target is under 24 by 24 CSS px anywhere; on touch layouts targets are at least 44 by 44 CSS px (48 where the product follows Material), with clear space between neighbours. The active area covers the whole visible shape: the label of a checkbox or radio, the full width of a menu or list row.
- Look for: On a phone-width view check close crosses, icon rows, pagination, table row actions, swatches and inline links in dense lists; check that a destructive action does not sit tight against a common one; click the padding of rows and the labels of checkboxes.
- Note: The sources give different numbers for the same aim. NN/g states a physical size, 1 cm by 1 cm with about 2 mm between targets, and adds that spacing never makes up for a target that is too small; LAWS-05 cites Apple at 44 pt and Material at 48 dp; TIDWELL-38 gives 44 to 48 px as platform guidance; 24 px is the WCAG 2.2 level AA floor and 44 px its level AAA figure.

**A11Y-47 Never block zoom** (blocker)
- Rule: The viewport meta has no `user-scalable=no` and no `maximum-scale` below 2, and text sizes use relative units so the user's default font size is honoured.
- Look for: Pinch-zoom on a phone and raise the browser's font size; the text grows.
- Note: A11Y-src-02 states no `maximum-scale` below 5 in its rule and flags below 2 in its check; KRUG-50 flags `maximum-scale=1`. The failure line here is 2, matching the 200 percent of WCAG 1.4.4, with 5 kept as the advisory target.

## Contested advice

Where the sources disagree or have dated, take this position. Do not report a finding that rests only on the other side.

- **Validate on submit only.** submit-time validation is always required; fail errors on focus, on keystroke and on an empty untouched field; accept validation on blur of a completed field, and once a field is in error revalidate on each keystroke so the error clears when fixed.
- **Success ticks.** accept ticks on hard fields only, provided unmarked fields plainly do not look wrong.
- **Disabled submit button.** a submit disabled until a multi-field form is valid is a finding.
- **Disable, hide or leave enabled.** leave the control enabled and explain when pressed, or disable it with a reason the user can find; hide only what the user's role can never use, and reveal form branches only when chosen.
- **Placeholders.** a visible, persistent label and hint outside the field; default to no placeholder.
- **Floating labels.** prefer a static label above the field; do not report a floating label as severe if the label stays visible and readable, the hint and error have their own place, and the empty state does not look filled in.
- **Label position.** labels above, which also holds best on mobile and under translation.
- **Required and optional marking.** remove optional fields first, write "optional" on those that stay, and set `required` or `aria-required` whatever the visual choice.
- **Error message placement.** either position passes if the message is visible, tied to the field and linked in code; treat below-field errors as minor.
- **Constraints versus hidden errors.** constrain by offering only valid choices (a picker, a bounded control, a sensible default) and by forgiving formats; do not silently drop or rewrite what the user types.
- **The system acts for the user.** default, remember and prefill freely, because the user can see and change the result; do not move focus, submit, navigate or rewrite input unasked.
- **Autofocus.** no autofocus on a page with content or instructions above the field.
- **One thing per page.** apply it to infrequent, consequential, consumer-style flows (sign-up, checkout, applications), where each page is a real question with its own validation and saved state.
- **Select menus.** fail a select for two to four options, for dates and where options need descriptions; do not fail it automatically.
- **Primary button on the left.** align with the inputs on full-page forms, follow the platform or design system in dialogs and wizards, and keep primary and secondary visually distinct.
- **One input for codes and dates.** a single input with `autocomplete="one-time-code"` and `inputmode="numeric"` is the robust choice; three labelled boxes are right for a date of birth; avoid `type="number"` for codes.
- **Progress indicators.** named steps for short, fixed flows, counting only real progress.
- **Show the password.** mask by default with a reveal toggle, never block paste or password managers, and no confirm-password field (FORMS, LUKEW, A11Y agree).
- **Password rules and strength meters.** state the rules up front, favour length and breached-password checks, support password managers, passkeys and single sign-on, and do not accept a coloured bar as sufficient feedback.
- **Specific sign-in errors.** generic message on sign-in and reset, kindly worded, with the reset link in it and a password reveal.
- **Mad Libs and sentence forms.** do not recommend them, least of all in a multilingual product; keep the conversational wording.
- **`accept` and `capture` on file inputs.** `accept` may be present but never replaces a hint and a specific error for type and size; avoid `capture` unless a fresh photo is the point.
- **Dated form markup.** review the behaviour (right keyboard, autofill, focus moves to the summary, links work), not one attribute set.
- **Eliminate confirmations.** undo or soft delete by default; for the rare irreversible, high-impact act, a confirmation that names the action, the object and the consequence, with typed confirmation where the loss is large; never a generic "Are you sure?" with Yes and No.
- **Undo by toast.** undo must outlast the toast: keep a durable route (trash, history, version restore) and treat the toast as a shortcut to it.
- **Eliminate error messages.** keep the order prevent, absorb, then report inline and helpfully, without expecting zero.
- **Auto-save.** auto-save the draft; keep publish explicit and reversible.
- **Auto-dismissing messages.** transient only for confirmations of what the user can already see; errors and anything found nowhere else persist, inline, with a live region.
- **Response-time numbers.** use the tiers to decide what feedback a wait is owed, 100 ms as the target for visible acknowledgement, 400 ms as the outer limit for any acknowledgement, and Web Vitals as the numbers a tool measures.
- **Skeleton screens.** accept a skeleton that mirrors the real structure on waits between about one and ten seconds; do not claim it shortens the wait; ask for explicit progress on long waits.
- **Deliberate delays.** show honestly what was done; never delay to inflate effort or engagement.
- **Padded time estimates.** pad progress estimates slightly; show a range on decision screens.
- **Sound as feedback.** visual modeless feedback and live-region announcements.
- **Motion to draw attention.** one brief, non-repeating movement for something that truly needs attention, placed near the user's focus.
- **Humour in errors and empty pages.** help first; no jokes where the user has lost something or is stressed, and none in a product shipped in several languages.
- **Hamburger menus.** on desktop, visible navigation; a hamburger there is a finding. On mobile, a hamburger with a name and an exposed state (A11Y) is not a violation, best paired with a bottom bar for the top destinations.
- **The three-click rule.** never report a click count against a fixed limit; report a hesitant choice anywhere, and report step count for tasks done many times a day.
- **Seven plus or minus two.** no item cap on visible navigation; judge grouping, order and scannability.
- **Fewer choices is better.** prefer grouping, ordering, defaults and a recommended option to removal; hiding options adds navigation cost.
- **Above the fold.** put the most important thing at the top and signal that more follows; report a false floor, not content below a line.
- **Carousels.** a carousel is a finding when it rotates by itself, holds anything users need, or has no keyboard, focus and pause handling.
- **Infinite scroll.** "load more" or pagination for goal-directed lists and search results.
- **Tabs and accordions.** accept tabs for alternative views of parallel content with a clear selected state; question them when users need two panels at once or when the content would fit on the page.
- **Hover.** click-to-open menus, visible labels, and a focus and tap equivalent for anything revealed on hover.
- **Onboarding.** report mandatory, unskippable or slide-deck onboarding; accept guidance that is pulled, brief, replayable and learned by doing.
- **Trunk test and search.** run the test on a blurred screenshot of a deep page; require search only where there is content worth searching; test search as its own task where it is the main route.
- **The first-screen tour assumes the home page.** run the first-glance questions on the screen the scenario's user really lands on, including empty and first-run states.
- **Breadcrumb and link styling details.** links are distinguishable and nothing else looks like one, links inside running text carry a non-colour cue (WCAG 1.4.1), breadcrumbs show hierarchy with the current page last and unlinked; do not report separators.
- **Not every link needs a colour.** RUI's rule holds for navigation and lists whose every row is plainly a link; keep underlines in prose.
- **Icons are faster than words.** label everything outside a small universal set (search, close, menu, home), and give every icon-only control an accessible name.
- **Gestures.** product-specific, long-press and multi-finger gestures still need a visible equivalent, and WCAG 2.5.7 asks for an alternative to dragging.
- **Mobile sites.** withhold no function on mobile, keep deep links deep, provide a print stylesheet where printing is likely.
- **Desktop-era patterns.** keep the principles (every command has a labelled, browsable route; targets are large, near and spaced); do not report the absence of the patterns.
- **Cut half the words, then half again.** cut happy talk, instructions and repetition; keep, or add, the few words that answer a real question at the point it arises; never cut to ambiguity.
- **Write as you speak.** purposeful, concise, conversational, clear, in that order.
- **Length limits and reading grades.** use the limits for interface descriptions only and as a screening signal; for other languages judge sentence length and word familiarity.
- **"Please" and "sorry".** decide per language in the voice chart; apologise when the product failed, not when the user mistyped.
- **Capitalisation and ellipses.** consistency is the enforceable rule; prefer sentence case in a multilingual product; give the ellipsis one meaning.
- **Persuasive and first-person labels.** specific, plain, consistent labels, with warmth kept for real milestones.
- **Reassurance lines.** keep the reassurance and also provide explicit consent, an unticked opt-in, a privacy link and a statement of which data is read.
