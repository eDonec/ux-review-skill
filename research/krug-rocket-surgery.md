# Krug, Rocket Surgery Made Easy: a review method

## Resource

Steve Krug, *Rocket Surgery Made Easy: The Do-It-Yourself Guide to Finding and Fixing Usability Problems*, New Riders, first edition (copyright 2010, on sale late 2009), with the scripts, checklists and handouts Krug publishes at sensible.com.

Thesis: watching a few people try to do real tasks while thinking aloud is the most reliable way to find what is wrong with a product, and it is simple enough that anyone can do it. Because a team always finds more problems than it can fix, the value lies in fixing the few worst ones with the smallest change that works, on a repeating cycle (three participants, one morning a month). The book is in three parts: finding problems (chapters 1 to 9), fixing them (10 to 13), and the road ahead (14 to 16).

This is a process resource. The rules below turn Krug's method for a human-facilitated test into rules for how an AI reviewer should run a review of a flow: the reviewer plays both the participant (walking the task as a first-time user and thinking aloud) and the debriefing team (triaging and proposing fixes). That transposition is mine, not Krug's; see "Dated or contested" for its limits.

## Sources read

Fetched and read in full:

- https://sensible.com/download-files/ (index of Krug's downloads)
- https://sensible.com/downloads/test-script-web.pdf (usability test script for web sites, the 2010 version reprinted from the book)
- https://sensible.com/downloads/things-a-therapist-would-say.pdf (the facilitator's neutral phrases)
- https://sensible.com/downloads/instructions-for-observers.pdf (observer instructions and the "top three usability problems" sheet)
- https://sensible.com/downloads/checklists.pdf (the test checklists, three weeks before to end of each test)
- https://sensible.com/Downloads/rsme-samplechapter.pdf (the opening remarks: scope, disclaimers, what the book leaves out, the maxims)
- https://www.pearson.com/store/en-us/p/rocket-surgery-made-easy-the-do-it-yourself-guide-to-finding-and-fixing-usability-problems/P200000009209/9780321657299 (table of contents and description)
- https://github.com/pete21/book-notes/blob/master/rocket-surgery-made-easy.markdown (a reader's page-referenced notes on chapters 1, 3 to 6 and 8 to 14)

Tried and failed: https://sensible.com/rocket-surgery-made-easy/ (404), a Medium book report (403), sensible.com/downloads/hall-monitor-guide.pdf (downloaded, not read; it is about running the observation room and has no bearing on a review). Search summaries of Goodreads quotes confirmed the wording of the "do the least you can" maxim.

From prior knowledge of the book, not re-verified against the text in this session: most of the detail of chapters 6 (how to turn a task into a scenario), 10 (the debriefing procedure, "kayak" problems, low-hanging fruit, feature requests), 11 (tweak versus redesign, take something away), 12 (the two usual suspects) and 13 (why problems go unfixed). Each rule's confidence reflects this: "high" means I read it in a fetched source, "medium" means it is from memory and consistent with the fetched notes, "low" means memory only or my own adaptation.

## Core ideas

- **Watch the task, not the screen.** Problems show up when someone tries to get something done, not when someone inspects a page and gives opinions. A review is organised around tasks, and its evidence is what happened during the attempt.
- **Finding problems is easy; the scarce resource is fixing.** Every round turns up more problems than the team can fix, so the goal is not to find most of the problems but to find as many serious ones as will actually be fixed before the next round.
- **Serious problems are found first and by anyone.** The worst problems tend to hit nearly everyone and surface in the first few sessions, which is why three participants and a loose recruit are enough, and why a long finding list adds noise rather than value.
- **Focus ruthlessly on the most serious problems first.** A short ranked list that gets fixed beats a complete report that gets filed. Minor problems must never crowd out the serious ones.
- **Do the least you can.** The best fix is the smallest change that makes the observed problem go away for most people, now. A perfect fix that needs a redesign usually never ships.
- **Tweak, do not redesign; take away before you add.** Redesigns take long, break things that worked and need consensus. Many problems come from noise, so removal is often a better fix than one more explanation.
- **Stay neutral.** The facilitator never helps, hints, explains or defends; the scenario never contains the words on the screen. A reviewer who knows the product has to simulate not knowing it.
- **Think aloud.** The useful record is what the user was looking at, trying to do and expecting at each step, especially where what happened differed from what was expected.
- **Test early, test again.** Rough work tested early beats polished work tested late; every fix is re-tested in the next round, because a fix can fail or cause a new problem.
- **Users are not designers.** Reactions and stalls are data; suggested features and redesigns are not, and should be traced back to the problem behind them.

## Rules

### Scope and setup of a review

### ROCKET-01 Organise the review around tasks
- Rule: A flow review names the tasks it walked and reports what happened on each. A review that only inspects screens and lists observations fails this rule.
- Why: Krug's whole method rests on watching task attempts, because most serious problems only appear when someone is trying to get something done.
- Applies to: research and process
- Check by eye: The report has a task list, and every finding points to the task and step where it occurred.
- Check by tool: Assert that each finding record carries a task id and a step (URL or screen) reference.
- Severity when broken: major
- Source: chapters 1, 2 and 6; confidence high.

### ROCKET-02 Pick the tasks that matter most and the ones that worry you
- Rule: Choose tasks from two lists: the things people must be able to do for the product to succeed, and the things the team suspects are confusing. Do not pick tasks because they are easy to walk or show the product well.
- Why: With limited time you learn most where failure is costly or likely.
- Applies to: research and process
- Check by eye: For each task, the review states why it was chosen (critical to success, or a known worry).
- Check by tool: none
- Severity when broken: major
- Source: chapter 6; confidence medium.

### ROCKET-03 Keep the round small
- Rule: Walk a handful of tasks per review round (what fits Krug's roughly 35 minutes of task time in a 50 to 60 minute session, typically three to six tasks, fewer if they are long) and from at most about three user viewpoints. Split anything larger into further rounds.
- Why: Krug's plan is three participants in one morning because more sessions mostly add minor problems that bury the serious ones and make triage harder.
- Applies to: research and process
- Check by eye: The task list is short enough that each task was walked end to end, not skimmed.
- Check by tool: Count tasks and personas per round; flag rounds over the cap.
- Severity when broken: minor
- Source: chapters 3, 5 and 6; three participants and session length high (observer handout says three sessions of about 50 minutes), task count medium.

### ROCKET-04 Review early and rough work too
- Rule: Accept sketches, wireframes, prototypes and half-built flows for review, and say what could and could not be judged at that fidelity. Never answer "come back when it is finished".
- Why: Krug's maxim is to start earlier than seems sensible: the rougher the thing, the cheaper the change and the more there is to gain.
- Applies to: research and process
- Check by eye: For a sketch or wireframe, the review asks "what does a newcomer think this is and what would they do here" and does not comment on polish.
- Check by tool: none
- Severity when broken: minor
- Source: chapter 4; confidence high.

### ROCKET-05 Walk a comparable product when you have nothing, or time left over
- Rule: When there is no build yet, or a task ends early, walk the same task on a competitor or similar product and note what trips or helps there.
- Why: Other people's products are free prototypes whose mistakes and good ideas you can learn from before building.
- Applies to: research and process
- Check by eye: Comparisons name the specific step where the other product was clearer or worse, not a general preference.
- Check by tool: none
- Severity when broken: minor
- Source: chapters 4 and 6; confidence high.

### ROCKET-06 Start from a clean, realistic state
- Rule: Begin each walk signed in as a fresh or representative account, with cleared history and storage, sample data reloaded, at a viewport a typical user has (not the developer's), starting from a neutral entry point and not a deep link the user would never have.
- Why: Krug's checklists require clearing the browser, reloading sample data and opening a neutral page so that leftovers from earlier sessions do not help or mislead the participant.
- Applies to: research and process
- Check by eye: The review states the starting state (account, data, viewport, entry URL) for each task.
- Check by tool: Launch a fresh browser context per task; set the viewport to a common size; reset seed data; record the entry URL.
- Severity when broken: major
- Source: checklists ("Before each test", "Test day"); chapter 8 for the screen resolution; confidence high.

### ROCKET-07 Dry-run the scenarios before the real walk
- Rule: Before judging the UI, confirm each scenario is completable with the data, account and permissions provided, and that its wording is unambiguous. Fix the scenario, not the finding, when the scenario is at fault.
- Why: Krug's checklist calls for a pilot test of the scenarios, since a broken or unclear task wastes the session and produces false problems.
- Applies to: research and process
- Check by eye: No finding amounts to "the test account lacked access" or "the task did not say which item".
- Check by tool: A scripted happy-path run of each task with the provided credentials and data completes before the judged walk.
- Severity when broken: minor
- Source: checklists ("One or two days before"); confidence high.

### ROCKET-08 Do not review as an expert user
- Rule: The walk is done as a first-time user with ordinary web experience and no knowledge of the product's internals, vocabulary or history. Domain knowledge is assumed only when every real user would have it.
- Why: "Recruit loosely and grade on a curve": most serious problems trip anyone, and requiring expertise hides the problems a newcomer hits.
- Applies to: research and process
- Check by eye: No step in the walk relies on knowing a label, route or concept that was not on screen or in the scenario.
- Check by tool: none
- Severity when broken: major
- Source: chapter 5; confidence high.

### Writing scenarios

### ROCKET-09 Turn each task into a scenario with a goal and a reason
- Rule: Write each task as a short scenario in the user's situation: who they are, what they want and why, plus any details they need (a name, a date, a budget, a login). A bare instruction such as "test the publish dialog" is not a scenario.
- Why: People behave realistically only when they have a goal and the context to make the choices the task demands.
- Applies to: research and process
- Check by eye: Each scenario reads as something a real person might say they need to do, and gives the data needed to finish.
- Check by tool: none
- Severity when broken: major
- Source: chapter 6; confidence medium.

### ROCKET-10 Keep the screen's words out of the scenario
- Rule: A scenario must not use the labels, menu names or distinctive terms that appear in the UI on the path to the goal. Describe the outcome in everyday words.
- Why: If the task says "create a redirect" and a button says "Redirects", the walk turns into word matching and proves nothing about whether people can find the feature.
- Applies to: research and process
- Check by eye: Compare the scenario's nouns and verbs with the labels on the path; shared distinctive terms mean the scenario leaks.
- Check by tool: Tokenise the scenario and the visible text of links, buttons, headings and menu items on the path; flag non-trivial words that appear in both.
- Severity when broken: major
- Source: chapter 6 (reader's note, p. 55); confidence high.

### ROCKET-11 State the goal, never the steps
- Rule: A scenario says what to achieve and what counts as done; it never says where to click, which page to open or in what order to work.
- Why: Giving the route removes exactly the decisions the test exists to observe.
- Applies to: research and process
- Check by eye: The scenario contains no navigation verbs tied to UI locations ("go to Settings, then...").
- Check by tool: Flag scenarios containing patterns such as "click", "open the ... tab", "go to ... page".
- Severity when broken: major
- Source: chapter 6; confidence medium.

### ROCKET-12 Give each task an observable finish line
- Rule: Each scenario defines an outcome the reviewer can confirm on screen (the item exists, the confirmation appears, the answer is found), so the walk ends in success, failure or abandonment and not in "seemed fine".
- Why: Without a finish line you cannot tell a user who succeeded from one who only believed they did, a failure Krug's sessions surface regularly.
- Applies to: research and process
- Check by eye: The report gives a result per task: completed, completed with struggle, completed wrongly while believing it was right, or failed.
- Check by tool: Assert the end state (URL, DOM marker, stored record, confirmation text) after the walk.
- Severity when broken: major
- Source: chapter 6 and the script's task section; confidence medium (the four-way result label is my wording).

### ROCKET-13 Walk navigation tasks without search first
- Rule: When a task is about finding something, attempt it through navigation and page content before using site search, and report separately whether search rescued it.
- Why: Krug's script asks participants not to use Search because browsing reveals far more about how well the structure and labels work.
- Applies to: research and process
- Check by eye: The trail shows a browse attempt before any search query.
- Check by tool: Log whether a search input was used and at which step.
- Severity when broken: minor
- Source: test script, "The tasks"; confidence high.

### Walking the task and thinking aloud

### ROCKET-14 Start with a first-glance tour before touching anything
- Rule: On the entry screen of a flow, before any click, write down what a newcomer would make of it: whose product this is, what it is for, what can be done here and where they would start. Give this a few minutes at most and do not offer an opinion on whether it looks good.
- Why: Krug's script opens with a home page tour limited to three or four minutes because people who misread the starting page carry the misreading through everything after.
- Applies to: research and process
- Check by eye: The review has a short first-impression note for the entry screen, phrased as what the user understands, not as whether they like it.
- Check by tool: Capture the above-the-fold screenshot and the visible text at load, before any interaction, as the basis for the note.
- Severity when broken: major
- Source: test script, "The home page tour"; chapter 8 (p. 75); confidence high.

### ROCKET-15 Narrate looking, trying and thinking at every step
- Rule: For each step record three things: what the user is looking at, what they are trying to do, and what they think will happen. A walk recorded as a list of clicks fails.
- Why: These are the three things Krug's script asks participants to say aloud; the reasoning, not the click, is what explains a problem.
- Applies to: research and process
- Check by eye: Each step in the log has an intention and an expectation, not only an action.
- Check by tool: Validate that each step record has non-empty "looking at", "trying to" and "expecting" fields.
- Severity when broken: major
- Source: test script, "The instructions"; therapist handout; confidence high.

### ROCKET-16 Record every surprise
- Rule: After each action, compare what happened with what was expected and log any mismatch, however small, at the moment it happens.
- Why: The facilitator's prompt for an "Oh" or "Hmm" is "is that what you expected to happen?"; a broken expectation marks a misleading label, a wrong mental model or missing feedback.
- Applies to: research and process
- Check by eye: The log marks the steps where the outcome differed from the expectation and says how.
- Check by tool: Diff the expected destination or state change, noted before acting, against the actual URL, title, heading and DOM change after acting.
- Severity when broken: major
- Source: therapist handout; confidence high.

### ROCKET-17 Note every stall, wrong turn and backtrack
- Rule: Log each point where the user would hesitate between options, scan without finding, take a wrong path, go back, or reread. Record the screen, what they were looking for and what they saw.
- Why: Observers are told to note above all where the participant was confused or could not get the task done; those points are the findings.
- Applies to: research and process
- Check by eye: Stalls are tied to a specific element or absence, not described as general unease.
- Check by tool: Count back navigations, repeated visits to the same URL, actions that changed nothing (dead clicks), validation errors raised, and steps taken against the shortest path.
- Severity when broken: major
- Source: instructions for observers; chapter 9; confidence high.

### ROCKET-18 Do not rescue the walk with inside knowledge
- Rule: When stuck, do only what a user alone at home could do from what is on screen. Never read the code, the docs, the DOM or a hidden route to get past a step and then report the step as passable.
- Why: Krug's facilitator refuses to answer or hint ("what would you do if I wasn't here?") because the point is to learn how people fare with nobody to help.
- Applies to: research and process
- Check by eye: Wherever the reviewer used knowledge not on screen, the log says so and counts the step as a failure for a real user.
- Check by tool: In tool mode, separate the "user view" pass (visible text, accessibility tree, screenshot) from the diagnostic pass (source, hidden DOM); diagnosis may explain a failure, never undo it.
- Severity when broken: blocker
- Source: test script; therapist handout; chapter 8; confidence high.

### ROCKET-19 Let "how does this work?" stand as a finding
- Rule: When the walk raises a question the screen does not answer (what does this option do, is this saved, does this cost money), record the question and the user's best guess, then continue on the guess. Do not look the answer up and move on.
- Why: The facilitator's reply to such questions is "what do you think?", because an unanswered question is the product's problem, not the participant's.
- Applies to: research and process
- Check by eye: The report lists the open questions a user would have at each step and whether the UI ever answers them.
- Check by tool: none
- Severity when broken: major
- Source: therapist handout; confidence high.

### ROCKET-20 Know when to end a task
- Rule: Stop a task when the user would have given up, when it has run far past a reasonable time, or when further struggle teaches nothing new. Record it as a failure at that step and go on to the next task, noting what later steps were not reached.
- Why: Krug tells facilitators to let a task run only while it is producing value and to move on when the participant is miserable or stuck.
- Applies to: research and process
- Check by eye: Failed tasks name the step where they stopped and why; nothing is forced through to completion.
- Check by tool: Set a step or time budget per task and record when it is exceeded.
- Severity when broken: minor
- Source: test script, "The tasks"; chapter 8 (p. 77); confidence high.

### ROCKET-21 Hold the "why" until the task is over
- Rule: Finish the walk as the user first; only then go back to diagnose causes (inspect markup, measure contrast, read copy closely). Do not interleave diagnosis with the walk.
- Why: Krug saves probing for after the tasks because asking why mid-task breaks the flow and hands the participant clues.
- Applies to: research and process
- Check by eye: The report keeps what happened apart from why it probably happened.
- Check by tool: Run two passes: an interaction pass that logs behaviour, then an inspection pass over the flagged steps only.
- Severity when broken: minor
- Source: test script, "Probing"; chapter 8 (p. 78); confidence high.

### ROCKET-22 Report behaviour, not taste
- Rule: Findings describe what a user could not find, misread or failed to do. Opinions about attractiveness, and statements beginning "users would like", are left out unless tied to an observed stall.
- Why: Krug asks participants what they make of a page, not what they think of it; opinions are cheap, unreliable and start arguments, while observed behaviour settles them.
- Applies to: research and process
- Check by eye: Each finding can be restated as "at step X, the user tried Y and Z happened".
- Check by tool: none
- Severity when broken: major
- Source: chapters 4 and 8 (pp. 75, 79); confidence high.

### ROCKET-23 Do not defend or explain the design
- Rule: The review never excuses a stall with "the user should have noticed", "it is explained in the docs" or "they will learn it". If a reasonable newcomer went wrong, it is a finding.
- Why: The script tells participants the site is being tested, not them, and that they cannot do anything wrong; blame belongs to the design.
- Applies to: research and process
- Check by eye: No finding is dismissed by appeal to user error, training or documentation.
- Check by tool: none
- Severity when broken: major
- Source: test script, "The instructions"; confidence high.

### ROCKET-24 Grade on a curve
- Rule: Before reporting a stall, ask whether a real member of the audience would hit it. Discount problems that depend on knowledge the real audience certainly has, and say so; keep problems that would trip most people.
- Why: This is the second half of "recruit loosely and grade on a curve": a loose recruit finds the general problems, and judgment filters the ones that are artefacts of the participant.
- Applies to: research and process
- Check by eye: Discounted problems are listed with the reason, not silently dropped.
- Check by tool: none
- Severity when broken: minor
- Source: chapter 5; confidence medium.

### ROCKET-25 Walk it more than once, from different starting points
- Rule: Where time allows, repeat the key task from a second and third viewpoint (a different entry point, device width, or kind of user) and note which problems recur.
- Why: Krug uses three participants because each session teaches something different and a problem that recurs is clearly serious.
- Applies to: research and process
- Check by eye: Findings say how many of the walks hit them.
- Check by tool: Re-run the task at another viewport and from another entry URL; compare where the trails diverge.
- Severity when broken: minor
- Source: chapters 3 and 5; instructions for observers; confidence medium (the mapping of participants to viewpoints is my adaptation).

### Triage: deciding what to report

### ROCKET-26 Write the top three per task before anything else
- Rule: At the end of each task walk, and before moving on, write the three most serious problems seen in that walk. The final list is built from these, not from a full log.
- Why: Krug's observer sheet asks for exactly three per session, forcing judgment about seriousness while the memory is fresh.
- Applies to: research and process
- Check by eye: Each task section ends with at most three ranked problems.
- Check by tool: Assert a maximum of three "top problems" per task record.
- Severity when broken: major
- Source: instructions for observers and the "top three usability problems" sheet; confidence high.

### ROCKET-27 Cap the report at the ten worst and rank them
- Rule: The review's main list holds no more than about ten problems for the whole round, in order of seriousness, worst first. It never presents an unranked inventory.
- Why: In Krug's debriefing the team collects the top-three lists, picks the ten most serious and orders them, because a long list guarantees the serious ones compete with trivia.
- Applies to: research and process
- Check by eye: The list is numbered, short, and the first item is plainly the worst.
- Check by tool: Count main findings; flag more than ten, or any without a rank.
- Severity when broken: major
- Source: chapter 10 (p. 106); confidence high for ten and ranking, medium for the exact procedure.

### ROCKET-28 Rank by how many people hit it and how badly it hurts
- Rule: Judge seriousness by two things: would most users run into it, and does it stop or badly derail them, or only slow them briefly. Ease of fixing does not raise a problem's rank.
- Why: The worst problems are the ones that block many people; ranking by convenience is how the serious ones end up unfixed.
- Applies to: research and process
- Check by eye: Each ranked problem states who hits it and what it costs them (fails, wrong result, long detour, brief pause).
- Check by tool: Use walk metrics as inputs: task failed, wrong end state, detour length, number of walks that hit it.
- Severity when broken: major
- Source: chapter 10; confidence medium.

### ROCKET-29 Work down the list only as far as will be fixed
- Rule: Commit to fixes from the top of the ranked list downward and stop where the time available before the next round runs out. Everything below the line is explicitly deferred, not half-addressed.
- Why: The aim is as many serious problems fixed as possible, not as many found as possible; unfixed findings are waste.
- Applies to: research and process
- Check by eye: The report draws a line: fix now, and deferred.
- Check by tool: none
- Severity when broken: minor
- Source: chapter 10; confidence medium.

### ROCKET-30 Keep the easy wins on a separate list
- Rule: Problems that are trivial to fix (a typo, a mislabeled button, a broken link) go on a separate short "quick fixes" list. They may be done at once but never take a place among the ten worst.
- Why: Krug keeps low-hanging fruit apart so that cheap fixes get done without displacing the serious problems in the ranking.
- Applies to: research and process
- Check by eye: Two lists exist; nothing in the top ten is there only because it is easy.
- Check by tool: none
- Severity when broken: minor
- Source: chapter 10; confidence medium.

### ROCKET-31 Do not report what users recover from on their own
- Rule: Leave out the moment where a user goes slightly wrong, notices within seconds and gets back on course without help or distress. Report it only if recovery took real effort or several walks hit it.
- Why: Krug calls these kayak problems: the boat rolls and rights itself, and no fix is needed.
- Applies to: research and process
- Check by eye: No finding describes a one-step slip that was noticed and undone at once.
- Check by tool: A single back navigation followed by immediate progress, with no error and no repeat, is below the reporting threshold.
- Severity when broken: minor
- Source: chapter 10; confidence medium (from memory, not confirmed in a fetched source).

### ROCKET-32 Treat feature requests as symptoms
- Rule: Never report "add feature X" as a finding. When the walk prompts the thought that a feature is missing, record the problem behind it (what the user could not do or find) and look first for a fix that adds nothing.
- Why: Users are not designers; they often do not know what they need, and the feature they ask for is usually a guess at a fix for a problem they could not describe.
- Applies to: research and process
- Check by eye: No recommendation is a new feature unless the task is impossible without it.
- Check by tool: none
- Severity when broken: minor
- Source: chapter 8 (p. 79); chapter 10; confidence medium.

### ROCKET-33 Leave out what a walk cannot show
- Rule: Do not pad the report with problems on paths the tasks never reached, with speculative edge cases, with style preferences or with guideline breaches nobody stumbled on. If one seems important, propose it as a task for the next round.
- Why: Krug's test is deliberately a qualitative look at a few tasks; its authority comes from observed trouble, and unobserved worries dilute it.
- Applies to: research and process
- Check by eye: Every main finding has a step in the walk as evidence; anything else sits in a clearly marked "not observed, worth a task" note or is absent.
- Check by tool: Assert every main finding links to a logged step.
- Severity when broken: minor
- Source: chapters 1 and 10; opening remarks; confidence medium.

### ROCKET-34 Do not claim numbers the method cannot support
- Rule: A review of a few walks reports what went wrong and why; it does not state completion rates, percentages of users or statistical claims, and it says so if asked for them.
- Why: Krug separates this small-sample, qualitative testing from quantitative testing, which needs large samples and strict protocol to prove anything.
- Applies to: research and process
- Check by eye: No "x% of users will" in the report.
- Check by tool: Flag percentage and "most users" claims not backed by analytics the reviewer was given.
- Severity when broken: minor
- Source: chapter 1; opening remarks; confidence high.

### Fixing: the least you can do

### ROCKET-35 Propose the smallest change that removes the problem
- Rule: Each recommendation is the least change that would stop most users hitting the observed problem (a word, a label, a size, an order, a default). State it concretely enough to do this week.
- Why: Krug's maxim is to always do the least you can when fixing: small fixes ship, are cheap to undo and rarely break other things, while perfect fixes wait for a redesign that may never come.
- Applies to: research and process
- Check by eye: Each fix names one element and one change; none requires a new page, new component or new flow unless nothing smaller works.
- Check by tool: none
- Severity when broken: major
- Source: chapter 11 (p. 111); confidence high.

### ROCKET-36 Tweak before you redesign
- Rule: Recommend a tweak to what exists. Recommend a redesign only after saying which tweaks were considered and why they cannot work. If a tweak has already been tried and failed, the next step is a stronger version of it, then a different tweak.
- Why: Redesigns take long, need many people to agree, and tend to break things that were working, introducing fresh problems.
- Applies to: research and process
- Check by eye: The words "redesign", "rethink" or "rebuild" appear only with a stated reason that tweaks fall short.
- Check by tool: Flag recommendations containing redesign language without an accompanying tweak.
- Severity when broken: major
- Source: chapter 11 (p. 115); confidence high.

### ROCKET-37 Try taking something away first
- Rule: Before recommending an addition (a tooltip, a help line, a banner, an onboarding step), ask whether removing or quieting something nearby would fix the problem, and recommend the removal when it would.
- Why: Many problems are caused by noise competing with what the user needs; each addition adds more of it, while removal makes what remains easier to see.
- Applies to: research and process
- Check by eye: For each "add" recommendation, the review notes what removal was considered.
- Check by tool: Count the links, buttons and text blocks competing in the same region as the missed element, as evidence for removal.
- Severity when broken: minor
- Source: chapter 11 (p. 117); confidence high.

### ROCKET-38 Fix for now; note the better fix for later
- Rule: When the right long-term fix is large, give the quick partial fix as the recommendation and mention the larger one in a line as a later option. Do not withhold the quick fix because it is imperfect.
- Why: A fix that helps most people now beats an ideal one that ships in a year; Krug says the perfect solution can come later.
- Applies to: research and process
- Check by eye: Large fixes always come paired with an immediate smaller one.
- Check by tool: none
- Severity when broken: minor
- Source: chapter 11 (p. 111); confidence high.

### ROCKET-39 One fix per problem, tied to the evidence
- Rule: Each finding has the step where it happened, what the user did and expected, the probable cause, and one recommended fix. Do not offer a menu of alternatives or a fix with no observed problem behind it.
- Why: The debriefing's output is a short list of problems with the fix chosen for each; undecided options stall the work.
- Applies to: research and process
- Check by eye: Finding, evidence, cause and a single fix are present for each of the top problems.
- Check by tool: Validate the finding schema (step, observed, expected, cause, fix).
- Severity when broken: minor
- Source: chapter 10; confidence medium.

### ROCKET-40 Re-walk after the fix
- Rule: After fixes land, walk the same scenarios again from a clean state, without relying on memory of the earlier walk, and check both that the problem is gone and that nothing nearby broke. Each round also opens with what happened to the previous round's list.
- Why: Krug's cycle is monthly because a tweak may not work or may cause a new problem, and unfixed problems silently pile up; participants are never reused because they already know the product.
- Applies to: research and process
- Check by eye: A follow-up review lists each earlier top problem as fixed, still there or changed.
- Check by tool: Replay the stored scenarios in a fresh context and compare the step count, errors and end state with the earlier run.
- Severity when broken: major
- Source: chapters 3, 5 and 13; confidence medium.

### ROCKET-41 Show the evidence, do not argue from authority
- Rule: Support a finding with what was seen (the screenshot at the stall, the trail, the mismatch between expectation and result), not with "best practice says". Keep the write-up to a short message a busy person will read.
- Why: Krug finds watching a real stumble far more convincing than reports or return-on-investment arguments, which is why he makes testing a spectator sport and replaces the big report with a brief summary.
- Applies to: research and process
- Check by eye: Each top problem carries a screenshot or a step trail; the summary fits on a page.
- Check by tool: Attach the screenshot and URL of the stall step to each finding automatically.
- Severity when broken: minor
- Source: chapters 9, 10 and 13 (p. 132); confidence medium.

### The usual suspects: problems the walks keep finding

### ROCKET-42 The entry screen says what this is and where to start
- Rule: Within the first screen, without scrolling far or clicking, a newcomer can tell what the product or page is, what they can do here, and where to begin. This applies to a home page, a dashboard landing, an empty state and the first screen of a wizard.
- Why: Krug's first usual suspect is getting off on the wrong foot: people who start lost stay lost, and they read everything after through a wrong idea of what the thing is.
- Applies to: onboarding
- Check by eye: Cover the logo; can you still say what this is and what the first action is? Look for a plain statement of purpose and one obvious starting point.
- Check by tool: Check for a visible h1 and a short descriptive line above the fold; count primary-styled actions above the fold (more than one or two competing starts is a warning); record the first-view text for the reviewer to judge.
- Severity when broken: blocker
- Source: chapter 12 (p. 123); the home page tour in the script; confidence medium.

### ROCKET-43 Do not let additions bury the starting point
- Rule: The entry screen is not a place where every stakeholder's promotion, announcement, feature callout and shortcut accumulates. Anything that does not help a newcomer understand the product or begin is removed or demoted.
- Why: Krug traces the wrong-foot problem to many people each adding one more thing until the page no longer explains itself.
- Applies to: layout
- Check by eye: Count the distinct things asking for attention on first view (banners, badges, cards, promos, modals). Ask of each: does it help a first-time user start?
- Check by tool: Count banners, dialogs, toasts and promotional blocks present at load; count distinct calls to action above the fold.
- Severity when broken: major
- Source: chapter 12 (p. 123); chapter 11 on taking away; confidence medium.

### ROCKET-44 What the user needs is impossible to miss
- Rule: The control or information needed for the task's next step is visually prominent at the moment it is needed: large enough, with enough contrast, in the expected place, and not styled like an ad, a decoration or a disabled item.
- Why: Krug's second usual suspect is that the thing was there and people did not see it; designers favour subtle cues that work in print and fail on a screen where people scan.
- Applies to: visual hierarchy
- Check by eye: Squint at the screenshot: does the next step still stand out? Was it below the fold, in a corner, low contrast, or lost among similar items?
- Check by tool: Measure the target's size, contrast ratio against its background, position relative to the fold, and whether its style matches the primary action style used elsewhere; compare its visual weight with neighbours.
- Severity when broken: major
- Source: chapter 12 (p. 124); confidence medium.

### ROCKET-45 When something is missed, make it more obvious, not more explained
- Rule: The fix for an overlooked element is to increase its prominence or remove its competitors. Adding instructions, a tooltip or a coach mark pointing at it is not an acceptable first fix.
- Why: This applies "do the least" and "take something away" to the visibility problem; people who missed the control will miss the note about it too.
- Applies to: visual hierarchy
- Check by eye: Look for helper text or arrows whose only job is to point at a control that should be self-evident.
- Check by tool: Flag tooltips, popovers or onboarding hints anchored to primary actions.
- Severity when broken: minor
- Source: chapters 11 and 12; confidence medium.

### ROCKET-46 The words on screen are the words users are looking for
- Rule: Labels for navigation, actions and sections use the user's everyday term for the thing, not an internal, branded or technical name. If the walk shows a user scanning for a word that is not there while the feature exists under another name, it fails.
- Why: A recurring finding in Krug's tests is people hunting for their own word and not recognising the product's; it is also why scenarios avoid screen words, so the mismatch can show.
- Applies to: copy
- Check by eye: For each task, write the word a newcomer would look for, then check whether that word or an obvious synonym is visible on the path.
- Check by tool: Compare the scenario's everyday terms with visible labels on the path; report tasks where no label shares a stem or common synonym with the goal.
- Severity when broken: major
- Source: chapter 6 (p. 55) by implication; *Don't Make Me Think* chapter on testing lists it among typical problems; confidence medium for attributing it to this book.

### ROCKET-47 The user can tell whether it worked
- Rule: After each consequential action in the flow (save, publish, send, delete, pay), the screen makes plain that it happened and what state things are in now.
- Why: The facilitator's most used probe is "is that what you expected to happen?"; silence after an action is the commonest way that answer becomes no, and it leads to users who believe they finished and did not, or repeat the action.
- Applies to: feedback and state
- Check by eye: After the action, is there a visible confirmation or a visibly changed state near where the user is looking?
- Check by tool: Diff the DOM, URL and live regions before and after the action; flag actions with no visible change within about a second, or a change only outside the viewport.
- Severity when broken: major
- Source: derived from the therapist handout and the method; not a named item in chapter 12; confidence low as an attribution, high as a thing the walk detects.

## Review questions

1. Which tasks did this review walk, and why those (critical to success, or a known worry)?
2. Is each task written as a scenario with a goal, a reason and the data needed, without any of the words on the screen and without the route?
3. What state did the walk start from: which account, which data, which viewport, which entry point?
4. Looking at the first screen and touching nothing, what would a newcomer say this is, what can be done here, and where would they start?
5. At each step, what was the user looking at, trying to do and expecting to happen?
6. Where did what happened differ from what was expected?
7. Where did the user hesitate, take a wrong turn, go back or reread, and what were they looking for at that moment?
8. What questions would the user have asked a helper, and does the screen ever answer them?
9. Did the reviewer get past any step using knowledge a user alone would not have?
10. Did the task end in success, struggle, a wrong result believed right, or failure, and at which step?
11. What are the three most serious problems from this task walk?
12. Across the round, what are the ten worst at most, in order, and who hits each and at what cost?
13. Which of the logged problems did the user recover from unaided within seconds, and can therefore be dropped?
14. Which items are easy wins that belong on the separate quick-fix list?
15. For each top problem, what is the least change that would make it go away for most people?
16. Could removing or quieting something fix it, before adding anything?
17. Is any recommendation a redesign or a new feature, and if so, which tweaks were ruled out first?
18. Was what the user needed on screen but not noticed, and why (size, contrast, position, styling, competition)?
19. What happened to the problems from the last round: fixed, still present, or replaced by a new one?
20. What will be walked again after the fixes land?

## Anti-patterns

- **The big honkin' report**: a long, complete, unranked inventory of everything found, which nobody reads and which buries the serious problems.
- **The word hunt**: a task written with the screen's own labels, so the walk only tests matching text.
- **The guided tour**: a scenario that gives the route, or a reviewer who uses inside knowledge to get past a stall.
- **The opinion poll**: asking or stating whether people like the design in place of watching whether they can use it.
- **Blaming the user**: dismissing a stall with "they should have seen it" or "it is in the docs".
- **Explaining the design**: defending why something is the way it is in place of recording that it did not work.
- **Kayak hunting**: reporting momentary slips the user corrected unaided.
- **Low-hanging fruit first**: letting easy fixes fill the list while the hard, serious problems stay.
- **Fixing by redesign**: answering a specific observed problem with a proposal to rework the whole page or flow.
- **Fixing by adding**: one more hint, banner, tooltip or feature laid over a problem caused by clutter.
- **Waiting for the perfect fix**: holding a small, good-enough change until a full solution is possible.
- **Feature-request stenography**: passing on "users want X" as a finding without the problem behind it.
- **Testing too late**: reviewing only when nothing can be changed any more.
- **Waiting until it is finished**: refusing to look at rough work.
- **The expert participant**: walking the flow with product knowledge and concluding it is easy.
- **Getting off on the wrong foot**: an entry screen that does not say what this is or where to start.
- **Hidden in plain sight**: the needed control is present but too subtle, too low or too ad-like to be noticed.
- **Statistics from three walks**: quoting percentages from a small qualitative review.
- **Never re-testing**: assuming a fix worked because it shipped.

## Dated or contested

- **An AI walking a flow is not a usability test.** Krug's method depends on real people who do not know the product; he would class a model's walkthrough as closer to an expert review or cognitive walkthrough, which he values but treats as a different and weaker source than watching users. A model also knows web conventions better than most users and reads the whole DOM at once, so it under-reports "did not notice" and "did not know the word" problems. Do this: present findings as predicted problems, apply ROCKET-08 and ROCKET-18 strictly, base the user view on the screenshot and not the DOM, and recommend a real three-person test for the top tasks whenever the stakes are high.
- **Three participants and "enough".** The small-sample position (Krug, Nielsen's five users) is disputed: later research (Spool and Schroeder, Faulkner, Sauro) shows three to five users can miss a large share of problems on complex products, and that different evaluators find different problems. Krug's reply is that the aim is not coverage but a steady supply of serious problems to fix. Do this: keep the small round, never claim completeness, and repeat rounds.
- **Not for safety-critical or quantitative questions.** Krug says outright that the method is for making things easier, not foolproof, and is wrong for systems where confusion can injure, and for comparing designs or measuring rates. Do this: for payments, destructive actions, medical or legal flows, add systematic checks (heuristics, accessibility audit, error-path enumeration) alongside the walk.
- **"Do not report what you did not observe" conflicts with audit duties.** A task walk will not surface accessibility failures, rare error states or security-relevant UX unless a task reaches them, and an AI reviewer with tools can check these cheaply. Do this: keep Krug's discipline for the ranked usability list, and report standards breaches (WCAG, broken states) in a separate section so they neither pad nor vanish.
- **"Tweak, do not redesign" has limits.** Others (and Krug himself, implicitly, in allowing redesign after tweaks fail) note that a pile of tweaks can entrench a flawed structure; a wrong concept model or information architecture is not fixed by label changes. Do this: propose the tweak, and when three or more top problems share one structural cause, say so once and name the structural fix as the later option.
- **Lab logistics are of their time.** The 2010 checklists assume a test room, an observation room, speakerphones, a USB microphone, screen recordings on CD and paper scenarios. Krug's own downloads page now says most tests are run remotely and the scripts were updated for that. Do this: ignore the logistics; keep the parts that carry over (clean state, neutral start page, pilot run, sample data, recording the session).
- **"Do not use Search".** The instruction suits content sites of 2010; many products today are search-first (command palettes, large catalogues), and banning search there is unrealistic. Do this: walk navigation first where navigation is a real path, and test search as its own task where it is the main one.
- **The home page tour assumes people arrive at the home page.** Many users land deep, from a search result, an email link or an invitation. Do this: run the first-glance tour on whatever screen the scenario's user would really land on, including empty states and first-run dashboards.
- **Desktop framing.** The book's examples are desktop web sites; Krug later published a separate mobile script. Do this: walk at a phone width too wherever the product is used on phones.
- **Chapter 14's remote-testing tools** (the specific services of 2009) are obsolete; the advice that moderated tests should come before unmoderated ones still holds. Not relevant to an AI review beyond that.
- **Attribution caveat.** Chapter 12's content is given here from memory and one reader's notes as two problems (unclear start, unnoticed elements). ROCKET-46 and ROCKET-47 are common test findings consistent with Krug's work but are not confirmed as named items of that chapter.
