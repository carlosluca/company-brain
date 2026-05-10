# TASK-002 Integrated Convergence

## Parent Spec

`SPEC-002-integrated-convergence`

## Owner

Luca.

## Objective

Create the integrated convergence decision doc from all review lanes.

## Required Context

- `HACKATHON_RULES.md`
- `discovery/01-opportunity-map/opportunity-map.md`
- `context/20-sponsors-and-stakeholders/sponsor-map.md`
- `context/30-codex-capabilities/codex-capability-scan.md`
- `discovery/04-concept-candidates/concept-index.md`
- `discovery/05-convergence-scorecards/review-judge-track-fit.md`
- `discovery/05-convergence-scorecards/review-build-demo-risk.md`
- `discovery/05-convergence-scorecards/review-sponsor-design-codex.md`

## Allowed Changes

- `discovery/05-convergence-scorecards/`
- `specs/10-discovery/`
- `orchestration/status-ledger/`
- `STATUS.md`

## Output Contract

Carlos gets one readable decision artifact with a default recommendation and explicit approval question.

## Acceptance Criteria

- Scores from all three review lanes are integrated.
- Recommended project allocation is explicit.
- HTML reading doc exists.
- No final implementation starts without approval.

## Verification

- `rg -n "Codex Swarm Command Center|Civic Briefing Room|Real Estate Video Agent|Approved. Start Project One|#06efac" discovery/05-convergence-scorecards specs/10-discovery`

## Completion Note

Integrated convergence is ready for Carlos' decision.

