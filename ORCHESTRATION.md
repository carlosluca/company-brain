# Orchestration

## Command Structure

Carlos steers Luca. Luca routes work into project orchestrators and specialist workers.

## Resource Routing While API Limits Are Hit

- Use internal/local resources for orchestration, planning, specs, docs, critique, and handoff preparation.
- Preserve external API usage for necessary implementation, verification, and code-critical work.
- Keep prompts narrow and artifact-driven.
- Do not spend constrained API capacity on broad research or repeated synthesis.

```text
Carlos
  -> Luca, meta-orchestrator
      -> discovery and rules intake
      -> project-one orchestrator
      -> project-two orchestrator
      -> project-three orchestrator
      -> cross-cutting design, QA, demo, and critique agents
```

## Operating Phases

1. Truth intake: recover rules, judging, sponsors, submission constraints.
2. Opportunity map: identify what the judges and sponsors will reward.
3. Concept swarm: generate 9-15 concept one-pagers.
4. Convergence gauntlet: score, kill weak paths, and choose project slots.
5. Prototype war rooms: create project briefs, specs, and atomic tasks.
6. Demo theater and proof: rehearse the story, verify the product, and sharpen the submission.

## Project Slots

- `projects/project-one`: placeholder for the strongest selected bet.
- `projects/project-two`: placeholder for the second selected bet or sponsor-aligned hedge.
- `projects/project-three`: placeholder for the third selected bet or demo-theater hedge.

No folder is assigned a concept until convergence.

## Agent Types

- Product strategist: problem framing, user value, category fit.
- Sponsor strategist: sponsor incentives, prize hooks, rules compliance.
- Codex power user: visible Codex leverage, automation narrative, API usage.
- Design director: visual direction, interaction quality, critique loops.
- Engineering lead: architecture, implementation specs, testability.
- QA lead: verification plans, regression passes, edge cases.
- Demo producer: story, pacing, live-risk reduction, proof artifacts.
- Security/privacy reviewer: secrets, data handling, release safety.

## Artifacts

- Briefs go in `orchestration/agent-briefs/`.
- Project orchestrator files go in `orchestration/project-orchestrators/`.
- Worker logs go in `orchestration/worker-logs/`.
- Worktree assignments go in `orchestration/worktree-registry/`.
- Cross-stream status goes in `orchestration/status-ledger/`.
