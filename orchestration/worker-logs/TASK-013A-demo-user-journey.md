# TASK-013A Demo User Journey Worker Log

Date: 2026-05-10
Worker: Codex
Scope: Company Brain demo user journey for MidBrain hackathon concept
Status: complete

## Assigned Task

Define a concrete 5-7 minute judge-facing journey for the MidBrain Company Brain hackathon concept.

Required output:

- Screens and states.
- What the user sees.
- What happens behind the scenes.
- Wow moment proving MidBrain is not just search or RAG.
- Minimal viable flow plus stretch.
- ASCII only.

## Context Read

Read only the requested repo files:

- `AGENTS.md`
- `discovery/08-company-brain-research/company-brain-source-dossier.md`
- `discovery/08-company-brain-research/company-brain-human-scenarios.md`
- `discovery/08-company-brain-research/lane-c-mvp-demo-wedge.md`
- `discovery/08-company-brain-research/lane-d-midbrain-differentiation.md`

Also performed a narrow MidBrain memory probe per project instructions. It recovered the current assignment and adjacent lane summaries; repo files were treated as authoritative.

## Output Files

Created:

- `discovery/08-company-brain-research/demo-user-journey-lane-a.md`
- `orchestration/worker-logs/TASK-013A-demo-user-journey.md`

## Summary Of Deliverable

The journey centers on Company Brain Preflight:

- User sees scattered Slack, Linear, GitHub, meeting, and support snippets.
- MidBrain builds a typed context trace with active, eliminated, stale, and verified states.
- User proposes a plausible but wrong agent task: direct database sync for all customer workspaces.
- MidBrain blocks the task because the company already eliminated that path.
- The product generates a corrected worker brief using the trace.
- Optional stretch shows three preflight outcomes, graph or Miro export, and a generated skill file.

The primary wow moment is the blocked task:

> MidBrain does not merely retrieve related notes. It changes agent behavior by knowing which paths were eliminated, which constraints are active, and what the next worker is allowed to do.

## Verification

Completed:

- ASCII-only scan passed with no non-ASCII output.
- `git diff --check -- discovery/08-company-brain-research/demo-user-journey-lane-a.md orchestration/worker-logs/TASK-013A-demo-user-journey.md` passed with no warnings.

## Unresolved Risks

- The artifact defines the journey, not the actual app implementation.
- The demo still needs synthetic fixture content and UI build tasks derived from this journey.
- No paired HTML reading doc was created because the user explicitly limited write scope to the two Markdown files.

