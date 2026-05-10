# TASK-011B Worker Log: Competitive Landscape

Date: 2026-05-10
Worker: Codex
Task: Competitive landscape for Company Brain / Company OS

## Scope Followed

Read only:

- AGENTS.md
- discovery/07-new-idea-map/idea-company-context-os.md

Write scope:

- discovery/08-company-brain-research/lane-b-competitive-landscape.md
- orchestration/worker-logs/TASK-011B-competitive-landscape.md

Memory:

- Ran a narrow MidBrain probe for the task and adjacent Company Brain context. It returned the current task and related lane context.

Web:

- Used public web sources for current competitor positioning.
- Checked Glean, Guru, Notion AI, Slack/Salesforce, Dust, Sagy, Hebbia, Sana/Workday, Atlassian Rovo, and Microsoft Copilot/Graph.

## Output

Created:

- discovery/08-company-brain-research/lane-b-competitive-landscape.md

Core finding:

- The broad Company Brain / Company OS / enterprise search / grounded agents category is crowded.
- Sagy is the most direct collision because it already claims "company brain for AI agents," engineering teams, structured memory, and executable skills.
- Hebbia and Slackbot also weaken "skills file" as a standalone differentiator.
- The remaining MidBrain wedge is trace-aware agent preflight, process memory, and evidence-bound executable skills that explain why each instruction exists.

## Verification

Completed:

- ASCII-only scan passed with no non-ASCII output.
- `git diff --check -- discovery/08-company-brain-research/lane-b-competitive-landscape.md orchestration/worker-logs/TASK-011B-competitive-landscape.md` passed with no warnings.

## Risks

- Source landscape changes quickly; this memo is a point-in-time snapshot from 2026-05-10.
- The Sagy overlap is material enough that any future positioning should avoid generic "company brain" language unless the demo visibly beats Sagy on trace provenance and preflight behavior.
