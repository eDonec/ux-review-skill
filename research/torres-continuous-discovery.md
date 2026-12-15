# Torres, Continuous Discovery Habits: review ruleset (DISCO)

## Resource

- Title: Continuous Discovery Habits: Discover Products that Create Customer Value and Business Value
- Author: Teresa Torres. First edition, Product Talk LLC, 2021. Supplemented by the author's site, producttalk.org (articles, glossary, course pages).
- Thesis: good product decisions come from a small cross-functional team (the "product trio" of product, design and engineering) that talks to customers at least weekly, in small research activities, in pursuit of one desired outcome. The team maps customer needs ("opportunities") under that outcome in an opportunity solution tree, compares several solutions for one target opportunity, breaks each solution into the assumptions it rests on, and tests the riskiest assumptions cheaply before building. A feature is judged by the change in customer behaviour it causes, not by the fact that it shipped.
- This is a research and process resource. The rules below turn its method into checks a reviewer runs on a screen or flow: what outcome does it serve, what need does it answer, what was it compared against, which assumptions does it rest on, and how would each be tested and measured.

## Sources read

Fetched in this session:

- https://www.producttalk.org/opportunity-solution-trees/ (the author's long guide: outcome types, prerequisites, tree structure, target opportunity, three solutions, common mistakes)
- https://www.producttalk.org/2023/10/assumption-testing/ (assumption types, phrasing, assumption mapping, test types, evaluation, tracking, mistakes)
- https://www.producttalk.org/five-types-of-assumptions/ (definitions and worked examples of the five types, ethical prompts)
- https://www.producttalk.org/2021/05/continuous-discovery-habits/ (the book's announcement; high level only)
- https://www.producttalk.org/2022/03/discovering-solutions/ (course descriptions: story maps for desirability, usability and feasibility; the tree for viability)
- https://evansamek.substack.com/p/summary-continuous-discovery-habits (third-party chapter-by-chapter summary of all fifteen chapters, including each chapter's anti-patterns)
- https://scottburleson.substack.com/p/book-summary-continuous-discovery (third-party thematic summary; thin, added little)
- Search-result summaries of producttalk.org glossary pages (Product Outcome, Outcome, Leading Indicators) and "Empower Product Teams with Product Outcomes, Not Business Outcomes". The pages themselves were not opened.

Not reached: two producttalk.org URLs I guessed for a story mapping article and a measuring article returned 404. The book's own text was not available; chapter content comes from the third-party summary cross-checked against the author's articles and prior knowledge of the book.

From prior knowledge: the general shape of each chapter, the chapter 11 example of following up on the real result of a job application, the chapter 12 case studies, the "word of mouth versus opt-in" style of counting, and David Bland's assumption map (importance by evidence), which the author credits.

## Core ideas

- Outcome over output. A screen is a means. The unit of success is a measurable change in what customers do (a product outcome), which the team believes drives a business outcome. Shipping, and even adoption of the single feature (a traction metric), are not outcomes.
- Opportunities are customer needs, pain points and desires, stated in the customer's terms and found in stories of specific past behaviour. A need has more than one possible solution; if only one thing could satisfy it, it is a solution in disguise.
- The opportunity solution tree is a line of reasoning: outcome, then opportunity, then solution, then assumption tests. Every link in it is an inference that can be wrong. A review walks the line from the screen upward and asks whether each link holds.
- Compare and contrast beats "is this good?". Decisions are sound when at least three solutions to the same target opportunity were considered and their riskiest assumptions tested side by side. A single idea examined alone invites confirmation bias and escalation of commitment.
- Every solution rests on five kinds of assumption: desirability (will they want it and do what it takes), usability (can they find, understand and do it), feasibility (can it be built, including legal, security and organisational limits), viability (is it good for the business) and ethical (does it cause harm). The label matters less than generating assumptions in all five.
- Story mapping exposes assumptions. Pretend the solution exists, name the actors, write each step each actor must take to get value, and ask what must be true at each step. Each step of a flow is at least one desirability and one usability assumption.
- Test assumptions, not ideas. The riskiest assumptions are the ones the idea cannot survive without and that have little evidence behind them ("leap of faith"). Test each with the smallest simulation of the one moment that matters, with a pass line written before the test, in a day or two.
- Observed behaviour outranks stated opinion. What people say they would do, usually do or want is speculation; what they did last time, or do in a prototype, is evidence.
- Discovery does not stop at release. Instrument the evaluation criteria, measure the product outcome, and check that the product outcome really moves the business outcome.
- Small and continuous. Small opportunities, small solutions, small tests, weekly customer contact, and reversible ("two-way door") decisions made quickly rather than perfect ones made late.

## Rules

Reading note for the merging session: many of these rules judge the reasoning behind a screen rather than its pixels. In chat mode with only a screenshot, the reviewer usually cannot pass or fail them; the right output is then a named assumption with a proposed test, not a verdict. Each rule's "Check by eye" says what evidence would settle it.

### Outcomes over outputs

### DISCO-01 Name the product outcome the flow serves
- Rule: For every flow under review, the reviewer states in one sentence the customer behaviour it is meant to change and the metric that shows it (for example "more new sites reach first publish within seven days"). If neither the brief nor the screen lets the reviewer write that sentence, the flow fails.
- Why: A team that cannot name the outcome is shipping output; the tree has no root and nothing downstream can be judged.
- Applies to: research and process, flows
- Check by eye: Read the brief, ticket or step description. Look for a behaviour and a number, not a feature list. On the screen, ask what the single completed action would be that counts as success.
- Check by tool: Look for an analytics or event call on the flow's success step; absence of any success event is a signal. Otherwise none.
- Severity when broken: major
- Source: Ch. 3 Focusing on Outcomes Over Outputs; OST guide. Confidence high.

### DISCO-02 Use a product outcome, not a business outcome or a traction metric
- Rule: The stated success measure must be a behaviour in the product that the team can directly influence. Fail if it is a lagging company figure (revenue, churn, market share) with no behavioural link, or only adoption of this one feature ("clicks on the new button").
- Why: Business outcomes lag and have many causes, so they cannot steer design; traction metrics are too narrow and reward use of the feature whether or not it helps.
- Applies to: research and process
- Check by eye: Classify the stated metric as business, product or traction. For a traction metric ask "if everyone used this and nothing else changed, would we be satisfied?".
- Check by tool: none
- Severity when broken: major
- Source: Ch. 3; producttalk.org product outcomes articles. Confidence high. (The book allows traction metrics for junior teams or mature optimisation work.)

### DISCO-03 State the believed link from product outcome to business outcome
- Rule: The review records the belief that connects the behaviour to business value ("sites that publish in week one renew more") and marks it as known from data or as assumed.
- Why: The link between product and business outcome is itself an assumption, and the book lists failing to check it as a mistake.
- Applies to: research and process
- Check by eye: Ask where the evidence for the link comes from. "Everyone knows engagement drives retention" counts as assumed.
- Check by tool: Where data exists, a cohort query comparing those who did the behaviour with those who did not; otherwise none.
- Severity when broken: minor
- Source: Ch. 3 and Ch. 11 anti-patterns. Confidence high.

### DISCO-04 One outcome per flow
- Rule: A flow or screen serves one primary outcome. Fail when the same screen is asked to drive several unrelated behaviours at once (activate, upsell, collect survey answers, refer a friend).
- Why: Pursuing many outcomes at once, or ping-ponging between them, is the book's first outcome anti-pattern; nothing gets enough attention to move.
- Applies to: flows, layout, visual hierarchy
- Check by eye: Count distinct calls to action that serve different goals. More than one primary goal on a step of a task flow is the symptom.
- Check by tool: Count primary-styled buttons and links per view and group them by destination.
- Severity when broken: major
- Source: Ch. 3 anti-patterns. Confidence medium (the book says it of teams; applying it per screen is my extension).

### DISCO-05 Do not serve the outcome at the customer's expense
- Rule: Fail any element that moves the metric by working against the customer's need: forced steps, hidden cancel or skip, guilt-wording, pre-ticked consent, inflated urgency.
- Why: The tree exists to reconcile business and customer value; chasing one outcome to the exclusion of everything else is a named anti-pattern, and harm is an ethical assumption failing.
- Applies to: flows, copy, forms
- Check by eye: For each step ask "who benefits from this step, the customer or only the metric?". Look for a way out at every step.
- Check by tool: Detect pre-checked consent checkboxes, missing or visually suppressed secondary actions (contrast and size of the decline control against the accept control), countdown timers.
- Severity when broken: blocker
- Source: Ch. 2 (business and customer value), Ch. 3 anti-patterns, Ch. 9 ethical assumptions. Confidence medium (dark patterns are my application of the principle, not the author's list).

### DISCO-06 Reject output wording as a success criterion
- Rule: Acceptance criteria phrased as "the page has X" or "the user can Y" are delivery checks, not success. The review asks for at least one criterion phrased as behaviour observed in real use.
- Why: Outputs creep back into outcome work unless someone refuses them each time.
- Applies to: research and process
- Check by eye: Read the acceptance list; mark each line as output or outcome.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 3 anti-pattern "letting outputs creep in". Confidence high.

### Opportunities: the need behind the screen

### DISCO-07 Name the opportunity in the customer's words
- Rule: The reviewer writes the need, pain point or desire the flow answers as a sentence the customer could have said ("I don't know if my changes are live"). Fail if the only available framing is the company's ("increase plan upgrades", "reduce support load").
- Why: Opportunities framed from the company's side are goals, not needs; they produce screens nobody asked for.
- Applies to: research and process, content
- Check by eye: Put "I" at the front of the stated problem. If it does not read as something a customer would say, it is a company framing.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 6 anti-patterns; OST guide. Confidence high.

### DISCO-08 Check the need is not a solution in disguise
- Rule: Apply the author's test: can this need be met in more than one way? If the stated need can only be satisfied by the feature under review ("users need a duplicate button"), it fails; ask why until a real need appears.
- Why: A solution written as a need closes the solution space before any comparison happens.
- Applies to: research and process
- Check by eye: List two other ways to meet the stated need. If you cannot, the need is mis-stated.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 6; OST guide "more than one way to address it". Confidence high.

### DISCO-09 Trace the need to a real story
- Rule: The need must come from specific past behaviour of real customers (interview stories, observed sessions, behavioural data). A need backed only by team belief, a single sales call, one support ticket or a raw feature request is recorded as unevidenced.
- Why: The author's rule is not to make opportunities up; requests and tickets lack context and are prompts for interviews, not opportunities.
- Applies to: research and process
- Check by eye: Ask "who did this last, and what happened?". Accept a concrete instance; do not accept "users generally".
- Check by tool: none (where a research repository exists, search it for the need).
- Severity when broken: major
- Source: Ch. 5, Ch. 6; OST guide prerequisites (three to four story-based interviews before mapping). Confidence high.

### DISCO-10 Turn a feature request into the need behind it
- Rule: When a screen exists because someone asked for it, the review states what that feature would do for them, and judges the screen against that, not against the request.
- Why: A request is one customer's solution; the need behind it may be better met another way.
- Applies to: research and process
- Check by eye: Find the phrase "customers asked for". Follow it with "so that they can…" and check the screen delivers the second half.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 5 (feature requests in interviews); Ch. 14 (work backward from a handed solution). Confidence high.

### DISCO-11 Do not design to a feeling, a theme or a guideline
- Rule: "Users are frustrated", "make it more intuitive", "improve trust" are not reviewable needs. The review replaces each with the specific moment and cause, or flags it as too vague to judge.
- Why: Vague opportunities and feelings are named anti-patterns; you cannot tell when you have addressed them.
- Applies to: research and process, content
- Check by eye: Ask "at which step, doing what, and why?" until the answer is a moment in a flow.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 6 anti-patterns. Confidence high.

### DISCO-12 Size the need by how many and how often
- Rule: The review records roughly how many customers meet this need and how often, and notes when a prominent screen position is given to a rare or single-customer need.
- Why: Opportunity sizing is one of the four prioritisation factors; an opportunity seen in one customer is to be pruned, and overreacting to a single interview is a listed mistake.
- Applies to: research and process, layout, navigation
- Check by eye: Compare the visual weight of a feature (position, size, place in primary navigation) with how frequent the need is.
- Check by tool: Usage frequency from analytics per entry point, set against its position in the DOM order and navigation level.
- Severity when broken: minor
- Source: Ch. 7 opportunity sizing; Ch. 6 pruning. Confidence medium (mapping frequency to visual weight is my application).

### DISCO-13 Separate table stakes from differentiators
- Rule: The review classifies the need as table stakes (customers leave without it) or a differentiator, and expects more solution comparison and testing for a differentiator and a conventional, low-risk solution for table stakes.
- Why: Market factors change how much risk and originality a solution should carry.
- Applies to: research and process
- Check by eye: Novel interaction on a table-stakes task (sign-in, billing, saving) is a warning; a copied pattern on the product's central promise is another.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 7 market factors; OST guide (compare more when risky, differentiating or innovative). Confidence medium.

### DISCO-14 Do not dismiss a need because the fix looks hard
- Rule: A review does not drop or downgrade a finding about an unmet need on the grounds of effort. Effort is weighed when solutions are compared, not when needs are ranked.
- Why: The author excludes effort from opportunity assessment because small solutions to hard-looking needs often exist.
- Applies to: research and process
- Check by eye: In the review notes, look for "too expensive to fix" attached to a problem rather than to a proposed solution.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 7; OST guide common mistakes. Confidence high.

### DISCO-15 Keep one need per screen step small enough to deliver
- Rule: A flow should answer one target need that is small enough to ship and measure by itself. Flag a screen that bundles several needs so that none can be measured separately.
- Why: Small opportunities matched to small solutions allow continuous delivery and attribution of impact; limiting work in progress avoids the build trap.
- Applies to: flows, research and process
- Check by eye: Ask whether the release could be split and each part still be useful.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 6, Ch. 7; OST guide. Confidence high.

### Comparing solutions

### DISCO-16 Ask what this design was compared against
- Rule: For any new or substantially changed flow, the review asks for the alternatives considered for the same need. Fewer than three distinct alternatives is recorded as a finding; the reviewer then sketches at least two more and compares.
- Why: The author's working number is three solutions per target opportunity, because "which of these looks best?" is a better question than "is this good enough?".
- Applies to: research and process, flows
- Check by eye: Look for options in the design file or brief. Name two other ways to meet the need and say what each would do better or worse.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 8 Supercharged Ideation, Ch. 10; OST guide. Confidence high.

### DISCO-17 Alternatives must differ in kind
- Rule: Variations of one idea (the same modal with different copy, the same wizard with a different step order) do not count as alternatives. At least one option must change the approach (for example a default instead of a setting, an inline hint instead of a tour, removing the step).
- Why: Generating many variants of one idea is a named ideation anti-pattern; diversity of ideas, not count, is what improves the choice.
- Applies to: research and process
- Check by eye: Describe each option in five words. If the descriptions match, they are one idea.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 8 (fluency, flexibility, originality; anti-patterns). Confidence high.

### DISCO-18 Every solution on the screen answers the target need
- Rule: Each feature, panel or control in the flow must trace to the need the flow serves. An element that serves a different need, or none the reviewer can name, is flagged.
- Why: Choosing ideas that do not address the target opportunity is a listed anti-pattern; orphan features are output without outcome.
- Applies to: layout, flows, content
- Check by eye: For each region of the screen ask "which need, which outcome?". Mark orphans.
- Check by tool: none (usage data per element can support the finding).
- Severity when broken: minor
- Source: Ch. 8 anti-patterns; Ch. 2 the tree as a line of reasoning. Confidence high.

### DISCO-19 Do not accept the first idea
- Rule: When a design is the first thing anyone thought of (a backlog item built as written), the review says so and treats its assumptions as untested.
- Why: Most backlog items are first ideas, and the most original ideas come later in ideation.
- Applies to: research and process
- Check by eye: Ask how the idea arose. "It was on the roadmap" is the signal.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 8. Confidence medium (from summary and prior knowledge).

### DISCO-20 Look at analogous products and extreme users
- Rule: Before judging a solution, the review checks how products in other domains meet the same need and how the flow behaves for a first-time user and a heavy user.
- Why: The book recommends analogous domains and extreme users to widen the solution set.
- Applies to: research and process, onboarding
- Check by eye: Walk the flow as someone on day one with empty data and as someone with hundreds of items. Note where each breaks.
- Check by tool: Load the screen with empty state and with large data sets; capture both.
- Severity when broken: minor
- Source: Ch. 8 tips. Confidence medium.

### Story mapping the flow

### DISCO-21 Story map the flow before judging it
- Rule: The review writes the flow as a sequence of steps, assuming the solution exists: who the actors are (the customer, other people, the system itself) and what each must do, in order, until the customer gets the value. A review that only comments on single screens fails this rule.
- Why: The story map is the author's main tool for making an idea concrete and surfacing its assumptions; isolated screens hide the steps between them.
- Applies to: flows, research and process
- Check by eye: Produce a numbered list: actor, action, screen. Include steps that happen off-screen (opens an email, finds a file, asks a colleague).
- Check by tool: Record a scripted walkthrough (clicks, navigations, network calls) and list each state change as a step.
- Severity when broken: major
- Source: Ch. 9 Identifying Hidden Assumptions. Confidence high.

### DISCO-22 Carry the map to the moment of value
- Rule: The story map ends where the customer gets what they came for, not where the form submits. Fail a flow, or a review of one, that stops at "saved" when the need is "my customer can see it".
- Why: The author's instruction is to map what each actor must do to get value; chapter 11 makes the same point about measuring the real end result.
- Applies to: flows, feedback and state
- Check by eye: After the last screen ask "does the customer now have the thing they wanted, and do they know it?".
- Check by tool: Check for a confirmation state and a link or evidence of the result after the final action.
- Severity when broken: major
- Source: Ch. 9, Ch. 11. Confidence high.

### DISCO-23 Write steps specifically
- Rule: Each step is concrete enough to test ("the owner pastes the booking link from their provider's settings page"), not general ("the user connects their tool").
- Why: Vague steps yield vague assumptions, and vague assumptions cannot be tested with a small test.
- Applies to: research and process
- Check by eye: For each step ask where the needed information or object comes from and whether the person has it at that moment.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 9 (specificity; vague-assumption anti-pattern). Confidence high.

### DISCO-24 Count the system and other people as actors
- Rule: The map includes what the product must do at each step (send, compute, wait, publish) and anyone else the flow depends on (an invitee, an approver, a recipient).
- Why: Feasibility assumptions sit in the system's steps, and desirability assumptions sit in every second person who must act.
- Applies to: flows
- Check by eye: Look for steps that need another person to open, accept or respond, and for waits. Ask what the first person sees meanwhile.
- Check by tool: Timings of async steps; presence of pending, empty and failed states for each.
- Severity when broken: minor
- Source: Ch. 9 story mapping (actors may include the platform). Confidence medium.

### DISCO-25 Map the unhappy paths
- Rule: The map includes at least the paths where the customer lacks a prerequisite, abandons midway, makes a mistake or returns later.
- Why: Chapter 4 asks for links between nodes including the non-happy ones; assumptions that fail produce exactly these paths.
- Applies to: flows, errors
- Check by eye: At each step ask "what if they cannot or will not do this?" and check a screen exists for the answer.
- Check by tool: Drive the flow with missing data, invalid input, back navigation and a reload at each step; record what state survives.
- Severity when broken: major
- Source: Ch. 4 Visualizing What You Know. Confidence medium.

### DISCO-26 Draw the customer's wider context
- Rule: The review places the flow in what the customer was doing before and will do after it, outside the product if need be.
- Why: The book asks teams to scope the experience map beyond their own product so needs are seen in context.
- Applies to: flows, onboarding
- Check by eye: State where the customer arrives from and where they go next. Check the first screen matches the arrival and the last one hands off to the next task.
- Check by tool: Referrer and next-page data; entry points linking to the flow.
- Severity when broken: minor
- Source: Ch. 4. Confidence medium.

### Naming the assumptions

### DISCO-27 List assumptions in all five categories
- Rule: For each flow reviewed, the report lists assumptions under desirability, usability, feasibility, viability and ethical. An empty category is explained, not left blank.
- Why: Teams favour the category they know (designers usability, engineers feasibility); favouring one category is a named anti-pattern.
- Applies to: research and process
- Check by eye: Check the report has entries in each of the five groups.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 9; five types of assumptions article. Confidence high.

### DISCO-28 Give every step a desirability assumption
- Rule: For each step in the story map, write why the customer will be willing to do it at that moment: they want the result enough, and the effort, data or commitment asked is worth it to them.
- Why: Desirability is not only "do they want the feature" but "will they do what it takes to get value"; each required action is a place to drop out.
- Applies to: flows, forms, onboarding
- Check by eye: At each step ask "why would they bother, now?". Look for steps asking for effort before any value has been shown (sign-up walls, long set-up forms, permission prompts on arrival).
- Check by tool: Count required fields and steps before the first moment of value; funnel drop-off per step where data exists.
- Severity when broken: major
- Source: Ch. 9; five types article. Confidence high.

### DISCO-29 Give every step the three usability assumptions
- Rule: For each step, write that the customer will (a) notice or find the control, (b) understand what it does and what to do, and (c) be able to do it, including having the information it asks for. Mark each as supported by evidence or not.
- Why: The author defines usability as find, understand, do; each point of friction lowers the chance the customer reaches value. Usability includes accessibility.
- Applies to: flows, forms, navigation, accessibility, copy
- Check by eye: For each step, is the next action visible without hunting, is its label in the customer's vocabulary, and does the customer have what the step asks for (a password, a DNS record, a file)?
- Check by tool: Control visibility in the initial viewport, accessible name present and matching visible label, contrast, focus order, keyboard operability, input types.
- Severity when broken: major
- Source: Ch. 9; five types article ("readers will notice the share option", "will know the recipient's email address"). Confidence high.

### DISCO-30 Name feasibility assumptions beyond code
- Rule: The list includes non-technical feasibility: legal, privacy, security, third-party limits, deliverability, support and operations capacity, content the team must supply.
- Why: The author widens feasibility past "can engineers build it" to anything that could stop the solution working in practice (her example: the email must pass spam filters).
- Applies to: research and process, flows
- Check by eye: For each system step ask what outside party or rule it depends on.
- Check by tool: External requests made by the flow, third-party scripts, emails or webhooks triggered; their failure handling.
- Severity when broken: minor
- Source: five types article; Ch. 9. Confidence high.

### DISCO-31 Name the viability assumption by walking up the tree
- Rule: The list includes why this solution, if used as intended, moves the product outcome, and why that outcome is worth its cost to the business (build, run, support, fees).
- Why: Viability assumptions sit on the links of the tree, not in the story map; a flow can be loved and used and still not pay its way.
- Applies to: research and process
- Check by eye: Say aloud: "if this works, [behaviour] rises, which matters because…". A gap in the sentence is the assumption.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 9 (revisit the tree's nodes and links); discovering solutions page. Confidence high.

### DISCO-32 Run the ethical prompts on every flow
- Rule: The review answers four questions: could this harm anyone; who is served and who is left out; what data is collected and how is it used, stored and shared, and would the customer expect that; does it build trust and keep people safe. It adds the newspaper test: would the team be comfortable with a front-page story on how this was decided and who benefits?
- Why: Ethical assumptions are the category teams skip; the book adds it to the usual four risks for that reason.
- Applies to: forms, flows, copy, accessibility, content
- Check by eye: Look at each data field and ask why it is needed for the customer's goal. Look at who cannot complete the flow (assistive technology users, people without a phone number, people on slow connections, a language not offered).
- Check by tool: Inventory of fields collected, cookies and trackers set before consent, third-party requests carrying personal data; automated accessibility scan as a floor.
- Severity when broken: blocker
- Source: Ch. 9; five types article. Confidence high.

### DISCO-33 Phrase each assumption as what must be true
- Rule: Assumptions are written positively and as customer or system behaviour: "owners will have their domain registrar login to hand", not "owners might not know their login" or "the DNS step is confusing".
- Why: The author's rule: you should need the assumption to be true, and an action is easier to test than an absence.
- Applies to: research and process
- Check by eye: Each line starts with an actor and "will" or "can". No questions, no worries, no "might not".
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 9 anti-patterns; assumption testing article. Confidence high.

### DISCO-34 Make each assumption specific enough to map to one test
- Rule: An assumption names the actor, the step and the behaviour. "Users will understand onboarding" fails; "first-time owners will pick a template within the first screen without opening help" passes.
- Why: Specific assumptions give smaller and faster tests.
- Applies to: research and process
- Check by eye: Can you describe a one-day test for the line as written? If not, split it.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 9; assumption testing article. Confidence high.

### DISCO-35 Generate many, and add a pre-mortem
- Rule: A flow of any length should yield a long list (a dozen or more is normal for a few steps). The review also imagines the flow shipped and failed, and writes why it did.
- Why: Too few assumptions is a named anti-pattern; the pre-mortem catches what the story map and the tree miss.
- Applies to: research and process
- Check by eye: Fewer assumptions than steps means the list is thin.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 9 (quantity; pre-mortem). Confidence high. (The "dozen" figure is my reading of the author's examples, not a stated threshold.)

### Finding the riskiest assumptions

### DISCO-36 Rank by importance and evidence
- Rule: Each assumption is placed on two axes: how badly the flow fails if it is false, and how strong the existing evidence is. The report names the two or three that are critical and weakly evidenced as the leap-of-faith assumptions.
- Why: This is the assumption map (David Bland) the author uses; not every assumption needs a test, only the important and unsupported ones.
- Applies to: research and process
- Check by eye: The report has a short ranked list with a stated reason and evidence level per item, not a flat inventory.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 9; assumption testing article. Confidence high.

### DISCO-37 Say what counts as evidence
- Rule: Evidence is observed behaviour: past use, analytics, a prototype test, a story of a specific occasion. Team conviction, a stakeholder's view, what users said they would do, and "competitors do it" are recorded as weak or none.
- Why: The book's interviewing chapter rests on the finding that people's accounts of what they generally do or would do are unreliable; confidence is not accuracy.
- Applies to: research and process
- Check by eye: For each "we know that…" ask how. Sort the answers into saw it, measured it, were told it, believe it.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 5 Continuous Interviewing; five types article (asking "do you want this?" is unreliable). Confidence high.

### DISCO-38 Rank quickly and relative to each other
- Rule: Ranking is comparative and brief. A review does not stall on the exact position of an assumption, and does not test everything.
- Why: The author asks for relative placement without long debate, and warns against delaying decisions for more data.
- Applies to: research and process
- Check by eye: The report commits to a top few.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 9; Ch. 7 anti-patterns. Confidence high.

### Designing small tests

### DISCO-39 Propose a test for each leap-of-faith assumption
- Rule: For each top-ranked assumption the report names a test: what moment is simulated, with whom, what the participant is asked to do, and what result passes.
- Why: Naming a risk without a way to reduce it leaves the team with an opinion; the tree attaches tests to solutions for this reason.
- Applies to: research and process
- Check by eye: Each top assumption has the four parts: moment, audience, task, pass line.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 10 Testing Assumptions, Not Ideas. Confidence high.

### DISCO-40 Test the assumption, not the whole idea
- Rule: A proposed test simulates only the step where the assumption lives. "Build it and A/B test" or "run a full usability study of the feature" as the first test fails this rule.
- Why: Whole-idea tests are slow, costly and confound many assumptions; the author's unit is one moment per test.
- Applies to: research and process
- Check by eye: Does the test need anything built beyond the one screen or message in question?
- Check by tool: none
- Severity when broken: major
- Source: Ch. 10; assumption testing article common mistakes. Confidence high.

### DISCO-41 Match the test type to the assumption
- Rule: Use a prototype test (often unmoderated) for "will they notice, understand, choose, do"; a one-question survey for facts about past or present behaviour; data mining for "how many already do X"; an engineering spike for feasibility. Flag a mismatch such as a survey asking whether people would use something.
- Why: The author's four test types each answer a different kind of assumption; asking about future behaviour produces speculation.
- Applies to: research and process
- Check by eye: Check the survey question is about what the person did or has, not what they would do or want.
- Check by tool: Data mining itself is a tool check: query existing events for the behaviour the assumption predicts.
- Severity when broken: minor
- Source: Ch. 10; assumption testing article. Confidence high.

### DISCO-42 Draw the line before the test
- Rule: The pass criterion is written before running the test, as an absolute count ("at least 3 of 10 participants choose a template without opening help"), and covers how many people, doing what.
- Why: A line set afterwards bends to confirmation bias; counts keep small samples honest where a percentage implies precision the test does not have.
- Applies to: research and process
- Check by eye: The criterion has a number of people, a total and an observable action, and a date earlier than the result.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 10 (absolute numbers, not percentages; anti-patterns). Confidence high.

### DISCO-43 Keep the first test to a day or two
- Rule: The first test of an assumption should be runnable within a day or two with a handful of participants. A proposed test needing weeks or production code is replaced by a smaller one first.
- Why: Start small and let surviving assumptions earn larger tests; the author suggests a test can fit in an hour.
- Applies to: research and process
- Check by eye: Estimate set-up time. A static image with one task question is usually enough for notice and understand assumptions.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 10; assumption testing article. Confidence high.

### DISCO-44 Test with the people the flow is for, under the best case first
- Rule: The test audience matches the customers who meet this need, and the first test is set up so that it should pass if the idea is any good (the likeliest audience, a clean simulation). Colleagues, or anyone who lacks the need, do not count.
- Why: Wrong audience and designing for less than the best case are both named anti-patterns: if an assumption fails with the friendliest audience, it is settled cheaply.
- Applies to: research and process
- Check by eye: Check who took part and whether they have the need in real life.
- Check by tool: none
- Severity when broken: major
- Source: Ch. 10 anti-patterns. Confidence high (from summary and prior knowledge).

### DISCO-45 Simulate, do not ask
- Rule: A desirability or usability test puts the participant in the moment and watches what they do. "Would you use this?" or "do you like it?" is not a test.
- Why: Participants either act as the assumption predicts or they do not; opinions about a future self are unreliable.
- Applies to: research and process
- Check by eye: The test script has a task, not an opinion question.
- Check by tool: Click and path data from an unmoderated prototype test.
- Severity when broken: major
- Source: Ch. 10; Ch. 5 on speculation. Confidence high.

### DISCO-46 Test assumptions across the alternatives
- Rule: Where alternatives exist, the same round tests the riskiest assumption of each, and the result is read as a comparison.
- Why: Testing three ideas at once guards against falling for one and gives triangulation; the question becomes which option looks best.
- Applies to: research and process
- Check by eye: Results are shown side by side per option.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 10; OST guide. Confidence high.

### DISCO-47 Do not decide on one test
- Rule: One passed or failed test does not approve or kill a design. The review looks across tests, expects false positives and negatives, and when a test fails asks first whether the design can be changed around the failed assumption.
- Why: Small tests reduce risk; they do not establish truth. An idea is dropped only when a critical assumption fails and cannot be designed around.
- Applies to: research and process
- Check by eye: A conclusion cites more than one source of evidence, or states that it rests on one.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 10; assumption testing article. Confidence high.

### DISCO-48 If every test fails, go back up the tree
- Rule: When the assumptions of all options fail, the review questions the need (is it real, is it important) or the range of solutions, not the pixels.
- Why: Repeated failure signals a problem with the target opportunity or the solution set; polishing a screen for a need nobody has is waste. The book's Simply Business case is a team leaving an opportunity when customers did not want help with it.
- Applies to: research and process
- Check by eye: Look for several rounds of redesign on the same flow with no movement in behaviour.
- Check by tool: Flat funnel metrics across successive releases of the same flow.
- Severity when broken: major
- Source: assumption testing article; Ch. 12 Managing the Cycles. Confidence high.

### DISCO-49 Record each test
- Rule: Each test leaves a record of the assumption, audience, set-up, pass line, result and the decision taken.
- Why: Without the record a team re-argues settled questions and cannot show its work.
- Applies to: research and process
- Check by eye: The record exists and a newcomer could tell what was learnt.
- Check by tool: none
- Severity when broken: minor
- Source: assumption testing article (tracking); Ch. 13 Show Your Work. Confidence high.

### Measuring impact

### DISCO-50 Instrument what the pass line needs
- Rule: A shipped flow records the events needed to evaluate its own assumptions and outcome: at minimum that the flow was started, that each assumption-bearing step was done, and that the value moment happened. It need not record everything.
- Why: The book's advice is to instrument the evaluation criteria first and resist measuring everything.
- Applies to: flows, feedback and state
- Check by eye: Ask "how will we know in two weeks whether this worked?" and whether the answer needs data that is being collected.
- Check by tool: Capture network and analytics calls during a walkthrough; check an event fires at start, at each key step and at success, and that they share an identifier that lets them be joined.
- Severity when broken: major
- Source: Ch. 11 Measuring Impact. Confidence high.

### DISCO-51 Measure the real end, not the last click
- Rule: The success measure is the customer's actual result, even when it happens off-screen or later (the published page was visited, the invite was accepted, the booking happened). If the product cannot see it, the flow asks afterwards.
- Why: The book's example is following up to learn what came of an action the product only started; the last click is a proxy that can rise while value does not.
- Applies to: flows, feedback and state
- Check by eye: Name the event that proves value. If it lies beyond the product's sight, look for a follow-up (email, later prompt).
- Check by tool: Presence of a downstream event or a follow-up message tied to the flow.
- Severity when broken: major
- Source: Ch. 11. Confidence medium (example recalled from the book).

### DISCO-52 Decide whether to count people or actions
- Rule: The metric states its unit. Count actions only when one person doing it many times is worth as much as many people doing it once; otherwise count people.
- Why: An action count can be driven by a few heavy users and hide that most customers never reached value.
- Applies to: research and process
- Check by eye: Read the metric definition; look for "number of X" with no "of customers who".
- Check by tool: Compare the event total with distinct users for the same event; a large ratio means the unit matters.
- Severity when broken: minor
- Source: Ch. 11. Confidence medium (from summary).

### DISCO-53 Verify the outcome moved, and why
- Rule: After release, the review compares the product outcome with its pass line and, when a flow is used but the outcome is flat, reopens the viability link rather than declaring success on usage.
- Why: Adoption is a traction metric; the book's anti-pattern is fixing on assumption tests and features and losing sight of the outcome at the root of the tree.
- Applies to: research and process
- Check by eye: A post-release note that names the outcome metric before and after, not only feature usage.
- Check by tool: Dashboard or query for the outcome metric by cohort (exposed and not exposed) where available.
- Severity when broken: major
- Source: Ch. 11 anti-patterns; Ch. 3. Confidence high.

### DISCO-54 Prefer a small live trial to a full build for viability
- Rule: When the riskiest assumption is about business impact, the proposed test is a one-off pilot or a manual version for a small group, before the full solution is built.
- Why: The book describes a one-time pilot as a way to measure business impact, and discovery merging into delivery as prototypes reach live users in growing groups.
- Applies to: research and process
- Check by eye: Ask whether the result could be produced by hand for ten customers first.
- Check by tool: Feature-flag or cohort gating present for the flow.
- Severity when broken: minor
- Source: Ch. 11. Confidence medium.

### Running the review itself

### DISCO-55 Show the line of reasoning, not only the verdict
- Rule: A review finding is presented as outcome, need, the step in the flow, the assumption, the evidence, the proposed test. A bare "this is confusing, change it" fails.
- Why: Leading with conclusions invites a contest of opinions; showing the work lets others find the weak link and add what they know.
- Applies to: research and process
- Check by eye: Each major finding carries the chain; a reader can disagree with a specific link.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 13 Show Your Work. Confidence high.

### DISCO-56 Treat the reviewer's own view as an assumption
- Rule: The reviewer marks which findings rest on observed behaviour or measurement and which are the reviewer's inference, and offers a test for the second kind when stakes are high.
- Why: A review map or opinion treated as true without testing is the same mistake the book warns teams about; reviewers are subject to confirmation bias and overconfidence too.
- Applies to: research and process
- Check by eye: Findings carry a confidence or evidence label.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 4 anti-pattern (treating the map as true), Ch. 5 on bias. Confidence medium (application to the reviewer is mine).

### DISCO-57 Place a pet idea on the tree instead of arguing
- Rule: When a design exists because a stakeholder wanted it, the review does not argue taste. It asks which need and outcome it serves, story maps it, and lists its assumptions like any other option.
- Why: The author's advice for handed-down solutions is to work backward into discovery and let the story map expose gaps.
- Applies to: research and process
- Check by eye: The finding names the need the idea would serve and the alternatives beside it.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 13 anti-patterns, Ch. 14; producttalk.org on stakeholder requests (search summary). Confidence medium.

### DISCO-58 Size the scrutiny to the risk and reversibility
- Rule: The depth of review and testing matches three things: how much risk the change carries, how much risk the organisation can bear, and how reversible the decision is. A cheap, reversible change ships and is measured; a costly or hard-to-undo one (pricing, data collection, destructive actions, anything public) gets tested first.
- Why: The author's readiness questions and the two-way door idea: speed on reversible decisions, care on one-way ones, and no waiting for perfect data.
- Applies to: research and process
- Check by eye: Ask "if this is wrong, what does it cost and how fast can we undo it?".
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 7 (two-way doors); OST guide (readiness to build). Confidence high.

### DISCO-59 Ask the two retrospective questions
- Rule: When a shipped flow surprises the team, the review records what was learnt that was unexpected and how it could have been learnt sooner, and turns the second answer into an assumption to test earlier next time.
- Why: These are the book's discovery retrospective prompts; they convert a miss into a habit.
- Applies to: research and process
- Check by eye: A post-release review includes both answers.
- Check by tool: none
- Severity when broken: minor
- Source: Ch. 14 Start Small, and Iterate. Confidence high.

## Review questions

1. What should customers do differently because this flow exists, and what number would show it?
2. Is that number a behaviour in the product, or a company figure, or only use of this feature?
3. Why do we believe that behaviour matters to the business, and is that known or assumed?
4. What need, in the customer's own words, does this answer? Could the need be met another way?
5. Who did we see or hear with this need, on what specific occasion?
6. How many customers have it, and how often?
7. What else did we consider for the same need, and why did this option win?
8. Step by step, what must each actor do to get the value, including steps outside the screen?
9. At each step, why would the customer be willing to do this now?
10. At each step, will they notice the control, understand it and have what it asks for?
11. What must the system, a third party or another person do for this to work, and what if they do not?
12. Could this harm anyone, who is left out, and what data are we taking that the task does not need?
13. Which two or three assumptions would sink this flow if false and have the least evidence?
14. For each of those, what is the smallest simulation of that one moment we could run this week, with whom?
15. What result, as a count of people out of how many, would make us change the design? Was that written before the test?
16. Is what we call evidence something customers did, or something they or we said?
17. Is the moment of value recorded, and are we counting people or actions?
18. After release, did the outcome move, or only usage of the feature?
19. If this is wrong, how costly is it and how quickly can it be undone?
20. What surprised us last time, and how could we have learnt it sooner?

## Anti-patterns

- Output as success: declaring a flow done because it shipped or because people clicked it.
- Traction metric as outcome: optimising use of one feature instead of the behaviour it was meant to change.
- Too many outcomes, or ping-ponging between them: one screen pulled toward several goals.
- Outcome at any cost: moving the number by working against the customer.
- Company-framed opportunity: a business goal written as if it were a customer need.
- Solution in disguise: a "need" that only the proposed feature can satisfy.
- Made-up opportunity: a need nobody has been seen or heard to have.
- Overreacting to one voice: a prominent feature built on one interview, sales call or ticket.
- Feature request taken literally: building the request rather than the need behind it.
- Vague opportunity: a feeling, theme or design guideline standing in for a need.
- Effort-first prioritisation: dropping a real need because the first fix imagined is hard.
- Build trap: working down a ranked feature list with no target need and no limit on work in progress.
- Single-solution thinking: asking "will this work?" of one idea instead of comparing three.
- Variations posing as alternatives: three versions of the same idea.
- First idea shipped: the backlog item built as written.
- Orphan solution: a feature that does not answer the target need.
- Too few assumptions, or all of one kind: only usability, or only feasibility.
- Negative or vague assumption: written as a worry, or too loose to test.
- Skipped ethics: no look at harm, exclusion or data use.
- Testing the whole idea: build first, learn later.
- Over-built simulation: a test more elaborate than the moment it examines.
- No line in the sand: success defined after seeing the result, or as a percentage of a tiny sample.
- Wrong audience: testing with colleagues or with people who lack the need.
- Asking instead of observing: "would you use this?".
- One-test verdict: approving or killing a design on a single result.
- Shallow learning: noting that customers pushed back without finding out why.
- Measuring everything: instrumentation with no question behind it.
- Unverified link: never checking that the product outcome moves the business outcome.
- Map treated as truth: an experience map, story map or review opinion never checked against customers.
- Telling instead of showing: delivering conclusions without the reasoning that led to them.
- Batch research: a large study once a quarter in place of small weekly contact.
- Waiting for more data: delaying a reversible decision.

## Dated or contested

- Three solutions for every opportunity. The author softens this herself: comparison matters most when the solution is risky, differentiating or novel. For table-stakes work with a well-established pattern, a reviewer can accept one conventional solution and ask only whether a simpler one was ruled out. Do not block a routine form on the absence of three concepts.
- Small-sample pass lines. Counts such as 3 of 10 are a risk screen, not a measurement; researchers in the quantitative tradition dispute drawing any rate from samples this small, and the author agrees these tests do not establish truth. Use them to catch gross failures early and use live data or a properly powered experiment before quoting a rate or making an irreversible call.
- Unmoderated tests and one-question surveys as the main tools. They are fast but suffer from panel quality, professional testers and inattentive answers, which has worsened since the book was written. Screen participants for the real need and prefer the product's own customers recruited in-product.
- The product trio does the research itself. Research specialists dispute that weekly interviewing by product managers and designers matches trained research for rigour. For review purposes the point that survives is the kind of evidence (specific past behaviour, observed action), whoever gathers it.
- Story-based interviews over direct questions. The book discourages asking customers what they want or would do. Other methods (jobs-to-be-done switch interviews, surveys of importance and satisfaction, usability benchmarks) are complements, not contradictions; a review may accept their evidence while keeping the book's caution about speculation.
- Opportunity solution trees as the single frame. Critics note the tree suits incremental work on an existing product better than new-product bets or platform and infrastructure work, and that it can become an artefact maintained for its own sake. A review needs the line of reasoning (outcome, need, solution, assumptions), not the diagram.
- Traction metrics. The book treats feature adoption as too narrow for discovery, yet for a new feature it is often the only early signal available. Use adoption as a leading check that the usability and desirability assumptions hold, and still require the product outcome later (DISCO-53).
- Effort excluded from opportunity ranking. Small teams often cannot ignore cost. Keep the rule in its narrow form: do not let effort hide a real need from the findings; weigh it when comparing fixes.
- AI-built prototypes. Since publication, working prototypes have become cheap to produce, which blurs the book's line between a simulated moment and a full build. The rule still holds in the form "one assumption, one pass line, one or two days"; a quickly generated full prototype tested as a whole is still a whole-idea test.
- Ethics coverage. The book's ethical prompts are brief. For data protection, consent and accessibility, apply the specific standards (GDPR and similar law, WCAG) from other resources; this ruleset only ensures the question is asked.
- Scope of this ruleset. Nothing here judges visual or interaction craft. A flow can pass every DISCO rule and still be badly laid out; pair these rules with the craft-focused resources.
