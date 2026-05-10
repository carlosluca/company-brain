# TASK-001 Ingest Hackathon Rules

## Parent Spec

`SPEC-001-rules-intake`

## Owner

Luca.

## Objective

Extract verified rules from the provided Notion pages and update the harness.

## Required Context

- `AGENTS.md`
- `CONTEXT_LOADING.md`
- `HACKATHON_RULES.md`
- Provided Notion resource guide and submission checklist.

## Allowed Changes

- `HACKATHON_RULES.md`
- `STATUS.md`
- `discovery/00-rules-intake/`
- `context/10-rules-and-judging/`
- `specs/10-discovery/`
- `orchestration/status-ledger/`

## Output Contract

Canonical rules intake is complete and ready to feed opportunity mapping.

## Acceptance Criteria

- Official tracks are captured.
- Deadline and judging windows are captured.
- Submission artifacts are captured.
- Public repo README requirements are captured.
- Loom video requirements are captured.
- Open questions remain explicit.

## Verification

- `rg -n "Agents Track|AutoHDR|Brainforge|Loom|public repo|Technical Execution" HACKATHON_RULES.md discovery/00-rules-intake context/10-rules-and-judging`
- `git status --short --branch`
- secret-pattern scan
- non-ASCII scan

## Completion Note

Rules were ingested from the provided Notion pages. Next task: opportunity map.

