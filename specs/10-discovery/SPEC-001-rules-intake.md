# SPEC-001 Rules Intake

## Owner

Luca, meta-orchestrator.

## Context

Project selection was blocked on private hackathon rules. Carlos provided the official Notion resource guide and submission checklist.

## Goal

Ingest the hackathon rules into canonical planning files so concept discovery can start from verified constraints.

## Non-Goals

- Do not select project concepts.
- Do not score ideas.
- Do not build submission artifacts yet.

## Requirements

- Extract event facts, tracks, deadlines, bounties, judging criteria, and submission requirements.
- Update `HACKATHON_RULES.md`.
- Create a rules truth brief under `discovery/00-rules-intake/`.
- Create a compact source summary under `context/10-rules-and-judging/`.
- Preserve open questions honestly.

## Acceptance Criteria

- Canonical rules file includes tracks, deadline, judging criteria, submission artifacts, repo requirements, and Loom requirements.
- Discovery truth brief exists.
- Context rules summary exists.
- Status reflects that rules have been ingested.

## Atomic Tasks

- `TASK-001-ingest-hackathon-rules.md`

## Verification

- Search files for track names and submission requirements.
- Check git status.
- Run secret and non-ASCII scans.

## Risks

- Notion pages may change after ingestion.
- The source does not provide per-criterion scoring weights.
- The source does not answer all code-origin and asset-origin restrictions.

