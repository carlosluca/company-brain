# Company Brain Preflight

AITX Community x Codex Hackathon submission.

Company Brain Preflight is an ambient pre-delegation system for AI-native teams. Before a human assigns work to an AI agent, it checks the company's context trace, catches stale or unsafe assumptions, and generates a corrected worker brief plus a reusable lesson.

## Quick Start

No install is required. This is a static browser demo.

```bash
open projects/project-one/demo/index.html
```

Optional local server:

```bash
python3 -m http.server 4173
```

Then open `http://localhost:4173/projects/project-one/demo/`.

## Demo Path

1. Open the demo.
2. Select the `Blocked` task: `Implement direct database sync for all enterprise workspaces.`
3. Click `Run Preflight`.
4. Watch Company Brain stop the task, cite the trace, generate a corrected worker brief, and write a reusable lesson.
5. Try the `Clarify` and `Ready` cases to show the same trace can route different tasks.

## Track

Agents Track: Build Autonomous AI Agents.

## Tech Stack

- Static HTML, CSS, and JavaScript.
- No production dependencies.
- Synthetic browser-loaded fixture data embedded in `projects/project-one/demo/app.js`.
- Spec-driven orchestration artifacts in `specs/20-project-one/`.

## Architecture

```text
Synthetic company sources
  -> typed trace facts
  -> task preflight classifier
  -> evidence-bound result
  -> corrected worker brief
  -> reusable operating lesson
```

## Synthetic Data

All demo data is fictional and safe. The scenario uses Acme AI, a synthetic B2B SaaS company with scattered source events from Slack, customer email, meeting notes, Linear, GitHub, and Notion.

The seeded company truth: direct database sync for enterprise imports was rejected because audit-scoped ingestion is mandatory. The accepted path is scoped connector ingestion using `workspace_scope`.

## Reproducing The Demo

No API keys or environment variables are required.

There is no `.env` file for the current demo. If this becomes connected to real services later, use `.env.example` and never commit real credentials.

## Known Limitations

- The current build is deterministic and static.
- No live MidBrain API wiring is included yet.
- No OAuth connectors are included.
- The trace is fixture-backed rather than extracted from live company tools.

## Next Steps

- Wire the fixture into real MidBrain memory operations.
- Add import/paste flows for Slack, Linear, GitHub, Notion, and support snippets.
- Add a short recording path and optional deployed URL.
- Add trace update after implementation verification.

## Orchestration Repo

This repository also contains the meta-orchestration system used to coordinate the hackathon work:

- `AGENTS.md`: operating rules for Luca, orchestrators, and workers.
- `HACKATHON_RULES.md`: canonical rules intake and open questions.
- `ORCHESTRATION.md`: command structure and parallel execution model.
- `SPEC_SYSTEM.md`: spec-driven atomic work system.
- `STATUS.md`: current state and next moves.
