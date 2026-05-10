# SPEC-001 Demo Fixture And Trace

## Spec ID

`SPEC-001-demo-fixture-and-trace`

## Owner

Project One orchestrator.

## Context

Project One is Company Brain Preflight. The demo needs a deterministic synthetic company trace showing why a plausible agent task is stale and unsafe.

## Goal

Create a small Acme AI fixture and derived trace that prove Company Brain remembers process, not just documents.

## Non-Goals

- No live integrations.
- No private data.
- No MidBrain API wiring yet.

## Requirements

- Include source events from Slack, customer email, meeting notes, Linear, GitHub, and Notion.
- Represent trace facts with statuses: active, eliminated, stale, verified, open.
- Include three proposed task cases: blocked, needs clarification, ready.
- Include expected evidence and corrected task output for the blocked case.

## Acceptance Criteria

- Fixture data is synthetic and labeled as demo data.
- The blocked task conflicts with active trace facts.
- The safe task inherits required context without being blocked.
- Data can be loaded by a static browser demo.

## Atomic Tasks

- `TASK-001-demo-fixture-and-trace.md`

## Verification

Open the static demo and confirm source events, trace facts, and three task cases render.

## Risks

- Risk: fixture feels fake. Mitigation: source snippets should contain concrete dates, owners, systems, and implementation details.
