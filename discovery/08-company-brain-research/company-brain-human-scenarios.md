# Company Brain Human Scenarios

## Current Phase

Grounding Company Brain / Company OS in human use cases.

## Recommendation

Shift the story from "company memory infrastructure" to the human pain of work getting lost between people, tools, and time.

Company Brain should feel like:

> The part of the company that remembers what everyone learned, why it mattered, and how that should change the next action.

## Use Case Pattern

Each scenario should show:

1. A person trying to do real work.
2. A fragmented context problem.
3. A costly mistake or delay.
4. MidBrain recovering the trace.
5. A better next action.
6. A measurable outcome.

## Scenario 1: PM Writes A Spec From Stale Context

Persona: Maya, product manager.

Painful moment: Maya writes a new spec from the latest Linear issue and Notion page, but misses a Slack thread where support escalated an enterprise constraint and engineering rejected the original implementation path.

Current workaround: She pings three people, waits for context, and rewrites the spec after review.

Company Brain intervention: MidBrain shows the context trace: original approach proposed, customer constraint added, implementation path rejected, new accepted path chosen. It generates a corrected spec with forbidden actions and acceptance criteria.

Measurable outcome: Spec rewrite time drops from hours to minutes; fewer PRs are rejected for missed context.

Human phrasing: "Maya stops being the person who has to remember every side conversation."

## Scenario 2: New Engineer Avoids Reopening A Dead Path

Persona: Leo, new backend engineer.

Painful moment: Leo sees an old doc suggesting `npx` for an integration setup and starts implementing it.

Current workaround: A senior engineer catches it in review and explains the whole history again.

Company Brain intervention: MidBrain preflights the task, explains that npx was based on a corrected CPU misunderstanding, and points to the verified Docker path and config-key bug.

Measurable outcome: Fewer senior interruptions; faster onboarding; fewer repeated mistakes.

Human phrasing: "Leo gets the judgment of the team without needing the team in the room."

## Scenario 3: Support Lead Handles A Refund Exception

Persona: Priya, support lead.

Painful moment: A high-value customer asks for a refund exception. The policy in docs is generic, but past exceptions were decided differently based on contract tier and churn risk.

Current workaround: Priya searches Slack, asks sales, and waits for finance approval.

Company Brain intervention: MidBrain reconstructs prior exception traces: who approved, why, what customer commitments existed, and what follow-up was required. It suggests the safe policy path and escalation owner.

Measurable outcome: Faster resolution time; more consistent exceptions; fewer escalations to executives.

Human phrasing: "Priya can act with institutional judgment, not just policy text."

## Scenario 4: Sales Rep Reuses The Right Win/Loss Learning

Persona: Daniel, account executive.

Painful moment: Daniel is preparing a renewal call. The CRM has notes, but the real reason the last similar deal was lost sits across call transcript comments, support tickets, and a product roadmap discussion.

Current workaround: He asks customer success and product for tribal context.

Company Brain intervention: MidBrain links the past deal trace: objection, failed answer, roadmap promise, support pain, and eventual churn reason. It prepares a call brief and objection handling plan.

Measurable outcome: Better call prep; higher renewal confidence; fewer repeated sales mistakes.

Human phrasing: "Daniel does not just know the account. He inherits what the company learned from similar moments."

## Scenario 5: Incident Commander Learns From The Last Outage

Persona: Nora, engineering manager on call.

Painful moment: A production incident resembles a previous outage, but the postmortem is stale and the real fix happened in a PR discussion.

Current workaround: Engineers search Slack, grep repos, and ask the same senior person what happened last time.

Company Brain intervention: MidBrain reconstructs the incident trace: symptom, false lead, root cause, PR fix, verification, and follow-up that was never completed. It generates an incident checklist and flags the missing follow-up.

Measurable outcome: Lower time to resolution; fewer repeated incidents; stronger postmortem follow-through.

Human phrasing: "The company remembers pain well enough not to repeat it."

## Scenario 6: Founder Makes A Decision With The Whole Company In View

Persona: Ana, founder/CEO.

Painful moment: Ana needs to decide whether to prioritize enterprise onboarding or self-serve growth. Inputs are scattered across sales calls, churn notes, support issues, roadmap promises, and engineering capacity.

Current workaround: She asks leaders for summaries and gets biased snapshots.

Company Brain intervention: MidBrain surfaces a decision map: customer pull, engineering constraints, past failed bets, unresolved risks, and current open loops. It shows what each option would invalidate.

Measurable outcome: Faster executive decision cycles; fewer reversals; clearer tradeoff communication.

Human phrasing: "Ana sees the company as a living system, not a pile of updates."

## Scenario 7: New Hire Gets The Story Behind The Process

Persona: Sam, new customer success hire.

Painful moment: Sam reads onboarding docs but still does not understand why the team handles escalations in a specific way.

Current workaround: Shadow calls and repeated questions to senior teammates.

Company Brain intervention: MidBrain gives an onboarding path built from traces: policy, exceptions, customer examples, mistakes, and current best practice.

Measurable outcome: Faster ramp; fewer repeated questions; better first-week confidence.

Human phrasing: "Sam learns the company's judgment, not just its docs."

## Scenario 8: Agent Gets A Brief That Knows The Company

Persona: Carlos, operator assigning an AI worker.

Painful moment: Carlos wants to ask an agent to implement a feature, but the task touches old decisions, customer constraints, and known failure modes.

Current workaround: Carlos writes a huge prompt or hopes the agent finds the right files.

Company Brain intervention: MidBrain preloads the context trace, warns about stale paths, and writes an agent-ready brief with required context, forbidden actions, acceptance criteria, and verification.

Measurable outcome: Fewer failed agent runs; shorter prompt prep; less context babysitting.

Human phrasing: "Carlos can delegate without becoming the memory bus."

## Scenario 9: Product Team Stops Relearning The Same Customer Lesson

Persona: Elena, product lead.

Painful moment: The team debates a feature that failed six months ago for a reason nobody currently in the meeting remembers.

Current workaround: The same experiment gets rerun with a new name.

Company Brain intervention: MidBrain connects the new idea to the old experiment, shows why it failed, what changed since then, and what would need to be true to try again.

Measurable outcome: Fewer repeated experiments; better prioritization; faster roadmap debate.

Human phrasing: "The company stops forgetting its own experiments."

## Scenario 10: Operations Team Adapts A Process Without Breaking It

Persona: Omar, operations lead.

Painful moment: Omar needs to change an onboarding workflow because a vendor changed requirements. The process spans docs, forms, Slack handoffs, and compliance checks.

Current workaround: He edits a checklist and hopes dependent teams notice.

Company Brain intervention: MidBrain maps dependencies, highlights affected owners, updates the executable process, and flags old instructions that now conflict.

Measurable outcome: Fewer process breaks; faster rollout; fewer missed handoffs.

Human phrasing: "Omar changes one process without relying on everyone to remember the ripple effects."

## Best Demo Scenarios

Recommended for hackathon:

1. PM writes a stale spec.
2. New engineer reopens a dead path.
3. Support lead handles a refund exception.
4. Agent gets a brief that knows the company.

Why:

- They are concrete.
- They show human pain.
- They make context traces necessary.
- They can be demoed with synthetic Slack/Linear/GitHub/Notion snippets.
- They map cleanly to the Agents Track.

## Core Human Problem Statement

Companies do not just lose documents. They lose judgment.

Every day, people make decisions, correct assumptions, handle exceptions, fix incidents, learn from customers, and discover what not to do. But that learning gets scattered across tools and people. When the next person or AI agent acts, the company often behaves as if that learning never happened.

Company Brain gives the organization memory that compounds: it remembers the trace behind decisions and turns it into better next actions.

