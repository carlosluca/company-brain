# TASK-002 Preflight And Brief Generation

## Task ID

`TASK-002-preflight-and-brief-generation`

## Parent Spec

`SPEC-002-preflight-and-brief-generation`

## Owner

Preflight worker.

## Objective

Implement static preflight logic for the three seeded task cases.

## Required Context

- `AGENTS.md`
- `projects/project-one/project-brief.md`
- `specs/20-project-one/SPEC-002-preflight-and-brief-generation.md`

## Allowed Changes

- `projects/project-one/demo/app.js`
- `projects/project-one/demo/index.html`
- `projects/project-one/demo/styles.css`
- `specs/20-project-one/TASK-002-preflight-and-brief-generation.md`

## Output Contract

The demo must classify a selected proposed task and render the operational result.

## Acceptance Criteria

- Blocked direct DB sync renders a stop state.
- Underspecified import flow renders a clarification state.
- Scoped connector status UI renders a ready state.
- Blocked case generates corrected worker brief and reusable lesson.

## Verification

Open `projects/project-one/demo/index.html` and run all three task cases.

## Forbidden Actions

- No changes outside allowed scope.
- No external packages.
- No network dependency.
- No LLM calls.

## Completion Note

Write changed files, checks run, and residual risks in the final worker note.
