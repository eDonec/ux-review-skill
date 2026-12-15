# HALL: Just Enough Research

## Resource

"Just Enough Research", Erika Hall, second edition (A Book Apart, 21 October 2019; first edition 2013; foreword by Kio Stark; about 186 pages). Ten chapters: Enough Is Enough, The Basics, The Process, Organizational Research, User and Customer Research, Competitive Research, Evaluative Research, Analysis and Models, Surveys (new in the second edition), Analytics.

Thesis: research is systematic inquiry, done to reduce the risk of being confidently wrong about the things a decision rests on. It starts from a clear question tied to a goal, uses the cheapest method that can answer that question, and ends when the team has enough confidence to decide; it is not a report, not a survey, and never a matter of asking people what they like. Data does not decide anything by itself: the people who analyse it together and act on it do.

This is a process resource. Most rules below govern how a UX review is framed, run and reported. A smaller group (HALL-29 to HALL-40) are rules a reviewer can apply directly to a screen or flow.

## Sources read

Fetched in this session:

- https://abookapart.com/products/just-enough-research (publisher page: edition facts, what the second edition added, topic list)
- https://alistapart.com/article/interviewing-humans/ (published excerpt of chapter 5: interview guide, three-part structure, checklist, analysis)
- https://www.uxmatters.com/mt/archives/2019/02/sample-chapter-just-enough-research.php (published excerpt of chapter 8: affinity diagrams, personas, scenarios, mental models, task analysis)
- https://articles.centercentre.com/?p=407 (Hall's essay "On Surveys", the argument that became chapter 9)
- https://userinterviews.com/blog/erika-hall-on-why-surveys-almost-always-suck (interview with Hall on surveys)
- https://uxpodcast.com/just-enough-research-erika-hall/ (episode 229 transcript: research questions against interview questions, confidence, saturation, bias)
- Search result listings for the chapter list (O'Reilly and Skillsoft tables of contents; snippets only).

Could not fetch (HTTP 403 or timeout): the O'Reilly chapter pages, three Medium summaries, the Oregon State and LITA blog notes, the Goodreads quotes page.

From prior knowledge of the book, not re-verified against the text in this session: chapters 1 to 4, 6, 7, 9 and 10 in their detail. This covers the four research purposes, the six named biases, the six process steps, the stakeholder interview outputs, SWOT and the competitive audit, the heuristic analysis section, the usability test plan, the severity and frequency tiers with their percentages, the survey sampling terms and the split testing steps. Confidence is marked per rule; the exact percentage thresholds in HALL-21 and the wording of the survey chapter's question-writing list are the least certain.

One thing is mine and not Hall's: the four-way tag in HALL-08 (observed, inferred, assumed, opinion). Hall insists on separating observation from interpretation and on banning "like"; the tag names are an adaptation for a review report.

## Core ideas

- A review answers a question. Without a stated question and the decision it informs, there is no way to know which findings matter or when to stop.
- Enough research is the amount that removes the riskiest unknowns. Rank assumptions by what it costs if they are wrong, and spend effort there first.
- The research question (what we need to learn) is never the question put to people. People cannot report their future behaviour, their reasons or their preferences reliably; watch what they do.
- "Like" is not a finding. Preference, the reviewer's included, is a reported mental state with no dependable link to behaviour.
- An expert review (heuristic analysis) is the cheapest evaluative method and the weakest evidence. It predicts likely problems; only observing representative users shows which ones are real.
- An observation and an interpretation are different objects. Keep them apart in notes, in analysis and in the report, and keep every claim traceable to its source.
- Everyone is biased, the reviewer first. Bias is managed by naming it, by sampling on purpose and by analysing with other people, not by claiming objectivity.
- Numbers feel objective and fail silently. A bad survey or an underpowered split test returns clean-looking answers; a count says what and how much, never why.
- A product lives inside an organisation and a market. Business goals, constraints, stakeholders and the alternatives users already have are part of the evidence.
- Research is finished when a decision changes. A finding nobody can act on, or nobody was told about in time, did not happen.

## Rules

### Framing the review

### HALL-01 State the question before looking
- Rule: A review opens with one written question it is meant to answer and the decision that answer will inform. A review that begins with "general feedback" or with a method ("run a heuristic pass") fails.
- Why: Hall's first process step is defining the problem; the commonest research failure is starting from what to ask or which tool to use instead of what must be learned.
- Applies to: research and process
- Check by eye: The first lines of the report name a question and a decision or owner.
- Check by tool: Lint the report for a non-empty "Question" and "Decision informed" field before any finding is accepted.
- Severity when broken: blocker
- Source: Ch. 3 The Process, step 1 (define the problem); UX Podcast 229. Confidence high.

### HALL-02 Phrase the question with an outcome verb
- Rule: The review question uses a verb with a finish line (describe, evaluate, identify, compare) and names the object and the user, for example "identify what stops a first-time owner from publishing a page". Questions built on "understand", "explore" or "look at" fail.
- Why: An open-ended verb gives no test for being done, so the review sprawls or stops arbitrarily.
- Applies to: research and process
- Check by eye: Can a reader say what a complete answer would contain?
- Check by tool: Flag the question when its main verb is in a deny list (understand, explore, look at, review, improve) or when it has no named user or task.
- Severity when broken: major
- Source: Ch. 3 The Process, problem statement. Confidence medium (verb list from memory).

### HALL-03 Name the goal and how success is measured
- Rule: The review records the business goal of the screen or flow and what counts as success for it (the conversion, the completed task, the avoided support ticket). When the goal is unknown the reviewer asks for it, or states a guess and tags it as assumed.
- Why: Hall treats organisational goals as the constraint that makes a design problem solvable; a design can only be judged against what it is for.
- Applies to: research and process
- Check by eye: Each flow under review has a one-line goal and a success measure.
- Check by tool: Report lint: "Goal" and "Success measure" present per flow; in the product, check whether an analytics event or a distinct success URL exists for that goal.
- Severity when broken: major
- Source: Ch. 4 Organizational Research (goals, success metrics); Ch. 10 Analytics. Confidence high.

### HALL-04 Write the assumptions down and rank them by risk
- Rule: Before findings, the review lists what it assumes about the users, their context, their devices and their goals, and orders the list by the cost of being wrong. Findings that depend on an assumption cite it.
- Why: The amount of research needed is set by the highest-risk unverified assumptions; unstated assumptions are where confident errors hide.
- Applies to: research and process
- Check by eye: An "Assumptions" list exists and its top items would change the verdict if false.
- Check by tool: Report lint: assumptions section non-empty; each finding tagged "assumed" references an assumption id.
- Severity when broken: major
- Source: Ch. 2 The Basics (how much research is enough, avoiding unnecessary research). Confidence high.

### HALL-05 Choose the kind of question being answered
- Rule: The review states which of four purposes it serves: generative (what problem is worth solving), descriptive (what is happening and how), evaluative (does this design work for the task) or causal (why did this number move). A screen review is evaluative and must not present generative or causal conclusions.
- Why: Each purpose needs different evidence; an expert walkthrough cannot establish demand or causation.
- Applies to: research and process
- Check by eye: Look for conclusions such as "users want X" or "this caused the drop" in a review that only inspected screens.
- Check by tool: Text scan of findings for causal and demand claims ("because users want", "this is why conversion") without a cited data source.
- Severity when broken: major
- Source: Ch. 2 The Basics (generative, descriptive, evaluative, causal research). Confidence high.

### HALL-06 Scope to tasks, with a stopping rule
- Rule: The review names the tasks and user types it covers, what it leaves out, and when it stops: when the question is answered at the confidence the decision needs, or when new passes stop producing new problems.
- Why: "Just enough" means stopping at the point of sufficient confidence; the size of the investment at stake sets the bar, and qualitative work ends at saturation.
- Applies to: research and process
- Check by eye: A scope line listing tasks in and out; no findings about screens outside it.
- Check by tool: Compare the URLs and states visited by the automation against the declared scope; report coverage and gaps.
- Severity when broken: minor
- Source: Ch. 2 The Basics ("that satisfying click"); UX Podcast 229 (saturation, confidence scaled to investment). Confidence high.

### HALL-07 Use the cheapest method that can answer the question, and say when it cannot
- Rule: Run the inexpensive checks first (expert review, automated inspection, a look at existing analytics and support data) and reserve the request for user testing for questions those cannot settle. The report says explicitly which open questions need observation of real users.
- Why: Hall's ordering is cheap tests first, expensive tests later; testing with people should not be spent on problems a quick review would catch.
- Applies to: research and process
- Check by eye: A "Needs testing with users" list, separate from findings.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 7 Evaluative Research (cheap tests first). Confidence high.

### Evidence, opinion and how a finding is marked

### HALL-08 Tag every finding with its evidence class
- Rule: Each finding carries exactly one tag. Observed: measured or directly seen in the artefact, or seen in real user data, with a pointer. Inferred: a prediction from a named principle applied to something observed. Assumed: holds only if a listed assumption is true. Opinion: the reviewer's preference. A finding with no tag, or an opinion written as fact, fails.
- Why: Hall separates observation from interpretation and rules out preference as evidence; a reader must be able to weigh a measured contrast ratio differently from a taste judgment.
- Applies to: research and process
- Check by eye: Every finding shows a tag; opinions are few and marked.
- Check by tool: Report lint: tag field in the allowed set on every finding; "observed" requires an evidence pointer (selector, URL, screenshot region, measurement, data source).
- Severity when broken: blocker
- Source: Ch. 8 Analysis and Models (observations as quotes or objective descriptions); Ch. 1 (research is not asking what people like). Tag names are this file's adaptation. Confidence high for the principle.

### HALL-09 Split each finding into what was seen, what it means and what to do
- Rule: A finding has three separate parts: the observation (what is on the screen or what happened, stated so anyone can verify it), the interpretation (the predicted effect on a user doing a task) and the recommendation. Findings that give only a fix, or only a judgment, fail.
- Why: Hall's analysis moves from observation to pattern to insight to mandate; collapsing the steps hides which part is fact.
- Applies to: research and process
- Check by eye: Could a second reviewer confirm the observation without agreeing with the interpretation?
- Check by tool: Report lint: observation, impact and recommendation fields all non-empty.
- Severity when broken: major
- Source: Ch. 8 Analysis and Models (affinity diagram: observations, insights, mandates). Confidence high.

### HALL-10 Ban "like" and its relatives from findings
- Rule: No finding rests on "I like", "feels", "looks dated", "users will love", "clean", "intuitive" or "confusing" without the observable thing that produces the effect and the task it affects.
- Why: Liking is a self-reported state that does not predict behaviour; Hall asks teams to drop "like" and "hate" from their vocabulary when evaluating design.
- Applies to: research and process
- Check by eye: Read each finding for an adjective standing where an observation should be.
- Check by tool: Text scan of the report for a deny list (like, love, hate, feels, nice, clean, modern, dated, intuitive, confusing) and require an evidence pointer in the same finding.
- Severity when broken: major
- Source: Ch. 1 Enough Is Enough (what research is not); "On Surveys". Confidence high.

### HALL-11 Make every observation traceable
- Rule: Each observed finding names its source precisely enough to be re-checked: page and state, element, the measured value, the viewport, or for user data the participant or dataset. Quotes of interface copy are verbatim.
- Why: Hall has every sticky note coded to its source and takes verbatim notes, so that patterns can be audited and not just believed.
- Applies to: research and process
- Check by eye: Pick three findings at random and try to locate the element.
- Check by tool: Resolve each cited selector or URL against the page; fail the finding if it does not resolve or the quoted text is not found in the DOM.
- Severity when broken: major
- Source: Ch. 8 (coding observations to source); Ch. 2 best practices (take dictation). Confidence high.

### HALL-12 Never present a heuristic prediction as user behaviour
- Rule: A review that did not observe users writes "a first-time user is likely to", not "users cannot" or "users get lost". Frequency words (most, many, often) are reserved for counted data.
- Why: Heuristic analysis is done by people who are not the users; its output is a hypothesis about usability, not a measurement of it.
- Applies to: research and process
- Check by eye: Look for present-tense claims about users in a report with no test sessions or analytics.
- Check by tool: Text scan for "users (can't|cannot|don't|always|never|get)" and quantifiers in findings not tagged observed with a user-data source.
- Severity when broken: major
- Source: Ch. 7 Evaluative Research (heuristic analysis and its limits). Confidence high.

### HALL-13 State confidence, and what would change it
- Rule: Each major or blocker finding states a confidence level and the cheapest check that would confirm or refute it (a five-minute hallway test, a funnel report, a support-ticket search).
- Why: Research ends at a chosen level of confidence, never at certainty; saying what would move the confidence makes the next step obvious.
- Applies to: research and process
- Check by eye: High-severity findings carry "confidence" and "to confirm".
- Check by tool: Report lint on those two fields for severities above minor.
- Severity when broken: minor
- Source: Ch. 2 The Basics; UX Podcast 229. Confidence high.

### Heuristic analysis and its limits

### HALL-14 Name the yardstick
- Rule: An expert review declares the set of principles it scores against (for example Nielsen's ten heuristics, which Hall uses) and each inferred finding cites the principle it applies. "Best practice" with no named principle fails.
- Why: A heuristic analysis is a comparison against stated principles; without them it is an unstructured opinion.
- Applies to: research and process
- Check by eye: Each inferred finding ends with a principle name or rule id.
- Check by tool: Report lint: inferred findings carry a rule id from the skill's rule set.
- Severity when broken: major
- Source: Ch. 7 Evaluative Research (heuristic analysis, Nielsen's ten). Confidence high.

### HALL-15 Print the limits of the method in the report
- Rule: The report says, in one line near the top, that it is an expert review, that it finds obvious and likely problems cheaply, and that it does not replace testing with representative users or tell whether the product meets a real need.
- Why: Hall positions heuristic analysis as a quick first pass that clears obvious issues so that usability testing can find the non-obvious ones.
- Applies to: research and process
- Check by eye: A "Method and limits" line exists.
- Check by tool: Report lint for the section.
- Severity when broken: minor
- Source: Ch. 7 Evaluative Research. Confidence high.

### HALL-16 Review by task, as a named user, not by page
- Rule: The reviewer walks each in-scope task from its real starting point to completion as a specific user type with a specific goal, and records where the path breaks. A page-by-page inventory of flaws with no task context fails.
- Why: Usability is defined relative to specified users, goals and context; scenarios, not screens, are the unit of evaluation.
- Applies to: flows
- Check by eye: Findings are grouped under tasks; each task has a start state, a goal and an outcome.
- Check by tool: Script the task with browser automation and record steps, errors and dead ends; attach the trace to the findings.
- Severity when broken: major
- Source: Ch. 7 (usability definition, test tasks); Ch. 8 (scenarios). Confidence high.

### HALL-17 Use more than one pass, and reconcile
- Rule: Where the review matters, run at least two independent passes (two reviewers, or by-eye and by-tool, or two user types) and merge them, noting disagreements. A single pass is labelled as such.
- Why: Individual evaluators each catch a different subset of problems and bring their own bias; Hall recommends several evaluators and collaborative analysis.
- Applies to: research and process
- Check by eye: The report says how many passes produced it.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 7 Evaluative Research; Ch. 8 (collaborative analysis). Confidence medium.

### HALL-18 Judge the five parts of usability separately
- Rule: For each task, the review considers learnability (first use), efficiency (repeat use), memorability (return after a gap), errors (how many, how severe, how recoverable) and satisfaction, and says which of them a finding damages.
- Why: These are the components of usability Hall takes from Nielsen; a design tuned for first use can fail the daily user, and the reverse.
- Applies to: flows
- Check by eye: Does the review consider the returning and the expert user, or only the first visit?
- Check by tool: Count steps and required inputs per task for efficiency; trigger each validation error and check that recovery keeps the entered data.
- Severity when broken: minor
- Source: Ch. 7 Evaluative Research (Nielsen's usability components). Confidence high.

### Usability testing basics

### HALL-19 Write a test plan before recommending or running a test
- Rule: Any usability test proposed by the review specifies: what is being tested, the tasks worded as goals without interface vocabulary, the success criterion for each task, who the participants must be and how they are recruited, and the intro script.
- Why: Hall's test plan exists so that results are comparable across participants and tied to the question.
- Applies to: research and process
- Check by eye: The proposal lists tasks with a pass condition each.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 7 Evaluative Research (preparing for usability testing). Confidence high.

### HALL-20 Recruit for behaviour, test early, and never lead
- Rule: Participants share the target users' goals and key behaviours, can say what they are thinking, and are not colleagues or people who built the product. The facilitator does not help, explain, defend or ask "would you use this?"; a test of sketches or a prototype comes before a test of finished code.
- Why: Sampling the wrong people and leading the participant are the two fastest ways to produce confident wrong answers; the test evaluates the product, not the person.
- Applies to: research and process
- Check by eye: In session notes, look for facilitator hints and for hypothetical or yes-or-no questions.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 3 (recruiting and screening); Ch. 5 (interviewing); Ch. 7 (facilitating). Confidence high.

### HALL-21 Rate each problem by severity and frequency, then tier it
- Rule: Severity is defined by the task: high prevents completion, moderate causes difficulty but the task completes, low is a minor irritation. Frequency, where sessions exist, is the share of participants affected (roughly: high 30% or more, moderate 11 to 29%, low 10% or fewer). Problems are reported in three tiers: tier 1 high-impact and frequent task blockers, tier 2 the mixed cases, tier 3 low-impact and rare. An expert review with no sessions rates severity only and marks frequency "not measured".
- Why: Ranking by both dimensions stops loud but trivial issues crowding out the ones that stop people finishing.
- Applies to: research and process
- Check by eye: Every finding has a severity justified by task completion, not by how ugly it is.
- Check by tool: Report lint: severity in the allowed set; frequency numeric only when a session count is given.
- Severity when broken: major
- Source: Ch. 7 Evaluative Research (analysing and presenting test data). Confidence medium (percentages from memory).

### HALL-22 Record what happened, not what was said about it
- Rule: Test notes capture, per task: whether it was completed, the time taken, each error, where the participant hesitated, and the exact words they used for things. A participant's stated opinion of the design is logged as a quote, not as a result.
- Why: What people do is the data; what they say they think is filtered by the wish to be helpful and to look competent.
- Applies to: research and process
- Check by eye: Notes read as a log of actions and quotes, not as a summary of impressions.
- Check by tool: For unmoderated or scripted runs, capture completion, time on task, error count and backtracks from the session trace.
- Severity when broken: major
- Source: Ch. 7 (observer notes); Ch. 5 (interviewing). Confidence high.

### Biases to guard against

### HALL-23 Declare the reviewer's own position
- Rule: The report notes anything that tilts the reviewer: familiarity with the product, having built or designed it, expert knowledge the user lacks, the device and settings used. A reviewer who built the screen does not issue the final verdict on it alone.
- Why: Designers overestimate how closely users' reality matches their own; interviewer and design bias are managed by naming them.
- Applies to: research and process
- Check by eye: A "Reviewer context" line; no first-time-use claims from someone who knows the system.
- Check by tool: Record viewport, user agent, locale, zoom, account state and feature flags of the inspected session in the report header.
- Severity when broken: minor
- Source: Ch. 2 The Basics (design bias, interviewer bias); Ch. 8 (designer's model against the user's). Confidence high.

### HALL-24 Do not review only the happy path
- Rule: The states inspected include empty, loading, error, partial, long-content and returning-user states, on at least one small and one large viewport, and the report lists which were covered. Conclusions drawn from the seeded demo state alone fail.
- Why: Choosing what to look at is a sampling decision; a convenient sample misrepresents what users meet.
- Applies to: feedback and state
- Check by eye: A coverage table of states and viewports.
- Check by tool: Drive each state (empty account, forced network failure, invalid input, long strings) and screenshot it; diff coverage against the list.
- Severity when broken: major
- Source: Ch. 2 The Basics (sampling bias, design bias), applied to a review. Confidence medium (application is mine).

### HALL-25 Discount for who asked and who is watching
- Rule: When the evidence comes from people (testers, stakeholders, survey respondents), the report notes whether they knew who made the product, whether they were being watched, and whether a flattering answer was the easy one, and weights the evidence down accordingly.
- Why: Sponsor bias, social desirability bias and the Hawthorne effect all push reported and observed behaviour toward what looks good.
- Applies to: research and process
- Check by eye: Praise from internal users or from moderated sessions is not counted as evidence of usability.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 2 The Basics (sponsor bias, social desirability bias, Hawthorne effect). Confidence high.

### HALL-26 Look for evidence against the first impression
- Rule: For each tier 1 finding the reviewer writes the strongest reason it might be wrong (a constraint, a user type it suits, data that contradicts it) and keeps the finding only if it survives. Findings that merely confirm the brief's hypothesis are flagged.
- Why: Hall asks researchers to be sceptics of their own conclusions; a review handed a hypothesis tends to return it confirmed.
- Applies to: research and process
- Check by eye: High-severity findings include a "could be wrong if" line.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 2 The Basics (be a sceptic, cover your bias). Confidence medium.

### HALL-27 Treat stakeholder statements as data about the organisation, not about users
- Rule: Claims such as "our users are not technical" or "nobody uses that" are recorded with their source and tagged assumed until user evidence supports them; they are still used as real constraints on what can change.
- Why: Stakeholder interviews reveal goals, constraints and politics that decide whether a recommendation can ship; they are not a substitute for observing users.
- Applies to: research and process
- Check by eye: User claims in the brief are attributed and tagged.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 4 Organizational Research. Confidence high.

### HALL-28 No focus-group evidence
- Rule: Opinions gathered from a group reacting together (a focus group, a team demo, a comment thread) are not used as evidence of how an individual will use the interface alone.
- Why: Hall calls focus groups the opposite of ethnography: an artificial setting where group dynamics produce consensus that matches no one's real behaviour.
- Applies to: research and process
- Check by eye: The source of each user claim; "the team felt" is not a finding.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 5 User and Customer Research (focus groups: just say no). Confidence high.

### Users, context and models (applied to the screen)

### HALL-29 The interface uses the user's words
- Rule: Labels, navigation and messages use the vocabulary the target users use for their own tasks, not internal, technical or brand-invented terms. Where no user language has been collected, the reviewer flags each term that only an insider would know and tags the finding inferred.
- Why: Hall has researchers capture users' exact phrases because a mismatch between internal and user vocabulary is one of the most common and cheapest-to-fix barriers.
- Applies to: copy
- Check by eye: Read every label as a newcomer; list terms that need explaining (codenames, acronyms, data-model nouns).
- Check by tool: Extract all visible labels and button text; match against a glossary of internal terms and against the code's entity names; report overlaps.
- Severity when broken: major
- Source: Ch. 5 (note exact phrases and vocabulary); Ch. 8 (observations, vocabulary differing from internal terms). Confidence high.

### HALL-30 Structure follows the user's mental model, not the org chart or the database
- Rule: Navigation groups and page sections correspond to the tasks and goals a user has, in the order they think about them. Groupings that mirror departments, technical modules or database tables fail.
- Why: The closer an interface fits the user's existing model of the domain, the easier it is to learn and navigate; designers overrate how well their own model matches.
- Applies to: navigation
- Check by eye: For each top-level item ask "what is the user trying to do when they click this?"; an item that names a system part and no task is suspect.
- Check by tool: Dump the navigation tree and compare labels with route and collection names in the code; high overlap suggests the structure mirrors the implementation. Judgment still needed.
- Severity when broken: major
- Source: Ch. 8 Analysis and Models (mental models). Confidence high.

### HALL-31 Every screen serves a named user with a named goal
- Rule: The reviewer can state, for each screen, which user type it is for and which goal it advances; elements that serve no stated user goal or business goal are flagged for removal.
- Why: Personas exist to make "who is this for and what are they trying to do" answerable in every design decision; features without an owner goal are cost without value.
- Applies to: layout
- Check by eye: Annotate the screenshot with a goal per region; unlabelled regions are candidates.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 8 Analysis and Models (personas, scenarios). Confidence high.

### HALL-32 Base user types on behaviour, and keep them few
- Rule: Where a review uses personas or user types, they are distinguished by goals and behaviour patterns drawn from evidence, kept to the smallest set that covers the patterns, and tagged assumed when invented for the review. Types defined by demographics alone fail.
- Why: A persona is a decision tool built from observed patterns; a fictional one decorated with an age and a stock photo carries the team's assumptions back to itself.
- Applies to: research and process
- Check by eye: Each type has a goal, a context and a behaviour that changes a design decision.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 8 Analysis and Models (personas). Confidence high.

### HALL-33 Check the whole task, including trigger, interruption and resume
- Rule: For each key task the review identifies what triggers it, the starting state, what information or tools the user needs at each step and whether the interface supplies them, and what happens when the user is interrupted or returns later. A step that needs something the user does not have to hand at that moment fails.
- Why: Task analysis breaks a task into its real steps, cognitive and physical; flows designed as an uninterrupted sequence fail people in ordinary conditions.
- Applies to: flows
- Check by eye: At each step, ask what the user must already know or fetch (a password, a file, a number from another tab).
- Check by tool: Reload or leave mid-flow and return: is progress kept? Does a deep link land on the right step? Does session expiry lose input? List required fields per step.
- Severity when broken: major
- Source: Ch. 8 Analysis and Models (task analysis and workflow). Confidence high.

### HALL-34 Review in the user's real context
- Rule: The review considers the physical, mental and social situation of use (device, attention, time pressure, shared screens, connectivity, language) and tests at least the conditions the stated users are known to have. Judging only on a large desktop display in ideal conditions is noted as a limit.
- Why: Hall's "everything in context": the same design succeeds or fails depending on where and in what state of mind it is used.
- Applies to: other
- Check by eye: Does the screen still work for someone distracted, on a phone, in their second language?
- Check by tool: Emulate small viewports, slow network and CPU throttling, a non-default locale and 200% zoom; record what breaks.
- Severity when broken: minor
- Source: Ch. 5 User and Customer Research (context, ethnography, contextual inquiry). Confidence high.

### HALL-35 Compare with what users would otherwise do
- Rule: For a key flow, the review names the realistic alternatives (direct competitors, the spreadsheet, doing nothing) and notes where the convention they set differs from this design. A departure from a strong convention must buy a stated benefit.
- Why: Users bring expectations from everything else they use; a competitive audit shows the standard a design is judged against and where it can stand apart.
- Applies to: flows
- Check by eye: For onboarding, pricing, sign-in and checkout, compare against two or three known alternatives.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 6 Competitive Research (competitive audit, usability-testing the competition). Confidence high.

### In-product surveys, feedback prompts and numbers

### HALL-36 Feedback prompts must not interrupt the task they ask about
- Rule: A survey, rating or NPS prompt never appears before or during a primary task, never covers the content as a modal on arrival, and can be dismissed in one action. Prompts are shown after task completion or on request.
- Why: An interrupting survey damages the experience it claims to measure and samples only the people willing to be interrupted.
- Applies to: feedback and state
- Check by eye: Note when the prompt appears relative to the user's goal, and whether it blocks.
- Check by tool: Detect dialogs or overlays containing rating inputs; record time since page load and whether a task-completion event preceded them; check for a close control and Escape handling.
- Severity when broken: major
- Source: Ch. 9 Surveys; "On Surveys". Confidence high.

### HALL-37 Ask only what people can answer truthfully
- Rule: In-product questions ask about concrete, recent, countable facts or about what just happened. Questions asking users to predict their behaviour ("how likely are you to"), to recall anything beyond the last few days, to explain their own motives, or to rate abstract qualities ("rate our navigation") fail.
- Why: Hall's test for any survey question is whether the respondent is willing and able to answer it truthfully; people cannot forecast or introspect reliably.
- Applies to: copy
- Check by eye: Read each survey question and ask whether you could answer it accurately yourself.
- Check by tool: Text scan of form labels for "how likely", "would you", "will you", "in the past (year|month)", "how satisfied", "rate our".
- Severity when broken: major
- Source: Ch. 9 Surveys; "On Surveys". Confidence high.

### HALL-38 Survey questions are single, plain and answerable by everyone
- Rule: Each question asks one thing in plain words; closed questions offer options that do not overlap, cover every case (including "none" or "does not apply"), and are not skewed toward a favourable answer; rating scales are short, labelled at each point and balanced. Wide numeric scales such as 0 to 10 are flagged.
- Why: A flawed question produces bad data at scale with no signal that anything went wrong; wide scales imply a precision people do not have.
- Applies to: forms
- Check by eye: Look for "and" joining two ideas, missing escape options, unlabelled scale midpoints, leading wording.
- Check by tool: Parse survey forms: count scale points (flag more than 7), check every radio group has an opt-out or is optional, flag labels containing " and " or " or " in a question, check required flags.
- Severity when broken: minor
- Source: Ch. 9 Surveys (writing questions, scales). Confidence medium (the seven-point threshold is a reviewer's working number, not Hall's).

### HALL-39 Do not accept NPS or a satisfaction score as evidence of usability
- Rule: A review does not cite Net Promoter Score, CSAT or a star average as proof that a flow works or fails, and flags any dashboard or decision that does. Behavioural measures tied to the goal (completion, repeat use, time to first success) are asked for in their place.
- Why: NPS rests on a hypothetical future action on an eleven-point scale collapsed into three buckets; it does not measure behaviour and correlates poorly with the outcomes it is sold on.
- Applies to: research and process
- Check by eye: What number is the team steering by, and is it something users did or something they said?
- Check by tool: Detect 0 to 10 "recommend" widgets in the DOM; check whether goal-completion events are instrumented at all.
- Severity when broken: minor
- Source: Ch. 9 Surveys (NPS); "On Surveys". Confidence high.

### HALL-40 A number says what, not why; pair it
- Rule: Any quantitative claim in a review (a drop-off rate, a click count, a survey percentage) is stated with its source, sample and period, and is never used to explain a cause without a qualitative observation beside it. A count with no denominator or period fails.
- Why: Analytics and surveys show that something happens and how often; only observation and conversation show the reason, and a lone statistic takes root in decision-makers' minds unexamined.
- Applies to: research and process
- Check by eye: Each number has "n", a date range and a source; each causal sentence has an observation behind it.
- Check by tool: Report lint: regex for percentages and counts, require an adjacent source and sample field.
- Severity when broken: major
- Source: Ch. 10 Analytics; Ch. 9 Surveys; "On Surveys". Confidence high.

### HALL-41 Respect what survey samples can support
- Rule: When survey data is used, the report states who was asked, how they were reached, how many answered out of how many, and does not generalise beyond that group. Self-selected respondents (a pop-up, a newsletter link) are described as such and not as "our users".
- Why: Sampling bias and non-response bias mean the people who answer differ from those who do not; margin of error only means anything for a properly drawn sample.
- Applies to: research and process
- Check by eye: "75% of users" with no response count or recruitment route is a fail.
- Check by tool: Report lint as in HALL-40.
- Severity when broken: major
- Source: Ch. 9 Surveys (population, sampling frame, margin of error, response bias). Confidence high.

### HALL-42 Use split tests for small, single-goal questions only
- Rule: A review recommends an A/B test only where there is one measurable goal, a small isolated change, and enough traffic to reach a pre-agreed confidence level (95% is the usual bar) over a full business cycle; it does not accept a split-test win as proof that the overall design is right. Structural questions go to qualitative testing.
- Why: Split testing optimises toward a local maximum and says nothing about why a variant won; stopped early or run on low traffic, it yields noise that looks like a result.
- Applies to: research and process
- Check by eye: Is the proposed test answering a tweak-sized question? Is the stopping rule fixed in advance?
- Check by tool: Estimate required sample from baseline conversion and traffic; flag tests that would run longer than a few weeks or that were stopped before the planned sample.
- Severity when broken: minor
- Source: Ch. 10 Analytics (split testing, cautions). Confidence medium.

### Reporting so that a decision changes

### HALL-43 Lead with the answer to the question
- Rule: The report's first screen answers the review question in two or three sentences and lists the tier 1 problems; method, coverage and detail follow. A report that opens with methodology or a full inventory fails.
- Why: Hall wants results reported briefly and fast, while the decision is still open; a long document delivered late changes nothing.
- Applies to: research and process
- Check by eye: Can a decision-maker stop after the first paragraph and know what to do?
- Check by tool: Report lint: a summary section precedes findings and is under a word limit (for example 150 words).
- Severity when broken: major
- Source: Ch. 3 The Process (report the results); Ch. 7 (presenting test data). Confidence high.

### HALL-44 Turn each pattern into a mandate someone can act on
- Rule: Recommendations are specific design mandates ("offer the reminder sign-up at the point a new exhibit is announced"), each tied to the observations behind it and to the goal it serves. "Improve the onboarding" or "consider simplifying" fails.
- Why: The output of analysis in Hall's method is an actionable mandate derived from grouped observations and prioritised by business goals.
- Applies to: research and process
- Check by eye: Could a designer or developer start work from the sentence alone?
- Check by tool: Text scan of recommendations for hedge verbs (consider, maybe, improve, enhance, revisit) with no object or location.
- Severity when broken: major
- Source: Ch. 8 Analysis and Models (affinity diagram, mandates). Confidence high.

### HALL-45 Group findings into patterns before listing them
- Rule: Related observations are clustered and the cluster is named by the user need or the underlying cause it reveals; the report presents patterns with their instances, not forty unrelated bullets.
- Why: Insight comes from the pattern across observations; a flat list hides root causes and invites fixing symptoms one by one.
- Applies to: research and process
- Check by eye: Findings that share a cause (inconsistent terms, missing state feedback) appear once with examples.
- Check by tool: Cluster findings by rule id and component; flag a rule id that appears more than three times ungrouped.
- Severity when broken: minor
- Source: Ch. 8 Analysis and Models (affinity diagram). Confidence high.

### HALL-46 Prioritise against the goal, not the count
- Rule: The order of recommendations follows impact on the stated goal and the cost of being wrong, using the tiers of HALL-21; the number of findings in a category is never the argument.
- Why: Hall prioritises mandates by business goals; effort should go where it changes the outcome.
- Applies to: research and process
- Check by eye: The top three items each trace to the goal stated in HALL-03.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 8 (prioritising by business goals); Ch. 7 (tiers). Confidence high.

### HALL-47 Report the limits and the open questions
- Rule: The report ends with what was not covered, which findings rest on assumptions, which need users to confirm, and what the next cheapest piece of research would be.
- Why: Honest scope protects the reader from over-trusting a cheap method and turns the review into the first step of a continuing inquiry.
- Applies to: research and process
- Check by eye: A "Not covered and next" section exists and is specific.
- Check by tool: Report lint for the section; cross-check it lists every finding tagged assumed.
- Severity when broken: minor
- Source: Ch. 2 The Basics (set realistic expectations); Conclusion. Confidence medium.

### HALL-48 Handle people's data and time with care
- Rule: Any evidence involving real users is gathered with consent and a plain statement of how it will be used, stored and shared; screenshots and recordings in a report have personal data removed; the review does not recommend research or metrics that deceive or pressure users.
- Why: Hall's ethics section covers the project's aims and methods, consent and transparency, and the safety and privacy of participants.
- Applies to: research and process
- Check by eye: Names, emails, addresses and payment details visible in report screenshots.
- Check by tool: Scan report images and quoted text for emails, phone numbers and names from the seeded data; mask before publishing.
- Severity when broken: major
- Source: Ch. 2 The Basics (ethics). Confidence high.

## Review questions

1. What question is this review answering, and what decision waits on the answer?
2. What is this screen or flow for, in business terms, and how would anyone know it worked?
3. What am I assuming about the user, their device, their knowledge and their state of mind, and which of those assumptions would hurt most if wrong?
4. Is this an evaluative question, or am I being asked to settle something only generative or causal research can settle?
5. Which user, with which goal, arriving from where, is doing this task?
6. Did I see this, measure it, infer it from a principle, assume it, or just prefer it?
7. Could a second reviewer verify the observation without sharing my interpretation?
8. Am I writing "users cannot" when all I have is "a user probably would not"?
9. Whose words are on this screen: the user's or the organisation's?
10. Does the structure match how the user thinks about the task, or how the system is built?
11. What triggers this task, what does the user need to have to hand at each step, and what happens if they are interrupted?
12. Which states and viewports did I not look at?
13. What do I know about this product that a new user would not, and where is that knowledge doing work in my judgment?
14. Does this problem stop the task, slow it or merely irritate, and how often would it occur?
15. Is any number here carrying more weight than its sample, period and source allow?
16. Is the product asking users questions they cannot truthfully answer, or interrupting them to do it?
17. What would users do if this product did not exist, and what expectation does that set?
18. What is the cheapest check that would prove my most severe finding wrong?
19. Can someone start work from each recommendation as written?
20. What still needs real users to answer, and what is the smallest test that would do it?

## Anti-patterns

- Method first: deciding to run a survey, a test or an audit before deciding what must be learned.
- Asking what people like: treating stated preference, the reviewer's or a user's, as evidence.
- Asking the research question directly: putting "would you use this?" or "why did you do that?" to a participant.
- The fuzzy mandate: a brief built on "understand" or "explore", with no finish line.
- Heuristics as verdict: shipping an expert review as if it were a usability test.
- Research as ammunition: collecting evidence to win an argument already decided, or to shift blame.
- The focus group: group opinion in an artificial setting standing in for individual behaviour.
- Fictional personas: demographic sketches invented without observation, used to justify what the team already wanted.
- The seductive number: a single statistic that circulates and is never questioned.
- The silent bad survey: easy to launch, impossible to tell it is wrong until another source contradicts it.
- NPS as a health metric: a hypothetical question on an eleven-point scale steering product decisions.
- The pop-up survey: degrading the experience in order to ask about it.
- Local maximum: split-testing small variations of a design whose basic premise is wrong.
- Correlation told as cause: explaining an analytics movement with a story nobody observed.
- The big report: a thick document delivered after the decision was made.
- Analysis alone: one person interpreting the data in private and handing down conclusions.
- Assumptions as facts: "our users are not technical" repeated until nobody remembers it was never checked.
- "We will learn it in beta": postponing cheap questions until answering them is expensive.
- Testing the user: helping, explaining or defending during a test, so the product never shows its faults.

## Dated or contested

- Tooling and logistics. The book's remarks on screen recorders, remote testing tools and recruiting services date from 2013 to 2019. Ignore named tools; the method (representative people, real tasks, recorded sessions, fast write-up) stands.
- Sample sizes for usability tests. The book leans on the common "a handful of participants per round" guidance derived from Nielsen and Landauer. This is disputed (Spool and Schroeder, Faulkner): five users find most problems only when users and tasks are homogeneous. Prefer several small rounds, and more participants per distinct user type or for complex products.
- Nielsen's ten heuristics as the yardstick. Still a sound baseline, but they predate accessibility law, mobile-first use and content design. A review today should add WCAG 2.2 checks, content and language criteria and responsive behaviour, which is what the merged skill's other rule sets supply.
- Severity and frequency thresholds (HALL-21). The percentage bands are a convention, recalled from memory, and meaningless with five participants (one person is 20%). Use them as ordinal labels, not as statistics.
- NPS and satisfaction scores. Hall's rejection is shared by many researchers (Jared Spool among them), but Reichheld, Bain and much of the customer-experience industry still defend NPS as a trend indicator. A defensible middle position: never use it to judge a flow; if the organisation tracks it, treat the open-text follow-up as the useful part.
- Likert and rating scales. Hall is strict about what counts as a Likert scale and wary of wide scales and of averaging ordinal data. Survey methodologists disagree among themselves on five against seven points and on treating ordinal data as interval. Keep scales short and fully labelled and report distributions, not only means.
- Surveys as a beginner method. Hall's advice to novices is close to "do not". Short, in-context, single-question prompts after a completed task (for example "did you find what you needed?") are widely used and defensible if the limits in HALL-37 and HALL-41 are respected.
- Split testing at 95% confidence. A fixed-significance, fixed-sample approach is the textbook form; many teams now use sequential or Bayesian methods that allow valid early stopping. The underlying cautions (one goal, enough traffic, no peeking under a fixed-sample design, local maxima) still hold.
- Personas. Hall values behaviour-based personas highly. Others (jobs-to-be-done advocates, critics of persona theatre) find them often useless in practice. For a review, a one-line user type with goal and context is enough; do not build persona documents.
- Focus groups. Her blanket refusal is aimed at design evaluation. Market researchers still use groups for exploring language and attitudes; that is outside a UI review either way.
- AI and synthetic users. The book predates large language models. Its logic argues plainly against treating model-generated "user feedback" or a model's own walkthrough as observed behaviour: an AI review is a heuristic analysis and must be tagged inferred, never observed, unless it reports a measurement of the artefact itself.
- Availability. A Book Apart stopped distributing in 2024; the second edition is now sold by the author. Page and chapter references are to the 2019 A Book Apart printing.
