# Opportunity Map

## Status

First pass from ingested rules. This map recommends where to aim discovery and concept generation; it does not select a final project.

## Executive Read

The strongest default flagship lane is the **Agents Track** because it best matches the core hackathon premise: building with Codex, showing autonomous AI work, and proving that one founder plus an orchestrated agent system can ship more than a normal small team.

The two hedge lanes should be:

1. **AutoHDR Photo-to-Video**: highest explicit bounty pool and strong visual demo potential.
2. **Brainforge / Vicinity Texas Open Data**: strongest real-world utility lane if we can turn public data into a working decision workflow.

Do not lock a final project yet. Generate concepts across all three lanes, then converge on the concept with the best combination of working complexity, demo clarity, sponsor fit, and credible impact.

## Track Analysis

| Track | What It Rewards | Best Concept Shape | Advantages | Risks | Discovery Bias |
| --- | --- | --- | --- | --- | --- |
| Agents | Autonomous AI agents | Multi-step agent system that completes a real workflow with visible planning, tool use, verification, and handoff | Best Codex fit; easiest to show technical depth; strongest solo-founder-plus-agent-army narrative | Generic agent demos are common; must avoid looking like a chat wrapper | Default flagship lane |
| AutoHDR Photo-to-Video | Pushing photo-to-video generation | Visual transformation workflow with before/after assets, practical use case, and polished gallery/demo | Largest explicit cash bounty; highly demoable; strong visual punch in Loom and Hack Fair | Sponsor API/tool availability and reliability may constrain build; visual output quality must be high | Hedge lane 1 |
| Brainforge / Vicinity Texas Open Data | Making Texas public data useful | Civic, business, legal, real estate, safety, or permitting workflow using Texas public data with provenance | Strong value/impact story; clear data provenance; useful to judges and local audience | Data wrangling can consume build time; demo must avoid becoming a static dashboard | Hedge lane 2 |

## Agents Track Opportunity

### Strategic Fit

Agents is the best default flagship because it directly supports the hackathon theme and the repo's operating thesis: Carlos directs Luca, Luca coordinates project orchestrators, and headless workers execute atomic tasks. A submission can turn that operating model into either the product itself or the build story behind a product.

### What We Should Build Or Show

- A real autonomous workflow, not a chatbot.
- Multiple specialized agents with distinct responsibilities.
- Tool use with visible inputs, outputs, and verification.
- Human approval gates where judgment matters.
- Logs or timeline showing how work moved from intent to artifact.
- A live core loop that completes within the Loom window.

### Strong Concept Patterns

- **Agent command center** for turning a messy goal into specs, tasks, code review, QA, and demo materials.
- **Operations agent** for a concrete domain: permitting, grants, real estate diligence, sales research, compliance, product planning.
- **Review swarm** that catches product, engineering, legal, data, and demo risks before launch.

### Kill Criteria

- It is mostly prompt orchestration with no working app surface.
- It cannot complete an end-to-end task live.
- The agents do not produce verifiable artifacts.
- The demo requires too much explanation of invisible background work.
- It does not make Codex or autonomous execution legible to judges.

## AutoHDR Opportunity

### Strategic Fit

AutoHDR has the clearest sponsor bounty upside. It should not displace Agents as the default flagship unless we find a concept where photo-to-video is central, reliable, and obviously valuable.

### What We Should Build Or Show

- A fast visual pipeline from uploaded photo to video result.
- A clear use case, ideally one judges can understand instantly.
- Side-by-side before/after and generated variants.
- A human-in-the-loop selection or editing step.
- A gallery of successful examples prepared before submission.
- A live demo path that does not depend on long generation latency.

### Strong Concept Patterns

- **Real estate listing motion studio**: turn property photos into short listing clips with captions, neighborhood overlays, and agent-ready exports.
- **Local business ad maker**: convert product/storefront photos into short promotional videos.
- **Disaster or civic communication visualizer**: turn site photos into short public-information clips, if quality is credible.

### Kill Criteria

- Generation latency makes the core loop unreliable in a 2-5 minute Loom.
- Output quality is mediocre or inconsistent.
- The app is only a thin wrapper around a sponsor demo.
- The use case does not need video.
- We cannot prepare enough good source images and provenance-safe examples.

## Brainforge / Vicinity Texas Open Data Opportunity

### Strategic Fit

Brainforge / Vicinity is the best impact hedge. It can score well on utility if the product turns Texas public data into a decision workflow instead of a passive visualization.

### What We Should Build Or Show

- A specific user and decision: founder, tenant, homebuyer, attorney, journalist, nonprofit, city staffer, clinic, school, or small business.
- Public data ingestion with provenance shown in the README and UI.
- Search, synthesis, explanation, and next-action generation.
- Confidence, citations, or source traceability.
- A concrete output: risk memo, opportunity shortlist, appeal packet, compliance checklist, grant lead list, site comparison, or briefing.
- A live query that produces a useful artifact during the demo.

### Strong Concept Patterns

- **Texas site intelligence agent**: compare locations using open data, explain tradeoffs, and generate a decision memo.
- **Public benefit navigator**: turn open datasets into eligibility and action guidance.
- **Civic issue triage**: cluster public data into local risks, responsible agencies, and recommended next actions.
- **Patent-plus-market scout** if DeepInvent and Brainforge can be combined credibly.

### Kill Criteria

- Data acquisition takes longer than product building.
- The product is a dashboard without a decision or workflow.
- Source provenance is weak or hard to explain.
- The impact claim is broad but the actual output is generic.
- The demo depends on unstable external data calls without cached fallback.

## Bounty And Sponsor Analysis

| Sponsor / Resource | Hard Fact From Rules | Strategic Use | Use If | Avoid If |
| --- | --- | --- | --- | --- |
| OpenAI API credits | $50 credits available | Core model and agent capability | Needed for reasoning, generation, tool orchestration, summarization, or multimodal flow | Usage is invisible and not central to demo |
| Miro | $500 cash prize; advanced licenses and early access to Miro MCP | Collaborative planning, visual mapping, whiteboard output | The product naturally creates boards, maps, workflows, or stakeholder alignment artifacts | It becomes a decorative export with no utility |
| AutoHDR | $5,000 / $2,500 / $500 photo-to-video bounty | Visual transformation and sponsor-specific prize path | Photo-to-video is the product's core value | It is bolted onto an unrelated app |
| DeepInvent | Free licenses and $500 cash | Patent/IP search or invention analysis | Concept involves patents, technical novelty, prior art, defensibility, or invention workflows | It distracts from the chosen user problem |
| Featherless | Unlimited free open-source model inference | Cost-effective model calls, specialized local/open-source inference | We need many calls, fallback models, or visible open-source model leverage | It adds integration risk without judging payoff |
| Apify | $50 platform usage | Web data collection and scraping workflows | The concept needs current web extraction, crawlable sources, or data enrichment | Official datasets or static examples are enough |
| Brainforge / Vicinity | Texas Open Data track | Public data utility and civic/business decision support | We choose the Texas data lane or need local data provenance | The concept does not depend on Texas public data |

Sponsor integrations should be judged by whether they improve the core loop. The rules score partner ecosystem and utility, but a fragile integration that does not matter to the user is worse than a smaller, reliable product.

## Judging Implications

The rules list four criteria totaling 100 points but do not provide weights. Treat them as equally important until proven otherwise.

| Judging Criterion | What Judges Are Asking | What We Should Build | What We Should Show In Loom / Hack Fair | Evidence To Put In README |
| --- | --- | --- | --- | --- |
| Technical Execution & Completeness | Did you actually build a working, complex system? | A deployed or locally reproducible app with a complete core loop, error states, sample data, and working integrations | Live end-to-end run; no hand-waving; one fallback path if live services fail | Quick start, architecture diagram, env sample, known limitations |
| Partner Ecosystem & Utility | Did you leverage unique provided tools/software? | One or two sponsor integrations that are necessary to the workflow | Point out the sponsor tool only when it creates user value | Integration notes, setup steps, and why the tool matters |
| Value & Impact | Is it useful and valuable in the real world? | A narrow user, painful problem, and concrete output that changes a decision | Start with the user's problem, then show the artifact they get | Problem, user, impact, data provenance, next steps |
| Innovation & Execution | Did you push boundaries with the technology? | A workflow that feels newly possible: autonomous planning, multimodal generation, public-data reasoning, or agentic QA | Show the moment where the system does more than a normal app | Technical decisions, agent roles, model/tool orchestration, constraints solved |

## Strategic Recommendations

### Default Flagship Lane

Use **Agents** as the default flagship lane for concept generation and early specs. The judging surface rewards complex working systems, and this lane best converts our orchestration advantage into a visible product and story.

### Hedge Lane 1

Use **AutoHDR** as the bounty hedge. Generate at least two concepts where photo-to-video is central, not ornamental. Require strong sample assets and a reliable demo path before promoting it.

### Hedge Lane 2

Use **Brainforge / Vicinity Texas Open Data** as the impact hedge. Generate at least two concepts around a specific Texas decision workflow with source provenance and a crisp user.

### Cross-Lane Strategy

- Favor concepts with a narrow user and a concrete output.
- Prefer one excellent sponsor integration over many shallow ones.
- Design the Loom before the app is finished: the core loop must fit in under five minutes.
- Keep a cached demo path for any external API, data source, or generation step.
- Treat README, architecture diagram, sample `.env`, and data provenance as product artifacts.

## Concept Scoring Lens

Use this first-pass scoring lens before writing project briefs:

| Dimension | Score Signal |
| --- | --- |
| Track fit | Clearly belongs to one official track and can be submitted without explanation gymnastics |
| Core-loop demo | Can show the main value in 60-120 seconds |
| Working complexity | Has enough real system behavior to satisfy technical execution |
| Sponsor fit | Uses one or two provided tools because the workflow needs them |
| User value | Produces an artifact or decision a real user would care about |
| Design potential | Can look polished and legible in a crowded Hack Fair |
| Build feasibility | Can be built, tested, documented, and demoed before deadline |
| Failure containment | Has cached data, prepared examples, or deterministic fallbacks |
| Originality | Feels more ambitious than a wrapper, dashboard, or generic assistant |

## Kill Criteria Across All Lanes

Kill or demote any concept if:

- It cannot be explained in one sentence to a judge walking by.
- The live core loop cannot be shown in a 2-5 minute Loom.
- It needs more data cleanup than product building.
- It depends on a single unstable external call with no fallback.
- It has no obvious sponsor or track alignment.
- It produces generic prose instead of a useful artifact, action, or visual result.
- It requires judges to believe claims that the demo cannot prove.
- It is impressive internally but boring from the user's point of view.

## Next Decisions

1. Should the concept swarm bias 50% Agents, 25% AutoHDR, 25% Brainforge / Vicinity? Default: yes.
2. Which user domains should be allowed into the swarm: real estate, civic services, founders, legal/IP, local business, public safety, education, healthcare access?
3. How much should the final submission foreground the meta-orchestration story versus the end-user product? Default: make the end-user product primary and use the agent-army story as proof of execution.
4. Should any concept be required to use Miro, DeepInvent, Featherless, or Apify? Default: no; require only if it strengthens the core loop.
5. What is the acceptable live-demo risk level? Default: low risk with cached examples and deterministic fallback.

## Recommended Next Action

Run the concept swarm with the default lane allocation: **Agents flagship first, AutoHDR bounty hedge, Brainforge / Vicinity impact hedge**. Require each concept one-pager to map itself to all four judging criteria and name its Loom core loop.
