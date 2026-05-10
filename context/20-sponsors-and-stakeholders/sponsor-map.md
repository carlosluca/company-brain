# Sponsor And Stakeholder Map

## Status

found, with source limitations.

This map uses the recovered hackathon materials as the source of truth:

- `HACKATHON_RULES.md`
- `discovery/00-rules-intake/truth-brief.md`
- `discovery/00-rules-intake/source-extract.md`

Claims are labeled:

- **Hard fact:** directly supported by the recovered materials.
- **Inference:** strategic interpretation from the recovered facts.
- **Source gap:** named by the task or likely relevant, but not verified in the recovered materials.

## Executive Read

The strongest concept-selection filter is not "use every sponsor." The judging criteria explicitly reward partner ecosystem and utility, but the product still needs technical execution, real-world value, and a clear live demo. Sponsor integrations should be used only when they make the core loop more compelling.

Best sponsor paths by concept type:

| Concept Lane | Strongest Sponsor Fit | Why It Matters |
| --- | --- | --- |
| Autonomous agent system | Codex/OpenAI, Miro, Apify, Featherless | Matches the Agents Track and lets the demo show agent orchestration, tool use, and useful outputs. |
| Photo-to-video product | AutoHDR | Largest explicit bounty pool and a dedicated track. Must make photo-to-video the core, not a side asset. |
| Texas civic/public-data tool | Brainforge / Vicinity Texas Open Data, Apify, Codex/OpenAI | Dedicated track with real-world utility. Apify may help data acquisition if appropriate. |
| Invention/IP workflow | DeepInvent, Codex/OpenAI, Miro | DeepInvent has an explicit bounty and platform access. Best if the product genuinely improves patent or invention workflows. |
| Startup/team operating system | Miro, Atlassian for Startups if verified, Codex/OpenAI | Could resonate with founder/judge workflows, but Atlassian details are not in recovered sources. |

## Source-Backed Sponsor Facts

| Sponsor / Stakeholder | Hard Facts From Recovered Sources | What Is Not Verified |
| --- | --- | --- |
| Codex / OpenAI | Event welcome text frames the weekend as building with OpenAI's Codex. Hackers receive `$50` of OpenAI API credits. Agents Track is "Build Autonomous AI Agents." | Exact Codex judging preference, allowed use of live Codex process artifacts in the demo, and any special OpenAI prize beyond listed resources. |
| Antler | Venue is Antler VC, Austin TX. | Whether Antler judges, invests, awards prizes, or has specific evaluation preferences. |
| Miro | Advanced Miro licenses and early access to Miro MCP are provided. Miro has a `$500` cash prize. | Exact bounty rubric, required Miro usage depth, and MCP capabilities. |
| AutoHDR | AutoHDR Photo-to-Video is an official track. AutoHDR bounty prizes are `$5,000` first, `$2,500` second, and `$500` third. | Exact API/product constraints, judging rubric, and whether bounty stacks with track prizes. |
| Atlassian for Startups | Named in the assigned task. | No recovered source details in the required materials. Treat all sponsor-specific hooks as unverified until a source is recovered. |
| Brainforge | Brainforge / Vicinity Texas Open Data is an official track: "Make Texas Public Data Useful." | Specific Brainforge tool access, judging rubric, or bonus prize details. |
| DeepInvent | Free access to DeepInvent patent platform is provided. DeepInvent offers free licenses and `$500` cash. | Exact platform capabilities, bounty rubric, and required usage depth. |
| Featherless | Unlimited free inference for open-source models on Featherless is provided. | Supported models, API limits, latency, reliability, and whether using it improves sponsor scoring beyond ecosystem usage. |
| Apify | `$50` in free Apify platform usage is provided. | Specific actors, scraping rules, rate limits, and bounty/prize criteria. |
| Vicinity / Texas Open Data | Included in the Brainforge / Vicinity Texas Open Data Track. | Exact Vicinity role, official datasets, judging rubric, and data licensing constraints. |

## Sponsor-Specific Concept Hooks

### Codex / OpenAI

**Hard fact:** The event is centered on building with OpenAI's Codex, provides OpenAI API credits, and includes an Agents Track.

**Best concept hooks:**

- A visible autonomous-agent workflow that plans, executes, verifies, and produces artifacts.
- A product where the system's competence comes from agentic decomposition, not a thin chatbot.
- A demo that makes the "one founder plus agent army" narrative tangible through logs, status, work products, and recovery from uncertainty.

**Demo hooks:**

- Show a live core loop: user goal -> agent plan -> tool calls/data collection -> verified output.
- Show evidence of technical completeness: task graph, trace, review pass, test/check result, final artifact.
- Mention OpenAI API credits only if OpenAI runtime is actually part of the app, not just the hackathon process.

**Integration call:** High value. Use Codex/OpenAI when agent behavior is central. Do not make the product merely a wrapper around a single prompt.

### Antler

**Hard fact:** Antler VC Austin TX is the venue.

**Best concept hooks:**

- Founder/operator clarity: a product that can be explained in one sentence and shown live.
- Venture-style real-world value: clear buyer/user, acute pain, and believable next step.
- Strategic narrative: one founder using orchestrated agents to build faster than a larger team.

**Demo hooks:**

- Lead with the user and economic or civic outcome, then show the working system.
- Keep the pitch investor-legible: problem, user, core loop, why now, why this team.

**Integration call:** No product integration unless a verified Antler program/tool requirement appears. Treat Antler as audience context, not an integration target.

### Miro

**Hard fact:** Advanced Miro licenses, early access to Miro MCP, and a `$500` cash prize are provided.

**Best concept hooks:**

- Agents that turn messy collaboration artifacts into plans, specs, tasks, diagrams, or decisions.
- A "living board" interface for project orchestration, research synthesis, or team alignment.
- Sponsor-friendly proof that Miro is not just a static export, but part of the working loop.

**Demo hooks:**

- Start with a board containing messy notes or stakeholder inputs.
- Run an agent that reads or updates the board, clusters insights, creates a plan, and produces an artifact.
- Show before/after board state plus the generated output.

**Integration call:** Worth using if Miro is in the critical path of the product. Likely distraction if it is only a screenshot, marketing canvas, or manually updated planning board.

### AutoHDR

**Hard fact:** AutoHDR Photo-to-Video is an official track with the largest explicit bounty pool: `$5,000`, `$2,500`, `$500`.

**Best concept hooks:**

- A product where photo-to-video generation is the central user value.
- Real-estate, local business, tourism, insurance, civic communication, or product-marketing workflows where a static image becomes a useful video asset.
- A high-polish visual demo with a clear before/after transformation.

**Demo hooks:**

- Show source image -> generation controls -> output video -> concrete use case.
- Make the judging moment visual and immediate.
- If combining with agents, make the agent improve the video plan, shot list, copy, or distribution workflow.

**Integration call:** High value only for an AutoHDR-track candidate. Likely distraction for Agents Track or Texas Open Data unless video generation is necessary to communicate the result.

### Atlassian For Startups

**Hard fact:** Named in this task.

**Source gap:** No recovered source confirms Atlassian for Startups as a resource, sponsor, bounty, or judging stakeholder.

**Possible concept hooks, if verified later:**

- Startup execution workflows: issue generation, sprint planning, incident review, knowledge-base creation.
- A founder operating system that turns research and product decisions into tickets, specs, and status.

**Demo hooks, if verified later:**

- Show a user goal becoming a prioritized backlog, implementation tasks, and a decision log.
- Connect product decisions to engineering execution artifacts.

**Integration call:** Do not spend build time on Atlassian integration unless a source confirms sponsor relevance or Carlos specifically wants a startup-ops concept. Current priority: source recovery, not implementation.

### Brainforge / Vicinity Texas Open Data

**Hard fact:** Brainforge / Vicinity Texas Open Data is an official track: "Make Texas Public Data Useful."

**Best concept hooks:**

- Turn raw Texas public data into decisions for residents, founders, journalists, local governments, nonprofits, or small businesses.
- Make a workflow that answers a concrete local question rather than a generic data dashboard.
- Pair public-data utility with agents that find, clean, explain, and cite data.

**Demo hooks:**

- Ask a practical Texas question live.
- Show data retrieval/provenance, agent reasoning, and a final decision artifact.
- Make the output actionable: map, recommendation, risk brief, checklist, or public-service answer.

**Integration call:** High value for a civic/public-data candidate. Avoid if the concept does not truly depend on Texas public data.

### DeepInvent

**Hard fact:** Free access to DeepInvent patent platform is provided. DeepInvent offers free licenses and `$500` cash.

**Best concept hooks:**

- Invention discovery, patentability triage, prior-art exploration, claims brainstorming, or R&D workflow acceleration.
- A product that helps builders decide whether an idea is novel enough to pursue.
- A concept-selection assistant for the hackathon itself that turns ideas into IP/risk maps.

**Demo hooks:**

- Start with a rough invention idea.
- Generate an invention brief, use DeepInvent as part of IP exploration, and return a go/no-go or differentiation map.
- Show how the tool changes a founder's next action.

**Integration call:** Worth using when the concept is about invention, IP, or R&D. Likely distraction for civic data, photo-to-video, or generic agent demos.

### Featherless

**Hard fact:** Unlimited free inference for open-source models on Featherless is provided.

**Best concept hooks:**

- Multi-agent systems that need many cheap model calls for classification, extraction, ranking, or critique.
- A model-routing story: use open-source inference for background work and reserve premium models for high-stakes synthesis.
- Privacy/cost/scale positioning, if the app can show why open-source inference matters.

**Demo hooks:**

- Show a batch of agents processing many items quickly or cheaply.
- Show routing labels: extraction/ranking via open-source model, final synthesis via primary model.
- Use metrics that matter: cost avoided, number of records processed, latency, or throughput.

**Integration call:** Worth using for high-volume background inference. Likely distraction if one strong model call is enough or if integration risk threatens the live demo.

### Apify

**Hard fact:** `$50` in free Apify platform usage is provided.

**Best concept hooks:**

- Data acquisition for public web information, if allowed and technically reliable.
- Monitoring, research, or lead/list/data enrichment workflows where source freshness matters.
- Texas public-data candidate support if relevant public sources are web-accessible and permissible.

**Demo hooks:**

- Show live or cached collection from a source, then turn it into a ranked decision artifact.
- Make provenance visible: source, timestamp, extraction status, and downstream use.

**Integration call:** Worth using when data collection is a core bottleneck. Likely distraction if a static dataset is enough, source access is brittle, or terms/licensing are unclear.

### Vicinity / Texas Open Data

**Hard fact:** Vicinity appears in the official Brainforge / Vicinity Texas Open Data Track.

**Best concept hooks:**

- Public-data workflows that serve Texans directly.
- Local discovery, public-service navigation, permitting, real estate, infrastructure, education, health, climate, or small-business decisions, if supported by available data.
- Clear "before": public data exists but is hard to use. Clear "after": a citizen or operator can act.

**Demo hooks:**

- Use one Texas locality or persona as the spine of the demo.
- Show source provenance and a simple answer that a nontechnical user can trust.

**Integration call:** High value for Texas Open Data track. Do not force it into non-civic concepts.

## Integration Priority

| Priority | Integration | Use When | Avoid When |
| --- | --- | --- | --- |
| 1 | Codex/OpenAI | The concept is an autonomous agent, reasoning, generation, or orchestration product. | The demo is just a single prompt and does not show a working system. |
| 1 | AutoHDR | Competing for the Photo-to-Video track or bounty. | Video is merely decoration. |
| 1 | Brainforge / Vicinity Texas Open Data | The product makes Texas public data useful for a real user. | The data story is generic or not Texas-specific. |
| 2 | Miro | Collaboration artifacts are an input/output of the product. | Board use is manual or superficial. |
| 2 | DeepInvent | IP, invention, patent, or R&D workflow is central. | The product does not naturally touch invention or patents. |
| 2 | Apify | Fresh public web data is necessary and permitted. | Static data or manual seed data proves the concept with less risk. |
| 2 | Featherless | Many low-cost open-source inference calls are needed. | Integration adds latency/debug risk without visible value. |
| 3 | Atlassian for Startups | Sponsor/resource status is verified or the selected concept is startup execution. | Current state: not verified in recovered materials. |
| Audience Context | Antler | Framing value, founder narrative, and demo clarity. | Treating venue as a product integration. |

## Stakeholder Incentives

| Stakeholder | What They Likely Reward | Evidence Level | Concept Implication |
| --- | --- | --- | --- |
| Judges | Working, complex system; partner ecosystem utility; real-world value; innovation and execution. | Hard fact. | Select concepts that can be shown live and scored on all four criteria. |
| Sponsor representatives | Meaningful use of their tool/resource, not token mentions. | Inference from partner ecosystem criterion and bounties. | Build one or two deep sponsor hooks, not many shallow ones. |
| Public voters / Hack Fair attendees | Clear, memorable demo they can understand quickly. | Hard fact that Hack Fair/public voting exists; preference is inference. | Optimize for fast before/after comprehension. |
| Carlos / Luca | Prove one founder with a Codex agent army can outperform larger teams. | Hard fact from repo prime directive. | Favor concepts where the build process and product both demonstrate orchestration. |
| End users | Real-world utility and impact. | Hard fact judging criterion. | Avoid judge-only demos that do not solve a real problem. |

## Recommended Concept-Selection Rules

1. Pick one primary sponsor/track hook and at most two secondary ecosystem hooks.
2. Reject integrations that cannot appear naturally in the 2-5 minute Loom core loop.
3. Prefer sponsor tools that improve the product's output, not only the README.
4. Treat unverified sponsor names as open questions until source recovery confirms them.
5. For every concept, write the demo sentence before building: "In 90 seconds, the judge sees X become Y because of Z sponsor/tool."

## Open Questions

- Is Atlassian for Startups officially part of this event, and if so what resource or prize is attached?
- What are the exact Miro, DeepInvent, AutoHDR, Brainforge, Vicinity, Featherless, and Apify usage requirements, if any?
- Are sponsor bounties stackable with main track prizes?
- Are public votes tied to prizes or only Hack Fair recognition?
- Are there official Texas Open Data datasets or Vicinity-provided endpoints that should be prioritized?

## Recommended Next Step

Score concept candidates with one explicit field: **sponsor leverage quality**. A high score should require a sponsor/tool to improve the core loop, appear in the Loom, and reduce rather than increase demo risk.
