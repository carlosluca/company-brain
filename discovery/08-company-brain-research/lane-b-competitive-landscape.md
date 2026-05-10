# Lane B: Competitive Landscape for Company Brain / Company OS

Date: 2026-05-10
Task: TASK-011B
Scope: Competitive landscape for a MidBrain-powered Company Brain / Company OS wedge

## Bottom Line

The broad category is crowded. "Company brain," "AI operating system for work," "enterprise search across every app," "agents grounded in company context," and "AI skills" are already active claims from serious incumbents and startups.

The remaining wedge is not "company brain" and not "search across Slack, Notion, Linear, GitHub." The wedge is:

Trace-aware agent preflight plus evidence-bound process memory plus executable skills.

The demo should prove that MidBrain remembers the causal path of work: decisions, eliminated options, wrong assumptions, corrections, owners, final working states, and verification. Then it should use that trace to block or rewrite a proposed agent task before work starts, and compile a skill/spec that carries its provenance.

If the product is framed as "ask anything about your company," it will look like Glean, Notion AI, Guru, Slackbot, Rovo, Copilot, Sana, or Dust. If it is framed as "make agents inherit the process memory that prevents wrong work," it has a sharper chance.

## What Already Exists

| Player | What exists | Why it matters | Gap for MidBrain |
| --- | --- | --- | --- |
| Glean | Work AI platform with Assistant, Agents, Search, Enterprise Graph, Personal Graph, "system of context," 100+ connectors, APIs, and MCP-oriented agent interoperability. | Glean already owns much of the enterprise "complete company context" language. It connects apps, people, activity signals, permissions, and agents. | It is broad enterprise context infrastructure. The wedge is narrower: evidence-grade process traces that change whether an agent task is allowed or rewritten. |
| Guru | AI enterprise search and knowledge management with verified, cited, permission-aware answers; stale/missing knowledge workflows; MCP access from tools like ChatGPT, Claude, Copilot, and Cursor. | Guru already covers "trusted source of truth" and knowledge freshness. | Verification is mostly knowledge/content freshness. MidBrain should show process freshness: which reasoning path became invalid, which eliminated option must stay eliminated, and which skill needs a new constraint. |
| Notion AI | Enterprise Search across work apps with citations, Research Mode, reports, AI Meeting Notes, and Agents inside the Notion workspace. | Notion can search Slack/Jira/GitHub/Drive/SharePoint/OneDrive, generate project updates, and operate where teams already write docs. | MidBrain should not compete as workspace search or report generation. It should compete at the agent-handoff boundary: trace to preflight to executable brief. |
| Slack AI / Salesforce | Slackbot is generally available for Business+ and Enterprise+ customers as a personal work agent grounded in Slack conversations, files, customer data, workflows, permissions, and Agentforce. Newer Slackbot positioning adds reusable AI-skills, meeting intelligence, MCP client behavior, and "Slack as the operating system for work." | Slack has the strongest claim on conversational work memory because actual decisions happen in channels and threads. Salesforce adds business records and workflow execution. | MidBrain can still win if it captures cross-session process traces and exposes "why this work is unsafe" before agents act. Avoid "Slack as OS" language. |
| Dust | Enterprise AI agent platform for teams to build customized agents connected to Notion, Slack, GitHub, Confluence, Google Drive, Salesforce, and custom tools. Dust calls itself the operating system for AI agents and emphasizes company context, model choice, no-code builders, APIs, MCP, and team-created agents. | Dust is close to the "AI OS for companies" framing and already covers custom agents grounded in company knowledge and workflows. | MidBrain should avoid generic agent builder competition. The wedge is trace-backed memory and spec generation that any agent stack can consume. |
| Sagy | Direct collision. Sagy says "the company brain for AI agents," targets engineering teams of 30-500+, captures work from Slack/Teams/Jira/GitHub/meetings/docs, structures memory, and compiles it into reusable executable skills for agents. | This is the clearest direct competitor to the current concept. It already uses "company brain," engineering team wedge, structured memory, and executable skills. | MidBrain must differentiate from Sagy by making context traces first-class and visibly adversarial: not just "skills out," but "this skill exists because this trace proves these paths failed, this assumption changed, and this verification passed." |
| Hebbia | Matrix is an AI interface for serious knowledge work, especially finance/legal/professional services. It emphasizes complex multi-step workflows, any amount of data, transparency, trace every AI action, and Skills. Hebbia Skills are lightweight folders with SKILL.md and references that encode institutional expertise. | Hebbia strongly validates "prompts are processes" and "skills as files/instructions," but it also means "executable skills file" is not unique by itself. | MidBrain should not claim skills alone as the moat. The moat is trace-compiled skills with provenance, decay, contradiction detection, and agent preflight. |
| Sana / Workday | Sana offers enterprise search, agents, learning, and knowledge tools. Workday completed its acquisition of Sana in 2025 and is positioning Sana as a "front door for work" that connects enterprise data and actions across platforms. | Sana plus Workday is an incumbent route to company knowledge + HR/finance workflow automation. | MidBrain should avoid broad employee assistant positioning. Use a narrower engineering/product operator persona and prove wrong-work prevention. |
| Atlassian Rovo | Rovo is included in paid Jira/Confluence/JSM/Teamwork Cloud plans and bundles search, chat, agents, Studio, Teamwork Graph, knowledge cards, and actions inside Atlassian workflows. | Rovo is dangerous for engineering/product teams because it starts where Jira and Confluence work already live. | MidBrain should show cross-tool reasoning that Atlassian-native graphs miss, especially repo/agent-session traces and decisions outside tickets/docs. |
| Microsoft Copilot / Graph | Microsoft 365 Copilot uses Microsoft Graph and Copilot connectors to bring external line-of-business data into Copilot and Microsoft Search. It supports synced connectors, federated MCP connectors, SharePoint agents, and Copilot agents. | Microsoft owns the enterprise default surface: Teams, Outlook, SharePoint, Office, Graph, security, and admin controls. | Do not fight Microsoft on enterprise search or generic assistant. MidBrain can be a specialized process-memory layer that writes portable skills/specs and gates agent tasks before execution. |

## Crowded Areas

1. Enterprise search across apps is commoditized.

Nearly every player promises answers across Slack, Drive, SharePoint, Jira, Confluence, GitHub, CRM, tickets, meetings, and docs with permissions and citations. This includes Glean, Guru, Notion AI, Slack, Rovo, Copilot, Sana, and Dust. A demo that only searches scattered sources will look late.

2. "Grounded agents over company context" is crowded.

Glean Agents, Dust agents, Slackbot/Agentforce, Rovo agents, Copilot agents, Sana Agents, and Notion Agents all promise agents that know company data and can act. "Agents that understand your company" is not a wedge.

3. "Operating system for work/agents" language is taken.

Dust says it is the operating system for AI agents. Slack positions Slack as the operating system for work and front door for the Agentic Enterprise. Workday/Sana says "front door for work." Broad OS language invites direct comparison with better-funded products.

4. Knowledge graphs and context graphs are taken at the category level.

Glean has Enterprise Graph, Personal Graph, and System of Context. Atlassian has Teamwork Graph. Microsoft has Graph. Slack has conversational context plus Salesforce records. A graph visualization alone is not differentiated.

5. Skills are now a contested primitive.

Hebbia Skills use SKILL.md-like folders to encode institutional expertise. Slackbot AI-skills define reusable tasks with inputs, steps, and output formats. Sagy says it compiles company memory into executable skills. "Skills file" must be paired with trace provenance or it will not feel new.

6. Meeting summaries and project updates are crowded.

Slackbot, Notion AI, Sana, Copilot, Rovo, and others already summarize meetings, create updates, and draft docs from scattered context. This is useful but not defensible for the hackathon.

## Wedge That Remains

MidBrain can still be compelling if the product narrows to a job competitors do not make vivid:

Before an AI agent acts, recover the process trace that proves whether the task is safe, stale, contradictory, or under-specified.

The wedge has five parts.

1. Trace-native process memory

Store and expose chains of work, not just documents:

- option considered
- option rejected
- assumption later corrected
- bug found
- final working state
- owner or source of truth
- verification command or observed result
- unresolved question
- downstream rule created from that trace

2. Agent preflight gate

Given a proposed worker task, MidBrain answers:

- Is this task safe to execute?
- Which prior decision or correction changes it?
- What required context is missing?
- What should be forbidden?
- What verification proves completion?
- Should this become a corrected worker brief?

This is different from answering a knowledge question. It is an execution gate.

3. Evidence-bound executable skills

A skill should not just be a reusable prompt or instruction folder. It should carry:

- why each step exists
- which trace supports it
- which paths were eliminated
- when it was last validated
- what would invalidate it
- who or what owns the rule
- which test or command proves it still works

This makes "SKILL.md" a compiled artifact from process memory, not a manually written prompt recipe.

4. Contradiction and decay handling

The demo should show that MidBrain catches stale instructions:

- "This doc still says use npx."
- "But the trace shows npx was eliminated."
- "The CPU concern was corrected, but the env/environment config bug remained real."
- "The current executable skill must say Docker plus environment key."

This is the strongest anti-RAG moment.

5. Portable output for existing agent stacks

The product should not require replacing Glean, Slack, Rovo, Copilot, Dust, or Notion. The output should be a worker-ready spec or skill that can be consumed by Codex, Cursor, Claude, Dust, internal agents, or a human operator.

## Direct Competitive Risk: Sagy

Sagy is the biggest naming and wedge risk.

It already says:

- "The company brain for AI agents"
- engineering teams of 30-500+
- knowledge lives in Slack, Jira, code reviews, meetings, and senior engineers' heads
- captures work as it happens
- structures living memory
- compiles memory into reusable executable skills
- agents run skills in Slack, Teams, IDE, or automations

That means MidBrain should not ship a generic "company brain for engineering teams" story. It needs a more precise claim:

MidBrain is the trace engine that turns recovered process memory into agent preflight decisions and evidence-bound skills.

In the demo, Sagy-like language must be avoided unless comparing against it. The visible differentiator should be the trace: show the judge the path that changed the next action.

## Positioning Recommendation

Avoid:

- Company Brain
- AI Operating System for Companies
- Enterprise search
- Chat with company knowledge
- Agents that understand your company
- Living company map as the main product

Prefer:

- Trace-aware preflight for AI-agent work
- Process memory compiler for agent teams
- Context Trace Gate
- Evidence-bound skills for AI agents
- Agent briefs that inherit company memory

The best hackathon framing:

"Before Codex, Cursor, or an internal agent starts a task, MidBrain checks the company's process memory, rejects stale work, and writes the corrected executable brief."

## Demo Implications

The demo should not start with a search box. It should start with a plausible but wrong agent task.

Suggested flow:

1. Show the proposed worker brief: "Implement the npx path."
2. Run MidBrain preflight.
3. MidBrain rejects it because the trace says npx was eliminated, the Docker objection was based on a corrected CPU reading, and the real bug was env versus environment.
4. Show the trace timeline with eliminated option, false assumption, correction, config bug, and final working state.
5. Generate the corrected worker brief with required context, forbidden actions, acceptance criteria, and verification.
6. Compile or update a SKILL.md-style skill with provenance comments or linked trace IDs.
7. Show that the skill would be invalidated if a new trace supersedes the Docker state.

The key judging moment is not "it found the answer." It is "it prevented the wrong work."

## Source Notes

Public web sources checked on 2026-05-10:

- Glean homepage and System of Context: https://www.glean.com/ and https://www.glean.com/product/system-of-context
- Guru AI Enterprise Search: https://www.getguru.com/solutions/ai-enterprise-search
- Notion Enterprise Search: https://www.notion.com/product/enterprise-search
- Salesforce Slackbot GA: https://www.salesforce.com/ap/news/press-releases/2026/01/14/salesforce-announces-the-general-availability-of-slackbot-your-personal-agent-for-work-ph/
- Salesforce Slackbot agent orchestration and AI-skills: https://www.salesforce.com/slack/slackbot/agent-orchestration/
- Dust product/docs: https://dust.tt/home/product and https://docs.dust.tt/docs
- Sagy homepage: https://sagy.ai/
- Hebbia product, Matrix, and Skills: https://www.hebbia.com/product, https://www.hebbia.com/blog/introducing-matrix-the-interface-to-agi, https://www.hebbia.com/blog/hebbia-skills-expertise-at-institutional-scale
- Sana enterprise search and Workday acquisition: https://sanalabs.com/products/sana/enterprise-search and https://investor.workday.com/news-and-events/press-releases/news-details/2025/Workday-Completes-Acquisition-of-Sana-11-04-2025/default.aspx
- Atlassian Rovo docs/features: https://support.atlassian.com/rovo/docs/what-is-rovo/ and https://www.atlassian.com/software/rovo/features
- Microsoft 365 Copilot connectors and agents: https://learn.microsoft.com/en-us/microsoft-365/copilot/extensibility/overview-copilot-connector and https://learn.microsoft.com/en-us/copilot/agents

