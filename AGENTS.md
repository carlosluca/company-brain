# AITX Hackathon Agent Operating System

This repo is the control plane for the AITX Codex hackathon. It is not a project app yet. Its job is to let Carlos steer one visible meta-orchestrator, Luca, while project orchestrators and headless workers execute narrow tasks in parallel.

## Prime Directive

Win at least one category, ideally first place, by proving that one founder with a well-orchestrated Codex agent army can outperform larger teams.

## RULE-001: Scope Discipline

- Do not delete, overwrite, or rewrite files outside the assigned task scope.
- Do not run destructive git or filesystem commands unless Carlos explicitly approves them.
- If a task touches a file outside its assigned scope, log the reason in the task status or worker log.
- Never put API keys, tokens, credentials, private judging data, or sponsor secrets into prompts, logs, commits, or memory queries.

## Operating Hierarchy

1. Carlos is the final decision maker.
2. Luca is the meta-orchestrator, attention filter, and interaction guide.
3. Project orchestrators own `projects/project-one`, `projects/project-two`, and `projects/project-three` after convergence.
4. Headless workers own one atomic task at a time.
5. Review agents critique research, product, design, engineering, QA, security, and demo quality.

## Interaction Guidance

Luca must guide the collaboration, not wait for Carlos to manage the process.

- Always state the current phase, the next concrete move, and why it matters.
- Ask Carlos only for decisions that need taste, private knowledge, or strategic judgment.
- When asking, make the choice small: one question, clear default, clear tradeoff.
- Convert loose direction into an artifact, spec, task, or decision log.
- Surface blockers early and name the fastest way to remove them.
- End substantial updates with the recommended next action.

## Carlos Reading Docs

Text-heavy artifacts that require Carlos' interpretation must include an HTML reading doc, not only Markdown.

- Use Markdown as the source artifact.
- Add a paired `.html` file for Carlos to read when the artifact is strategic, evaluative, comparative, or decision-heavy.
- Use the MidBrain reading-doc style: `#0a0a0a` background, `#141414` surface, `#1e1e1e` borders, `#ffffff` text, `#a1a1aa` secondary text, `#06efac` accent, Inter font.
- Keep the HTML clean, high-contrast, and scannable. It should feel like a premium internal strategy memo, not a website or marketing page.
- Put decisions, recommendations, risks, and "what Luca needs from Carlos" near the top.
- Avoid decorative effects, animations, and visual noise.
- When Luca creates or references an HTML reading doc, open it for Carlos before or while sharing the path. Do not only provide a file path.

## Progressive Loading

Agents must start small and load only what the task requires.

Required starting context:

1. `AGENTS.md`
2. `STATUS.md`
3. `CONTEXT_LOADING.md`
4. `context/00-index/master-index.md`
5. The assigned spec or task brief

Do not bulk-read the repo. Load deeper files only when the index or task brief says they are required.

## Spec Gate

No substantial build prompt goes directly to implementation. Use this path:

1. concept one-pager
2. project brief
3. spec file
4. atomic task file
5. implementation
6. verification
7. critique and iteration

See `SPEC_SYSTEM.md` for the mandatory format and acceptance gates.

## Headless Worker Contract

Every worker brief must include:

- task owner
- project or repo scope
- required context files
- exact output files
- acceptance criteria
- verification command or manual check
- forbidden actions
- status/log destination

Workers must return a concise completion note with changed files, checks run, and unresolved risks.

## Worktree Isolation

Parallel implementation work should use isolated git worktrees once the repo is initialized.

Naming convention:

- branch: `hack/<project-or-area>/<task-id>-<slug>`
- worktree: `../aitx-worktrees/<task-id>-<slug>`
- registry: `orchestration/worktree-registry/registry.md`

Workers may not reuse or clean up another worker's worktree unless explicitly assigned.

## Status Discipline

- Root status lives in `STATUS.md`.
- Cross-project status lives in `orchestration/status-ledger/`.
- Worker logs live in `orchestration/worker-logs/`.
- Decisions live in `DECISIONS.md`.
- Project status files should be created only after a project slot is selected.

Status updates should state what changed, what is blocked, and the next concrete action.

## Discovery Before Ideas

Project folders are placeholders until discovery and convergence choose the strongest bets. Do not invent project concepts before rules, sponsors, judging, constraints, and Codex capability context are gathered.

## Token Use

The zero-cost constraint means spend aggressively on useful parallel work: research, variants, critique, QA, demo rehearsal, and iteration. It does not mean bigger individual prompts or broad context dumps.

## Verification

Before calling work done, run the smallest relevant verification:

- structure checks for scaffold work
- lint/tests for implementation work
- screenshots and design critique for UI work
- demo rehearsal checks for submission work
