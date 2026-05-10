# Use Cases: Engineering And Product Teams

Date: 2026-05-10
Task: TASK-012A-use-cases-engineering-product
Scope: Company Brain / Company OS scenarios for engineering and product teams

## Framing

Company Brain should feel like the company's second brain: institutional memory that compounds, a living knowledge graph of decisions and constraints, and an adaptive organization layer that changes what people and agents do next.

The strongest scenarios are not "ask the company anything." They are painful moments where a reasonable person or agent is about to do the wrong work because the company forgot why the current state exists. MidBrain intervenes by recovering the context trace, marking stale paths, and turning memory into an executable brief, skill, or preflight warning.

## Scenario 1: The Stale Ticket Trap

Persona: Maya, senior product engineer on an ingestion team.

Painful moment: Maya is asked to implement "direct database sync for all workspaces" from an old Linear ticket. It looks urgent and technically simple, but she has a vague memory that legal or enterprise sales objected to it.

Current workaround: She searches Slack, asks two engineers, scans meeting notes, and waits for the product manager to confirm whether the ticket is still valid. Half a day disappears before coding starts.

MidBrain intervention: Company Brain preflights the ticket against the living context graph. It flags direct sync as an eliminated path, cites the meeting where audit scope made it unsafe, links the support note that created the enterprise requirement, and generates a corrected worker brief for scoped connector ingestion.

Measurable outcome: Prevents one stale implementation, saves 4 to 8 engineering hours of clarification, and turns a one-line ticket into a complete agent-ready brief in under 30 seconds.

Demo value: This is the cleanest before/after demo. Without MidBrain, a plausible stale ticket causes wrong work. With MidBrain, institutional memory blocks the task and produces the right next action.

## Scenario 2: The Reopened Decision

Persona: Anton, engineering manager trying to accelerate sprint planning.

Painful moment: During planning, a new engineer proposes reopening a previously rejected architecture option because it appears cheaper than the current plan. The team cannot immediately remember whether the option was rejected for performance, security, cost, or politics.

Current workaround: Anton delays the decision, assigns someone to reconstruct the history, and risks either repeating old debate or blindly trusting whoever remembers loudest.

MidBrain intervention: Company Brain shows the decision trace: the option was tested, failed enterprise audit requirements, and was superseded by a scoped design after a customer escalation. It marks the old path as eliminated, shows the owner who approved the replacement, and updates the sprint brief with forbidden actions.

Measurable outcome: Reduces repeated architecture debate from a 45-minute planning detour to a 2-minute evidence review and prevents a rejected option from entering sprint scope.

Demo value: Shows the company's memory compounding. The organization does not just store a decision; it remembers why the decision happened and keeps future teams from paying the same tax again.

## Scenario 3: The Hidden Config Bug

Persona: Priya, platform engineer rotating onto an integration she has never touched.

Painful moment: Priya needs to update an integration config. Documentation says the setup is "working," but older snippets contain a config field that once caused runtime failure.

Current workaround: She copies from the nearest doc, runs tests, hits a confusing failure, searches old pull requests, and eventually discovers that the field name changed after a bug fix.

MidBrain intervention: Company Brain recognizes the integration touchpoint and loads the relevant process memory. It warns that the old config field is a known bug, identifies the verified field, explains the correction, and adds a verification step to the worker brief.

Measurable outcome: Avoids a repeated configuration failure, cuts onboarding time for the rotation by 1 to 2 hours, and raises the chance that the first PR passes integration checks.

Demo value: Makes MidBrain concrete for engineers. It is not summarizing docs; it is preserving a corrected assumption and converting it into a guardrail before work starts.

## Scenario 4: The PM Spec That Misses The Constraint

Persona: Lena, product manager writing a spec for a customer-requested admin feature.

Painful moment: Lena drafts a spec from the latest customer call and roadmap note. The user problem is correct, but she misses a security constraint discovered during a previous implementation attempt.

Current workaround: Engineering review catches the gap late, sends the spec back, and the team loses momentum while product, design, and security re-align.

MidBrain intervention: Company Brain scans the draft spec against the context graph. It flags the missing constraint, cites the incident and security review that created it, suggests acceptance criteria, and generates a revised spec section with non-negotiable boundaries.

Measurable outcome: Reduces spec rework by one review cycle, prevents a security exception from being rediscovered late, and improves spec completeness before engineering estimation.

Demo value: Shows Company Brain as an adaptive organization layer for product work. The system catches what the PM could not reasonably hold in working memory and strengthens the spec before it becomes expensive.

## Scenario 5: The Agent With Too Little Context

Persona: Carlos, founder-operator assigning a headless coding agent.

Painful moment: Carlos wants to dispatch an agent quickly, but the task is underspecified: "finish OAuth onboarding." The agent may touch the wrong files, revive a rejected flow, or miss the reason the current workaround exists.

Current workaround: Carlos manually writes a long prompt, adds warnings from memory, searches old status notes, and still worries that the agent will miss a crucial exception.

MidBrain intervention: Company Brain performs agent preflight. It asks the context trace what "OAuth onboarding" currently means, recovers rejected approaches, active constraints, owners, target files, forbidden actions, and verification commands, then emits a worker contract.

Measurable outcome: Turns a risky one-line delegation into an executable task brief in under a minute and reduces agent clarification loops or off-scope edits.

Demo value: Directly matches the hackathon story: one operator can run a larger agent team because the company's second brain packages institutional memory into safe, narrow work.

## Scenario 6: The Release Risk Nobody Connects

Persona: Niko, release lead preparing a Friday deploy.

Painful moment: Three changes look individually safe: a connector update, a permissions refactor, and a new admin toggle. Nobody notices that together they touch the same enterprise audit promise.

Current workaround: Niko scans release notes, asks owners in Slack, and relies on memory during a rushed go/no-go meeting.

MidBrain intervention: Company Brain builds a release preflight from the living knowledge graph. It connects the three changes to the same audit-scope constraint, surfaces the customer promise behind it, and adds a required verification checklist before release approval.

Measurable outcome: Catches a cross-ticket release risk before deploy, reduces go/no-go ambiguity, and creates a reusable release skill for future audit-sensitive changes.

Demo value: Shows a company brain as more than task search. The graph connects scattered work artifacts into an operational map that changes release behavior.

## Scenario 7: The Customer Escalation That Should Update The Roadmap

Persona: Amara, product lead handling enterprise feedback.

Painful moment: A customer escalation reveals that the current feature direction solves the wrong part of the workflow. The insight is captured in a support note, but it may never reach the roadmap or engineering brief.

Current workaround: Amara writes a summary, posts it in Slack, tags a PM, and hopes it is remembered when prioritization happens two weeks later.

MidBrain intervention: Company Brain links the support note to active roadmap items, prior assumptions, affected personas, and open engineering plans. It marks one assumption as corrected, suggests a roadmap update, and creates a follow-up task with evidence and measurable customer impact.

Measurable outcome: Converts customer learning into roadmap change within the same day, reduces lost feedback, and provides traceable evidence for why priority changed.

Demo value: Expresses "institutional memory that compounds" for product teams. The organization learns from new evidence and adapts its plan instead of leaving insight trapped in a thread.

## Scenario 8: The Onboarding Engineer In A Moving System

Persona: Zoe, new full-stack engineer joining a fast-moving product area.

Painful moment: Zoe needs to make her first useful change, but the official docs are partly stale and the real operating rules live across old pull requests, incident notes, and decisions from people she has not met.

Current workaround: She schedules onboarding chats, reads docs in chronological confusion, and asks basic questions that senior teammates have answered many times.

MidBrain intervention: Company Brain generates an onboarding trace for the product area: current architecture, eliminated paths, corrected assumptions, owners, known failure modes, and "do not repeat" rules. It also generates a first-task brief that is safe for a new engineer.

Measurable outcome: Shortens time-to-first-safe-PR by 1 to 2 days, reduces senior interruption, and turns onboarding from oral tradition into compounding institutional memory.

Demo value: Shows the human side of the company OS. The living knowledge graph helps a person understand not only what exists, but why the system became this way and how to act safely inside it.

## Scenario Pattern Summary

Reusable demo pattern:

1. A human or agent is about to act from incomplete context.
2. Current tools force search, Slack archaeology, meetings, or oral tradition.
3. MidBrain recovers the trace behind the current state.
4. Company Brain marks stale, eliminated, corrected, active, and unresolved knowledge.
5. The system changes behavior through a warning, corrected brief, spec patch, checklist, or skill.
6. The measurable value is avoided wrong work, faster delegation, better specs, safer releases, or faster onboarding.

Best scenarios for the hackathon demo:

- Primary: Scenario 1, the stale ticket trap.
- Secondary: Scenario 5, the agent with too little context.
- Expansion: Scenario 6, the release risk nobody connects.

These three make the Company Brain image direction tangible: the company's second brain remembers, connects, adapts, and turns prior learning into safer future execution.
