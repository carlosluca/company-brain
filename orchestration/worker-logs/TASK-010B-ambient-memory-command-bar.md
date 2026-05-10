# TASK-010B: Ambient Memory Command Bar

## Status

Complete.

## Scope

Task: Evaluate a new hackathon idea: a proactive/ambient memory-learning agent powered by MidBrain, shaped like a Clicky/Raycast-style command-bar layer across AI tools with dynamic slash commands, tool awareness, recall/injection, and preloaded context.

Read scope used:

- `AGENTS.md`
- `HACKATHON_RULES.md`
- `context/40-design-excellence/midbrain-html-reading-doc-style.md`
- Target output paths only
- Narrow memory probe for prior MidBrain slash-command context
- Narrow competitive spot check for category pressure

Write scope used:

- `discovery/07-new-idea-map/idea-ambient-memory-command-bar.md`
- `orchestration/worker-logs/TASK-010B-ambient-memory-command-bar.md`

## Output

Created `discovery/07-new-idea-map/idea-ambient-memory-command-bar.md`.

Core conclusion: the idea is promising only if it avoids the generic "Raycast for AI" trap. The defensible wedge is MidBrain-powered memory-to-action: detect active AI work context, recall relevant memory, preview and inject context into an AI tool, then learn repeated workflows into dynamic slash commands.

## Checks

- Kept repo context narrow to the required files plus target output paths.
- Did not modify files outside assigned write scope.
- Included the required output contract: problem, user, painful current alternative, proposed wedge, why MidBrain matters, measurable success metrics, hackathon demo loop, biggest risks, and kill criteria.
- Preserved the supplied competitive context: Raycast extensions and AI extensions, Ainto, SuperCmd, MentisDB, Ori Mnemos, memd, and Carlos' Clicky/Raycast-style widget reference.

## Unresolved Risks

- This is a discovery evaluation, not a validated product spec.
- Cross-tool injection feasibility still needs a technical spike.
- The prior MidBrain slash-command context came from memory and should be verified in the MidBrain repo before implementation.
- The idea should be killed if the MVP becomes a generic launcher, a static menu, or a memory dashboard without real AI-tool injection.
