# Ambient Memory Command Bar

## Bottom Line

Promising, but only if it is not pitched as "Raycast for AI."

The winning wedge is an ambient memory layer that watches the user's AI work context, learns the recurring setup burden, and turns MidBrain memory into ready-to-run command-bar actions: recall, prime, inject, handoff, summarize, continue, verify, and create slash commands from repeated behavior.

If the demo looks like a launcher with AI features, it is crowded. If the demo shows an agent learning how Carlos works across Codex, Claude Code, OpenCode, ChatGPT, and project files, then preloading the exact context before he asks, it is distinctive.

## Problem

AI work is fragmented across tools and sessions. The user repeatedly has to explain:

- what project they are in,
- what decisions were already made,
- which files matter,
- what the current task contract is,
- what tools are available,
- what prior failures or preferences should shape the next prompt,
- and what should be injected into the next AI session.

Memory exists, slash commands exist, and command bars exist. The missing layer is a beautiful, ambient control surface that turns memory into action at the moment the user is about to ask an AI tool to do work.

## User

Primary user: a power AI operator or founder who works across multiple AI tools and projects.

This user already uses command bars, slash commands, MCP tools, coding agents, browser AI, and memory systems. Their pain is not "I need another chat." Their pain is "every AI session starts under-informed unless I manually gather context."

Best hackathon user: Carlos running an agent army during this hackathon.

The story is immediate: one founder moves between many agents and tools, and the command bar keeps the whole system warmed with the right memory.

## Painful Current Alternative

Today the user manually stitches context:

- search memory in one place,
- open project files in another,
- remember which slash command exists in which client,
- paste decisions into prompts,
- re-state operating rules,
- copy task briefs into new sessions,
- ask the AI to discover what it should have already known,
- and manually create reusable commands after repeating a workflow enough times.

Raycast-style launchers help run commands. AI memory products help store context. AI clients expose their own slash commands or tools. But the user still has to decide what to recall, when to recall it, and where to inject it.

That gap is the pain.

## Proposed Wedge

Build a Clicky/Raycast-style ambient widget for AI work, powered by MidBrain.

The widget has four jobs:

1. Detect the active work context.
   - Project path, current AI tool, open file or task, branch, recent prompts, available MCP tools, and known slash commands.

2. Recall the right memory automatically.
   - Prior decisions, project rules, relevant artifacts, user preferences, active task scope, and recent failures.

3. Turn recall into actions.
   - `/prime-project`
   - `/inject-context`
   - `/handoff-worker`
   - `/recover-decision`
   - `/make-slash-command`
   - `/verify-scope`
   - `/summarize-for-codex`
   - `/continue-from-last-session`

4. Learn repeated workflows.
   - If Carlos repeatedly asks for the same setup, the widget suggests a new dynamic slash command.
   - If a project always needs specific files, the widget preloads them.
   - If a tool exposes useful MCP tools, the widget surfaces them as command-bar actions.

The product claim is not "launch apps faster." The product claim is:

> AI tools should begin with memory, project awareness, and the right commands already loaded.

## Why MidBrain Matters

MidBrain is the reason this can be more than a launcher clone.

Without MidBrain, the product is a nice command palette. With MidBrain, it becomes a learning layer:

- Episodic memory captures what actually happened across sessions.
- Semantic memory recalls decisions, rules, prior prompts, SOPs, and project context.
- Project-scoped memory lets the widget separate personal preferences from repo-specific truth.
- MCP access lets the widget expose memory actions inside AI clients rather than only beside them.
- Prior MidBrain slash-command work suggests the underlying command surface is plausible, but it must be verified in the current MidBrain repo before implementation.

MidBrain's defensible role is "memory-to-action." It does not just remember. It converts remembered context into commands, injections, and preloaded prompts.

## Competitive Context

Competitive context used for this evaluation:

- Raycast has extensions and AI extensions.
- Open-source Raycast-like tools exist, including Ainto and SuperCmd.
- Memory products exist, including MentisDB, Ori Mnemos, and memd.
- Carlos referenced a Clicky/Raycast-style beautiful widget with slash commands.

Implication:

Do not compete on generic launcher, generic command palette, generic AI chat, or generic memory database.

Compete on the loop that others do not make central:

> detect context -> recall memory -> suggest action -> inject into AI tool -> learn the repeated workflow -> create the next command.

## Measurable Success Metrics

Demo-level metrics:

- Cold-start context setup drops from 3-5 manual steps to 1 command.
- The widget retrieves at least 3 relevant prior memories without the user naming them.
- The widget preloads at least 2 required local files for a task without broad repo reading.
- The widget exposes at least 5 dynamic slash commands based on the active tool and project.
- The widget creates or suggests 1 new command from repeated behavior.
- The injected prompt includes correct scope constraints and excludes secrets.
- A fresh AI session produces a better first response because the widget primed it with project memory.

Hackathon judging metrics:

- Shows a working, complex agentic system, not a mock launcher.
- Demonstrates real MidBrain memory retrieval and injection.
- Makes the "one founder with agent army" story visibly easier.
- Produces a Loom-friendly before/after: cold AI session versus preloaded memory session.
- Has clear utility beyond the hackathon for any power user working across AI tools.

## Hackathon Demo Loop

Recommended 2-5 minute loop:

1. Start with an under-informed AI session.
   - Ask Codex to evaluate or continue a task with no context.
   - Show that it has to ask for files, rules, or prior decisions.

2. Open the ambient command bar.
   - It detects the repo, active tool, current task phrase, and available MidBrain tools.
   - It shows suggested actions: `/prime-project`, `/recover-decision`, `/inject-task-context`, `/verify-scope`.

3. Run `/prime-project`.
   - The widget recalls relevant MidBrain memories.
   - It preloads AGENTS.md, hackathon rules, and the active task file.
   - It builds an injection preview with scope, known decisions, and forbidden actions.

4. Inject into the AI tool.
   - The next Codex or Claude Code prompt starts with the correct context.
   - The AI gives a sharper answer or performs the task with fewer discovery steps.

5. Show learning.
   - After repeated use, the widget suggests a new command such as `/hackathon-idea-eval`.
   - The command remembers the output contract and required context.

6. Close with the compounding claim.
   - Every session teaches the command bar.
   - Every new AI tool starts warmer than the last.

## Biggest Risks

1. Generic launcher risk.
   - Raycast and Raycast-like tools already cover fast commands, extensions, and AI helpers.
   - Mitigation: lead with memory-learning and injection, not app launch.

2. Generic memory risk.
   - Memory products already promise durable agent memory.
   - Mitigation: focus on the command-bar action surface and cross-tool context injection.

3. Integration risk.
   - Real cross-tool injection can become brittle if it depends on OS automation, private APIs, or many client-specific behaviors.
   - Mitigation: demo one or two controlled integrations deeply, then frame others as adapters.

4. Privacy and secret risk.
   - Ambient capture can scare users if it seems to watch everything.
   - Mitigation: explicit project scopes, injection previews, redaction, and never storing secrets.

5. Over-automation risk.
   - Proactive suggestions can feel noisy.
   - Mitigation: command bar stays user-invoked for the hackathon MVP; ambient behavior is limited to ranking and preloading.

6. Build-scope risk.
   - A beautiful widget, memory retrieval, tool awareness, command learning, and injection can exceed the hackathon window.
   - Mitigation: hard-code the first adapter set and prove the loop with real MidBrain calls.

## Kill Criteria

Kill or demote this idea if any of these become true:

- The MVP cannot perform real MidBrain recall in the demo.
- The MVP cannot inject or prepare context for at least one real AI tool.
- The widget only launches commands and does not improve the next AI response.
- Dynamic slash commands are static menu items in disguise.
- Tool awareness is fake or manually configured for every demo step.
- The demo cannot show a clear before/after reduction in setup burden.
- The project requires broad OS-level permissions that are hard to explain safely.
- The product cannot be described without sounding like "Raycast with memory."

## Recommendation

Advance this idea to a concept one-pager only if the build is scoped to one excellent loop:

> Open command bar -> detect active project/tool -> recall MidBrain context -> preview injection -> send/preload into one AI client -> learn a reusable slash command.

Do not build a full launcher. Do not build a generic memory dashboard. Build the smallest beautiful proof that AI tools can start with the right memory and the right commands already loaded.
