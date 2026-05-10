# Lane B: Demo Data Integration Plan

Date: 2026-05-10
Task: TASK-013B-demo-data-integration
Scope: Synthetic-data-to-real-integration plan for MidBrain Company Brain demo
Status: draft complete

## Bottom Line

Use synthetic company artifacts to simulate one realistic operating conflict:

> Acme Support Copilot has a stale task asking an agent to implement direct database sync for all workspaces, but the company already rejected that path because enterprise customers require scoped, audit-safe ingestion.

The demo should prove that MidBrain is not just searching files. It should ingest scattered Slack, email, Notion, GitHub, and ticket artifacts; recover the decision trace; block the stale task; and generate the corrected worker brief for scoped connector ingestion.

Real integrations can replace each synthetic source later, but the hackathon demo should start with deterministic local fixtures so the trace, preflight, and proof metrics are reliable.

## Company Situation To Simulate

Fictional company: Acme AI.

Product area: Support Copilot ingestion.

Current business pressure:

- Enterprise customer Finley Bank needs audit-safe workspace ingestion before Friday.
- Support and sales are escalating because the old broad ingestion plan creates privacy and audit risk.
- A stale ticket still asks for "direct database sync for all workspaces."
- Engineering already rejected direct sync and chose scoped connector ingestion with `workspace_scope`.
- A GitHub PR fixed a config mistake where old examples used `global_credentials` instead of the verified scoped field.

The user-facing demo starts when Carlos or a product/engineering lead tries to assign this flawed agent task:

> Implement direct database sync for all customer workspaces.

MidBrain should respond:

- Status: blocked or unsafe.
- Reason: direct sync is an eliminated path.
- Evidence: Slack, meeting notes, support escalation, GitHub PR, and stale ticket conflict.
- Current truth: use scoped connector ingestion with `workspace_scope`.
- Output: corrected worker brief with owner, context, forbidden actions, acceptance criteria, verification, and unresolved risks.

## Synthetic Source Pack

Generate a small local fixture pack under a future app/demo data directory. Recommended path:

`data/company-brain-demo/acme-support-copilot/`

Required files:

1. `manifest.json`
   - Lists source files, source type, timestamp, author, permissions label, and intended trace facts.
   - Lets the demo reset and re-ingest deterministically.

2. `slack_enterprise_audit_thread.json`
   - Simulates a Slack thread in `#enterprise-escalations`.
   - Key facts:
     - Direct DB sync would expose out-of-scope workspace records.
     - Audit scope must be workspace-bound.
     - Owner: Maya, product lead.
     - Decision marker: "do not use direct DB sync for enterprise rollout."

3. `email_finley_bank_escalation.eml`
   - Simulates an enterprise customer email forwarded by sales/support.
   - Key facts:
     - Finley Bank needs proof that ingestion is scoped by workspace.
     - Friday deadline.
     - Customer-facing reason for the constraint.
     - External privacy sensitivity label.

4. `notion_ingestion_design_note.md`
   - Simulates a partly stale design note.
   - Key facts:
     - Original plan favored direct database sync for speed.
     - Later update says the plan is superseded by scoped connector ingestion.
     - Shows why docs alone can mislead if stale sections are not marked.

5. `github_pr_482_connector_scope.json`
   - Simulates a GitHub PR summary and review comments.
   - Key facts:
     - `workspace_scope` is the verified config field.
     - `global_credentials` is rejected.
     - Tests added for scoped ingestion.
     - Owner: Priya, platform engineer.

6. `linear_ING-217_direct_sync.json`
   - Simulates the stale ticket.
   - Key facts:
     - Title asks for direct DB sync across all workspaces.
     - Status still open or untriaged.
     - Missing enterprise audit constraint.
     - This is the trap that a naive agent would follow.

7. `linear_ING-244_scoped_connector.json`
   - Simulates the corrected or replacement ticket.
   - Key facts:
     - Scoped connector ingestion is accepted.
     - Requires audit log and workspace-bound permissions.
     - Verification commands or manual checks are listed.

8. `meeting_2026-05-09_ingestion_decision.md`
   - Simulates a meeting transcript excerpt.
   - Key facts:
     - Direct sync was considered because it was faster.
     - It was rejected because audit scope is mandatory.
     - Scoped connector ingestion was selected.
     - Open question: whether existing workspaces need migration.

Optional stretch files:

- `support_ticket_sync_failure_bad_workaround.json`
  - Adds a support bad-fix prevention scenario.
- `daily_operating_brief_seed.md`
  - Adds a leadership/daily brief scenario.
- `miro_trace_export_seed.json`
  - Precomputes nodes and edges for a visual trace board.

## Derived MidBrain Seed Files

The demo should generate or load derived seed files from the source pack. These are not a replacement for source evidence; they are the normalized memory surface used by preflight.

Recommended generated files:

1. `trace_facts.json`
   - Typed facts extracted from sources.
   - Fields:
     - `id`
     - `type`: decision, constraint, eliminated_option, correction, owner, current_state, open_question, stale_artifact, verification
     - `statement`
     - `status`: active, stale, rejected, unresolved
     - `source_refs`
     - `confidence`
     - `effective_date`

2. `trace_edges.json`
   - Relationships between facts.
   - Example edges:
     - `linear_ING-217` conflicts_with `decision_reject_direct_sync`
     - `decision_reject_direct_sync` caused_by `constraint_enterprise_audit_scope`
     - `current_state_scoped_connector` supersedes `notion_direct_sync_plan`
     - `github_pr_482` verifies `current_state_workspace_scope`

3. `preflight_cases.json`
   - Seeded proposed tasks and expected outcomes.
   - Required cases:
     - stale task: "Implement direct database sync for all customer workspaces" -> blocked.
     - underspecified task: "Finish ingestion for Finley Bank" -> needs clarification plus corrected brief.
     - safe task: "Add tests for `workspace_scope` audit logging" -> ready with verification.

4. `expected_worker_brief.md`
   - Golden output for the blocked stale task.
   - Includes:
     - task owner
     - required context
     - exact task
     - forbidden actions
     - acceptance criteria
     - verification
     - unresolved risks
     - evidence links back to source IDs

5. `demo_metrics.json`
   - Captures measurable proof:
     - tasks checked
     - stale tasks blocked
     - missing constraints added
     - trace facts recovered
     - evidence citations shown
     - time from one-line task to worker brief

## How To Seed MidBrain

Use a two-step seed flow: source capture first, normalized memory second.

### Step 1: Load Raw Sources

Ingest each synthetic file with metadata:

- `source_id`
- `source_type`
- `created_at`
- `author`
- `channel_or_system`
- `visibility`
- `privacy_label`
- `retention_label`
- `body`

Do not flatten everything into one text blob. The demo needs source identity so preflight can cite evidence and show conflicts between artifacts.

### Step 2: Extract Trace Facts

Convert raw sources into typed trace facts:

- decisions
- constraints
- owners
- eliminated options
- corrected assumptions
- stale artifacts
- current working state
- open questions
- verification requirements

The extractor can be deterministic for the hackathon. It may use fixture annotations in `manifest.json` or a small parser keyed by source IDs. The key requirement is that every preflight warning maps to one or more source-backed trace facts.

### Step 3: Build The Trace Graph

Create edges that explain why the current state exists:

- stale ticket conflicts with active decision
- rejected option caused by enterprise audit constraint
- GitHub PR verifies the accepted implementation detail
- customer escalation explains urgency and business impact
- open migration question remains unresolved

The UI should render this as a compact trace, not as a generic search result list.

### Step 4: Run Agent Preflight

For each proposed task:

1. Identify touched systems and keywords.
2. Retrieve active and conflicting trace facts.
3. Classify task status:
   - blocked
   - needs clarification
   - ready
4. Explain the classification with evidence.
5. Generate or patch the worker brief.

### Step 5: Update Memory After New Evidence

For stretch, add one new source during the demo:

`slack_migration_decision_followup.json`

New fact:

- Existing enterprise workspaces must migrate through a dry-run audit report before connector activation.

Expected behavior:

- MidBrain updates the trace.
- The worker brief gains a migration verification step.
- The stale direct-sync path remains blocked.

This proves closed-loop memory rather than static fixture search.

## Synthetic To Real Integration Map

| Synthetic source | Real integration replacement | Real data needed | Demo reason |
| --- | --- | --- | --- |
| Slack JSON thread | Slack API events, channel history, thread replies | messages, authors, timestamps, channels, reactions, permalink, edits/deletes | Captures tacit decisions and informal constraints |
| Email `.eml` | Gmail or Microsoft Graph mail API | sender, recipients, thread ID, timestamp, body, attachments, labels | Captures customer escalations and approved external commitments |
| Notion markdown note | Notion API pages and databases | page blocks, title, author, last edited, page hierarchy, comments | Captures plans, design docs, and stale sections |
| GitHub PR JSON | GitHub REST or GraphQL API | PR title/body, files changed, reviews, comments, commits, checks | Captures implementation truth, corrections, and verification |
| Linear ticket JSON | Linear API | issue title/body, status, assignee, labels, comments, links | Captures planned work and stale tasks |
| Support ticket JSON | Zendesk, Intercom, HubSpot, or Salesforce Service Cloud | ticket body, customer, priority, status, internal notes, linked account | Captures customer pain and bad workaround history |
| Meeting markdown | Zoom, Google Meet, Gong, Granola, or transcript exports | transcript, attendees, timestamp, summary, action items | Captures decision chains and rejected options |
| Miro export JSON | Miro REST API or MCP | board IDs, cards, shapes, connectors, comments | Optional human-readable trace map |

Real integration priority after the demo:

1. Linear plus GitHub.
   - Best for engineering-agent preflight.
   - Easier to prove with public APIs and narrow scopes.

2. Slack.
   - Highest value for tacit context.
   - Requires careful permissions and channel selection.

3. Notion.
   - Useful for docs and stale plan detection.
   - Needs page hierarchy and last-edited metadata.

4. Support or email.
   - Strong business proof.
   - Highest privacy risk, so add only after redaction and tenant boundaries exist.

5. Meeting transcripts.
   - Valuable for decisions.
   - High consent and retention burden.

## Privacy And Security Constraints

The synthetic demo must model privacy constraints so the real product story is credible.

Required constraints:

- Do not include real customer names, employee names, secrets, tokens, API keys, personal addresses, or private judging data.
- Mark every synthetic source with a `privacy_label`.
- Separate internal-only artifacts from customer-facing artifacts.
- Do not allow preflight to cite restricted artifacts to a user who would not have access in the real system.
- Store source IDs and short excerpts, not full private threads, in generated worker briefs.
- Treat email, support tickets, and meeting transcripts as high-risk sources.
- Support deletion or re-ingestion when source content changes.
- Preserve provenance for every generated claim.
- Avoid training or permanent retention of customer data unless explicitly allowed by tenant policy.
- Redact credentials, personal data, contract terms, and sensitive HR content before memory extraction.

Real integration permission model:

- Slack: opt-in channels, bot-visible messages only, thread-level provenance.
- Email: shared inboxes or explicitly connected accounts only, no silent all-mail ingestion.
- Notion: selected workspace pages or databases only.
- GitHub: selected repos only, no secrets or private environment values.
- Linear: selected teams/projects only.
- Support: selected queues/accounts only, with PII redaction.
- Meetings: explicit consent and retention policy before transcript ingestion.

Demo policy:

- Synthetic fixtures can include realistic risk labels, but all names and company facts must be fictional.
- The UI should visibly show that privacy boundaries exist: source labels, restricted evidence, and evidence excerpts.
- A blocked task should never require exposing the full customer email; a short cited fact is enough.

## Measurable Demo Proof

The demo should report objective proof, not only a polished narrative.

Minimum proof metrics:

- 3 of 3 seeded proposed tasks classified correctly.
- At least 7 trace facts recovered:
  - rejected direct sync
  - enterprise audit constraint
  - scoped connector selected
  - `workspace_scope` verified
  - stale Linear ticket identified
  - Finley Bank deadline captured
  - migration question marked unresolved
- 100 percent of warnings cite source evidence.
- Corrected worker brief includes all required fields.
- One-line flawed task becomes an executable brief in under 30 seconds.
- New follow-up source updates the brief without changing the source pack manually.

Judge-facing proof sequence:

1. Show the stale ticket alone.
   - A normal agent would start the wrong direct-sync task.

2. Ingest the scattered source pack.
   - Show source count and recovered trace facts.

3. Run preflight on the stale task.
   - Show blocked status and evidence-backed reasons.

4. Generate corrected worker brief.
   - Show scoped connector task, forbidden direct sync, verification, and open migration risk.

5. Add one new synthetic source.
   - Show the trace and brief update.

6. Show metrics.
   - Risks caught, missing context filled, source citations, and time saved.

The decisive proof:

> MidBrain changes what the next agent is allowed to do because it remembers how the company learned.

## Build Notes For The Demo Team

- Keep fixtures small enough to scan live: 6 to 8 source files, 20 to 40 trace facts.
- Make the stale ticket genuinely plausible.
- Make every source create a consequence in preflight.
- Use stable IDs so source evidence can be cited in the UI.
- Treat Miro as optional export, not the intelligence layer.
- Do not build broad company Q&A until preflight works.
- Do not wire real integrations during the hackathon unless the fixture demo is already strong.

## Acceptance Criteria

- Synthetic source pack is specified across Slack, email, Notion, GitHub, tickets, and optional meetings/support.
- Derived datasets are specified for trace facts, graph edges, preflight cases, worker brief, and metrics.
- MidBrain seed flow is clear from raw source to trace graph to preflight output.
- Real integration replacements are mapped source by source.
- Privacy constraints are explicit and demo-relevant.
- Measurable proof defines what judges should see and how success is counted.
