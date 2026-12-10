# Legal MCP pack for AIS-OS

Turns an [AIS-OS](https://github.com/nateherkai/AIS-OS) folder into a legal practice OS for Indian law, backed by this server.

## Install

```bash
git clone https://github.com/nateherkai/AIS-OS.git my-aios
```

```bash
bash harness/ais-os/install.sh ../my-aios
```

Pass a second argument for a hosted server: `install.sh ../my-aios https://legal.example.com/mcp`.

Then start the server (`make local`), open `my-aios` in Claude Code, and run `/onboard` if you have not yet.

## What it adds

| File | Purpose |
|---|---|
| `.mcp.json` | Registers the `legal` MCP server for Claude Code |
| `references/legal-mcp-api.md` | The API guide AIS-OS asks for when a tool is connected |
| `connections.md` row | `Legal research, deadlines & matters · legal-mcp · mcp` |
| `CLAUDE.md` block | Routing: when to use which legal skill, and the sourcing rules |
| `/limitation-check` | Any dispute with a date: is it still in time? |
| `/cheque-bounce` | Section 138 NI Act clocks, notice draft, review |
| `/research-memo` | Verified-citation research memo into `legal/memos/` |
| `/court-diary` | Hearings and limitation alerts across matters |

The installer never overwrites. Re-run it safely; it skips what is already there. Codex users: it calls AIS-OS's `scripts/sync-codex-skills.sh` for each new skill.
