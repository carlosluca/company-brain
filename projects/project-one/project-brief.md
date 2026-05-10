# Project One Brief: Company Brain Preflight

Date: 2026-05-10
Status: locked for spec writing
Source concept: `discovery/08-company-brain-research/concept-one-pager-company-brain-preflight.md`

## Project Summary

Company Brain Preflight is a focused MVP for Company Brain / Company OS powered by MidBrain.

Before a human assigns an AI agent a task, the system checks the company's context trace, catches stale or unsafe assumptions, and generates a corrected worker brief plus a reusable lesson.

The product should feel ambient and action-first. It is not a dashboard, not a generic search tool, and not chat with company docs. It brings company memory into the flow of work at the moment a person is about to delegate.

## User

Primary user:

- Maya, a PM/operator at a B2B SaaS company who delegates work to AI agents.

Secondary users for later narrative expansion:

- Leo, a new engineer who might reopen a dead path.
- Priya, a support lead handling a customer exception.
- Ana, a founder making a tradeoff with the whole company in view.

MVP focus stays on Maya.

## Problem

Companies do not just lose documents. They lose judgment.

Every day, teams reject options, correct assumptions, handle exceptions, discover constraints, and verify fixes. That learning gets scattered across Slack, Linear, GitHub, Notion, meetings, and customer conversations. When the next person or AI agent acts, the company often behaves as if the learning never happened.

For AI agents, this becomes expensive fast: they confidently execute stale work unless the human manually reconstructs the whole context trace.

## Product Promise

Company Brain Preflight lets an operator delegate without becoming the memory bus.

It checks a proposed task against the company's trace, explains any conflict with evidence, and produces the brief an agent should actually receive.

## Demo Scope

Use one deterministic synthetic company scenario:

- company: Acme AI,
- domain: enterprise imports for a B2B SaaS product,
- bad task: "Implement direct database sync for all enterprise workspaces.",
- hidden truth: direct DB sync was eliminated because enterprise audit scope is mandatory,
- accepted path: scoped connector ingestion using `workspace_scope`,
- output: corrected worker brief and reusable ingestion guardrail.

The demo should support three preflight cases:

1. Blocked: stale and unsafe direct database sync.
2. Needs clarification: underspecified enterprise import flow.
3. Ready: status UI for scoped connector imports, with required context attached.

## Source Fixture Shape

The first fixture should be synthetic, deterministic, and clearly labeled as demo data.

Recommended source files for the later fixture spec:

- `manifest.json`
- Slack support escalation about audit scope
- customer email with deadline and privacy pressure
- meeting notes where direct DB sync is proposed and rejected
- stale Linear ticket requesting direct DB sync
- corrected Linear ticket for scoped connector ingestion
- GitHub PR proving `workspace_scope`
- Notion design note showing why docs alone are insufficient
- proposed agent tasks
- expected trace
- expected worker brief

Derived data should include:

- trace facts,
- trace edges,
- preflight cases,
- demo metrics,
- expected reusable lesson or skill.

## Core Flow

1. The user enters a proposed task into a focused workbench.
2. The system shows enough source context to make the simulated company legible.
3. The system builds or reveals the context trace.
4. The user runs preflight.
5. The system classifies the task as blocked, needs clarification, or ready.
6. The system cites evidence for the classification.
7. The system generates the corrected worker brief.
8. The system compiles a reusable lesson for future tasks.

## Required Output For Blocked Case

The corrected worker brief must include:

- task title,
- required context,
- forbidden actions,
- acceptance criteria,
- verification,
- evidence citations,
- open questions,
- trace update requirement.

The reusable lesson must state the future operating rule:

> Do not use direct database sync for enterprise imports unless a newer trace supersedes the audit-scope decision.

## HCI Direction

The primary surface is an ambient workbench.

Design constraints:

- one job at a time,
- focused task input,
- minimal company-state indicator,
- no primary analytics dashboard,
- trace revealed only when relevant,
- evidence cards used as proof, not decoration,
- warnings written as operational guidance,
- worker brief output ready for an agent.

The visual metaphor is closer to preflight than dashboard.

## Non-Goals

- Do not build generic enterprise search.
- Do not build a document chatbot.
- Do not wire live OAuth before the core loop is excellent.
- Do not attempt to ingest private real data.
- Do not support every workflow in the MVP.
- Do not start implementation before specs and atomic tasks exist.

## Success Metrics

Product proof:

- catches all three seeded task states,
- recovers at least five trace facts,
- cites evidence for every warning,
- generates one usable worker brief,
- creates or updates one reusable lesson or skill,
- completes the core journey in under five minutes.

Human proof:

- Maya avoids assigning wrong work,
- the corrected brief is materially better than the original task,
- the trace explains why the task changed,
- the experience feels like help in the flow of work rather than dashboard inspection.

Hackathon proof:

- MidBrain is necessary because the demo depends on context trace and process memory,
- Codex/agents are visible because the output is an agent-ready worker brief,
- the Company OS vision is implied by the reusable lesson loop.

## First Specs

Create these specs next:

1. `specs/20-project-one/SPEC-001-demo-fixture-and-trace.md`
2. `specs/20-project-one/SPEC-002-preflight-and-brief-generation.md`
3. `specs/20-project-one/SPEC-003-workbench-ui.md`

Each spec must produce atomic task files before implementation starts.

## Risks And Guardrails

Risk: dashboard gravity.

Guardrail: keep the workbench, preflight, and worker brief as the main story.

Risk: generic enterprise AI positioning.

Guardrail: lead with stopping stale agent work through context trace, not "ask anything about your company."

Risk: integration overreach.

Guardrail: use synthetic fixtures first. Treat real connectors as a post-demo ladder.

Risk: untrusted memory output.

Guardrail: every warning must include evidence and provenance.

## Project Lock

Project One is locked as Company Brain Preflight.

Proceed to specs. Do not code yet.
