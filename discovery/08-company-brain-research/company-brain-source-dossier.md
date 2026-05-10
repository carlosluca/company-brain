# Company Brain / Company OS Source Dossier

## Current Phase

Research pass in motion. This is the first reviewable source dossier, to be expanded with parallel agent lanes.

## Working Direction

We are not building a narrow "Company Context OS" as the product name or vision.

The target is:

> Company Brain / Company OS powered by MidBrain: operational memory infrastructure for AI-native companies.

It is the living operating memory of a company, turning scattered work artifacts into an executable map of how the company works and a closed loop for AI agents to do the right work.

## Why This Matters

YC's Company Brain and AI Operating System for Companies RFSs are pointing at the same structural problem:

- AI agents are getting capable enough to act.
- Companies are not legible enough for agents to act safely.
- Company knowledge is scattered across tools, people, decisions, incidents, tickets, calls, support threads, and code.
- Search and chat over documents are not enough.
- The missing layer is an executable operating memory: how the company works, why it works that way, what is currently true, and what agents should do next.

## YC Source Signals

### Company Brain

Source: Y Combinator Requests for Startups, Company Brain by Tom Blomfield.

Core points:

- The blocker to AI automation is no longer just model capability; it is domain knowledge.
- Company know-how lives in heads, email, Slack, support tickets, and databases.
- AI agents cannot rely on humans vaguely remembering where knowledge is.
- The needed primitive is a company brain.
- It should pull fragmented knowledge together, structure it, keep it current, and turn it into an executable skills file for AI.
- It is not company-wide search or a chatbot over documents.
- It is a living map of how the company works.

### AI Operating System for Companies

Source: Y Combinator Requests for Startups, The AI Operating System for Companies by Diana Hu.

Core points:

- Strong AI-native companies make the entire company queryable.
- Meetings, tickets, and customer interactions become legible to an intelligence layer that learns from them.
- This turns a company from open loop to closed loop.
- The system monitors what is happening, compares it to what should be happening, and adjusts.
- YC cites teams cutting sprint time in half and shipping twice as much.
- Today this requires brutal integration work across Slack, Linear, GitHub, Notion, call recordings, and other tools.
- The opportunity is the connective layer that makes the company legible to AI by default.
- It is not another dashboard; it is a self-improving loop from company artifacts.

## Crowded Category Signals

### Glean

Glean positions as a work AI platform with search, assistant, agents, connectors, context, enterprise graph, personal graph, system of context, and agent governance/orchestration. This crowds any generic "enterprise search plus agents" pitch.

### Atlassian Rovo

Rovo includes search, chat, agents, Studio, Teamwork Graph, third-party connectors, and agents that can act inside Jira/Confluence. This crowds generic "knowledge graph plus AI teammate" pitches.

### Sagy

Sagy is especially close. It explicitly calls itself "the company brain for AI agents," says companies need a brain, and claims to turn company knowledge into executable workflows/skills agents can run. This means our wedge cannot be the generic claim "company brain for agents."

### Sana / Dust / Hebbia

Sana Agents, Dust, and Hebbia all occupy parts of company knowledge, assistants, agents, multi-step reasoning, and enterprise knowledge work. This crowds generic internal agents and knowledge assistants.

## MidBrain-Specific Opening

The opening is not "connect the tools."

The opening is:

> Context traces: process memory that preserves how the company got to the current state.

MidBrain should show:

- The option that was eliminated.
- The reason it was eliminated.
- The assumption that was later corrected.
- The bug that mattered.
- The current working state.
- The resulting behavior/spec/skill that future agents should use.

Example from MidBrain memory:

- Remote OAuth was eliminated for Notion MCP because of token-expiry instability.
- Docker was initially rejected because CPU usage was misread.
- The CPU reading was corrected, so Docker became preferred.
- The config bug was `env` vs `environment`.
- The final working state was Docker plus the correct environment key.

A normal knowledge base may retrieve the final answer. A company brain should preserve the trace so future agents do not re-open dead paths or repeat corrected mistakes.

## Draft Problem Statements

### Version 1: Agent Reliability

Companies want AI agents to do real work, but agents cannot reliably act on company knowledge because the knowledge is fragmented, stale, and missing the decision traces that explain what is actually true.

### Version 2: Company Legibility

The next company OS is not a dashboard or search layer. It is the system that makes a company legible to AI: every decision, artifact, exception, incident, and correction becomes part of an executable memory that agents can reason from and act on.

### Version 3: Open Loop To Closed Loop

Companies operate as open loops: decisions are made, work happens, lessons are learned, but the learning does not reliably change the next action. A company brain closes the loop by turning company artifacts into living memory, executable skills, and agent-ready operating instructions.

## Luca Current Recommendation

Use Version 3 as the big problem statement, with Version 2 as the product vision:

> Companies operate as open loops: decisions are made, work happens, lessons are learned, but the learning does not reliably change the next action. A Company Brain closes the loop by turning company artifacts into living memory, executable skills, and agent-ready operating instructions.

Hackathon wedge:

> Show one company process where MidBrain reconstructs the context trace, updates the living operating map, and produces the executable skill/spec that an AI agent should use next.

## Research Lane Synthesis

### Lane A: YC Vision

The category should be framed as **operational memory infrastructure for AI-native companies**.

Trace-aware preflight is the demo wedge because it makes the pain visible: agents do wrong work when they miss context. The bigger Company OS has five layers:

1. Capture: meetings, Slack, Linear, GitHub, Notion, support, calls, and decisions.
2. Memory: context graph of people, systems, decisions, assumptions, exceptions, rejected options, and current state.
3. Skill: executable SOPs, runbooks, guardrails, and agent-readable interfaces.
4. Execution: preflight proposed work, generate specs, route tasks, monitor drift.
5. Learning: compare outcome to intent, update traces, revise skills, and close open loops.

### Lane B: Competitive Landscape

Broad Company Brain / Company OS language is crowded.

Sagy is the sharpest direct collision because it already says "company brain for AI agents," targets engineering teams, structures memory, and compiles it into executable skills. Glean, Rovo, Dust, Sana, Slackbot, Guru, Hebbia, Notion AI, and Microsoft Copilot/Graph crowd adjacent territory: enterprise search, context graphs, grounded agents, skills, and work AI.

The remaining wedge:

> Trace-aware agent preflight plus evidence-bound process memory plus executable skills.

Do not lead with "ask anything about your company." Lead with "make agents inherit the process memory that prevents wrong work."

### Lane C: MVP Demo Wedge

Build **Company Brain Preflight** for the hackathon:

1. Show scattered source snippets.
2. Ingest them into MidBrain.
3. User proposes a plausible but wrong agent task.
4. Company Brain warns or blocks with trace evidence.
5. It generates a corrected worker brief.
6. Miro optionally visualizes the trace.

Best demo question:

> Can I assign an agent to implement direct database sync for all workspaces?

Best demo answer:

> No. That task is stale and unsafe. Direct sync was eliminated because enterprise audit scope is mandatory. The accepted path is scoped connector ingestion. Here is the corrected worker brief.

### Lane D: MidBrain Differentiation

MidBrain is necessary only if memory changes behavior.

A vector DB can retrieve similar notes. MidBrain must recover process memory:

- current state plus how it became current,
- eliminated paths,
- corrected assumptions,
- constraints with trace provenance,
- behavior boundaries for future agents,
- executable skills/specs with evidence and verification.

The core behavior:

> Before an agent starts work, MidBrain checks the company's context trace, blocks stale or unsafe assumptions, and generates the executable brief or skill that keeps the agent from repeating old mistakes.

## Stronger Name / Framing Options

Do not name the product "Company Context OS."

Potential product/category phrases:

- MidBrain Company OS
- Company Brain powered by MidBrain
- Operational Memory Infrastructure
- Executable Company Memory
- Company Brain Preflight
- Context Trace Engine

Best current hierarchy:

- Big vision: **MidBrain Company OS**
- Category: **operational memory infrastructure for AI-native companies**
- Hackathon wedge: **Company Brain Preflight**
- Demo mechanism: **context trace -> preflight -> executable skill/spec**

## Open Research Questions

- How do we avoid Sagy's exact positioning?
- Is "context trace" enough as the differentiator, or do we need "behavior-changing memory" from CoBe too?
- Should the demo be engineering-agent focused or cross-company operating process focused?
- Should Miro be the primary visual map or an optional export?
- What is the simplest fixture that proves "closed loop" instead of "search"?
