const $ = (sel) => document.querySelector(sel);

const el = {
  input: $("#task-input"),
  btn: $("#preflight-button"),
  bar: $("#command-bar"),
  chips: $("#task-chips"),
  result: $("#result-surface"),
  verdict: $("#verdict"),
  badge: $("#verdict-badge"),
  reason: $("#verdict-reason"),
  retrievalBar: $("#retrieval-bar"),
  retrievalText: $("#retrieval-text"),
  retrievalSources: $("#retrieval-sources"),
  briefSection: $("#brief-section"),
  briefBody: $("#brief-body"),
  lessonBar: $("#lesson-bar"),
  lessonText: $("#lesson-text"),
  sourcesGrid: $("#sources-grid"),
  ingestBtn: $("#ingest-btn"),
  ingestStatus: $("#ingest-status"),
  memoryPill: $("#memory-pill"),
  memoryPillText: $("#memory-pill-text"),
};

const exampleTasks = [
  "Implement direct database sync for enterprise workspaces",
  "Build the enterprise import flow",
  "Add status UI for scoped connector imports",
];

// ---------------------------------------------------------------------------
// Init
// ---------------------------------------------------------------------------

async function init() {
  renderChips();
  el.btn.addEventListener("click", runPreflight);
  el.ingestBtn.addEventListener("click", runIngest);
  el.input.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); runPreflight(); }
  });

  await loadSources();
}

// ---------------------------------------------------------------------------
// Sources
// ---------------------------------------------------------------------------

async function loadSources() {
  try {
    const res = await fetch("/api/sources");
    const data = await res.json();
    renderSources(data);
    el.memoryPillText.textContent = "MidBrain connected";
  } catch {
    el.memoryPillText.textContent = "Server offline";
    el.memoryPill.classList.add("error");
  }
}

function renderSources(data) {
  const integrations = [
    { key: "slack", label: "Slack", icon: "💬", configured: data.slack?.configured, detail: data.slack?.channels ? `${data.slack.channels} channels` : "" },
    { key: "github", label: "GitHub", icon: "🐙", configured: data.github?.configured, detail: data.github?.repos ? `${data.github.repos} repos` : "" },
    { key: "notion", label: "Notion", icon: "📄", configured: data.notion?.configured, detail: "" },
    { key: "otter", label: "Otter", icon: "🎙️", configured: data.otter?.configured, detail: "via MidBrain" },
    { key: "midbrain", label: "MidBrain", icon: "🧠", configured: data.midbrain?.configured, detail: "memory layer" },
  ];

  el.sourcesGrid.innerHTML = integrations.map((s) => `
    <div class="source-chip ${s.configured ? "active" : "inactive"}">
      <span class="source-icon">${s.icon}</span>
      <span class="source-name">${s.label}</span>
      ${s.configured
        ? `<span class="source-status connected">Connected${s.detail ? " · " + s.detail : ""}</span>`
        : `<span class="source-status">Not configured</span>`
      }
    </div>
  `).join("");
}

// ---------------------------------------------------------------------------
// Ingest
// ---------------------------------------------------------------------------

async function runIngest() {
  el.ingestBtn.disabled = true;
  el.ingestBtn.textContent = "Ingesting…";
  el.ingestStatus.textContent = "Pulling from connected sources…";

  try {
    const res = await fetch("/api/ingest", { method: "POST" });
    const data = await res.json();

    const parts = [];
    if (data.slack?.count) parts.push(`Slack: ${data.slack.count}`);
    if (data.github?.count) parts.push(`GitHub: ${data.github.count}`);
    if (data.notion?.count) parts.push(`Notion: ${data.notion.count}`);

    el.ingestStatus.textContent = parts.length
      ? `Ingested ${data.total} items (${parts.join(", ")})`
      : "No items ingested — check source configuration.";
    el.ingestStatus.className = `ingest-status ${parts.length ? "success" : "warn"}`;
  } catch (e) {
    el.ingestStatus.textContent = `Ingest failed: ${e.message}`;
    el.ingestStatus.className = "ingest-status error";
  } finally {
    el.ingestBtn.disabled = false;
    el.ingestBtn.textContent = "Ingest now";
  }
}

// ---------------------------------------------------------------------------
// Chips
// ---------------------------------------------------------------------------

function renderChips() {
  el.chips.innerHTML = exampleTasks.map((task, i) =>
    `<button class="chip" type="button" data-idx="${i}">${esc(task)}</button>`
  ).join("");

  el.chips.querySelectorAll(".chip").forEach((btn) => {
    btn.addEventListener("click", () => {
      el.chips.querySelectorAll(".chip").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      el.input.value = exampleTasks[btn.dataset.idx];
      el.input.focus();
    });
  });
}

// ---------------------------------------------------------------------------
// Preflight
// ---------------------------------------------------------------------------

function setLoading(on) {
  el.btn.disabled = on;
  el.btn.textContent = on ? "Checking…" : "Preflight";
  el.bar.classList.toggle("loading", on);

  if (on) {
    el.result.hidden = false;
    el.verdict.className = "verdict";
    el.badge.textContent = "";
    el.reason.textContent = "Searching MidBrain memory across all sources…";
    el.retrievalBar.hidden = true;
    el.briefSection.hidden = true;
    el.lessonBar.hidden = true;
  }
}

async function runPreflight() {
  const task = el.input.value.trim();
  if (!task) return;

  setLoading(true);

  try {
    const res = await fetch("/api/preflight", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ task }),
    });

    if (!res.ok) throw new Error(`Server error ${res.status}`);
    renderResult(await res.json());
  } catch (err) {
    el.verdict.className = "verdict blocked";
    el.badge.textContent = "Error";
    el.reason.textContent = err.message;
  } finally {
    setLoading(false);
  }
}

function renderResult(data) {
  const labels = { blocked: "Blocked", clarify: "Clarify", ready: "Ready" };
  el.verdict.className = `verdict ${data.status}`;
  el.badge.textContent = labels[data.status] || data.status;
  el.reason.textContent = data.reason;

  // Memory retrieval info
  if (data.memory?.retrieved > 0) {
    el.retrievalBar.hidden = false;
    el.retrievalText.textContent = `${data.memory.retrieved} memories retrieved`;
    el.retrievalSources.textContent = data.memory.sources?.length
      ? `from ${data.memory.sources.join(", ")}`
      : "";
  } else {
    el.retrievalBar.hidden = true;
  }

  // Brief
  if (data.brief) {
    el.briefSection.hidden = false;
    el.briefSection.open = data.status === "blocked";
    el.briefBody.textContent = formatBrief(data.brief);
  } else {
    el.briefSection.hidden = true;
  }

  // Lesson
  if (data.lesson) {
    el.lessonBar.hidden = false;
    el.lessonText.textContent = data.lesson;
  } else {
    el.lessonBar.hidden = true;
  }
}

function formatBrief(brief) {
  const lines = [];
  if (brief.title) lines.push(`Task: ${brief.title}`, "");
  if (brief.required_context?.length) {
    lines.push("Required context:");
    brief.required_context.forEach((x) => lines.push(`  · ${x}`));
    lines.push("");
  }
  if (brief.forbidden_actions?.length) {
    lines.push("Forbidden actions:");
    brief.forbidden_actions.forEach((x) => lines.push(`  · ${x}`));
    lines.push("");
  }
  if (brief.acceptance_criteria?.length) {
    lines.push("Acceptance criteria:");
    brief.acceptance_criteria.forEach((x) => lines.push(`  · ${x}`));
    lines.push("");
  }
  if (brief.open_questions?.length) {
    lines.push("Open questions:");
    brief.open_questions.forEach((x) => lines.push(`  · ${x}`));
  }
  return lines.join("\n");
}

// ---------------------------------------------------------------------------
// Util
// ---------------------------------------------------------------------------

function esc(s) {
  return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

init();
