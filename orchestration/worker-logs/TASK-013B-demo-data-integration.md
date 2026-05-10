# TASK-013B Demo Data Integration Worker Log

Date: 2026-05-10
Task: TASK-013B-demo-data-integration
Owner: Codex worker
Scope: Define synthetic-data-to-real-integration plan for MidBrain Company Brain demo

## Context Read

- `AGENTS.md`
- `discovery/08-company-brain-research/company-brain-source-dossier.md`
- `discovery/08-company-brain-research/company-brain-human-scenarios.md`
- `discovery/08-company-brain-research/lane-c-mvp-demo-wedge.md`
- `discovery/08-company-brain-research/use-cases-engineering-product.md`
- `discovery/08-company-brain-research/use-cases-gtm-ops.md`
- `discovery/08-company-brain-research/use-cases-leadership-people.md`

## Output Written

- `discovery/08-company-brain-research/demo-data-integration-lane-b.md`

## Summary

Defined the demo data plan around the strongest Company Brain wedge: a stale direct database sync task that MidBrain blocks because the company already rejected that path and selected scoped connector ingestion.

The plan covers:

- synthetic company situation and demo narrative
- Slack, email, Notion, GitHub, Linear, support, meeting, and optional Miro fixture files
- derived MidBrain seed files for trace facts, trace edges, preflight cases, golden worker brief, and metrics
- seed flow from raw sources to typed trace graph to agent preflight
- real integration replacements for each synthetic source
- privacy and security constraints
- measurable demo proof for judges

## Verification

Completed:

- ASCII-only scan passed with no non-ASCII output.
- `git diff --check -- discovery/08-company-brain-research/demo-data-integration-lane-b.md orchestration/worker-logs/TASK-013B-demo-data-integration.md` passed with no warnings.

## Unresolved Risks

- The artifact specifies future fixture paths but does not create fixture data files; that should be a separate implementation task.
- The plan assumes MidBrain can accept source metadata plus typed trace facts or an equivalent seed format; implementation should align this with the actual MidBrain API once selected.
