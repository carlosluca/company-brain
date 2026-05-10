# Concept One-Pager: Company Brain Preflight

Date: 2026-05-10
Phase: Project One product lock
Status: locked wedge

## Decision

Build **Company Brain Preflight** as the Project One hackathon MVP.

The wedge is locked because it turns the broad Company Brain / Company OS vision into one visible, judge-friendly product moment:

> Before a human assigns an AI agent a task, Company Brain checks the company's context trace, catches stale or unsafe assumptions, and generates a corrected worker brief plus a reusable lesson.

This is the right MVP because it proves that company memory changes behavior. It is not a dashboard, not enterprise search, and not chat with documents. It is memory entering the flow of work at the moment a person is about to delegate.

## Product Promise

Company Brain helps AI-native teams stop repeating old mistakes.

When someone is about to assign work to an agent, the system preflights the task against the company's living context trace:

- what was tried,
- what was rejected,
- why it was rejected,
- what changed,
- what is currently true,
- what future work must avoid,
- and what the agent should do instead.

The output is operational: a corrected worker brief with required context, forbidden actions, acceptance criteria, verification, and an optional reusable guardrail or skill.

## Primary User

Maya, a PM/operator at a B2B SaaS company, is about to delegate implementation work to an AI engineering agent.

She sees a plausible ticket:

> Implement direct database sync for all enterprise workspaces.

The task looks reasonable, but it is stale and unsafe. The company already learned that enterprise imports require audit-scoped ingestion, global credentials were rejected, and the accepted implementation path is scoped connector ingestion with `workspace_scope`.

Maya should not have to remember every Slack thread, meeting decision, PR, customer escalation, and stale Linear ticket. The company should remember for her.

## Core Product Moment

1. Maya enters the proposed agent task into a quiet workbench.
2. Company Brain runs a preflight against the context trace.
3. It stops the task: "This task is stale and unsafe."
4. It cites the trace evidence:
   - support escalated audit scope,
   - meeting eliminated direct DB sync,
   - global credentials were rejected,
   - GitHub verified `workspace_scope`,
   - the Linear ticket is stale.
5. It generates the corrected worker brief:
   - implement scoped connector ingestion,
   - preserve audit trail,
   - forbid direct DB sync and global credentials,
   - test the customer import path,
   - update the trace after verification.
6. It compiles a reusable lesson: "Preflight enterprise ingestion tasks against audit-scope constraints."

## Why This Wins

Company Brain is a big vision, but judges need one crisp product behavior. Preflight gives them that behavior.

It proves:

- MidBrain matters because the product needs process memory, not just semantic retrieval.
- Agents matter because the output is an agent-ready brief or skill.
- The HCI is differentiated because memory appears at the point of work, not as another dashboard.
- The demo is concrete because a wrong task becomes a better task in under five minutes.

The category claim is:

> Operational memory infrastructure for AI-native companies.

The hackathon proof is:

> A company can remember enough to stop an AI agent from doing the wrong work.

## HCI Constraint

Company Brain must feel ambient.

The first surface is not a company dashboard. It is a focused action surface for one imminent task:

- one primary input: "What are you about to do?",
- subtle company-state indicator,
- trace only appears when needed,
- warnings are evidence-bound,
- the main output is an agent-ready brief,
- dashboards are secondary for debugging and review.

The experience should feel like a preflight checklist, not a knowledge portal.

## MVP Scope

The MVP includes one deterministic simulated company scenario:

- synthetic Acme AI source deck,
- normalized trace facts,
- trace edges and statuses,
- three proposed task cases,
- preflight classification,
- evidence-bound stop/warn/ready explanation,
- corrected worker brief,
- reusable lesson or skill output,
- focused workbench UI for the demo.

The primary case:

> Bad task: "Implement direct database sync for all enterprise workspaces."

Expected outcome:

> Block or strong stop. Generate a scoped connector ingestion brief.

Secondary cases:

- underspecified task: "Build the enterprise import flow."
- safe task: "Add status UI for scoped connector imports."

## Non-Goals

- No generic company search.
- No chat-with-docs demo.
- No broad dashboard as the primary surface.
- No live OAuth or production connector work before the core loop works.
- No attempt to cover every company workflow.
- No implementation before specs and atomic tasks exist.

## Demo Narrative

1. "This company is about to assign an AI agent a task."
2. "The ticket looks reasonable."
3. "But the company already learned this is the wrong path."
4. "Those lessons are scattered across Slack, meetings, GitHub, support, and stale docs."
5. "Company Brain reconstructs the trace."
6. "When Maya tries to assign the task, it stops her."
7. "It does not just say no. It explains what changed and writes the correct worker brief."
8. "Then it compiles the lesson, so the next person or agent inherits it."

## Success Criteria

The concept is successful if the demo:

- catches all three seeded task states: blocked, needs clarification, ready,
- recovers at least five trace facts,
- cites evidence for every warning,
- generates one usable worker brief,
- creates or updates one reusable lesson or skill,
- completes the core journey in under five minutes,
- makes the product feel like memory in the workflow, not a dashboard.

## Risks

The biggest risk is collapsing back into a knowledge dashboard. Avoid that by making the preflight and worker brief the center of gravity.

The second risk is sounding like generic enterprise AI search. Avoid that by leading with stale-assumption prevention and trace-aware agent delegation.

The third risk is overbuilding integrations. Avoid that by using synthetic fixtures first and treating real connectors as a post-demo ladder.

## Lock Verdict

Locked.

Company Brain Preflight is the right Project One wedge. It is narrow enough to build, broad enough to imply Company OS, and distinct enough to show why MidBrain matters.

Recommended next action:

Create `projects/project-one/project-brief.md`, then write the first Project One specs:

- `SPEC-001-demo-fixture-and-trace.md`
- `SPEC-002-preflight-and-brief-generation.md`
- `SPEC-003-workbench-ui.md`
