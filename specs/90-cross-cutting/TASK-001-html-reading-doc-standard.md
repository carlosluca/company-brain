# TASK-001 HTML Reading Doc Standard

## Parent Spec

`SPEC-001-html-reading-docs`

## Owner

Luca.

## Objective

Add a project standard for paired HTML reading docs on strategic, text-heavy artifacts.

## Required Context

- `AGENTS.md`
- `CONTEXT_LOADING.md`
- MidBrain style recovered from memory.

## Allowed Changes

- `AGENTS.md`
- `CONTEXT_LOADING.md`
- `context/40-design-excellence/`
- `templates/`
- `specs/90-cross-cutting/`

## Output Contract

The repo tells future agents when and how to create Carlos-readable HTML docs.

## Acceptance Criteria

- HTML docs are required for text-heavy interpretive artifacts.
- Style guide and template exist.
- MidBrain colors and Inter font are specified.

## Verification

- `rg -n "HTML reading doc|#06efac|templates/html-reading-doc.html" AGENTS.md CONTEXT_LOADING.md context/40-design-excellence templates specs/90-cross-cutting`

## Completion Note

The standard was added before launching discovery outputs.

