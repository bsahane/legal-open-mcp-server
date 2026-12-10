// Config generator, tool catalogue and use cases. No dependencies, no network
// calls except fetching tools.json from this same site.
const $ = (s) => document.querySelector(s);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const json = (o) => JSON.stringify(o, null, 2);

/* ---------- copy / download ---------- */
async function copy(text, btn) {
  const label = btn.dataset.label || (btn.dataset.label = btn.textContent);
  try {
    await navigator.clipboard.writeText(text);
    btn.textContent = "Copied";
    btn.classList.add("done");
  } catch {
    btn.textContent = "Select & copy";
  }
  setTimeout(() => { btn.textContent = label; btn.classList.remove("done"); }, 1600);
}
function download(name, text) {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
  a.download = name;
  a.click();
  URL.revokeObjectURL(a.href);
}
function addCopyButton(pre) {
  const text = pre.textContent;
  const b = document.createElement("button");
  b.type = "button";
  b.className = "mini";
  b.textContent = "Copy";
  b.setAttribute("aria-label", "Copy to clipboard");
  b.onclick = () => copy(text, b);
  pre.append(b);
}
document.querySelectorAll("pre[data-copy]").forEach(addCopyButton);

function renderBlocks(el, blocks) {
  el.innerHTML = "";
  blocks.forEach((b, i) => {
    const box = document.createElement("div");
    box.className = "block enter";
    box.style.setProperty("--i", i);
    box.innerHTML = `<header><b>${esc(b.title)}</b>${b.path ? `<code>${esc(b.path)}</code>` : ""}<span class="acts"></span></header><pre>${esc(b.code)}</pre>`;
    const acts = box.querySelector(".acts");
    const c = document.createElement("button");
    c.type = "button"; c.className = "mini"; c.textContent = "Copy";
    c.onclick = () => copy(b.code, c);
    acts.append(c);
    if (b.file) {
      const d = document.createElement("button");
      d.type = "button"; d.className = "mini"; d.textContent = "Download";
      d.onclick = () => download(b.file, b.code);
      acts.append(d);
    }
    el.append(box);
  });
}

/* ---------- harness configs ---------- */
const bearer = (ctx, ref) => (ctx.auth ? { Authorization: `Bearer ${ref}` } : undefined);
const isLocal = (url) => /^http:\/\/(localhost|127\.0\.0\.1|\[::1\])(:|\/)/.test(url);
const FIRST = "Run case_law_status, then list the bundled Acts.";

const HARNESSES = {
  "Claude Code": (x) => {
    const hdr = x.auth ? ` \\\n  --header "Authorization: Bearer $${x.tokenVar}"` : "";
    const blocks = [{ title: "Terminal", code: `claude mcp add --transport http --scope ${x.scope} ${x.name} ${x.url}${hdr}` }];
    if (x.scope === "project") {
      blocks.push({
        title: "Or commit this file", path: ".mcp.json", file: ".mcp.json",
        code: json({ mcpServers: { [x.name]: { type: "http", url: x.url, headers: bearer(x, `\${${x.tokenVar}}`) } } }),
      });
    }
    return { blocks, note: `Check with <code>claude mcp list</code>, or <code>/mcp</code> inside a session. Then ask: <em>${FIRST}</em>` };
  },

  "Claude Desktop": (x) => {
    const args = ["-y", "mcp-remote", x.url];
    if (!isLocal(x.url) && x.url.startsWith("http:")) args.push("--allow-http");
    const server = { command: "npx", args };
    if (x.auth) { args.push("--header", "Authorization:${AUTH_HEADER}"); server.env = { AUTH_HEADER: `Bearer <your ${x.tokenVar}>` }; }
    const blocks = [{ title: "Config file", path: "claude_desktop_config.json", file: "claude_desktop_config.json", code: json({ mcpServers: { [x.name]: server } }) }];
    let note = `Open it from <b>Settings → Developer → Edit Config</b>. On macOS it lives in <code>~/Library/Application Support/Claude/</code>, on Windows in <code>%APPDATA%\\Claude\\</code>. Needs Node.js for <code>npx</code>. Restart Claude Desktop afterwards.`;
    if (x.url.startsWith("https:")) note += `<p>Hosted on HTTPS? You can skip the file: <b>Settings → Connectors → Add custom connector</b> and paste <code>${esc(x.url)}</code>. Works in claude.ai too.</p>`;
    return { blocks, note };
  },

  Cursor: (x) => ({
    blocks: [{ title: "MCP config", path: "~/.cursor/mcp.json  or  .cursor/mcp.json", file: "mcp.json",
      code: json({ mcpServers: { [x.name]: { url: x.url, headers: bearer(x, `\${env:${x.tokenVar}}`) } } }) }],
    note: `Keep <code>COMPATIBLE_WITH_CURSOR=True</code> in the server's <code>.env</code>. Check the green dot under <b>Cursor Settings → MCP</b>, then use Agent mode.`,
  }),

  "VS Code": (x) => {
    const cfg = { servers: { [x.name]: { type: "http", url: x.url, headers: bearer(x, "${input:legal-mcp-token}") } } };
    if (x.auth) cfg.inputs = [{ type: "promptString", id: "legal-mcp-token", description: "Legal MCP bearer token", password: true }];
    return {
      blocks: [
        { title: "Workspace config", path: ".vscode/mcp.json", file: "mcp.json", code: json(cfg) },
        { title: "Or from the terminal", code: `code --add-mcp '${JSON.stringify({ name: x.name, type: "http", url: x.url })}'` },
      ],
      note: `Uses GitHub Copilot Chat in Agent mode. <b>MCP: List Servers</b> in the command palette shows its status.${x.auth ? " VS Code prompts for the token once and stores it securely." : ""}`,
    };
  },

  Windsurf: (x) => ({
    blocks: [{ title: "MCP config", path: "~/.codeium/windsurf/mcp_config.json", file: "mcp_config.json",
      code: json({ mcpServers: { [x.name]: { serverUrl: x.url, headers: bearer(x, `\${env:${x.tokenVar}}`) } } }) }],
    note: "Or open <b>Cascade → MCP servers → View raw config</b>. Press refresh after saving.",
  }),

  "Codex CLI": (x) => ({
    blocks: [
      { title: "Terminal", code: `codex mcp add ${x.name} --url ${x.url}${x.auth ? ` --bearer-token-env-var ${x.tokenVar}` : ""}` },
      { title: "Or edit", path: "~/.codex/config.toml", file: "config.toml",
        code: `[mcp_servers.${x.name}]\nurl = "${x.url}"${x.auth ? `\nbearer_token_env_var = "${x.tokenVar}"` : ""}` },
    ],
    note: "Check with <code>codex mcp list</code>, or <code>/mcp</code> inside the TUI. The same config is used by the Codex IDE extension.",
  }),

  "Gemini CLI": (x) => ({
    blocks: [
      { title: "Terminal", code: `gemini mcp add --transport http ${x.name} ${x.url}${x.auth ? ` --header "Authorization: Bearer $${x.tokenVar}"` : ""}` },
      { title: "Or edit", path: "~/.gemini/settings.json", file: "settings.json",
        code: json({ mcpServers: { [x.name]: { httpUrl: x.url, headers: bearer(x, `$${x.tokenVar}`) } } }) },
    ],
    note: "Run <code>/mcp</code> inside Gemini CLI to see the 42 tools.",
  }),

  Zed: (x) => ({
    blocks: [{ title: "Add to settings", path: "~/.config/zed/settings.json", code: json({ context_servers: { [x.name]: { url: x.url, headers: bearer(x, `<your ${x.tokenVar}>`) } } }) }],
    note: "Then open the Agent panel; the server's tools appear under its settings. Zed does not expand env variables here, so paste the token itself and keep the file private.",
  }),

  OpenCode: (x) => ({
    blocks: [{ title: "Project config", path: "opencode.json", file: "opencode.json",
      code: json({ $schema: "https://opencode.ai/config.json", mcp: { [x.name]: { type: "remote", url: x.url, enabled: true, headers: bearer(x, `{env:${x.tokenVar}}`) } } }) }],
    note: "Check with <code>opencode mcp list</code>.",
  }),

  "AIS-OS": (x) => ({
    blocks: [
      { title: "1 · Clone AIS-OS", code: "git clone https://github.com/nateherkai/AIS-OS.git my-aios" },
      { title: "2 · Install the legal pack", code: `bash harness/ais-os/install.sh ../my-aios${x.url === "http://localhost:5001/mcp" ? "" : ` ${x.url}`}` },
      { title: x.auth ? "Then add the header it can't guess" : "What it writes", path: "my-aios/.mcp.json", code: json({ mcpServers: { [x.name]: { type: "http", url: x.url, headers: bearer(x, `\${${x.tokenVar}}`) } } }) },
    ],
    note: `Run step 2 from your legal-mcp checkout. It also adds a <code>connections.md</code> row, <code>references/legal-mcp-api.md</code>, a routing block in <code>CLAUDE.md</code> and four skills. <a href="#ch-5">See Chapter V</a>`,
  }),

  Python: (x) => ({
    blocks: [{ title: "FastMCP client", path: "try_legal.py", file: "try_legal.py", code:
`import asyncio${x.auth ? "\nimport os" : ""}

from fastmcp import Client
from fastmcp.client.transports import StreamableHttpTransport

transport = StreamableHttpTransport(
    "${x.url}",${x.auth ? `\n    headers={"Authorization": f"Bearer {os.environ['${x.tokenVar}']}"},` : ""}
)


async def main():
    async with Client(transport) as client:
        tools = await client.list_tools()
        print(len(tools), "tools")
        result = await client.call_tool(
            "map_criminal_code_section",
            {"section": "420", "offence_date": "2024-06-20"},
        )
        print(result.data)


asyncio.run(main())` }],
    note: `<code>pip install fastmcp</code>. For agent orchestration see <a href="https://github.com/bsahane/legal-open-mcp-server/tree/main/examples">examples/langgraph_client.py</a>.`,
  }),
};

const pills = $("#harness-pills");
let harness = "Claude Code";
for (const name of Object.keys(HARNESSES)) {
  const b = document.createElement("button");
  b.type = "button";
  b.className = "tick";
  b.textContent = name;
  b.setAttribute("role", "radio");
  b.onclick = () => { harness = name; renderClient(); };
  pills.append(b);
}

const WHERE = {
  local: () => `http://localhost:${$("#e-port").value || 5001}/mcp`,
  container: () => "http://localhost:5001/mcp",
  openshift: () => "https://legal-mcp-<namespace>.apps.<cluster-domain>/mcp",
};
$("#where").onchange = (e) => {
  if (WHERE[e.target.value]) $("#url").value = WHERE[e.target.value]();
  if (e.target.value === "openshift") $("#auth").checked = true;
  if (e.target.value === "custom") $("#url").select();
  renderClient();
};

function renderClient() {
  pills.querySelectorAll(".tick").forEach((p) => p.setAttribute("aria-checked", p.textContent === harness));
  const x = {
    url: $("#url").value.trim() || "http://localhost:5001/mcp",
    name: ($("#name").value.trim() || "legal").replace(/[^\w-]/g, ""),
    auth: $("#auth").checked,
    tokenVar: ($("#token-var").value.trim() || "LEGAL_MCP_TOKEN").replace(/\W/g, ""),
    scope: $("#scope").value,
  };
  $("#token-row").hidden = !x.auth;
  $("#scope-row").hidden = harness !== "Claude Code";
  const { blocks, note } = HARNESSES[harness](x);
  renderBlocks($("#client-out"), blocks);
  let n = note;
  if (x.auth) n += `<p>Export the token where the client runs: <code>export ${x.tokenVar}=…</code>. Never commit it.</p>`;
  if (x.url.includes("<")) n += "<p>Replace the <code>&lt;placeholders&gt;</code> in the URL with your route.</p>";
  $("#client-note").innerHTML = n;
}
$("#client-form").addEventListener("input", renderClient);
$("#client-form").addEventListener("submit", (e) => e.preventDefault());

/* ---------- .env builder ---------- */
const STATES = {
  Maharashtra: "Bombay", Goa: "Bombay", Delhi: "Delhi", Karnataka: "Karnataka", "Tamil Nadu": "Madras",
  Kerala: "Kerala", Gujarat: "Gujarat", Telangana: "Telangana", "Andhra Pradesh": "Andhra Pradesh",
  "West Bengal": "Calcutta", "Uttar Pradesh": "Allahabad", Rajasthan: "Rajasthan",
  "Madhya Pradesh": "Madhya Pradesh", Punjab: "Punjab and Haryana", Haryana: "Punjab and Haryana",
};
$("#e-state").innerHTML = Object.entries(STATES).map(([s, hc]) => `<option value="${s}">${s} · ${hc} HC</option>`).join("");

function renderEnv() {
  const v = (id) => $(id).value;
  const on = (id) => $(id).checked;
  const state = v("#e-state");
  const L = [
    "# Legal MCP Server · generated at bsahane.github.io/legal-open-mcp-server",
    "MCP_HOST=" + (on("#e-pg") || on("#e-auth") ? "0.0.0.0" : "localhost"),
    `MCP_PORT=${v("#e-port") || 5001}`,
    "MCP_TRANSPORT_PROTOCOL=http",
    `ENABLE_AUTH=${on("#e-auth") ? "True" : "False"}`,
    `COMPATIBLE_WITH_CURSOR=${on("#e-cursor") ? "True" : "False"}`,
    `PYTHON_LOG_LEVEL=${v("#e-log")}`,
    "",
    "# Jurisdiction",
    "DEFAULT_JURISDICTION=IN",
    `DEFAULT_STATE=${state}`,
    `DEFAULT_HIGH_COURT=${STATES[state]}`,
    "",
    "# Bundled data (build with: make corpus)",
    "LEGAL_DATA_PATH=./data",
    "DOCUMENT_STORAGE_PATH=./data/documents",
    "",
    "# Case law",
    `CASE_LAW_SOURCE=${v("#e-caselaw")}`,
    "CASE_LAW_DATA_PATH=./data/case_law",
  ];
  if (on("#e-fts")) L.push("CASE_LAW_FULL_TEXT_SEARCH=true  # build the index with: make fts-body");
  if (v("#e-caselaw") === "indian_kanoon") L.push("INDIAN_KANOON_API_KEY=<your-indian-kanoon-key>", "INDIAN_KANOON_DAILY_BUDGET_INR=100");
  L.push("ENABLE_CITATION_VERIFICATION=True", "", "# Court case status", `ECOURTS_ADAPTER=${v("#e-ecourts")}`);
  if (v("#e-ecourts") === "api") L.push("ECOURTS_API_KEY=<your-provider-key>", "ECOURTS_API_BASE_URL=https://api.ecourtsindia.com/v1");
  L.push("", "# Document search", `EMBEDDING_PROVIDER=${v("#e-embed")}`);
  if (v("#e-embed") === "voyage") L.push("VOYAGE_API_KEY=<your-voyage-key>", "EMBEDDING_MODEL=voyage-law-2", "EMBEDDING_DIMENSIONS=1024");
  if (on("#e-pg") || on("#e-auth")) {
    L.push("", "# PostgreSQL (matters, documents" + (on("#e-auth") ? ", auth tokens" : "") + ")",
      "POSTGRES_HOST=localhost", "POSTGRES_PORT=5432", "POSTGRES_DB=legal_mcp", "POSTGRES_USER=legal_mcp", "POSTGRES_PASSWORD=<choose-a-password>");
  }
  if (on("#e-auth")) {
    L.push("", "# OAuth / OIDC (values from your provider's .well-known/openid-configuration)",
      "SSO_CLIENT_ID=<client-id>", "SSO_CLIENT_SECRET=<client-secret>", "SSO_ISSUER_HOST=<issuer-host>",
      "SSO_CALLBACK_URL=https://<your-host>/auth/callback/oidc", "SSO_SCOPES=email,openid,profile",
      "SSO_AUTHORIZATION_URL=<authorization-url>", "SSO_TOKEN_URL=<token-url>",
      "SSO_INTROSPECTION_MODE=rfc7662", "SSO_INTROSPECTION_URL=<introspection-url>");
  }
  const blocks = [{ title: "Server environment", path: ".env", file: ".env", code: L.join("\n") }];
  const extra = [];
  if (v("#e-embed") !== "disabled") extra.push(`uv pip install -e ".[${v("#e-embed")}]"`);
  if (on("#e-pg")) extra.push("podman compose up -d postgres");
  if (on("#e-fts")) extra.push("make fts-body");
  if (extra.length) blocks.push({ title: "Also run", code: extra.join("\n") });
  if (state !== "Maharashtra" && state !== "Goa") blocks.push({ title: "Heads-up", code: `court_directory and holiday calendars ship for Maharashtra.\nFor ${state}, research and limitation work fully; verify forum details yourself.` });
  renderBlocks($("#env-out"), blocks);
  if (harness && $("#where").value === "local") { $("#url").value = WHERE.local(); renderClient(); }
}
$("#env-form").addEventListener("input", renderEnv);

/* ---------- tool catalogue: the First Schedule ---------- */
const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];
let TOOLS = [];
let PARTS = [];
let part = "All";
function renderTools() {
  const q = $("#tool-q").value.trim().toLowerCase();
  const hit = (t) => (part === "All" || t.group === part) && (!q || `${t.name} ${t.display} ${t.usecase}`.toLowerCase().includes(q));
  const html = PARTS.map((g, pi) => {
    const rows = TOOLS.filter((t) => t.group === g && hit(t));
    if (!rows.length) return "";
    return `<section class="part"><h3><span>Part ${ROMAN[pi]}</span> ${esc(g)}</h3>
      <table><thead><tr><th scope="col">No.</th><th scope="col">Tool</th><th scope="col">What it does</th><th scope="col">Effect</th></tr></thead><tbody>
      ${rows.map((t) => `<tr><td class="no">${t.no}</td><td class="tn"><code>${esc(t.name)}</code><span>${esc(t.display)}</span></td><td>${esc(t.usecase)}</td><td class="fx${t.writes ? " w" : ""}">${t.writes ? "Writes" : "Read-only"}</td></tr>`).join("")}
      </tbody></table></section>`;
  }).join("");
  $("#tool-grid").innerHTML = html || `<p class="empty">No tool in the Schedule matches “${esc(q)}”. Try a broader word, or clear the Part filter.</p>`;
}
fetch("tools.json").then((r) => r.json()).then((data) => {
  PARTS = [...new Set(data.map((t) => t.group))];
  // number the entries in Schedule order, Part by Part
  TOOLS = PARTS.flatMap((g) => data.filter((t) => t.group === g)).map((t, i) => ({ ...t, no: i + 1 }));
  const gp = $("#group-pills");
  ["All", ...PARTS].forEach((g, i) => {
    const b = document.createElement("button");
    b.type = "button"; b.className = "part-tab";
    b.dataset.part = g;
    b.innerHTML = g === "All" ? "All Parts" : `<b>${ROMAN[i - 1]}</b> ${esc(g)}`;
    b.setAttribute("aria-pressed", g === part);
    b.onclick = () => { part = g; gp.querySelectorAll(".part-tab").forEach((p) => p.setAttribute("aria-pressed", p.dataset.part === g)); renderTools(); };
    gp.append(b);
  });
  renderTools();
}).catch(() => { $("#tool-grid").innerHTML = '<p class="empty">Could not load tools.json. Serve the site over HTTP, not file://.</p>'; });
$("#tool-q").addEventListener("input", renderTools);

/* ---------- use cases ---------- */
const CASES = [
  { tag: "Negotiable Instruments Act", title: "A cheque bounced",
    prompt: "A cheque for ₹2,00,000 was dishonoured on 15 July 2026. What are my deadlines? Draft the notice and find Bombay High Court authority on territorial jurisdiction.",
    chain: ["compute_cheque_bounce_timeline", "get_section", "draft_document", "review_draft", "search_case_law", "verify_all_citations"],
    real: true, result: ["Demand notice due <b>14 Aug 2026</b> under proviso (b) to s.138", "<code>condonable: false</code>: “This 30-day period cannot be extended”", "Payment and complaint clocks computed once the notice is served"] },
  { tag: "BNS · BNSS · BSA", title: "Old code or new code?",
    prompt: "The offence was committed on 20 June 2024. Which criminal code applies, and what is IPC 420 under the new code?",
    chain: ["which_criminal_code_applies", "map_criminal_code_section", "get_section"],
    real: true, result: ["IPC 420 → <b>BNS 318(4)</b>, cheating", "Offence before 1 July 2024, so the IPC, CrPC and Evidence Act still govern", "Caveat on the BNSS savings clause for steps taken after commencement"] },
  { tag: "Limitation Act, 1963", title: "Is my loan recovery time-barred?",
    prompt: "I lent money on 1 March 2023. The borrower acknowledged the debt in writing on 10 November 2025. Can I still sue?",
    chain: ["find_limitation_rule", "compute_limitation"],
    real: true, result: ["Article 19, three years; s.18 restarts the clock from the acknowledgment", "Expires <b>10 Nov 2028</b>", "Discloses that no Bombay HC holiday calendar for 2028 is installed"] },
  { tag: "Contract review", title: "An employment agreement",
    prompt: "Review this employment agreement and flag anything that would be unenforceable in India. [attach or ingest the file]",
    chain: ["ingest_document", "extract_clauses", "review_contract", "get_section"],
    result: ["Post-termination non-compete tested against s.27 Indian Contract Act", "Jurisdiction ouster against s.28; arbitration seat versus venue", "Each flag cites the provision it rests on"] },
  { tag: "Research", title: "A memo you can hand to a partner",
    prompt: "Write a research memo: can a WhatsApp message be a written acknowledgment of debt under section 18 of the Limitation Act? Supreme Court and Bombay High Court authority only.",
    chain: ["case_law_status", "build_research_memo", "search_within_judgment", "verify_all_citations"],
    result: ["Checks which courts and years are synced before searching", "Separates settled law, contested points and inference", "Every citation labelled VERIFIED, NOT_FOUND, AMBIGUOUS or UNCHECKED"] },
  { tag: "Consumer Protection Act, 2019", title: "A complaint, in Marathi",
    prompt: "My washing machine failed within a week and the Pune dealer refuses to replace it. Draft a consumer complaint for the District Commission, and give me a Marathi version.",
    chain: ["determine_jurisdiction", "list_templates", "draft_document", "get_document_languages", "translate_document", "review_draft"],
    result: ["Forum first: pecuniary jurisdiction turns on the consideration paid (ss. 34, 47, 58)","Drafting languages: English, Hindi, Marathi, Tamil, Telugu", "Refuses to render with a missing fact; asks instead"] },
  { tag: "Practice management", title: "Monday morning diary",
    prompt: "What hearings do I have in the next two weeks, and which matters are close to limitation?",
    chain: ["list_upcoming_hearings", "list_matters", "get_matter_timeline"],
    result: ["Limitation alerts surfaced without being asked", "Chronology per matter for briefs and plaints", "Your data stays in your own PostgreSQL"] },
  { tag: "Jurisdiction", title: "Where do I file?",
    prompt: "A Mumbai company owes my Bengaluru firm ₹45 lakh under a contract signed in Pune. Where can I sue, and in which court?",
    chain: ["determine_jurisdiction", "court_directory", "compute_limitation"],
    result: ["Suggested forum, and every territorial option with its statutory basis", "Says plainly that pecuniary limits change by notification: confirm before filing", "Limitation raised before strategy"] },
];
$("#cases").innerHTML = CASES.map((c, i) => `
  <li class="case">
    <span class="il">(${"abcdefghij"[i]})</span>
    <div>
      <h3>${c.title} <span class="tag">${c.tag}</span></h3>
      <blockquote data-i="${i}"><p>${esc(c.prompt)}</p></blockquote>
      <p class="chain" aria-label="Tools used, in order">${c.chain.map((t) => `<code>${t}</code>`).join('<span class="to" aria-hidden="true"></span>')}</p>
      <ul class="result">${c.result.map((r) => `<li>${r}</li>`).join("")}</ul>
      ${c.real ? '<p class="real">[Real output of this server]</p>' : ""}
    </div>
  </li>`).join("");
document.querySelectorAll(".case blockquote").forEach((bq) => {
  const b = document.createElement("button");
  b.type = "button"; b.className = "mini"; b.textContent = "Copy prompt";
  b.onclick = () => copy(CASES[bq.dataset.i].prompt, b);
  bq.append(b);
});

renderEnv();
renderClient();
