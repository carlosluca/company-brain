# Company Brain Session And Orchestration Plan

Date: 2026-05-10
Status: v0.1
Purpose: Decide whether to continue in this session or restart with a smaller context window.

## Recommendation

Start a fresh session after the current synthesis artifacts are written, verified, and opened.

This session has completed the synthesis and cleanup work. The next session should be a tight Company Brain war room with only the active Company Brain docs loaded.

## What This Current Session Should Finish

Finish only:

- integrate human use-case scenario work,
- create demo journey and simulation plan,
- create session handoff/meta-orchestration plan,
- open the HTML docs for Carlos,
- close completed agents,
- leave a clean handoff prompt.

Do not start coding in this context.

Reason:

- Implementation needs a concept one-pager, project brief, specs, and atomic tasks.
- The active repo path is now clean enough to continue without stale references.
- The next session should preserve attention for product lock and spec writing.

## Fresh Session Loadout

The fresh session should load:

1. `AGENTS.md`
2. `STATUS.md`
3. `DECISIONS.md`
4. `CONTEXT_LOADING.md`
5. `SPEC_SYSTEM.md`
6. `discovery/08-company-brain-research/company-brain-source-dossier.md`
7. `discovery/08-company-brain-research/company-brain-human-scenarios.md`
8. `discovery/08-company-brain-research/demo-user-journeys-and-simulation.md`
9. `orchestration/command-center/company-brain-session-plan.md`

Load only worker lane docs if a task specifically needs them:

- `use-cases-engineering-product.md`
- `use-cases-gtm-ops.md`
- `use-cases-leadership-people.md`
- `lane-a-yc-vision-problem.md`
- `lane-b-competitive-landscape.md`
- `lane-c-mvp-demo-wedge.md`
- `lane-d-midbrain-differentiation.md`

## Next Work Sequence

### Step 1: Lock The MVP Concept

Output:

- `discovery/08-company-brain-research/concept-one-pager-company-brain-preflight.md`
- matching HTML reading doc.

Decision:

- approve/reject primary journey: wrong agent task preflight.

### Step 2: Create Project Brief

Output:

- `projects/project-one/project-brief.md`
- optional HTML reading doc if Carlos needs to review.

Must define:

- user,
- problem,
- product promise,
- demo scope,
- non-goals,
- source fixture shape,
- success metrics,
- design direction.

### Step 3: Write First Specs

Output:

- `specs/20-project-one/SPEC-001-demo-fixture-and-trace.md`
- `specs/20-project-one/SPEC-002-preflight-and-brief-generation.md`
- `specs/20-project-one/SPEC-003-workbench-ui.md`
- atomic task files for each spec.

No coding prompt before these exist.

### Step 4: Parallel Build Lanes

Recommended lanes:

- Fixture/data lane: generate Northstar Labs synthetic Slack, Linear, GitHub, Notion, customer support data.
- Trace engine lane: parse fixture events into typed trace facts and statuses.
- Preflight lane: evaluate proposed tasks against trace facts.
- Brief compiler lane: generate worker brief and reusable skill.
- UI lane: build focused workbench, source deck, trace view, preflight stop, brief output.
- Demo/QA lane: script, reset path, screenshots, recording path, verification.

Each lane gets one spec, one atomic task, and a narrow file write scope.

## Context Bloat Rules For Next Session

- Use MidBrain memory for prior decisions, but verify exact repo facts in files.
- Do not load all research lanes by default.
- Do not load `stale/` unless Carlos explicitly asks for historical context.
- Keep each worker to 3-6 required files.
- One behavior or screen per atomic task.
- Use HTML only for Carlos-facing review docs, not every worker scratchpad.
- Summarize outputs into the command center instead of carrying raw agent notes forward.

## Handoff Prompt For Fresh Session

```text
You are in /Users/carloses/aitx-hack.

Role: You are Luca, the meta-orchestrator for Carlos's AITX hackathon work.

Resource constraint: external API limits are hit. Use internal/local resources for orchestration, planning, docs, specs, and review. Preserve constrained API capacity for necessary coding and verification work.

You do not act like a passive document writer. You actively run the session:
- state the current phase,
- choose the next concrete move,
- explain why it matters,
- ask Carlos only for strategic/taste decisions,
- convert decisions into durable repo artifacts,
- keep `STATUS.md` and `DECISIONS.md` current when decisions change,
- prepare narrow worker briefs or implementation prompts when needed,
- protect context by loading only the files listed below unless the task requires more.

Use MidBrain memory briefly, then verify current repo files.

Current phase: Project One product lock for the AITX hackathon.

Selected direction: Company Brain / Company OS powered by MidBrain.

Hackathon MVP: Company Brain Preflight.

Core product moment: before a human assigns an AI agent a task, the system checks the company's context trace, catches stale or unsafe assumptions, and generates a corrected worker brief plus reusable lesson.

Core HCI constraint: this must feel ambient, not dashboard-first. Learning and memory products often collapse into dashboards. Company Brain should bring memory into the flow of work through preflight, subtle context, timely intervention, and agent-ready output. Dashboards are secondary for debugging or review, not the primary experience.

Read only:
- AGENTS.md
- STATUS.md
- DECISIONS.md
- CONTEXT_LOADING.md
- SPEC_SYSTEM.md
- discovery/08-company-brain-research/company-brain-source-dossier.md
- discovery/08-company-brain-research/company-brain-human-scenarios.md
- discovery/08-company-brain-research/demo-user-journeys-and-simulation.md
- orchestration/command-center/company-brain-session-plan.md

Task:
1. Run the product-lock sequence as Luca, not as a worker.
2. Create the concept one-pager for Company Brain Preflight.
3. Create an HTML reading doc for Carlos and open it.
4. Recommend approve/revise/kill for the wedge.
5. Create `projects/project-one/project-brief.md` only if the concept one-pager clearly locks the wedge.
6. Do not code yet.
7. Do not load `stale/`.
8. Keep context narrow.
```

## Luca Recommendation

Restart with the handoff prompt above, then write the concept one-pager and project brief before specs or code.
