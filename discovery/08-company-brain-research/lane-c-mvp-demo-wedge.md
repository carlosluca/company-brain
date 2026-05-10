# Lane C: Company Brain MVP Demo Wedge

Date: 2026-05-10
Phase: Company Brain research
Status: recommended wedge
Track fit: Agents Track
Sponsor fit: Miro optional, only after core loop works

## Bottom Line

Build the hackathon MVP as a trace-aware preflight and spec generator for AI-agent work.

Do not demo "chat with company docs." Demo the moment before an agent does work, when the system checks scattered company memory, catches a wrong or stale task, explains why, and generates a corrected worker brief.

The product wedge:

> Company Brain prevents wrong agent work by turning scattered company events into an executable context trace.

The demo should make one thing unmistakable: MidBrain is not just retrieving notes. It is preserving decisions, eliminated paths, corrected assumptions, owners, constraints, and final working state so future agents do not repeat old mistakes.

## Crisp Demo Loop

Use a single fictional company project with a realistic operational conflict.

Recommended fixture: "Acme Support Copilot is being migrated from an old ingestion path to a new scoped ingestion path."

1. Show five scattered source snippets.
   - Slack says the old broad ingestion path caused privacy risk.
   - Meeting notes show the team considered a fast direct database sync.
   - GitHub PR notes reveal a config key bug and a corrected implementation detail.
   - Linear issue still asks an agent to implement the old direct sync.
   - Customer/support note explains the business reason: enterprise customers need scoped audit-safe ingestion.

2. Ingest the sources into the Company Brain.
   - The system extracts decisions, constraints, owners, eliminated options, corrected assumptions, open questions, and final state.
   - The UI shows a compact trace, not a wall of documents.

3. User proposes a flawed agent task.
   - Example: "Implement direct database sync for all customer workspaces."
   - This should look plausible if the agent only sees the stale Linear issue.

4. Company Brain blocks or warns.
   - It flags the task as stale, unsafe, and contradictory.
   - It cites the trace: direct sync was considered, rejected for privacy/audit reasons, and replaced by scoped connector ingestion.
   - It names the owner or source that made the decision.

5. Generate the corrected worker brief.
   - Required context.
   - Exact task.
   - Acceptance criteria.
   - Forbidden actions.
   - Verification steps.
   - Open question if one remains.

6. Optional Miro moment.
   - Export or update a visual map of the trace.
   - The Miro board is evidence for humans, not the intelligence layer.

Judge takeaway: this is a closed loop from messy company memory to safer agent execution.

## Sources To Simulate

Use synthetic fixtures. Do not spend hackathon time wiring real Slack, Linear, GitHub, Notion, call transcript, or support integrations unless everything else is done.

Minimum viable source set:

1. Slack-style thread
   - Informal decision and concern.
   - Good for tacit context.
   - Example fact: "Do not use direct DB sync; audit scope is mandatory."

2. Linear-style issue
   - Stale or incomplete task.
   - Good for showing why agent preflight matters.
   - Example flaw: asks for old direct sync.

3. GitHub-style PR summary
   - Implementation truth.
   - Good for concrete final state and config details.
   - Example fact: connector uses `workspace_scope`, not global credentials.

4. Meeting transcript excerpt
   - Decision chain.
   - Good for eliminated paths and corrected assumptions.
   - Example trace: direct sync was fast but rejected; scoped connector became the chosen path.

5. Customer/support note
   - Business reason.
   - Good for value and urgency.
   - Example fact: enterprise customer needs audit-safe ingestion by Friday.

Optional sixth source:

6. Notion-style design note
   - Starting plan that is partly stale.
   - Good for demonstrating that documents alone are not enough.

The fixture should include at least one stale source, one correction, one eliminated option, one owner, one verification requirement, and one customer/business reason.

## What To Build

### 1 Hour

Build a scripted but live-feeling vertical slice.

- Static synthetic source cards.
- One ingest button.
- Deterministic extraction into a trace JSON object.
- One flawed proposed task.
- Preflight result that flags the task.
- Corrected worker brief rendered on screen.

Success at 1 hour:

- The core story is demoable without real integrations.
- A judge can see why the stale task would cause wrong work.
- The generated brief is materially better than the flawed input.

Defer:

- Miro.
- Real auth.
- Real source connectors.
- Advanced graph editing.
- Multi-company permissions.

### 3 Hours

Make it feel like a product.

- Add a simple source ingestion pipeline from local fixture files or pasted snippets.
- Extract typed entities: decisions, constraints, owners, systems, eliminated options, corrections, open questions, final state.
- Add a trace viewer with source evidence.
- Add three proposed tasks:
  - stale task,
  - underspecified task,
  - safe task.
- Generate worker-ready briefs for the two fixable tasks.
- Add success counters: tasks checked, risks caught, missing context filled, spec generated.

Success at 3 hours:

- The system correctly handles 3 of 3 seeded tasks.
- The trace explains "why" in source-grounded terms.
- The demo can be recorded in under 5 minutes.

Defer:

- Broad Q&A.
- Enterprise admin controls.
- Multi-user workflows.
- Polished Miro automation unless it is trivial.

### 5 Hours

Add judging polish and optional sponsor leverage.

- Add a compact graph/map view in the app.
- Add before/after comparison:
  - stale Linear task alone,
  - Company Brain preflight,
  - corrected worker brief.
- Add a demo reset button.
- Add a sample README section explaining synthetic data provenance.
- If Miro MCP is reliable, export the typed trace to a Miro board:
  - systems,
  - decisions,
  - risks,
  - owners,
  - open loops,
  - next agent task.
- If Miro is not reliable, include a "Copy to Miro" JSON/markdown export and keep the app graph as the primary UI.

Success at 5 hours:

- The product has one clean Loom path.
- Miro is either visibly useful or cleanly optional.
- The repo can explain exactly how to reproduce the demo.

## Measurable Success

Demo-level success metrics:

- Flags 3 of 3 seeded proposed tasks correctly:
  - stale/contradictory,
  - underspecified,
  - safe or ready.
- Recovers at least 5 trace facts:
  - eliminated option,
  - correction,
  - owner,
  - constraint,
  - final working state.
- Generates a worker brief with all required fields:
  - task owner,
  - required context,
  - exact output files or outputs,
  - acceptance criteria,
  - verification,
  - forbidden actions,
  - unresolved risks.
- Reduces a flawed one-line task into a usable agent brief in under 30 seconds.
- Shows source evidence for each block or warning.
- Updates the trace after a new source snippet without rewriting the whole fixture.

Judging success:

- Technical execution: working ingest, extraction, preflight, and spec generation loop.
- Partner ecosystem and utility: MidBrain is central; Miro is useful if included.
- Value and impact: prevents wrong agent work, not just finds information.
- Innovation and execution: turns company memory into agent control.

## Avoiding Solutionism

Do not start from "companies need a brain." That is too broad and too abstract.

Start from one painful job:

> Before an AI agent executes a task, the operator needs to know whether the task conflicts with what the company already learned.

Keep the MVP honest with these rules:

- Every screen must answer "what wrong work does this prevent?"
- Every warning must cite a trace fact from a source.
- Every generated spec must be executable by a worker, not just a summary.
- Every source in the fixture must create a consequence in the preflight result.
- Avoid broad claims like "query your entire company."
- Avoid dashboard-first design.
- Avoid making Miro the product.
- Avoid generic RAG questions that could be answered by doc search.

Bad demo question:

- "What did the team decide about ingestion?"

Better demo question:

- "Can I assign an agent to implement direct database sync for all workspaces?"

Best demo outcome:

- "No. That task is stale and unsafe. Direct sync was eliminated in the May 9 meeting because enterprise audit scope is mandatory. The accepted path is scoped connector ingestion using `workspace_scope`. Here is the corrected worker brief."

## Miro As Optional Front-End

Miro should only appear if it strengthens the story without slowing the build.

Useful Miro roles:

- Visual trace board for human review.
- Sponsor-visible collaboration surface.
- Before/after map showing how one new source changes the company memory.
- Export target for decisions, owners, risks, and next tasks.

Non-useful Miro roles:

- Manual diagramming.
- Pretty graph with no effect on agent behavior.
- Primary app shell.
- Required dependency for the core demo.

Recommended rule:

- Core loop first.
- App graph second.
- Miro export third.

If Miro MCP works quickly, include it as a final 20-second sponsor moment. If it does not, say the system can publish the trace to Miro and show the app graph instead.

## Recommended MVP Name

Use a narrow name for the demo:

- Company Brain Preflight
- Company Context Preflight
- Trace-Aware Agent Briefs
- Company OS: Agent Preflight

Best default:

> Company Brain Preflight

It is concrete, agent-centered, and easier to judge than "Company OS."

## Kill Criteria

Kill or park the MVP if:

- The demo becomes chat over documents.
- The source fixture has no stale or contradictory task.
- The system cannot explain why a task is unsafe.
- The generated worker brief is generic.
- Miro consumes build time before the preflight loop works.
- Success cannot be measured as wrong work prevented, missing context filled, or brief quality improved.

## Recommended Next Action

Create a 5-source synthetic fixture and one preflight UI around it. The first build should prove exactly one loop:

> scattered company events -> MidBrain trace -> flawed agent task -> warning with evidence -> corrected worker brief.

