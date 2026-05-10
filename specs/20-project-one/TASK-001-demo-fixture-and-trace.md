# TASK-001 Demo Fixture And Trace

## Task ID

`TASK-001-demo-fixture-and-trace`

## Parent Spec

`SPEC-001-demo-fixture-and-trace`

## Owner

Fixture worker.

## Objective

Create deterministic browser-loadable demo data for Company Brain Preflight.

## Required Context

- `AGENTS.md`
- `projects/project-one/project-brief.md`
- `specs/20-project-one/SPEC-001-demo-fixture-and-trace.md`

## Allowed Changes

- `projects/project-one/demo/app.js`
- `projects/project-one/demo/index.html`
- `projects/project-one/demo/styles.css`
- `specs/20-project-one/TASK-001-demo-fixture-and-trace.md`

## Output Contract

Fixture data must include source events, trace facts, preflight task cases, expected corrected worker brief, and reusable lesson.

## Acceptance Criteria

- Data includes at least six source events.
- Data includes at least seven trace facts.
- Data includes blocked, needs clarification, and ready task cases.
- Every warning has evidence.

## Verification

Run a browser/manual check against `projects/project-one/demo/index.html`.

## Forbidden Actions

- No changes outside allowed scope.
- No secrets.
- No real customer data.
- No live connector setup.

## Completion Note

Write changed files, checks run, and residual risks in the final worker note.
