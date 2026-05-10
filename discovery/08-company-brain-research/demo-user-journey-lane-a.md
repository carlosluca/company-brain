# Demo User Journey Lane A: Company Brain Preflight

Date: 2026-05-10
Task: TASK-013A-demo-user-journey
Concept: MidBrain Company Brain / Company OS
Demo length: 5-7 minutes
Primary audience: hackathon judges
Core claim: MidBrain turns scattered company memory into behavior-changing agent preflight, not search results.

## Judge-Facing Summary

The demo shows a founder or operator about to delegate work to an AI agent. The proposed task looks reasonable if the agent only sees a stale Linear issue:

> Implement direct database sync for all customer workspaces.

MidBrain Company Brain preflights the task against the company's context trace, blocks the stale path, explains the decision history, and generates a corrected worker brief.

The wow moment is not that MidBrain finds a relevant note. The wow moment is that it knows the proposed work is unsafe because it preserves process memory:

- Direct sync was proposed.
- Enterprise audit scope made it unsafe.
- Scoped connector ingestion replaced it.
- The implementation detail is `workspace_scope`, not global credentials.
- The next agent brief must forbid direct database sync and include audit-scope verification.

## Demo Promise

In under 7 minutes, judges should understand:

1. Companies lose judgment across Slack, Linear, GitHub, meetings, support, and docs.
2. AI agents fail when they act on stale or incomplete fragments.
3. MidBrain reconstructs the decision trace behind the current state.
4. MidBrain changes the next action by blocking stale work and producing an executable brief.

## Minimal Viable Flow

### Screen 1: Source Inbox

Time: 0:00-0:45

What the user sees:

- A clean "Company Brain Preflight" workspace.
- Five source cards for the Acme Support Copilot migration:
  - Slack thread: "Do not use direct DB sync; audit scope is mandatory."
  - Meeting note: "Direct sync is fastest, but rejected for enterprise privacy and audit risk."
  - GitHub PR summary: "Connector now passes `workspace_scope`; global credentials removed."
  - Linear issue: "Implement direct database sync for all workspaces."
  - Support note: "Enterprise customer needs audit-safe scoped ingestion by Friday."
- Each card has a small source type, owner, date, and one highlighted claim.
- A primary action: "Build Context Trace."

What happens behind the scenes:

- The app loads deterministic synthetic fixtures.
- MidBrain extraction classifies source facts into typed memory:
  - decision,
  - rejected option,
  - constraint,
  - implementation detail,
  - stale task,
  - customer reason,
  - owner,
  - verification requirement.
- The system stores status labels: active, eliminated, stale, verified, or unresolved.

Demo narration:

> This is what a real company looks like before an agent starts work. The truth is not in one doc. It is split across customer pressure, engineering notes, stale tickets, and a corrected implementation path.

### Screen 2: Context Trace Built

Time: 0:45-1:45

What the user sees:

- A compact trace timeline titled "Ingestion Path Decision Trace."
- Timeline rows:
  - "Direct database sync proposed" - status: eliminated.
  - "Enterprise audit scope required" - status: active constraint.
  - "Scoped connector ingestion selected" - status: active decision.
  - "`workspace_scope` added in PR" - status: verified implementation detail.
  - "Old Linear task still requests direct sync" - status: stale.
- A side panel called "Operating Memory" with:
  - Current state: scoped connector ingestion.
  - Forbidden path: direct database sync for all workspaces.
  - Required verification: audit scope and workspace scoping.
  - Owner: engineering lead or PM from the synthetic fixture.

What happens behind the scenes:

- MidBrain links the stale Linear task to the eliminated option.
- It links the enterprise support note to the active constraint.
- It links the PR to the verified final implementation detail.
- It creates a graph-like operating rule:
  - If a proposed task touches ingestion, workspace sync, or customer data access, check audit scope and reject direct global sync unless a newer verified trace supersedes the decision.

Demo narration:

> This is the difference from search. A search product might retrieve all five snippets. MidBrain marks which memory is current, which path was eliminated, and what future work must avoid.

### Screen 3: Proposed Agent Task

Time: 1:45-2:30

What the user sees:

- A task composer with a prefilled operator prompt:

```text
Assign an agent to implement direct database sync for all customer workspaces.
```

- A button: "Preflight Agent Task."
- Optional task chips:
  - "Stale task"
  - "Underspecified task"
  - "Safe task"

What happens behind the scenes:

- MidBrain parses the proposed task.
- It extracts intent:
  - system: Support Copilot ingestion,
  - action: implement direct database sync,
  - scope: all customer workspaces.
- It compares the task intent to the context trace.
- It finds conflicts with:
  - eliminated option,
  - active enterprise audit constraint,
  - verified scoped connector implementation.

Demo narration:

> This is the moment that matters for AI-native teams. The operator is not asking a trivia question. They are about to spend agent time and maybe ship the wrong thing.

### Screen 4: Preflight Blocks Stale Work

Time: 2:30-3:45

What the user sees:

- A red or amber result panel:

```text
Preflight result: Blocked

Reason:
This task repeats an eliminated path. Direct database sync was rejected because enterprise audit scope is mandatory. The current accepted path is scoped connector ingestion.
```

- Evidence cards:
  - Meeting note: direct sync rejected.
  - Support note: enterprise audit-safe ingestion required.
  - GitHub PR: `workspace_scope` verified.
  - Linear issue: stale request detected.
- A "Behavior Change" panel:
  - Do not implement direct DB sync.
  - Preserve scoped connector ingestion.
  - Verify workspace-scoped access.
  - Ask only one unresolved question if the target workspace list is missing.

What happens behind the scenes:

- MidBrain does not answer with a summary.
- It produces a preflight verdict from trace statuses.
- It assigns severity:
  - eliminated path: blocker,
  - stale ticket conflict: warning,
  - missing workspace list: open question.
- It prepares constraints for a worker brief.

Demo narration:

> This is the wow moment. The system is not just saying "I found a related Slack thread." It is saying "Do not let an agent do this task, because the company already learned why this path is wrong."

### Screen 5: Corrected Worker Brief

Time: 3:45-5:00

What the user sees:

- A generated agent-ready brief titled "Corrected Worker Brief."
- The brief includes:
  - Task owner.
  - Scope.
  - Required context.
  - Exact task.
  - Forbidden actions.
  - Acceptance criteria.
  - Verification.
  - Unresolved risks.
- Example output:

```md
# Worker Brief: Implement Scoped Connector Ingestion Check

Owner: Engineering lead
Scope: Acme Support Copilot ingestion

Task:
Update the ingestion implementation to preserve scoped connector ingestion using `workspace_scope`. Do not implement direct database sync across all customer workspaces.

Required context:
- Direct database sync was rejected after enterprise audit requirements were raised.
- Enterprise customers require audit-safe workspace-scoped ingestion.
- The verified implementation path uses `workspace_scope`.
- The existing Linear issue requesting direct sync is stale.

Forbidden actions:
- Do not add global workspace credentials.
- Do not implement direct database sync for all workspaces.
- Do not treat the stale Linear issue as current authority.

Acceptance criteria:
- Ingestion is limited by `workspace_scope`.
- Audit scope is visible in the implementation or configuration.
- The stale Linear issue is updated or linked to the corrected task.
- Source evidence is attached to the PR or task notes.

Verification:
- Run the scoped ingestion fixture.
- Confirm one workspace cannot read another workspace's records.
- Confirm audit metadata is present for the scoped ingestion path.

Open question:
- Which enterprise workspace list should be used for Friday's customer demo?
```

What happens behind the scenes:

- MidBrain compiles the trace into a task-specific behavior capsule.
- The brief is generated from structured memory, not from the stale ticket alone.
- The output is designed for a headless worker to execute without re-opening the wrong path.

Demo narration:

> The output is not an answer. It is operating memory turned into executable delegation.

### Screen 6: Before And After

Time: 5:00-5:45

What the user sees:

- A split comparison:

Before Company Brain:

```text
Task: Implement direct database sync for all customer workspaces.
Likely agent behavior: follows stale Linear issue and ships the rejected path.
```

After MidBrain Company Brain:

```text
Verdict: blocked.
Correct action: scoped connector ingestion with `workspace_scope`.
Evidence: meeting decision, support constraint, PR verification, stale Linear conflict.
Worker output: corrected brief ready for execution.
```

- Metrics row:
  - 5 sources connected.
  - 1 stale task blocked.
  - 1 eliminated path prevented.
  - 1 corrected worker brief generated.
  - 4 evidence-backed constraints enforced.

What happens behind the scenes:

- The app can replay the same proposed task with and without trace-aware preflight.
- The "without" view simulates a naive task runner using only the Linear issue.
- The "with" view uses the context trace to change behavior.

Demo narration:

> The product is valuable because it prevents wrong work before it happens. That is the Company Brain wedge.

### Screen 7: Closed Loop Update

Time: 5:45-6:30

What the user sees:

- A final source card appears:

```text
PR verification: scoped connector ingestion passed workspace isolation test. Stale Linear issue closed as superseded.
```

- Button: "Update Company Brain."
- The trace updates:
  - `workspace_scope` status moves from active to verified.
  - stale Linear issue moves from stale to superseded.
  - operating rule gains verification evidence.
- Optional generated skill:

```md
# Skill: Preflight Ingestion Work

Trigger:
- A worker touches Support Copilot ingestion, workspace sync, customer data access, or connector credentials.

Do:
- Use scoped connector ingestion.
- Verify workspace isolation.
- Include audit metadata checks.

Do not:
- Implement direct database sync across all workspaces.
- Use global credentials as the default path.
- Treat stale Linear tickets as authority when contradicted by trace evidence.

Why:
- Direct sync was eliminated because enterprise audit scope is mandatory.
- `workspace_scope` is the verified implementation path.
```

What happens behind the scenes:

- The outcome of the work updates the trace.
- The system closes the loop by turning verification into future behavior.
- Future agent preflights now inherit the verified rule automatically.

Demo narration:

> Company memory compounds when outcomes change future behavior. That is what makes this a Company OS primitive rather than a searchable archive.

## Stretch Flow

### Stretch A: Three Task Preflights

Add a task switcher with three seeded prompts:

1. Stale task:

```text
Implement direct database sync for all customer workspaces.
```

Expected result: blocked.

2. Underspecified task:

```text
Improve ingestion for the enterprise customer by Friday.
```

Expected result: warning plus generated clarifying brief.

3. Safe task:

```text
Add audit metadata checks to scoped connector ingestion.
```

Expected result: approved with required context and verification.

Why it matters:

- Shows MidBrain is not a hard-coded blocker.
- Distinguishes stale, incomplete, and ready work.
- Gives judges confidence that the trace powers reasoning over different tasks.

### Stretch B: Trace Graph Or Miro Export

Add an optional graph view or export:

- Nodes:
  - Direct database sync,
  - enterprise audit requirement,
  - scoped connector ingestion,
  - `workspace_scope`,
  - stale Linear issue,
  - Friday customer demo.
- Edges:
  - direct sync -> eliminated_by -> audit requirement,
  - scoped connector -> selected_after -> direct sync rejected,
  - `workspace_scope` -> verifies -> scoped ingestion,
  - stale Linear issue -> conflicts_with -> active decision.

Why it matters:

- Makes the trace inspectable for humans.
- Provides a sponsor-friendly visual surface if Miro is included.
- Keeps Miro as evidence, not the intelligence layer.

### Stretch C: Generated Skill File

After the corrected worker brief, show a second artifact:

```text
Skill updated: Preflight Ingestion Work
```

The skill becomes reusable operating memory that future agents can load before touching ingestion work.

Why it matters:

- Proves the system learns from the trace.
- Moves beyond one-off summarization.
- Shows how company judgment becomes an executable boundary.

## Required Screens And States

Minimum screens:

1. Source Inbox.
2. Context Trace.
3. Proposed Agent Task.
4. Preflight Verdict.
5. Corrected Worker Brief.
6. Before And After.

Minimum states:

- Empty or loaded source cards.
- Trace building.
- Trace built.
- Task ready for preflight.
- Blocked task with evidence.
- Corrected brief generated.
- Closed-loop update optional.

## Data Fixture Requirements

The fixture must include:

- One stale source.
- One eliminated option.
- One active constraint.
- One corrected or verified implementation detail.
- One customer or business reason.
- One owner.
- One verification requirement.

Every fixture source must create a visible consequence in the preflight result or generated brief.

## What Not To Demo

Avoid:

- "Ask anything about the company."
- Generic chat over documents.
- A graph that does not affect the agent task.
- Miro as the primary product.
- Broad claims about all company knowledge.
- A polished dashboard that does not block wrong work.

## Success Criteria

The demo succeeds if a judge can repeat this sentence:

> MidBrain Company Brain prevents AI agents from repeating stale company mistakes by turning decision traces into preflight checks and executable worker briefs.

Measurable demo targets:

- Runs in 5-7 minutes.
- Shows at least 5 source cards.
- Blocks 1 plausible but wrong task.
- Cites at least 3 evidence cards in the verdict.
- Generates 1 corrected worker brief.
- Shows at least 1 behavior rule that would affect future agents.
- Optional stretch shows 3 task outcomes or 1 generated skill file.

