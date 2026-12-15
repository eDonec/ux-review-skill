# Principles

The mental models a reviewer holds while looking at a screen or walking a flow. Each is merged from several resources; the source names at the end of each entry say which.

Sources: KRUG (Don't Make Me Think), ROCKET (Rocket Surgery Made Easy), NORMAN (The Design of Everyday Things), RUI (Refactoring UI), TIDWELL (Designing Interfaces), COOPER (About Face), LAWS (Laws of UX), MIND (Designing with the Mind in Mind), FORMS (Form Design Patterns), LUKEW (Web Form Design), A11Y (Inclusive Design Patterns), COPY (Strategic Writing for UX), MICRO (Microcopy), DISCO (Continuous Discovery Habits), HALL (Just Enough Research), NNG (nngroup.com articles).

## The principles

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

## Review questions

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
