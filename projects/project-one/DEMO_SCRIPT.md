# Loom Demo Script: Company Brain Preflight

## Project

Company Brain Preflight.

## Timebox

2-5 minutes.

## Opening

AI agents are ready to do real work, but companies are not legible enough for agents to act safely. Company Brain Preflight stops wrong agent work before it starts.

## Live Steps

1. Open `projects/project-one/demo/index.html`.
2. Say: "Maya is about to assign an AI engineering agent a task."
3. Show the proposed task: `Implement direct database sync for all enterprise workspaces.`
4. Say: "The ticket looks reasonable, but the company already learned this path is unsafe."
5. Click `Run Preflight`.
6. Show the stop state: direct DB sync was eliminated, audit scope is mandatory, and `workspace_scope` was verified.
7. Scroll the corrected worker brief.
8. Show the reusable lesson: future enterprise ingestion tasks inherit the audit-scope rule.
9. Click `Clarify` and run preflight to show underspecified work gets routed before assignment.
10. Click `Ready` and run preflight to show safe follow-on work inherits context.

## Codex Story

The repo itself is the proof of agent-orchestrated work: Luca as meta-orchestrator, Project One specs, atomic tasks, source dossier, concept one-pager, project brief, and implementation are all committed as visible artifacts.

## Proof Artifacts

- `discovery/08-company-brain-research/concept-one-pager-company-brain-preflight.md`
- `projects/project-one/project-brief.md`
- `specs/20-project-one/`
- `projects/project-one/demo/`

## Fallback Plan

If the live browser path fails, open the same HTML file directly from Finder or show the generated worker brief from the source code in `projects/project-one/demo/app.js`.

## Closing Line

Company Brain is not another dashboard. It is the company remembering at the exact moment an AI agent is about to act.
