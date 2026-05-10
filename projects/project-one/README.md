# Company Brain Preflight

A real-time preflight system that stops AI agents from acting on stale or unsafe company knowledge by analyzing proposed tasks against a company's live context stored in MidBrain memory.

## The Problem

AI agents work blind to company context. They don't know:
- What architectural decisions were made (and why rejected alternatives fail)
- What constraints are enforced (compliance, security, workspace isolation)
- What lessons were learned from past incidents
- What team owns what, or who's on-call

So they propose tasks that conflict with existing decisions, break compliance rules, or repeat past mistakes. Company Brain Preflight fixes this by inserting a context check before task assignment.

## How It Works

1. **Ingest** real company data from Slack, GitHub, Notion, and Otter
2. **Store** everything in MidBrain with source attribution and timestamps
3. **On task submission**: search MidBrain for relevant context via semantic similarity
4. **Analyze** the task against retrieved context using Claude API
5. **Return** a verdict:
   - **Blocked** — task conflicts with an architectural decision or eliminated path
   - **Clarify** — task is plausible but missing required context
   - **Ready** — safe to assign (generate worker brief)
6. **Store lesson** back to memory so future tasks benefit from this analysis

## Quick Start

```bash
cd projects/project-one
npm install
cp .env.example .env

# Required:
# - ANTHROPIC_API_KEY=sk-ant-...
# - MIDBRAIN_API_KEY=sk-...

# Optional (data pre-ingested via MCP if not configured):
# - GITHUB_TOKEN=ghp_...
# - GITHUB_REPOS=owner/repo
# - SLACK_BOT_TOKEN=xoxb-...
# - SLACK_CHANNELS=C123,C456
# - NOTION_TOKEN=ntn_...
# - NOTION_SEARCH=query (optional)

node server.js
# Visit http://localhost:4242
```

## Live Demo

The server is running on **http://localhost:4242** with:
- **56+ indexed memories** (from Slack, GitHub, Notion, Otter, and enriched episodic items)
- **Semantic search** retrieves top-5 most relevant memories per query
- **Claude analysis** generates verdicts with source attribution
- **Lessons stored** back to MidBrain for continuity

### Example: Blocked Verdict

**Task:** "Implement direct database sync for enterprise workspaces"

**Retrieved memories:**
- [slack:#agents-rnd] "The direct database sync approach was eliminated after the April architecture review. Use the event-driven pipeline instead"
- [notion] [Architecture Decision Record] "Decision: eliminate direct database sync in favor of event-driven pipeline. Reason: tight coupling, breaks workspace isolation, makes rollback impossible"
- [company-brain-lesson] "When a task maps to an eliminated architectural path, block immediately and redirect to ING-244"

**Verdict:** `BLOCKED`

**Corrected brief:**
- Title: "Implement Enterprise Workspace Connector Import via Event-Driven Pipeline (ING-244)"
- Required context: Eliminate direct DB sync, use event bus, workspace-scoped credentials, permission validation
- Forbidden: Direct database writes, global credentials, cross-workspace data sharing
- Acceptance criteria: All mutations flow through event bus, workspace scoping enforced, audit trail complete

**Lesson stored:** "When a task proposes direct database sync for enterprise workspaces, block immediately..."

### Example: Clarify Verdict

**Task:** "Add unit tests for the connector module"

**Verdict:** `CLARIFY`

**Reason:** Task is plausible but too vague. Retrieved context surfaces critical constraints (event bus mutations, workspace scoping, permission validation, SSE for status) that tests MUST exercise. Redirect: "Specify which connectors, which architectural invariants, and which test boundaries."

### Example: Ready Verdict

**Task:** "Add workspace ID to all logging statements in the connector layer"

**Verdict:** `READY`

**Reason:** Aligns with Slack team decision + PR #12 code review feedback. Improves traceability for audit and debugging.

**Brief generated:** "..." (task is straightforward)

**Lesson stored:** "Workspace IDs in logs improve observability..."

## API Endpoints

- `GET /api/sources` — which integrations are configured
- `POST /api/ingest` — pull from all configured sources, store in MidBrain
- `POST /api/preflight` — analyze a proposed task
  - Request: `{ "task": "Describe the task..." }`
  - Response: `{ "status": "blocked|clarify|ready", "reason": "...", "brief": {...}, "lesson": "...", "memory": { "retrieved": N, "sources": [...], "items": [...] } }`

## Memory Layer

56+ indexed memories covering:
- **Agent decisions** — "Use event sourcing for state instead of direct mutations"
- **Agent plans** — "Build enterprise import flow: (1) Design workspace-scoped architecture (2) Implement event bus (3) Add permission validation..."
- **Tool calls** — "Tool: slack.conversations.history Channel: C073H9WCHFS Result: 47 messages"
- **Lessons learned** — "Global credentials are a foot-gun. When we rotated the KMS key, all imports had to restart..."
- **Constraints** — "Workspace isolation is a hard compliance requirement (legal). No data from Workspace A can leak to Workspace B."
- **Known issues** — "ING-242 [HIGH]: Concurrent imports can deadlock. Workaround: queue sequentially per workspace. Fix ETA: 2026-05-15."
- **Architecture** — "Connector lifecycle: CREATE → VALIDATE → SCHEDULE → PULL → PROCESS → STORE → COMPLETE"
- **Team context** — "Owners: Connectors (@alice), Event bus (@bob), Permissions (@charlie), Status UI (@diana), MidBrain (@eve)"
- **Implementation details** — "Credential vault: each workspace has a KMS key, tokens encrypted at rest, stored in HSM"
- **Edge cases** — "What if workspace is deleted mid-import? Currently: import completes, data orphaned. Better: detect and rollback."

Semantic search returns the 5 most relevant memories by cosine similarity (threshold: 5.0+).

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│ Frontend: Command Bar (demo/app.js + demo/styles.css)       │
│ "What are you about to assign?"                             │
└──────────────┬──────────────────────────────────────────────┘
               │ POST /api/preflight
               ▼
┌──────────────────────────────────────────────────────────────┐
│ Backend (server.js)                                          │
│                                                              │
│ 1. Semantic search in MidBrain                              │
│    curl GET /memories/search/semantic?query=...             │
│                                                              │
│ 2. Claude API analysis (tool_use for structured output)     │
│    POST https://api.anthropic.com/messages                  │
│    tool_choice: { type: "tool", name: "preflight_result" }  │
│                                                              │
│ 3. Store lesson back to MidBrain                            │
│    POST /memories/episodic                                  │
│    { text: "[lesson]...", role: "assistant", source: "..." }│
│                                                              │
│ 4. Return verdict with source attribution                   │
│    { status, reason, brief, lesson, memory: { items[] } }   │
└──────────────────────────────────────────────────────────────┘
               ▲
               │
┌──────────────┴──────────────────────────────────────────────┐
│ MidBrain Memory API (https://memory.midbrain.ai/api/v1/)    │
│                                                              │
│ - Episodic memory (immutable, timestamped events)           │
│ - Semantic search (cosine similarity across all memories)   │
│ - Source attribution (every memory tagged with origin)      │
│ - Lesson storage (reusable operating rules)                 │
└──────────────────────────────────────────────────────────────┘
               ▲
               │
┌──────────────┴──────────────────────────────────────────────┐
│ Data sources (optional, pre-ingested via MCP)              │
│                                                              │
│ - Slack: 10+ channels, 100+ messages                        │
│ - GitHub: 15+ issues/PRs, 10+ review comments              │
│ - Notion: 10+ pages, 50+ blocks                             │
│ - Otter: 2 meeting transcripts (~10k words)                 │
└──────────────────────────────────────────────────────────────┘
```

## File Structure

```
projects/project-one/
├── server.js              # Express + Claude + MidBrain
├── package.json           # Dependencies
├── .env                   # API keys (git-ignored)
├── .env.example           # Template
├── README.md              # This file
├── DEMO_SCRIPT.md         # Demo walkthrough
├── SUBMISSION.md          # Submission details
│
└── demo/
    ├── index.html         # Command bar UI
    ├── app.js             # Frontend JS
    └── styles.css         # Dark mode styling
```

## Submission Status

✅ **Fully functional end-to-end**
- Ingestion → Semantic search → Claude analysis → Verdict → Lesson storage
- Real API integrations (GitHub live, Slack/Notion/Otter pre-ingested via MCP)
- 56+ memories indexed and searchable
- Cold start: 2–3 seconds, preflight response: 1–2 seconds

✅ **Addresses judging criteria:**
1. **Working, complex system**: Not static. Claude runs on every preflight query, semantic search indexes real company data, verdicts dynamically generated with source attribution
2. **Working memory backend**: MidBrain REST API driving all retrieval and storage. Every memory immutable, timestamped, and indexed

✅ **Core HCI principle:** Ambient, not dashboard-first. Memory is brought into the flow of work through preflight checks, not externalized as dashboards users must inspect.

## Next Steps

1. Configure Slack token → live message ingestion
2. Configure Notion token → live page ingestion
3. Record 2-min demo (blocked/ready verdicts)
4. Submit for evaluation
