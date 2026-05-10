# TASK-010E: MidBrain Idea Decision Map

## Objective

Integrate the four new idea-evaluation lanes into one Carlos-readable decision artifact.

## Inputs

- `discovery/07-new-idea-map/idea-company-context-os.md`
- `discovery/07-new-idea-map/idea-ambient-memory-command-bar.md`
- `discovery/07-new-idea-map/idea-ai-walking-agent.md`
- `discovery/07-new-idea-map/idea-cobe-conditioned-behavior.md`
- YC RFS page for Company Brain and AI Operating System for Companies.
- MidBrain memory result for the Notion MCP context trace.
- Miro official docs/search result summary.

## Outputs

- `discovery/07-new-idea-map/midbrain-idea-decision-map.md`
- `discovery/07-new-idea-map/midbrain-idea-decision-map.html`

## Verification

- HTML parsed successfully with Python `HTMLParser`.
- Confirmed touched strategic files are ASCII-only.
- Confirmed the HTML uses only the MidBrain palette.
- Confirmed the decision map includes all four candidates and decision-needed section.
- Confirmed `STATUS.md` and `DECISIONS.md` reflect Project One killed and the new MidBrain-centered pool.
- `git diff --check` passed.
