# Imagegen Screen Packet: Company Brain Preflight

Date: 2026-05-10
Mode: imagegen skill, CLI fallback packet prepared because the built-in image generation tool is not exposed in this session.
Output target: `projects/project-one/design/imagegen/output/`

## Product Direction

Company Brain Preflight is not a dashboard.

It is an ambient agent-delegation surface: a PM is about to assign work, Company Brain checks the company's context trace, blocks stale work, cites why, writes the corrected worker brief, and leaves behind a reusable operating lesson.

Visual rules for every screen:

- High-fidelity product screen mockup, not a marketing landing page.
- Ambient workbench, not analytics dashboard.
- No KPI grid, no charts, no generic enterprise search box, no "ask your docs" chatbot.
- Dark, sharp, premium internal tool aesthetic with restrained contrast.
- Use `#06efac` only as a precise memory/accent signal, not a full green theme.
- Text must be sparse, large enough to read, and limited to the core phrases listed in each prompt.
- Layout should feel like Raycast plus Linear plus flight precheck, without copying any brand.
- Screens should be 16:9 desktop product comps suitable for a Loom and pitch deck.

## Run Command

After `OPENAI_API_KEY` is set locally:

```bash
python /Users/carloses/.codex/skills/.system/imagegen/scripts/image_gen.py generate-batch \
  --input projects/project-one/design/imagegen/screen-prompts.jsonl \
  --out-dir projects/project-one/design/imagegen/output \
  --model gpt-image-2 \
  --size 3840x2160 \
  --quality high \
  --output-format png \
  --no-augment \
  --concurrency 2 \
  --force
```

Dry run:

```bash
python /Users/carloses/.codex/skills/.system/imagegen/scripts/image_gen.py generate-batch \
  --input projects/project-one/design/imagegen/screen-prompts.jsonl \
  --out-dir projects/project-one/design/imagegen/output \
  --model gpt-image-2 \
  --size 3840x2160 \
  --quality high \
  --output-format png \
  --no-augment \
  --dry-run
```

## Screen 01: Source Inbox

Purpose: show scattered company events without becoming a dashboard.

Prompt:

Use case: ui-mockup
Asset type: high-fidelity desktop product screen for hackathon demo
Primary request: Company Brain Preflight source inbox screen, showing scattered company memory being gathered before agent delegation.
Scene/backdrop: full desktop app frame, dark premium internal tool, quiet ambient command-center feel.
Subject: a single focused source inbox for synthetic company events: Slack escalation, customer email, meeting note, stale Linear ticket, corrected Linear ticket, GitHub PR, Notion design note.
Style/medium: polished raster UI concept mockup, realistic product screen, not HTML, not a wireframe.
Composition/framing: 16:9 desktop screen. Left edge has a slim vertical rail labeled "Company Brain". Center has a calm stacked source stream titled "Scattered company events". Right side has a compact preflight readiness strip showing "7 sources loaded", "3 active constraints", "2 eliminated paths". Keep the screen spacious and cinematic.
Lighting/mood: dark graphite background, focused luminous surfaces, precise accent glow only around memory-linked items.
Color palette: charcoal, black, white, zinc gray, small #06efac accents, small amber and red status signals.
Text (verbatim): "Company Brain Preflight", "Scattered company events", "Slack", "Customer email", "Meeting note", "Stale ticket", "GitHub PR", "Notion", "7 sources loaded".
Constraints: Make it feel like the company has memory, not like a BI dashboard. No charts. No KPI cards. No colorful tile grid. No marketing hero. Text must be readable and minimal.
Avoid: analytics dashboard, generic chatbot, landing page, decorative blobs, purple gradient, unreadable microtext, fake stock app.

## Screen 02: Context Trace

Purpose: show MidBrain's living trace: active decisions, eliminated paths, corrected assumptions, verified implementation details.

Prompt:

Use case: ui-mockup
Asset type: high-fidelity desktop product screen for hackathon demo
Primary request: Company Brain Preflight context trace screen, where scattered events become an executable company memory trace.
Scene/backdrop: dark product workbench with a living trace running horizontally through the center.
Subject: a precise decision trace with nodes for audit-scope constraint, rejected direct DB sync, stale ticket conflict, accepted scoped connector ingestion, verified workspace_scope, forbidden global credentials.
Style/medium: polished product UI mockup with diagram-like trace, not an infographic poster.
Composition/framing: 16:9 desktop screen. Center contains a horizontal trace line with six large readable nodes. Under each node, one tiny evidence chip. Top-left product label. Right side has a narrow inspector titled "Why this matters" showing that future agent tasks inherit these constraints.
Lighting/mood: crisp, serious, operational. Memory trace should feel alive but not decorative.
Color palette: dark graphite, white labels, muted gray evidence chips, #06efac active nodes, red eliminated nodes, amber stale node, blue verified node.
Text (verbatim): "Context Trace", "Audit scope required", "Direct DB sync rejected", "ING-217 stale", "Scoped connector selected", "workspace_scope verified", "Global credentials forbidden", "Future tasks inherit this trace".
Constraints: The trace must visibly affect action. Do not make a pretty graph with no product consequence. Use few labels and keep them readable.
Avoid: spider-web knowledge graph, analytics dashboard, network hairball, generic RAG visualization, tiny unreadable labels.

## Screen 03: Proposed Agent Task

Purpose: show the product moment: Maya is about to delegate to an AI agent.

Prompt:

Use case: ui-mockup
Asset type: high-fidelity desktop product screen for hackathon demo
Primary request: Company Brain Preflight task composer screen, focused on the moment before a human assigns work to an AI agent.
Scene/backdrop: focused agent-delegation surface inside a dark desktop app.
Subject: a large command composer asking what task is about to be assigned, with the proposed stale task typed in.
Style/medium: premium raster UI concept, cinematic product screen, not a web dashboard.
Composition/framing: 16:9 desktop screen. The main object is a large centered command surface. It contains a short prompt, a proposed task text area, a selected agent chip "Engineering Agent", and one strong button "Run Preflight". Around it, faint ghosted source and trace context sits in the background as ambient memory, not as panels competing for attention.
Lighting/mood: calm before action, focused, high trust.
Color palette: black, charcoal, white, muted gray, #06efac focus ring, subtle red hint around stale words.
Text (verbatim): "What are you about to assign?", "Implement direct database sync for all enterprise workspaces.", "Engineering Agent", "Run Preflight", "Company Brain will check the trace before the agent starts."
Constraints: One job at a time. The composer is the center of gravity. No dashboard layout. No charts. No left nav full of app sections.
Avoid: chatbot transcript, settings page, admin console, KPI cards, dense data table, decorative abstract brain illustration.

## Screen 04: Preflight Verdict

Purpose: the wow moment: the system stops wrong agent work before it starts.

Prompt:

Use case: ui-mockup
Asset type: high-fidelity desktop product screen for hackathon demo
Primary request: Company Brain Preflight blocked verdict screen, showing the system stopping stale unsafe agent work with evidence.
Scene/backdrop: same dark product app, now in a decisive blocked state.
Subject: a strong operational verdict panel that blocks the task and cites trace evidence.
Style/medium: polished UI mockup, cinematic SaaS product screen, not a static poster.
Composition/framing: 16:9 desktop screen. Left center has a large verdict panel with a red stop signal and a concise explanation. Right side has three evidence cards linked to the trace: audit scope, rejected direct sync, verified workspace_scope. Bottom has a clear next action: generate corrected worker brief.
Lighting/mood: urgent but calm, like aviation preflight catching a safety issue.
Color palette: dark graphite, white text, red stop accent, amber stale signal, #06efac evidence links.
Text (verbatim): "Blocked", "This task is stale and unsafe.", "Direct database sync was rejected.", "Audit-scoped ingestion is mandatory.", "workspace_scope was verified.", "Generate corrected worker brief".
Constraints: This must make judges instantly understand the product value. It prevents wrong work before an agent starts. Evidence cards must feel functional, not decorative.
Avoid: scary cyber aesthetic, error modal only, dashboard, graph wallpaper, generic warning copy, tiny unreadable evidence.

## Screen 05: Corrected Worker Brief

Purpose: show Codex/agent readiness: Company Brain does not just say no, it writes the safer assignment.

Prompt:

Use case: ui-mockup
Asset type: high-fidelity desktop product screen for hackathon demo
Primary request: Company Brain Preflight corrected worker brief screen, showing an agent-ready brief generated from company memory.
Scene/backdrop: dark operational workbench with a document-like worker brief surface.
Subject: a corrected worker brief for scoped connector ingestion, with required context, forbidden actions, acceptance criteria, verification, evidence.
Style/medium: polished product UI concept, high fidelity, readable, no HTML dashboard look.
Composition/framing: 16:9 desktop screen. Center is a beautifully formatted brief editor panel titled "Corrected worker brief". Left side shows a compact trace source stack. Right side shows an "Agent ready" handoff rail with "Copy to Codex" and "Attach evidence". The brief should look executable, not like a summary.
Lighting/mood: decisive, competent, high agency.
Color palette: dark graphite, white, zinc gray, #06efac ready accent, red forbidden-action markers.
Text (verbatim): "Corrected worker brief", "Task: Implement scoped connector ingestion", "Required context", "Forbidden actions", "Do not use direct database sync", "Acceptance criteria", "Verification", "Copy to Codex".
Constraints: Keep text sparse enough to read. Make the brief clearly better than the original task. No generic notes app. No chatbot.
Avoid: dashboard, markdown wall, unreadable code blocks, colorful cards, generic assistant answer bubble.

## Screen 06: Before And After

Purpose: make the pitch instantly legible: before Company Brain, agents repeat stale mistakes; after, they inherit company memory.

Prompt:

Use case: ui-mockup
Asset type: high-fidelity desktop product screen for hackathon demo and pitch deck
Primary request: Company Brain Preflight before-and-after proof screen.
Scene/backdrop: split-screen product proof, still in the same premium dark product world.
Subject: left side "Before" shows a human manually reconstructing context from scattered Slack, Linear, GitHub, Notion fragments and sending a stale agent task. Right side "After" shows Company Brain catching the conflict, generating the corrected brief, and writing a reusable lesson.
Style/medium: polished raster UI concept, product-story screen, not marketing landing page.
Composition/framing: 16:9 desktop screen. Clean two-column contrast. Left column messy but restrained, labeled "Before Company Brain". Right column clean action flow, labeled "After Company Brain". In the middle, a slim vertical transition line labeled "Preflight".
Lighting/mood: left side overloaded and dim, right side clear and confident.
Color palette: dark charcoal base, left side muted gray and amber stale signals, right side white and #06efac with small red blocked marker.
Text (verbatim): "Before Company Brain", "Stale task reaches agent", "After Company Brain", "Wrong work blocked", "Corrected brief generated", "Reusable lesson saved", "Company memory compounds".
Constraints: Make this a product proof screen, not a promotional hero. No giant slogan. No abstract brain graphic. Keep the focus on the workflow transformation.
Avoid: landing page hero, dashboard, ornate infographic, stock-photo people, 3D brain render, excessive text.
