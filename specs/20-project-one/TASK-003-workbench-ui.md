# TASK-003 Workbench UI

## Task ID

`TASK-003-workbench-ui`

## Parent Spec

`SPEC-003-workbench-ui`

## Owner

UI worker.

## Objective

Create the static Company Brain Preflight workbench.

## Required Context

- `AGENTS.md`
- `projects/project-one/project-brief.md`
- `specs/20-project-one/SPEC-003-workbench-ui.md`

## Allowed Changes

- `projects/project-one/demo/index.html`
- `projects/project-one/demo/styles.css`
- `projects/project-one/demo/app.js`
- `specs/20-project-one/TASK-003-workbench-ui.md`

## Output Contract

A self-contained browser demo that can be opened directly from disk.

## Acceptance Criteria

- Primary action is selecting or entering a task to preflight.
- Source deck, trace, preflight result, worker brief, and reusable lesson are visible.
- No dashboard-first layout.
- Works without a dev server.

## Verification

Open `projects/project-one/demo/index.html` locally and complete the blocked-task demo path.

## Forbidden Actions

- No changes outside allowed scope.
- No production dependencies.
- No external network assets.
- No secrets.

## Completion Note

Write changed files, checks run, and residual risks in the final worker note.
