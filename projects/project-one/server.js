import express from "express";
import Anthropic from "@anthropic-ai/sdk";
import { WebClient } from "@slack/web-api";
import { Octokit } from "@octokit/rest";
import { Client as NotionClient } from "@notionhq/client";
import { fileURLToPath } from "url";
import path from "path";
import { config as dotenvConfig } from "dotenv";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenvConfig({ path: path.join(__dirname, ".env"), override: true });

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, "demo")));

// ---------------------------------------------------------------------------
// Clients
// ---------------------------------------------------------------------------

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

const MIDBRAIN_BASE = "https://memory.midbrain.ai/api/v1";
const MIDBRAIN_KEY = process.env.MIDBRAIN_API_KEY;

const slack = process.env.SLACK_BOT_TOKEN
  ? new WebClient(process.env.SLACK_BOT_TOKEN)
  : null;

const octokit = process.env.GITHUB_TOKEN
  ? new Octokit({ auth: process.env.GITHUB_TOKEN })
  : null;

const notion = process.env.NOTION_TOKEN
  ? new NotionClient({ auth: process.env.NOTION_TOKEN })
  : null;

// ---------------------------------------------------------------------------
// MidBrain helpers
// ---------------------------------------------------------------------------

async function midbrainStore(text, role = "user", source = "company-brain") {
  if (!MIDBRAIN_KEY) return;
  await fetch(`${MIDBRAIN_BASE}/memories/episodic`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${MIDBRAIN_KEY}`,
    },
    body: JSON.stringify({ text, role, source }),
  }).catch(() => {});
}

async function midbrainSearch(query, limit = 15) {
  if (!MIDBRAIN_KEY) return [];
  const url = new URL(`${MIDBRAIN_BASE}/memories/search/semantic`);
  url.searchParams.set("query", query);
  url.searchParams.set("limit", String(limit));

  let res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${MIDBRAIN_KEY}` },
  });

  if (res.status === 404 || res.status === 405) {
    res = await fetch(`${MIDBRAIN_BASE}/memories/search/semantic`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${MIDBRAIN_KEY}`,
      },
      body: JSON.stringify({ query, limit }),
    });
  }

  if (!res.ok) return [];
  const data = await res.json();
  return Array.isArray(data) ? data : [];
}

// ---------------------------------------------------------------------------
// Integration: Slack
// ---------------------------------------------------------------------------

async function ingestSlack() {
  if (!slack) return { status: "not_configured", count: 0, items: [] };

  const channels = (process.env.SLACK_CHANNELS || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!channels.length) return { status: "no_channels", count: 0, items: [] };

  const items = [];

  for (const channelId of channels) {
    try {
      const info = await slack.conversations.info({ channel: channelId });
      const channelName = info.channel?.name || channelId;

      const history = await slack.conversations.history({ channel: channelId, limit: 30 });
      for (const msg of history.messages || []) {
        if (!msg.text || msg.subtype) continue;
        const text = `[slack:#${channelName}] ${msg.text}`;
        await midbrainStore(text, "user", "slack");
        items.push({ source: "slack", channel: `#${channelName}`, text: msg.text.slice(0, 200) });
      }
    } catch (e) {
      items.push({ source: "slack", error: `${channelId}: ${e.message}` });
    }
  }

  return { status: "ok", count: items.filter((i) => !i.error).length, items };
}

// ---------------------------------------------------------------------------
// Integration: GitHub
// ---------------------------------------------------------------------------

async function ingestGitHub() {
  if (!octokit) return { status: "not_configured", count: 0, items: [] };

  const repos = (process.env.GITHUB_REPOS || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!repos.length) return { status: "no_repos", count: 0, items: [] };

  const items = [];

  for (const repoStr of repos) {
    const [owner, repo] = repoStr.split("/");
    if (!owner || !repo) continue;

    try {
      // Recent issues
      const { data: issues } = await octokit.issues.listForRepo({
        owner, repo, state: "all", per_page: 15, sort: "updated",
      });

      for (const issue of issues) {
        const type = issue.pull_request ? "pr" : "issue";
        const text = `[github:${repoStr}] [${type} #${issue.number}] ${issue.title}: ${(issue.body || "").slice(0, 300)}`;
        await midbrainStore(text, "user", "github");
        items.push({ source: "github", repo: repoStr, type, number: issue.number, title: issue.title });
      }

      // Recent PR review comments
      const { data: comments } = await octokit.pulls.listReviewCommentsForRepo({
        owner, repo, sort: "updated", per_page: 10,
      });

      for (const comment of comments) {
        const text = `[github:${repoStr}] [review comment on PR #${comment.pull_request_url?.split("/").pop()}] ${comment.body?.slice(0, 300)}`;
        await midbrainStore(text, "user", "github");
        items.push({ source: "github", repo: repoStr, type: "review", body: comment.body?.slice(0, 100) });
      }
    } catch (e) {
      items.push({ source: "github", error: `${repoStr}: ${e.message}` });
    }
  }

  return { status: "ok", count: items.filter((i) => !i.error).length, items };
}

// ---------------------------------------------------------------------------
// Integration: Notion
// ---------------------------------------------------------------------------

async function ingestNotion() {
  if (!notion) return { status: "not_configured", count: 0, items: [] };

  const query = process.env.NOTION_SEARCH || "";
  const items = [];

  try {
    const results = await notion.search({
      query,
      page_size: 15,
      sort: { direction: "descending", timestamp: "last_edited_time" },
    });

    for (const page of results.results) {
      if (page.object !== "page") continue;

      const title = page.properties?.title?.title?.[0]?.plain_text
        || page.properties?.Name?.title?.[0]?.plain_text
        || "Untitled";

      // Get page content blocks
      let content = "";
      try {
        const blocks = await notion.blocks.children.list({ block_id: page.id, page_size: 20 });
        content = blocks.results
          .map((b) => {
            if (b.type === "paragraph") return b.paragraph?.rich_text?.map((t) => t.plain_text).join("") || "";
            if (b.type === "heading_1") return b.heading_1?.rich_text?.map((t) => t.plain_text).join("") || "";
            if (b.type === "heading_2") return b.heading_2?.rich_text?.map((t) => t.plain_text).join("") || "";
            if (b.type === "bulleted_list_item") return `• ${b.bulleted_list_item?.rich_text?.map((t) => t.plain_text).join("") || ""}`;
            return "";
          })
          .filter(Boolean)
          .join(" ")
          .slice(0, 500);
      } catch {}

      const text = `[notion] [${title}] ${content}`;
      await midbrainStore(text, "user", "notion");
      items.push({ source: "notion", title, content: content.slice(0, 150) });
    }
  } catch (e) {
    items.push({ source: "notion", error: e.message });
  }

  return { status: "ok", count: items.filter((i) => !i.error).length, items };
}

// ---------------------------------------------------------------------------
// Integration: Otter (pre-ingested via MCP, server searches MidBrain)
// Otter doesn't have a public REST API — we use the MCP in Claude Code
// to pre-ingest transcripts tagged with source: "otter"
// ---------------------------------------------------------------------------

// ---------------------------------------------------------------------------
// Routes
// ---------------------------------------------------------------------------

// GET /api/sources — which integrations are configured
app.get("/api/sources", (req, res) => {
  res.json({
    slack: { configured: !!slack, channels: (process.env.SLACK_CHANNELS || "").split(",").filter(Boolean).length },
    github: { configured: !!octokit, repos: (process.env.GITHUB_REPOS || "").split(",").filter(Boolean).length },
    notion: { configured: !!notion },
    otter: { configured: true, note: "Pre-ingested via MCP" },
    midbrain: { configured: !!MIDBRAIN_KEY },
  });
});

// POST /api/ingest — pull from all sources, store in MidBrain
app.post("/api/ingest", async (req, res) => {
  const results = {};

  const [slackResult, githubResult, notionResult] = await Promise.allSettled([
    ingestSlack(),
    ingestGitHub(),
    ingestNotion(),
  ]);

  results.slack = slackResult.status === "fulfilled" ? slackResult.value : { status: "error", error: slackResult.reason?.message };
  results.github = githubResult.status === "fulfilled" ? githubResult.value : { status: "error", error: githubResult.reason?.message };
  results.notion = notionResult.status === "fulfilled" ? notionResult.value : { status: "error", error: notionResult.reason?.message };

  const totalIngested = (results.slack?.count || 0) + (results.github?.count || 0) + (results.notion?.count || 0);
  results.total = totalIngested;
  results.otter = { status: "pre_ingested", note: "Transcripts available via MidBrain search" };

  res.json(results);
});

// POST /api/preflight — the core product loop
app.post("/api/preflight", async (req, res) => {
  const { task } = req.body;
  if (!task?.trim()) return res.status(400).json({ error: "task is required" });

  // Step 1: search MidBrain for relevant context from ALL sources
  let retrieved = [];
  try {
    const raw = await midbrainSearch(task.trim(), 15);
    retrieved = raw
      .filter((r) => r.text && r.score > 5)
      .slice(0, 12)
      .map((r) => ({
        text: r.text,
        score: r.score != null ? Number(r.score.toFixed(1)) : null,
        source: detectSource(r.text),
        occurred_at: r.occurred_at?.slice(0, 16) ?? null,
      }));
  } catch (e) {
    console.error("[preflight] MidBrain search error:", e.message);
  }

  // Step 2: build context for Claude
  const contextBlock = retrieved.length > 0
    ? retrieved.map((m) => `[${m.source}] (relevance: ${m.score}) ${cleanText(m.text)}`).join("\n")
    : "No relevant context found in company memory.";

  // Step 3: call Claude
  const message = await anthropic.messages.create({
    model: "claude-sonnet-4-6",
    max_tokens: 1024,
    tools: [PREFLIGHT_TOOL],
    tool_choice: { type: "tool", name: "preflight_result" },
    system: SYSTEM_PROMPT,
    messages: [
      {
        role: "user",
        content: `<company_context_from_midbrain>\n${contextBlock}\n</company_context_from_midbrain>\n\nProposed agent task: ${task.trim()}`
      }
    ]
  });

  const toolUse = message.content.find((b) => b.type === "tool_use");
  if (!toolUse) return res.status(500).json({ error: "No structured result" });

  // Step 4: store lesson back to MidBrain
  if (toolUse.input.lesson) {
    midbrainStore(`[company-brain-lesson] ${toolUse.input.lesson}`, "assistant", "company-brain");
  }

  res.json({
    ...toolUse.input,
    memory: {
      retrieved: retrieved.length,
      sources: [...new Set(retrieved.map((r) => r.source))],
      items: retrieved.slice(0, 8),
    },
  });
});

// ---------------------------------------------------------------------------
// Helpers
// ---------------------------------------------------------------------------

function detectSource(text) {
  if (text.startsWith("[slack:") || text.includes("[slack:")) return "slack";
  if (text.startsWith("[github:") || text.includes("[github:")) return "github";
  if (text.startsWith("[notion]") || text.includes("[notion]")) return "notion";
  if (text.startsWith("[otter]") || text.includes("[otter]")) return "otter";
  if (text.includes("[company-brain-")) return "company-brain";
  return "unknown";
}

function cleanText(text) {
  return text.replace(/^\[[^\]]+\]\s*/, "").replace(/^\[[^\]]+\]\s*/, "").slice(0, 300);
}

const SYSTEM_PROMPT = `You are Company Brain — a preflight system that checks proposed agent tasks against a company's live context stored in MidBrain memory.

The context below was retrieved from MidBrain via semantic search across multiple real sources:
- Slack messages from team channels
- GitHub issues, PRs, and code review comments
- Notion pages and design documents
- Otter meeting transcripts
- Previously stored Company Brain lessons

Your job:
1. Read the retrieved context carefully.
2. Analyze the proposed agent task against this context.
3. Return a structured verdict.

Verdicts:
- "blocked": the task conflicts with a decision, constraint, or eliminated path found in the context. Generate a corrected worker brief.
- "clarify": the task is plausible but underspecified — missing scope, constraints, or key context that the retrieved memories suggest is important. Do NOT generate a full brief.
- "ready": the task aligns with the retrieved context. Generate a brief with the context the agent should inherit.

Rules:
- Be precise. Reference specific sources (Slack messages, GitHub issues, Notion docs, meetings).
- Never invent context not present in the retrieved memories.
- If little relevant context was retrieved, lean toward "clarify" and suggest what to check.`;

const PREFLIGHT_TOOL = {
  name: "preflight_result",
  description: "Return a structured Company Brain preflight result.",
  input_schema: {
    type: "object",
    properties: {
      status: {
        type: "string",
        enum: ["blocked", "clarify", "ready"],
        description: "blocked = conflicts with context; clarify = underspecified; ready = safe to assign"
      },
      reason: {
        type: "string",
        description: "1-3 sentence explanation citing specific sources from the retrieved context."
      },
      matched_sources: {
        type: "array",
        items: { type: "string" },
        description: "Which source types had relevant matches (e.g. 'slack', 'github', 'notion', 'otter')."
      },
      brief: {
        type: "object",
        description: "Agent-ready worker brief. Required for blocked and ready.",
        properties: {
          title: { type: "string" },
          required_context: { type: "array", items: { type: "string" } },
          forbidden_actions: { type: "array", items: { type: "string" } },
          acceptance_criteria: { type: "array", items: { type: "string" } },
          open_questions: { type: "array", items: { type: "string" } }
        },
        required: ["title", "required_context", "forbidden_actions", "acceptance_criteria"]
      },
      lesson: {
        type: "string",
        description: "Reusable operating rule to store in company memory for future tasks."
      }
    },
    required: ["status", "reason", "matched_sources", "lesson"]
  }
};

// ---------------------------------------------------------------------------
// Start
// ---------------------------------------------------------------------------

const PORT = process.env.PORT || 4242;
app.listen(PORT, () => {
  console.log(`Company Brain running at http://localhost:${PORT}`);
  console.log(`  Slack: ${slack ? "connected" : "not configured"}`);
  console.log(`  GitHub: ${octokit ? "connected" : "not configured"}`);
  console.log(`  Notion: ${notion ? "connected" : "not configured"}`);
  console.log(`  MidBrain: ${MIDBRAIN_KEY ? "connected" : "not configured"}`);
});
