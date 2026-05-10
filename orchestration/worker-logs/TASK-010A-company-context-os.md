# TASK-010A: Company Context OS Idea Evaluation

## Objective

Evaluate the new hackathon idea: MidBrain-powered Company Brain / AI Operating System for Companies, with Miro as a possible frontend.

## Inputs Used

- `AGENTS.md`
- `STATUS.md`
- `CONTEXT_LOADING.md`
- `context/00-index/master-index.md`
- `HACKATHON_RULES.md`
- `context/40-design-excellence/midbrain-html-reading-doc-style.md`
- User-provided YC RFS Summer 2026 excerpt for Company Brain and AI Operating System for Companies.
- Recovered MidBrain Notion MCP context-trace example: eliminated Remote OAuth, false CPU reading, correction, `env` versus `environment` config bug, and final working Docker state.

## Outputs

- `discovery/07-new-idea-map/idea-company-context-os.md`
- `orchestration/worker-logs/TASK-010A-company-context-os.md`

## Finding

The idea is worth keeping only if narrowed to a trace-aware preflight and spec-generation product for AI-agent teams. It should not be positioned as generic enterprise search, chat over docs, or a manually maintained Miro company map.

The strongest demo loop is: ingest scattered company events, preserve context traces, flag a wrong proposed agent task, generate a corrected worker brief, and optionally visualize the living map in Miro.

## Scope Notes

No HTML reading doc was created because the requested write scope was limited to the two Markdown files above. The HTML style guide was loaded as required context for future decision-doc formatting.

## Verification

- Confirmed both requested output files exist.
- Confirmed files are ASCII-only with `perl` non-ASCII scan.
- Confirmed no trailing whitespace with `awk`.
- Ran `git diff --check`; no output.

## Unresolved Risks

- The concept needs a concrete user and adversarial demo fixture to avoid sounding like RAG over company docs.
- Miro should remain optional until the core MidBrain trace loop works.
- Real integrations should be avoided in the first demo unless they are already reliable.
