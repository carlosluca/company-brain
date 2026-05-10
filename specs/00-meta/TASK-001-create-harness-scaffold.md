# TASK-001 Create Harness Scaffold

## Parent Spec

`SPEC-001-harness-scaffold`

## Owner

Luca.

## Objective

Create the initial meta-orchestration scaffold and verify it.

## Required Context

- `AGENTS.md`
- plan v0.3 from the previous agent

## Allowed Changes

- Root harness docs.
- `context/`
- `luca/`
- `orchestration/`
- `discovery/`
- `specs/`
- `projects/`
- `design-lab/`
- `templates/`
- `.gitignore`
- `.git/` initialization only.

## Output Contract

The scaffold exists on disk with operating docs and placeholder project slots.

## Acceptance Criteria

- The requested directory layout exists.
- Root docs and templates exist.
- Git is initialized.
- Verification checks pass.

## Verification

- `find . -maxdepth 3 -type d -not -path './.git*' -print`
- `rg --files`
- `git status --short --branch`
- secret-pattern scan for API keys, tokens, and populated secret env vars
- `rg -n "[^[:ascii:]]" --glob '!.git/**'`

## Completion Note

Scaffold was created and verified. The next task is private rules intake.
