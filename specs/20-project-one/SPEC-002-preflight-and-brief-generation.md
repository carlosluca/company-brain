# SPEC-002 Preflight And Brief Generation

## Spec ID

`SPEC-002-preflight-and-brief-generation`

## Owner

Project One orchestrator.

## Context

The core product moment is preflight: before an agent receives a task, Company Brain checks the context trace and changes the delegation if needed.

## Goal

Implement deterministic preflight behavior for blocked, needs clarification, and ready proposed tasks.

## Non-Goals

- No LLM dependency.
- No server.
- No production authorization model.

## Requirements

- Classify proposed tasks as blocked, needs clarification, or ready.
- For blocked tasks, show why the task is stale and unsafe.
- Generate a corrected worker brief with required context, forbidden actions, acceptance criteria, verification, evidence, and trace update.
- Generate a reusable lesson from the blocked task.

## Acceptance Criteria

- Blocked case stops direct database sync.
- Needs clarification case asks for missing approval/context.
- Ready case passes while attaching relevant trace context.
- Brief output is agent-ready, not a generic explanation.

## Atomic Tasks

- `TASK-002-preflight-and-brief-generation.md`

## Verification

Interact with each task case in the static demo and confirm classification, evidence, brief, and lesson update.

## Risks

- Risk: product feels like search. Mitigation: output must be a worker brief and future lesson, not just retrieved notes.
