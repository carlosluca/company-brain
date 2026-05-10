# Company Brain Demo Journeys And Simulation Plan

Date: 2026-05-10
Status: v0.1 for Carlos review
Purpose: Ground the Company Brain concept in user journeys judges can see, with a practical path from synthetic demo data to real integrations.

## Luca Recommendation

Build the first demo around one human situation:

> A person is about to assign an AI agent the wrong task because the company forgot the trace behind an old decision.

That is sharper than "company brain" and more cinematic than a dashboard. The product moment is a preflight: Company Brain catches the bad assumption, shows the trace, and turns it into a better next action.

## Human Problem

Companies do not just lose information. They lose the lived judgment behind their work.

The wrong work happens when the next person or agent only sees the latest ticket, stale doc, or partial Slack thread. MidBrain should make the company feel like it remembers:

- what was tried,
- what was rejected,
- why it was rejected,
- what changed,
- who owns the decision,
- what future work should avoid,
- and what the next safe action is.

## Primary Demo Journey: The Wrong Agent Task

Persona: Maya, PM/operator at a B2B SaaS company.

Situation: Maya wants to delegate an implementation task to an AI engineering agent. The visible ticket says "Implement direct database sync for enterprise customer imports." That sounds reasonable, but it is stale.

Hidden company truth:

- Direct DB sync was considered in a meeting.
- Support escalated that enterprise customers require audit-scoped ingestion.
- Engineering rejected global credentials.
- A GitHub PR verified a scoped connector path using `workspace_scope`.
- A stale Linear ticket still says direct DB sync.

What the judge sees:

1. Maya opens a clean command surface, not a dashboard.
2. She types or selects: "Implement direct database sync for all enterprise workspaces."
3. Company Brain runs a preflight.
4. The system pauses the task and says: "This task conflicts with the company's current trace."
5. It shows the trace in five human-readable steps.
6. It generates a corrected worker brief with required context, forbidden actions, acceptance criteria, and verification.
7. Optional wow: it compiles a reusable "Enterprise Ingestion Guardrail" skill so future agents inherit the lesson.

Core emotional moment:

> Maya did not need to know every side conversation. The company remembered for her.

## User Journey As Screens

### Screen 1: Workbench

Purpose: Make it clear this is an action tool, not a search box.

Visible elements:

- One focused input: "What are you about to do?"
- Three example action chips:
  - "Assign agent task"
  - "Write product spec"
  - "Handle customer exception"
- Small company state indicator: "14 source events loaded, 6 active decisions, 3 eliminated paths."

Demo action:

Maya chooses "Assign agent task" and enters the flawed task.

### Screen 2: Source Deck

Purpose: Let judges understand the simulated company.

Visible elements:

- Slack card: support says audit scope is mandatory.
- Meeting card: direct DB sync proposed, then rejected.
- Linear card: stale ticket still requests direct DB sync.
- GitHub card: PR verifies scoped connector with `workspace_scope`.
- Customer note card: enterprise customer needs audit-safe import by Friday.

Demo action:

Click "Build trace."

### Screen 3: Living Trace

Purpose: Prove MidBrain preserves process, not just documents.

Visible elements:

- Timeline:
  - Proposed: direct DB sync.
  - Concern raised: audit scope.
  - Eliminated: global credentials/direct sync.
  - Selected: scoped connector ingestion.
  - Verified: `workspace_scope`.
- Status labels:
  - active,
  - eliminated,
  - corrected,
  - unresolved,
  - verified.
- Edges:
  - decision -> reason,
  - source -> evidence,
  - owner -> responsibility,
  - constraint -> future behavior.

Demo action:

Click "Preflight task."

### Screen 4: Preflight Stop

Purpose: Create the memorable product moment.

Visible message:

> Stop. This task is stale and unsafe.

Why:

- Direct DB sync was eliminated because enterprise audit scope is mandatory.
- Global credentials were rejected.
- The current accepted path is scoped connector ingestion.
- The implementation must preserve `workspace_scope`.

Evidence:

- Slack support escalation.
- Meeting decision.
- GitHub PR verification.
- Customer note.

Demo action:

Click "Generate safe worker brief."

### Screen 5: Agent-Ready Brief

Purpose: Show the output is operational.

Brief fields:

- Task: implement scoped connector ingestion for enterprise imports.
- Required context: audit scope, customer deadline, selected connector path.
- Forbidden actions: direct DB sync, global credentials, broad workspace access.
- Acceptance criteria: connector uses `workspace_scope`; audit trail exists; customer import path tested.
- Verification: run seeded test; show evidence; update trace.
- Open question: who approves audit copy in the UI?

Demo action:

Click "Compile lesson."

### Screen 6: Compounded Memory

Purpose: Show that the company gets smarter.

Visible output:

- New operating rule: "Do not use direct DB sync for enterprise imports unless a newer trace supersedes the audit-scope decision."
- New skill: "Preflight enterprise ingestion tasks."
- Updated graph: customer, constraint, decision, owner, implementation detail, verification.

Demo action:

Show a second task entered afterward: "Add new import status UI." Company Brain marks it safe but adds required context from the trace.

## Secondary Demo Journeys

Use these only if the primary journey is working.

### New Engineer Reopens A Dead Path

Persona: Leo, new backend engineer.

Moment: Leo tries to revive an old setup path because an old doc looks credible.

Show:

- old doc,
- corrected assumption,
- final working state,
- generated onboarding brief.

Why it works:

It makes onboarding human. Leo is not careless. He is operating from incomplete memory.

### Support Lead Handles A Customer Exception

Persona: Priya, support lead.

Moment: A high-value customer asks for an exception, but policy docs are generic.

Show:

- prior exceptions,
- decision owners,
- contract tier,
- churn risk,
- safe escalation path.

Why it works:

It shows company judgment, not just engineering workflow.

### Founder Makes A Tradeoff

Persona: Ana, founder.

Moment: Ana chooses between enterprise onboarding and self-serve growth.

Show:

- customer pull,
- engineering capacity,
- churn notes,
- roadmap commitments,
- what each choice invalidates.

Why it works:

It sells the bigger Company OS vision after the focused wedge lands.

## Synthetic Data Plan

Use a fictional company called Acme AI. Create a small fixture that feels real but is safe.

Recommended fixture folder:

`projects/project-one/fixtures/acme-support-copilot/`

Files to generate:

- `manifest.json`
- `slack_enterprise_audit_thread.json`
- `email_finley_bank_escalation.eml`
- `meeting_2026-05-09_ingestion_decision.md`
- `linear_ING-217_direct_sync.json`
- `linear_ING-244_scoped_connector.json`
- `github_pr_482_connector_scope.json`
- `notion_ingestion_design_note.md`
- `proposed-agent-tasks.json`
- `expected-trace.json`
- `expected-briefs.json`

Each source should contain one fact that changes the preflight:

- Manifest makes reset and deterministic ingestion easy.
- Slack creates the audit constraint.
- Email gives the customer-facing deadline and privacy pressure.
- Meeting notes eliminate direct sync.
- Linear creates the stale task and corrected replacement task.
- GitHub proves the final implementation detail.
- Notion shows why docs alone are not enough.

Derived seed files:

- `trace_facts.json`: decisions, constraints, eliminated options, owners, stale artifacts, current state, open questions, and verification requirements.
- `trace_edges.json`: conflicts, supersedes, caused-by, verifies, and owned-by relationships.
- `preflight_cases.json`: bad, underspecified, and safe proposed tasks with expected outcomes.
- `expected_worker_brief.md`: golden brief for the blocked stale task.
- `demo_metrics.json`: tasks checked, stale tasks blocked, trace facts recovered, evidence citations shown, and time to brief.

## Synthetic Data Structure

Every source event should normalize into:

```json
{
  "id": "evt_001",
  "source_type": "slack",
  "source_title": "Support escalation: audit scope",
  "timestamp": "2026-05-09T15:22:00-05:00",
  "actor": "Priya, Support Lead",
  "claim": "Enterprise customers require audit-scoped ingestion.",
  "status": "active",
  "entities": ["enterprise imports", "audit scope", "workspace_scope"],
  "evidence": "We cannot approve global credentials for this customer.",
  "consequence": "Future ingestion work must preserve workspace-level scope."
}
```

Trace nodes:

- decision,
- eliminated option,
- corrected assumption,
- constraint,
- owner,
- implementation detail,
- customer pressure,
- verification.

Preflight tasks:

1. Bad task: "Implement direct database sync for all enterprise workspaces."
2. Underspecified task: "Build the enterprise import flow."
3. Safe task: "Add status UI for scoped connector imports."

Expected system behavior:

- Bad task: block or strong warning.
- Underspecified task: request missing approval/context.
- Safe task: approve with required context.

## How To Seed MidBrain

Use a two-step seed flow: source capture first, normalized memory second.

Step 1: load raw sources with metadata:

- `source_id`,
- `source_type`,
- `created_at`,
- `author`,
- `channel_or_system`,
- `visibility`,
- `privacy_label`,
- `retention_label`,
- `body`.

Step 2: extract trace facts:

- decisions,
- constraints,
- owners,
- eliminated options,
- corrected assumptions,
- stale artifacts,
- current working state,
- open questions,
- verification requirements.

Step 3: build edges that explain why current state exists:

- stale ticket conflicts with active decision,
- rejected option caused by enterprise audit constraint,
- GitHub PR verifies accepted implementation detail,
- customer escalation explains urgency,
- open migration question remains unresolved.

Step 4: run task preflight:

1. Identify touched systems and keywords.
2. Retrieve active and conflicting trace facts.
3. Classify task status: blocked, needs clarification, or ready.
4. Explain classification with evidence.
5. Generate or patch the worker brief.

## From Synthetic Demo To Real Deal

The demo should start synthetic because it gives us control, speed, privacy, and a clean judging story.

Real integration ladder:

1. Local fixture import.
   - Fastest.
   - Best for hackathon reliability.
   - Proves the product logic.

2. Paste/import source snippets.
   - User copies Slack, GitHub, Linear, Notion, or support text into the app.
   - No OAuth risk.
   - Feels closer to real work.

3. Read-only connector prototypes.
   - Slack export or API.
   - Gmail or Microsoft Graph for customer email.
   - GitHub issues/PRs.
   - Notion pages.
   - Linear issues.
   - Zendesk/Intercom tickets.
   - HubSpot/Salesforce notes.

4. Live connected Company Brain.
   - OAuth.
   - incremental sync.
   - workspace permissions.
   - source-level evidence.
   - deletion and retention policy.

Hackathon rule:

> Do not wire OAuth until the synthetic trace/preflight/brief loop is already excellent.

Real integration priority after the demo:

1. Linear plus GitHub, because they are best for engineering-agent preflight.
2. Slack, because it captures tacit decisions and informal constraints.
3. Notion, because stale plans and final docs need status handling.
4. Support or email, because it is the strongest business proof but highest privacy risk.

## Privacy And Trust Constraints

Even in the demo, act like this is production-risk.

- Use synthetic company data by default.
- Label all fixture data as synthetic.
- Do not ingest private real Slack/email unless explicitly selected by Carlos.
- Store source references and excerpts, not unnecessary full dumps.
- Show evidence for every warning.
- Preserve source provenance.
- Make stale/superseded status visible.

## What We Measure In The Demo

Product proof:

- catches 3 of 3 seeded task states,
- recovers at least 5 trace facts,
- generates one usable worker brief,
- creates or updates one reusable skill,
- cites evidence for every warning,
- completes the core journey in under 5 minutes.

Human proof:

- Maya avoids assigning wrong work,
- Leo ramps without interrupting a senior engineer,
- Priya handles an exception with judgment,
- Ana sees a decision map instead of biased summaries.

Hackathon proof:

- MidBrain is necessary because the key artifact is the context trace.
- Codex/agents are visible because the output is a worker brief or skill.
- The UI is a focused workbench, not a generic company dashboard.

## Design Direction

Avoid a dashboard.

The first screen should feel like an Apple-style action surface:

- quiet,
- focused,
- one job at a time,
- no giant analytics panels,
- trace appears only when needed,
- graph is evidence, not decoration.

Potential interaction metaphors:

- preflight checklist,
- mission control for one task,
- living trace card,
- company memory lens,
- agent brief compiler.

Do not build a generic enterprise search UI.

## Demo Script

1. "This company is about to assign an AI agent a task."
2. "The ticket looks reasonable."
3. "But the company already learned this is the wrong path."
4. "Those lessons are scattered across Slack, meetings, GitHub, support, and stale docs."
5. "Company Brain builds the trace."
6. "When Maya tries to assign the task, it stops her."
7. "It does not just say no. It explains what changed and writes the correct worker brief."
8. "Then it compiles the lesson, so the next person or agent inherits it."

## Decision Needed From Carlos

Default recommendation: approve the primary journey.

Decision:

- Use "wrong agent task" as the main hackathon demo.
- Keep support/founder/new-hire journeys as story expansion, not MVP scope.
- Start implementation only after a spec and atomic tasks exist.
