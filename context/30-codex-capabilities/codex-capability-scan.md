# Codex Capability Scan

Date: 2026-05-10

Scope: Hackathon strategy scan for the AITX Community x Codex Hackathon, with current Codex/OpenAI capability claims sourced only from official OpenAI materials.

## Executive Read

Codex can credibly be demonstrated as a visible engineering workforce, not just a code generator. The strongest Agents Track story is: Carlos defines a goal, Luca decomposes it, Codex agents execute scoped work in parallel, deterministic hooks and logs make the work observable, and the final demo proves a working system with reviewable artifacts.

Best strategic posture:

- Use Codex as the build system and part of the demo, not only as an invisible development assistant.
- Make agent work visible through task briefs, worker logs, Codex transcripts, PR/review artifacts, screenshots, and a short "agent operations dashboard."
- Avoid claiming autonomy beyond what we can show. Claim scoped, supervised, reviewable agent execution.
- Optimize for judging criteria: working complex system, partner/tool utility, real-world value, and boundary-pushing execution.

## Official-Source Facts

These are current capability facts supported by official OpenAI sources.

| Capability | Official-source fact | Strategic meaning |
| --- | --- | --- |
| Codex core | OpenAI describes Codex as a coding agent that can read, edit, and run code, and Codex cloud can work on tasks in the background, including in parallel, in its own cloud environment. | We can show Codex doing real engineering work: code changes, tests, debugging, and background task execution. |
| Code generation | OpenAI's code-generation guide says writing, reviewing, editing, and answering questions about code are primary OpenAI model use cases, and that Codex helps write, review, and debug code across IDE, CLI, web/mobile, and CI/CD SDK workflows. | We can claim Codex-supported implementation, review, debugging, and CI automation when backed by actual repo artifacts. |
| Subagents | Codex can spawn specialized agents in parallel and collect results into one response. Docs frame this as useful for complex, highly parallel tasks such as codebase exploration and multi-step feature implementation. | The "agent army" narrative is source-backed if we explicitly request parallel agents and capture their summaries. |
| Subagent limits | Codex only spawns subagents when explicitly asked, subagents consume more tokens than comparable single-agent runs, and parallel write-heavy workflows can create conflicts and coordination overhead. | Use subagents for read-heavy or isolated work; use worktrees and task ownership for write-heavy work. |
| Codex app | The Codex app supports parallel threads, built-in worktree support, automations, Git functionality, local/worktree/cloud modes, and integrated terminal validation. | Demo can show multiple Codex threads and isolated worktrees as the operational backbone. |
| Worktrees | Codex app worktree mode creates a Git worktree so changes stay isolated, and OpenAI suggests worktrees for independent side-by-side tasks. | This maps directly to the repo's worktree isolation rule and helps prove disciplined parallel execution. |
| Hooks | Codex hooks run deterministic scripts during the Codex lifecycle. OpenAI examples include logging/analytics, API-key prompt blocking, automatic memory summaries, validation checks, and directory-specific prompting. | Hooks are a strong way to make Codex use visible and safe: log prompts/tools, block secrets, enforce verification, and produce demo receipts. |
| Hook events | Supported hook events include `PreToolUse`, `PermissionRequest`, `PostToolUse`, `UserPromptSubmit`, `SessionStart`, and `Stop`; `PostToolUse` runs after Bash, `apply_patch`, and MCP tool calls. | We can instrument the agent loop without overclaiming total interception, because docs note incomplete interception for some shell and non-MCP tools. |
| MCP | Codex supports Model Context Protocol servers in CLI and IDE extension, and MCP connects models to tools and context such as docs, browsers, and Figma. | MCP-backed integrations can strengthen sponsor/tool utility and visible orchestration if configured with trusted tools. |
| Non-interactive automation | `codex exec` runs Codex from scripts and CI without opening the TUI, for pipelines, generated summaries, chained CLI workflows, and preset sandbox/approval settings. | We can create repeatable demo-proof commands, pre-merge checks, artifact generators, and review sweeps. |
| GitHub Action | OpenAI documents `openai/codex-action@v1` for CI/CD jobs, applying patches, and posting reviews from GitHub Actions workflows. | A public repo can include a Codex review workflow as a judging artifact if time permits. |
| Agents SDK | OpenAI describes agents as applications that plan, call tools, collaborate across specialists, and keep enough state to complete multi-step work; the Agents SDK is for apps that own orchestration, tool execution, approvals, and state. | If the product itself has autonomous workflows, use the Agents SDK framing for app-level agents and Codex for software-engineering agents. |
| Use cases | OpenAI's Codex use cases include PR review, responsive front-end builds, evals for AI apps, browser-based games, deployments, data analysis/reporting, documentation updates, QA with Computer Use, workflow skills, and operations verification. | The safest demo bets are workflows that produce concrete artifacts: PR reviews, eval suites, UI with screenshots, reports, QA logs, and deployments. |

## Hackathon Fit

Agents Track asks for autonomous AI agents. The strongest fit is not "Codex built our app." It is "we built a product and operating system where agentic work is central, observable, and useful."

Judging criteria connection:

- Technical Execution & Completeness: show a working app plus real Codex-generated code, tests, reviews, and deployment or runnable demo.
- Partner Ecosystem & Utility: use OpenAI/Codex visibly; add MCP or OpenAI API only where it strengthens the product, not as decoration.
- Value & Impact: pick a problem where agent output creates decision value, workflow throughput, or reduced human coordination cost.
- Innovation & Execution: demonstrate one founder steering a bounded multi-agent system with logs, checks, critique loops, and fast iteration.

## What Codex Can Credibly Demonstrate

High-confidence demonstrations:

- Parallel task execution: independent research, review, QA, or implementation threads with one output per worker.
- Codebase comprehension: scan repo structure, summarize current state, produce risks and implementation plans.
- Scoped implementation: edit specific files, run tests/checks, report changed files and residual risks.
- Review and critique: security review, maintainability review, test-gap review, accessibility/design review.
- UI iteration: generate responsive UI, run screenshot checks, iterate from visual feedback.
- Automation: `codex exec` tasks that produce repeatable reports, release notes, task status, or review output.
- Hook-based observability: capture prompts, tool calls, verification status, and blocked secret attempts.
- Tool/context integration: MCP connections to approved tools or documentation when they make the agent better informed.

Lower-confidence or conditional demonstrations:

- Fully autonomous end-to-end product building without supervision. Better framed as supervised autonomy with explicit briefs and approvals.
- Open-ended internet research by agents. Codex docs warn about internet-access risk and prompt injection; keep domains limited and source logs explicit.
- Parallel write-heavy implementation in the same files. Use worktrees, ownership boundaries, and merge/review steps.
- Hook coverage for every possible action. Official docs state `PostToolUse` does not intercept all shell calls or non-shell, non-MCP tools.

## How To Make Codex Usage Visible

Create a demo trail that judges can inspect quickly:

1. Agent command center
   - `STATUS.md` with current phase and blockers.
   - `orchestration/status-ledger/` with project-level status.
   - A simple HTML dashboard or markdown index listing active tasks, owners, outputs, checks, and artifacts.

2. Worker receipts
   - One atomic task brief per agent.
   - One worker log per task with context loaded, sources used, files changed, checks run, and risks.
   - Links to screenshots, test output, diffs, or generated reports.

3. Codex trace artifacts
   - Curated transcript snippets or screenshots showing Codex planning, editing, running checks, and summarizing results.
   - Avoid raw logs with secrets, private judging data, or token-bearing URLs.

4. Verification artifacts
   - `npm test`, `npm run check`, screenshot diffs, Playwright reports, eval outputs, or manual QA scripts.
   - A short "proof pack" folder for the Loom demo: before/after diff, test output, screenshots, and final working flow.

5. Safety artifacts
   - Secret-scan result.
   - Hook or checklist that blocks API keys in prompts/logs.
   - Known limitations section in README and demo script.

## Demo-Proof Artifacts We Can Create Quickly

Priority artifacts for the next build cycles:

| Artifact | Why it wins attention | Fast acceptance check |
| --- | --- | --- |
| Agent operations dashboard | Makes the "one founder plus agent army" story visible in 10 seconds. | Shows task status, worker logs, checks, and final artifacts without exposing secrets. |
| Worker log index | Proves disciplined parallel execution rather than vague AI usage. | Every completed task has owner, scope, sources, outputs, checks, and risks. |
| Codex proof reel | Gives Loom concrete cuts: prompt -> plan -> edit -> test -> result. | 4-6 short clips or screenshots, each tied to a repo artifact. |
| Automated review command | Shows Codex in CI-like quality control. | A `codex exec` or documented command produces a review artifact from a diff. |
| Secret hygiene check | Signals production discipline. | Command output shows no committed API keys and sample `.env` only. |
| Screenshot QA pack | Helps design and completeness scoring. | Desktop and mobile screenshots saved with notes on what passed or needs polish. |
| Demo reproduction script | Helps public repo requirement and judge confidence. | Fresh clone instructions get to working demo quickly with sample env guidance. |
| Agent contribution map | Connects Codex work to final product value. | Table maps each final feature to task log, Codex role, human decision, and verification. |

## What Not To Overclaim

Do not claim:

- "Fully autonomous company" or "agents built everything alone" unless the demo can prove it end to end.
- "Codex safely browses anything" because official docs call out prompt injection, exfiltration, malware, dependency, and licensing risks for agent internet access.
- "Hooks capture every action" because official docs describe incomplete interception for some shell and non-MCP tools.
- "Subagents automatically coordinate all work" because docs say Codex only spawns subagents when explicitly asked.
- "No human engineering needed" because our operating model intentionally uses Carlos and Luca for decisions, taste, scope, and approvals.
- Private API budget, credential, or quota details in public artifacts.

Use these safer claims:

- "Scoped Codex agents executed independent tasks with human-directed goals and reviewable outputs."
- "Codex was used for implementation, review, debugging, automation, and visible workflow orchestration."
- "The system demonstrates supervised multi-agent execution with worktree isolation, logs, and verification."
- "Agent usage is auditable through task briefs, worker logs, diffs, tests, screenshots, and demo artifacts."

## Recommended Demo Strategy

Default lane: Agents Track.

Narrative:

1. Carlos sets the mission and selects a strategic problem.
2. Luca decomposes the work into specs and atomic tasks.
3. Codex agents execute in parallel across research, build, QA, design critique, and demo prep.
4. Hooks/logs/status files make the agent work inspectable.
5. The final product solves a useful problem and includes a proof pack showing how agents accelerated the build.

Product selection implications:

- Favor products where agentic work is part of user value, not merely build history.
- Favor workflows with visible before/after artifacts: reports, dashboards, code reviews, generated plans, QA results, maps, evidence boards, or narrated traces.
- Avoid concepts that require hard-to-prove model magic, fragile live browsing, or sponsor integrations that distract from the core loop.
- Make the public repo exemplary: quick start, architecture diagram, sample env, known limitations, and reproducible demo.

## Source Log

Official OpenAI sources used:

- `https://developers.openai.com/codex/cloud`
- `https://developers.openai.com/codex/cloud/internet-access`
- `https://developers.openai.com/api/docs/guides/code-generation`
- `https://developers.openai.com/codex/concepts/subagents`
- `https://developers.openai.com/codex/subagents`
- `https://developers.openai.com/codex/app/features`
- `https://developers.openai.com/codex/hooks`
- `https://developers.openai.com/codex/mcp`
- `https://developers.openai.com/codex/noninteractive`
- `https://developers.openai.com/codex/github-action`
- `https://developers.openai.com/api/docs/guides/agents`
- `https://developers.openai.com/codex/use-cases`

Local sources used:

- `AGENTS.md`
- `STATUS.md`
- `CONTEXT_LOADING.md`
- `context/00-index/master-index.md`
- `HACKATHON_RULES.md`
- `context/30-codex-capabilities/README.md`

Limitations:

- The OpenAI developer-docs MCP server was not available as a configured MCP resource in this session, so official OpenAI web docs were used instead.
- The hackathon rules do not list per-criterion weights, pre-existing-code restrictions, or whether sponsor bounties stack with track prizes.
- This scan is strategy guidance, not proof that any future project successfully uses every listed capability.
