# Idea Evaluation: MidBrain Company Context OS

Date: 2026-05-10
Phase: New idea map
Status: maybe strong, but only if narrowed hard
Best track: Agents Track
Sponsor fit: Miro optional, useful only as a collaboration surface

## Summary Verdict

This is the most strategically aligned MidBrain idea if the wedge is not "company search" or "chat with docs." The real wedge is a context-trace engine that prevents AI agents and teams from doing wrong work, then turns recovered company knowledge into executable specs.

The idea should survive only if the demo proves a closed loop:

1. Company events are captured.
2. MidBrain preserves the decision chain, including eliminated paths and corrections.
3. The system flags a proposed task as wrong or incomplete.
4. It generates a worker-ready spec that an agent can execute.
5. Miro optionally shows the living map for humans.

If the demo is only a searchable company knowledge base, kill it.

## Problem

AI automation fails inside companies because the most important operating knowledge is not in one clean source. It is scattered across Slack, email, meetings, support threads, tickets, Notion pages, GitHub, databases, and people's heads.

The missing primitive is not another search box. It is a living map of how the company works, why decisions were made, what options were eliminated, what assumptions were corrected, what systems are connected, and what the current working state is.

This matters more as companies use AI agents. Agents can execute quickly, but they also amplify stale context, wrong assumptions, and incomplete briefs. A company with no persistent intelligence layer has an open loop: work happens, lessons are learned, decisions change, but future agents do not reliably inherit the trace.

## User

Primary user: AI-native startup operators and engineering/product leaders at roughly 10 to 100 person companies that already use agents or AI-heavy workflows to ship software, support customers, or run internal operations.

Best early persona: the person who writes specs, assigns agent work, reviews PRs, answers repeated context questions, and gets pulled into "why are we doing this again?" threads.

Do not position the first wedge for generic enterprise knowledge management. The pain must be wrong work, repeated context loss, and weak agent briefs in a fast-moving company.

## Painful Current Alternative

Current teams stitch context together manually:

- Search Slack, Notion, Linear, GitHub, email, and call notes separately.
- Ask the same senior person to explain the backstory again.
- Maintain stale Miro diagrams, decision logs, onboarding docs, and project briefs by hand.
- Use RAG chatbots over docs, which can answer what is written but usually miss why a decision changed.
- Hand-write agent prompts and specs from partial context.
- Discover contradictions only after an agent, engineer, or contractor has already done the wrong work.

The pain is not just finding a document. The pain is recovering the decision trace and knowing whether a proposed next action conflicts with what the company already learned.

## Proposed Wedge

Build a "Company Context OS" for agent-driven teams, but demo it as one narrow product:

Context Trace Inspector plus Spec Generator.

Inputs for the hackathon demo:

- Slack-style thread.
- Linear-style issue.
- GitHub-style PR or commit summary.
- Notion-style design note.
- Meeting transcript excerpt.
- Optional support/customer note.

Core behavior:

- Ingest events into MidBrain.
- Extract typed company context: decisions, systems, owners, constraints, eliminated options, corrections, unresolved questions, and current working state.
- Show a living operational map of the company/project.
- Let a user propose an agent task.
- Flag whether the task is unsafe, stale, underspecified, or contradicts prior context.
- Generate a worker-ready spec with required context, acceptance criteria, forbidden actions, and verification.

The wedge is not "ask anything about your company." The wedge is "before an AI agent does work, it checks the living company brain and turns the trace into a safe executable brief."

## Why MidBrain Matters

MidBrain matters only if it exposes context traces, not if it acts as another vector database.

Recovered MidBrain example: the Notion MCP setup trace preserved the actual decision chain. Remote OAuth was eliminated because of token expiry. Docker was initially rejected because a CPU reading was misread. That reading was later corrected. A real config bug was found: `env` versus `environment`. The final working state was Docker plus the correct `environment` key and a Notion internal integration token.

That is the product insight. A normal doc search might recover the final setup instructions. A living company brain must recover the path: what was tried, why it was rejected, what assumption was false, what bug mattered, and what final state is known to work.

For company AI automation, that distinction is critical:

- It can tell an agent "do not reopen this eliminated path."
- It can identify stale reasoning and corrected assumptions.
- It can explain why a spec has a constraint.
- It can preserve tacit operating knowledge across sessions, tools, and people.
- It can close the loop between work, learning, and the next action.

The hackathon demo should make this obvious by showing a proposed task that would be reasonable from current docs alone but wrong once the context trace is considered.

## Miro Role If Any

Miro should be a frontend and collaboration surface, not the intelligence layer.

Best Miro role:

- Visualize the living company map: systems, owners, decisions, dependencies, open loops, and active risks.
- Let a human inspect the trace behind a node.
- Show before/after state when a new event updates the map.
- Provide sponsor ecosystem leverage if Miro MCP can create or update a board reliably.

Bad Miro role:

- A manually maintained diagram.
- The main product.
- A decorative board that does not affect agent behavior.

Decision: use Miro only if the core loop works first. If Miro integration takes more than a small slice of build time, render the map in the app and treat Miro as optional export.

## Measurable Success Metrics

Demo metrics:

- Recovers a 4-step decision trace with eliminated option, false assumption, correction, config bug, and final state.
- Flags at least 3 of 3 proposed wrong-agent tasks in a seeded company fixture.
- Generates a worker-ready spec that includes required context, acceptance criteria, forbidden actions, and verification steps.
- Answers "why this constraint?" with trace evidence, not a generic summary.
- Updates the map after a new event within 60 seconds.
- Shows at least 10 typed nodes and 8 typed edges in the company map.

Product metrics if built beyond the hackathon:

- Reduction in repeated context questions to senior operators.
- Reduction in rework caused by stale or missing context.
- Percent of agent tasks that pass a preflight context check before execution.
- Percent of generated specs accepted without manual rewrite.
- Time from scattered source events to usable agent brief.

## Hackathon Demo Loop

1. Start with company chaos: show scattered Slack, Linear, GitHub, Notion, and meeting snippets for a product/engineering decision.
2. Ingest the sources into MidBrain and build the company context map.
3. Ask a natural question like "should the agent implement the npx path?"
4. The system answers no and shows the trace: the path was considered, a resource assumption was corrected, and the final working setup is Docker with the correct config key.
5. Propose a flawed agent task that ignores the trace.
6. The system flags the task as unsafe or stale and explains exactly which past event contradicts it.
7. Generate a corrected worker brief with required context, acceptance criteria, forbidden actions, and verification.
8. Optionally update a Miro board showing the current map, open loop, and final recommended next action.

The judge should leave understanding that MidBrain is not storing notes. It is preserving company operating memory that changes what agents are allowed to do next.

## Biggest Risks

- Scope explosion: "AI operating system for companies" is too broad for the hackathon.
- Commodity perception: judges may see it as RAG over Slack and Notion unless context traces are front and center.
- Weak user: "companies" is too vague; the buyer/user must be the person preventing wrong agent work.
- Data integration drag: real Slack, Linear, GitHub, Notion, and call integrations can consume the whole build.
- Synthetic fixture risk: a scripted data set may feel less real unless the demo is sharp and adversarial.
- Miro distraction: a beautiful board can hide a weak core loop.
- Evaluation ambiguity: "company brain" can sound useful without proving measurable impact.
- Privacy and permissions: company-wide capture raises serious governance concerns beyond the demo.

## Kill Criteria

Kill or park the idea if any of these are true:

- The core demo is just search, Q&A, or chat over company documents.
- The system cannot show a trace where a prior eliminated option or corrected assumption changes the next action.
- The proposed user remains "any company" instead of a specific operator managing AI-agent work.
- The Miro board becomes the main artifact instead of a consequence of the intelligence layer.
- The demo requires real enterprise integrations, credentials, or private data to be convincing.
- The generated spec is generic and would not materially reduce agent error.
- The measurable success story cannot be stated as reduced wrong work, faster spec creation, or fewer repeated context questions.

## Recommendation

Keep this idea in the pool as a top MidBrain-native candidate, but rename the hackathon wedge away from broad "Company Brain." Use something closer to:

Company Context OS: trace-aware preflight and spec generation for AI-agent teams.

The next action is to compare it against the Ambient Memory Command Bar, AI Walking Agent, and CoBe using the same problem/user/metric lens.
