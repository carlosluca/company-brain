# MidBrain Idea Decision Map

## Current Phase

Project One killed. New pool is MidBrain-centered, problem-first.

## Pruned

Removed from active mix:

- DeepInvent
- Featherless
- Apify
- Brainforge / Vicinity

Still in-bounds:

- MidBrain as core technology
- Miro as optional collaboration/interface layer
- Agents Track as likely submission track

## Luca Recommendation

Lead with **Company Context OS: Trace-Aware Preflight for Agent Teams**.

The narrow wedge:

> Before an AI agent starts work, it checks the company's context trace, flags stale or unsafe assumptions, and generates a worker-ready spec.

This is stronger than "company brain" because it has a measurable problem: wrong work from missing context.

## Ranking

| Rank | Idea | Keep/Kill | Why |
| --- | --- | --- | --- |
| 1 | Company Context OS | Keep | Strongest YC alignment, strongest MidBrain context-trace fit, clearest business pain. |
| 2 | Ambient Memory Command Bar | Keep as companion or fallback | Strong personal utility and demo fit, but crowded if it looks like Raycast with memory. |
| 3 | CoBe conditioned behavior | Hold as thesis demo | Interesting learning thesis, too researchy as main product unless narrowed to one before/after loop. |
| 4 | AI Walking Agent | Hold as personal media product | Memorable and very Carlos, but weaker hackathon/business wedge. |

## Candidate 1: Company Context OS

Problem:

AI agents and teams do wrong work because company context is fragmented across Slack, email, Notion, GitHub, tickets, meetings, and people's heads.

For whom:

AI-native startup operators, product/engineering leads, and founders at 10-100 person companies who assign work to agents or contractors.

Measurable demo:

- Recover a decision trace with false start, corrected assumption, config bug, and final state.
- Detect a proposed agent task that is stale or unsafe.
- Generate a corrected worker spec with context, acceptance criteria, forbidden actions, and verification.

MidBrain role:

Context traces, not document search. It remembers process, corrections, eliminated paths, and current working state.

Miro role:

Optional context map, not core product.

Kill if:

It becomes search/chat over company docs or a decorative Miro board.

## Candidate 2: Ambient Memory Command Bar

Problem:

Every AI session starts under-informed, so power users repeatedly gather and inject context by hand.

For whom:

Power AI operators working across Codex, Claude Code, OpenCode, ChatGPT, project files, and MCP tools.

Measurable demo:

- Detect active project/tool.
- Recall relevant MidBrain memory without user naming it.
- Preview and inject the right context into one AI client.
- Suggest or create one reusable slash command from repeated behavior.

MidBrain role:

Memory-to-action. It turns recall into commands, injections, and context preloads.

Kill if:

It looks like Raycast with memory, or cannot prove before/after reduction in setup burden.

## Candidate 3: CoBe / Kobe

Problem:

AI agents remember facts but do not reliably change future behavior after costly experience.

For whom:

Builders of long-running agents who need behavior to improve without retraining.

Measurable demo:

- Run 1: agent makes costly mistake.
- MidBrain stores the experience and generates a behavior boundary.
- Run 2: agent avoids the mistake.
- Changed behavior links back to memory trace.

MidBrain role:

Experience becomes behavior boundary.

Kill if:

It needs research jargon to sound useful, or the behavior change looks hard-coded.

## Candidate 4: AI Walking Agent

Problem:

Long personal physical challenges are hard to turn into safe, personalized, sponsor-worthy daily story loops.

For whom:

Carlos and creator-athletes doing endurance/wellness/public transformation challenges.

Measurable demo:

- Step data advances virtual Australia route.
- Agent uses health/body/story memory to adapt challenge.
- Safety memory downgrades risky challenge.
- Sponsor agent creates a challenge/reward pitch.

MidBrain role:

Embodied memory across body state, route, sponsor obligations, and content arc.

Kill if:

It sounds like AI Strava with postcards or requires wearable/mobile/image polish to be convincing.

## Decision Needed

Pick one:

1. **Default:** Company Context OS.
2. **Personal utility fallback:** Ambient Memory Command Bar.
3. **Research thesis demo:** CoBe.
4. **Personal media side-channel:** AI Walking Agent.
5. Kill all and run another idea swarm.

## Luca Read

The strongest path is to merge the first two carefully:

> Company Context OS as the product, Ambient Memory Command Bar as the demo surface.

That gives us a business problem and a delightful interaction:

- The system detects the work context.
- It recalls the relevant company trace.
- It preflights the agent task.
- It flags stale assumptions.
- It generates the executable spec.
- It can optionally place the trace/spec map into Miro.

