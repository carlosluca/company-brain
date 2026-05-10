# SPEC-001 Harness Scaffold

## Owner

Luca, meta-orchestrator.

## Context

The hackathon needs a meta-orchestration repo before project concepts are selected. The scaffold must support progressive loading, spec-driven atomic work, parallel project slots, design exploration, and visible status.

## Goal

Create the initial harness structure and operating docs for the AITX Codex hackathon.

## Non-Goals

- Do not select project concepts.
- Do not ingest private rules yet.
- Do not build a product app.
- Do not create worker branches or worktrees yet.

## Requirements

- Root operating files exist.
- Context, Luca, orchestration, discovery, specs, projects, design-lab, and templates folders exist.
- `AGENTS.md` defines progressive loading, worker contracts, status files, worktree isolation, no secrets, and `RULE-001`.
- `SPEC_SYSTEM.md` defines specs, atomic tasks, acceptance criteria, and verification.
- `CONTEXT_LOADING.md` defines minimal context-loading levels.
- Luca docs define the complementary operating personality and expert council system.
- Templates exist for briefs, specs, atomic tasks, research, concepts, scorecards, design review, and demo scripts.

## Acceptance Criteria

- `rg --files` shows all required root files and templates.
- `find . -maxdepth 3 -type d` shows all planned directories.
- `git status --short --branch` works.
- No obvious secret literals are present.
- No non-ASCII text is present.

## Atomic Tasks

- `TASK-001-create-harness-scaffold.md`

## Verification

Run structure, git status, secret-pattern, and non-ASCII checks.

## Risks

- Private hackathon rules remain a blocker for project selection.
- Empty directories need placeholder files if this scaffold is committed later.

