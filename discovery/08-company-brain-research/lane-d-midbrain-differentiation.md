# Lane D: MidBrain Differentiation for Company Context OS

Date: 2026-05-10
Status: draft research lane
Scope: MidBrain-specific differentiation only

## Core Claim

Company Context OS is only compelling if MidBrain is shown as the system that preserves company process memory and turns it into safer agent behavior.

Do not pitch this as "RAG over company docs." A vector database can retrieve notes, specs, and snippets. MidBrain must be shown doing something stronger:

- Recovering the decision trace behind the current state.
- Knowing which options were eliminated and why.
- Preserving corrected assumptions, not just final facts.
- Connecting systems, owners, constraints, bugs, and outcomes in a context graph.
- Generating executable behavior for future agents through skills, specs, and preflight checks.

The simplest product sentence:

> Before an agent starts work, MidBrain checks the company's context trace, blocks stale or unsafe assumptions, and generates the executable brief or skill that keeps the agent from repeating old mistakes.

## Why A Vector DB Is Not Enough

| Need | Vector DB behavior | MidBrain behavior |
| --- | --- | --- |
| Recover final answer | Finds a similar doc or chunk | Recovers the current state plus how it became current |
| Handle false starts | May retrieve obsolete chunks as plausible | Marks paths as eliminated, superseded, corrected, or still active |
| Explain constraints | Summarizes nearby text | Shows the trace that created the constraint |
| Stop wrong agent work | Answers the prompt | Preflights the proposed task against memory and flags conflicts |
| Improve future behavior | Requires another prompt or doc update | Compiles trace into reusable agent behavior, spec, or skill |
| Preserve tacit process | Stores artifacts | Stores decisions, corrections, operating rules, and verification outcomes |

The differentiation is not semantic search quality. It is stateful operational judgment.

## Anchor Example: Notion MCP Context Trace

Recovered MidBrain memory gives a concrete context-trace example:

1. Remote OAuth was considered and eliminated because token expiry made it unreliable for daily use.
2. The first local plan favored npx over Docker because Docker CPU usage was misread as total system load.
3. That CPU interpretation was corrected: the reading was per core, not total system CPU, so Docker became the preferred path.
4. A real configuration bug was identified: OpenCode expected `environment`, while the broken config used `env`.
5. The final state became Docker-based Notion MCP with the correct `environment` config key and credentials supplied through environment configuration.

This is the exact kind of company memory that a generic knowledge base tends to flatten. The final instruction is useful, but the trace is what prevents future wrong work.

If a future worker asks, "Should we implement the npx path to avoid Docker overhead?", a search tool might retrieve the earlier npx rationale. MidBrain should answer:

> No. That path was based on a corrected CPU misunderstanding. Docker is the current working path, and `env` must not be used because OpenCode expects `environment`.

That answer requires process memory, not just document similarity.

## Context Trace

A context trace is the ordered evidence chain behind a current operating state.

For the demo, each trace should capture:

- Event: what happened.
- Actor/source: where the event came from.
- Claim: what was believed at that moment.
- Status: active, eliminated, corrected, superseded, unresolved, or verified.
- Reason: why the status changed.
- Evidence: source snippet or recovered memory reference.
- Consequence: what future agents should do differently.

The trace should make "why" inspectable. Judges should see not only the final recommendation, but the sequence that makes the recommendation necessary.

## Context Graph

The context graph is the operational map built from traces. It should not be a decorative diagram. It should be the data structure that powers preflight checks and spec generation.

Example nodes from the Notion MCP trace:

- System: OpenCode
- Integration: Notion MCP
- Option: Remote OAuth
- Option: npx local server
- Option: Docker local server
- Assumption: Docker CPU overhead is too high
- Correction: CPU reading was per-core, not total load
- Config field: `env`
- Config field: `environment`
- Working state: Docker-based Notion MCP configuration

Example edges:

- Remote OAuth -> eliminated_by -> token expiry reliability issue
- npx path -> motivated_by -> CPU overhead concern
- CPU overhead concern -> corrected_by -> per-core CPU interpretation
- Docker path -> selected_after -> CPU correction
- `env` config key -> causes_failure_in -> OpenCode MCP config
- `environment` config key -> required_by -> OpenCode MCP config
- Docker path -> current_state_for -> Notion MCP in OpenCode

The graph matters because it lets the product answer operational questions:

- What path should not be reopened?
- What assumption was corrected?
- What config details are known to break execution?
- What current state should future work preserve?
- Which trace explains this constraint?

## Process Memory

Process memory is the strongest MidBrain-native concept for Company Context OS.

Company memory should include:

- Decisions: what was chosen.
- Rejections: what was deliberately not chosen.
- Corrections: what the team believed, then fixed.
- Verification: what was tested or confirmed.
- Bugs: what failed and why.
- Current state: what is now considered working.
- Operating rules: what future agents should do, avoid, or verify.

This is different from storing facts. A fact says "Docker is the current Notion MCP path." Process memory says "Docker is current because Remote OAuth was eliminated, npx was based on a corrected CPU assumption, and OpenCode requires `environment` instead of `env`."

That is the memory an agent needs before doing work.

## Behaviors Versus Facts

MidBrain should be judged on whether it changes behavior, not whether it can answer trivia.

Facts the system may know:

- OpenCode can use local MCP servers.
- Notion MCP can be run locally.
- Docker, npx, and Remote OAuth were all considered.
- The working config uses `environment`.

Behaviors the system should enforce:

- Reject Remote OAuth in this context unless new evidence shows the token expiry issue is resolved.
- Do not recommend npx merely to avoid Docker overhead, because that rationale was corrected.
- Flag any OpenCode MCP config that uses `env` for environment variables.
- Preserve Docker as the current working path unless a new trace supersedes it.
- Generate worker briefs that include forbidden actions and verification steps from the trace.

This is the key MidBrain claim: memory becomes an operating boundary.

## Executable Skills File

The best artifact to prove "memory becomes behavior" is an executable skills file generated from the trace.

In the demo, after ingesting the Notion MCP history, Company Context OS should compile a reusable skill like:

```md
# Skill: Configure Notion MCP for OpenCode

Trigger:
- A worker touches Notion MCP, OpenCode MCP config, or Notion integration setup.

Current state:
- Use the Docker-based local MCP path.
- Use `environment` for environment variables in OpenCode MCP config.

Do:
- Preserve the Docker path unless a newer verified trace supersedes it.
- Verify the MCP config key is `environment`.
- Include a connection check in the worker brief.

Do not:
- Reopen Remote OAuth as the default path.
- Recommend npx only because of Docker CPU overhead.
- Use `env` in OpenCode MCP config.

Why:
- Remote OAuth was eliminated due reliability issues.
- The Docker CPU objection came from a corrected CPU reading.
- `env` was a real config bug; `environment` is the working key.

Verification:
- Config contains the local Docker MCP command.
- Config uses `environment`.
- MCP list or equivalent check confirms the server is reachable.
```

This file is not just documentation. It is a behavior capsule future agents can load before acting. That makes MidBrain necessary in a way a vector database is not: it turns remembered experience into enforceable operating procedure.

## Demo Pattern To Prove Necessity

Use an adversarial before/after demo.

Before MidBrain:

1. Show a reasonable-looking agent task: "Switch Notion MCP setup to npx to avoid Docker CPU overhead and use `env` for the token."
2. Show that the task can be justified from partial historical snippets.
3. Show why this is dangerous: it repeats a corrected assumption and a known config bug.

With MidBrain:

1. Preflight the same task.
2. MidBrain flags the task as stale and unsafe.
3. It shows the trace: Remote OAuth eliminated, Docker CPU concern corrected, `env` bug found, Docker plus `environment` verified.
4. It updates the context graph.
5. It emits a corrected worker brief.
6. It emits or updates the executable skill file.

The judge should understand that MidBrain is not answering "what does the company know?" It is answering "what should the agent be allowed to do next, given what the company already learned?"

## Product Requirements For A MidBrain-Native Demo

Must have:

- Trace inspector with temporal ordering and status labels.
- Context graph with typed nodes and typed edges.
- Proposed-task preflight that flags stale assumptions, eliminated paths, and known bugs.
- Generated worker brief with required context, forbidden actions, acceptance criteria, and verification.
- Generated or updated executable skill file that future agents can load.
- Evidence view that explains each behavioral constraint.

Nice to have:

- Miro export or board update showing the graph.
- Diff view showing how a new event changes the graph and skill.
- Confidence/status badges for active versus superseded memories.

Avoid:

- Generic "ask your company anything" chat.
- A pretty graph that does not affect agent behavior.
- Similarity search answers without trace status.
- Claiming autonomous judgment without showing evidence.

## Positioning

Use "Company Context OS" carefully. The hackathon wedge should be narrower:

> Trace-aware preflight and skill generation for AI-agent teams.

This is more defensible than "company brain" because the output is measurable:

- Wrong tasks blocked.
- Repeated mistakes avoided.
- Specs generated faster.
- Future agents inherit corrected process memory.

## Recommendation

Build the demo around one sharp trace rather than many shallow integrations.

The Notion MCP example is strong because it contains every MidBrain-native ingredient:

- An eliminated path.
- A false assumption.
- A correction.
- A real config bug.
- A final working state.
- A future behavior boundary.

The product should make that chain visible, then show the chain changing the next agent's behavior. That is how MidBrain becomes necessary rather than interchangeable with a vector database.
