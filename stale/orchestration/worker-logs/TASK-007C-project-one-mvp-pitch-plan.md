# TASK-007C Project One MVP Pitch Plan Worker Log

## Task

Create a minimal implementation spec for the Project One MVP that the pitch deck can show as the cost/time-effective plan.

## Owner

Codex worker, Project One MVP pitch-plan lane.

## Scope

Read required context and write only:

- `projects/project-one/mvp-pitch-plan.md`
- `orchestration/worker-logs/TASK-007C-project-one-mvp-pitch-plan.md`

## Context Read

MidBrain:

- Queried prior context for Project One MVP, Codex Swarm Command Center, Agent Ops Command Center, Codex Swarm Recorder, convergence, and TASK-007C.
- Found the current assignment and adjacent TASK-007A/TASK-007B prompt context only. Repo files were treated as authoritative.

Repo files:

- `AGENTS.md`
- `STATUS.md`
- `CONTEXT_LOADING.md`
- `context/00-index/master-index.md`
- `SPEC_SYSTEM.md`
- `HACKATHON_RULES.md`
- `discovery/05-convergence-scorecards/integrated-convergence.md`
- `discovery/04-concept-candidates/concept-001-agent-ops-command-center.md`
- `discovery/04-concept-candidates/concept-010-codex-swarm-recorder.md`
- `context/30-codex-capabilities/codex-capability-scan.md`
- `templates/spec.md`
- `templates/atomic-task.md`
- `projects/project-one/README.md`
- `specs/20-project-one/README.md`
- `orchestration/worker-logs/TASK-006B-build-demo-risk.md`
- `orchestration/worker-logs/TASK-005-codex-capability-scan.md`

Repo listings checked:

- `projects/project-one`
- `specs/20-project-one`
- `orchestration/worker-logs`
- `discovery/05-convergence-scorecards`
- `orchestration/command-center`
- `context/40-design-excellence`
- `design-lab/prompts`

## Output

Created:

- `projects/project-one/mvp-pitch-plan.md`
- `orchestration/worker-logs/TASK-007C-project-one-mvp-pitch-plan.md`

## Summary

The MVP pitch plan defines Codex Swarm Command Center as a local-first proof-pack product that merges:

- `001 Agent Ops Command Center`
- `010 Codex Swarm Recorder`

The plan prioritizes a deterministic, no-backend, no-live-agent demo path:

- fixed repo source manifest
- generated or cached `proof-pack.json`
- static command center UI
- proof timeline and worker receipts
- verification and submission gap detection
- Loom outline, README sections, verification ledger, and next-task exports

It includes:

- specific source files from this repo
- transformations from repo markdown to UI-ready proof data
- exact MVP modules
- screen list
- demo route
- implementation tasks
- what to fake or cache
- no-go scope
- one-hour, three-hour, and five-hour build slices
- acceptance checks

## Verification

Manual verification completed:

- Confirmed the plan gives specific file/data inputs from this repo.
- Confirmed the plan defines a demo core loop that works without live Codex agents.
- Confirmed the plan lists exact MVP modules.
- Confirmed the plan lists no-go scope.
- Confirmed the plan includes inputs, transformations, outputs, screens, demo route, implementation tasks, cache/fake guidance, avoid list, and acceptance checks.
- Confirmed the plan includes one-hour, three-hour, and five-hour build slices.
- Confirmed no files outside the assigned write scope were edited.

## Risks And Follow-Up

- `AGENTS.md` says strategic/text-heavy artifacts should include a paired HTML reading doc, but this task's write scope explicitly allowed only two markdown files. No HTML reading doc was created.
- `STATUS.md` still says Project One allocation is not Carlos-approved final selection; the plan is pitch-facing and framed as the default recommendation, not final approval.
- The plan specifies future implementation files but does not create them.
