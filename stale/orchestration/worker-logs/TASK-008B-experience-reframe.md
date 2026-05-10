# TASK-008B Experience Reframe Worker Log

## Status

Completed.

## Task Owner

Codex worker.

## Scope

Reframe Project One away from the dashboard-shaped command center direction after Carlos' product/design critique.

## Required Context Read

- `AGENTS.md`
- `context/40-design-excellence/midbrain-html-reading-doc-style.md`
- `orchestration/command-center/project-one-pitch.html`
- `projects/project-one/mvp-pitch-plan.md`

## Primary Input

Carlos rejected the dashboard pitch as unoriginal and AI slop-adjacent. The requested direction is premium, simple, elegant, delightful, and HCI-forward, with Bauhaus / Apple mentality and possible inspiration from a Miro visual agent canvas or a virtual office / Smallville-like workspace.

## Output

Created:

- `design-lab/critiques/project-one-dashboard-rejection-and-experience-directions.md`

## Summary

The memo rejects the dashboard direction while preserving the strongest underlying system:

- local-first proof pack
- repo artifact ingestion
- worker receipts
- verification gaps
- proof replay
- generated submission assets

It proposes six premium interaction concepts:

- Agent Canvas
- Apple-Style Proof Object
- Swarm Choreography
- Luca Atelier
- Smallville Workspace
- Bauhaus Signal Board

Each concept includes visual language, interaction loop, demo moment, engineering complexity, and judgment. The strongest recommendation is Agent Canvas with Apple-style restraint. The weakest standalone recommendation is the Bauhaus Signal Board because it risks being too abstract for judges.

## Verification

Manual checks completed:

- Dashboard direction is explicitly rejected.
- 6 concepts are included.
- Each concept covers visual language, interaction loop, demo moment, engineering complexity, and judgment.
- Strongest recommendation is included.
- Weakest recommendation is included.
- Write scope stayed within the two requested files.

Command check completed:

- `rg -n "[^\\x00-\\x7F]" design-lab/critiques/project-one-dashboard-rejection-and-experience-directions.md orchestration/worker-logs/TASK-008B-experience-reframe.md` returned no matches.

## Risks And Follow-Up

- The memo does not create an HTML reading doc because the user restricted the write scope to two Markdown files.
- The next worker should convert the Agent Canvas direction into a spec or build feasibility plan before implementation.
- If Carlos strongly prefers emotional charm over deadline certainty, Smallville Workspace should be explored as a simplified 2D floorplan, not a full spatial app.
