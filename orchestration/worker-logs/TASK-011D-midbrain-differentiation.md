# TASK-011D MidBrain Differentiation Worker Log

Date: 2026-05-10
Owner: Codex worker
Status: complete

## Scope

Task: produce MidBrain-specific differentiation for Company Brain / Company OS.

Allowed read context:

- `AGENTS.md`
- `discovery/07-new-idea-map/idea-company-context-os.md`
- `discovery/07-new-idea-map/midbrain-idea-decision-map.md`

Allowed memory context:

- Targeted MidBrain recall for the Notion MCP context-trace example.

Allowed write scope:

- `discovery/08-company-brain-research/lane-d-midbrain-differentiation.md`
- `orchestration/worker-logs/TASK-011D-midbrain-differentiation.md`

## Memory Used

Found the requested Notion MCP trace in MidBrain memory:

- Remote OAuth eliminated due reliability issues from token expiry.
- npx was initially preferred because Docker CPU usage was misread.
- CPU reading was corrected as per-core rather than total system load.
- Docker became the preferred local path after correction.
- OpenCode config bug identified: `env` versus `environment`.
- Final working state was Docker-based Notion MCP with the correct `environment` config key and credentials supplied through environment configuration.

No secrets or token values were included in the output.

## Output

Created:

- `discovery/08-company-brain-research/lane-d-midbrain-differentiation.md`

The research lane focuses on:

- Context traces.
- Context graph.
- Process memory.
- Executable skills file.
- Behaviors versus facts.
- Showing MidBrain as necessary rather than as a vector DB.

## Notes

- No HTML reading doc was created because the task explicitly limited write scope to the two Markdown files above.
- No repo-wide search, status sweep, or unrelated file inspection was performed.
- No destructive commands were run.

## Verification

Completed:

- Confirmed both requested files exist.
- Ran ASCII-only scan on both written files; no non-ASCII characters found.
