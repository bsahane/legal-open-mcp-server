# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS in `site/`, published to GitHub Pages by `.github/workflows/pages.yml`. No build step beyond the stdlib Python scripts `site/build_tools.py` (tool catalogue). No raster or WebGL assets.

## Users

Lawyers first, developers second (confirmed). Primary: practising Indian advocates, juniors and small firms who already use an AI harness (Claude, Cursor, Codex and similar) and want legal research, limitation arithmetic and drafting they can trust. Secondary: developers and legal-tech builders wiring an MCP server into a harness or product, who need the tool list, config and deployment details.

## Product Purpose

Legal MCP is an open-source MCP server (Apache-2.0) that turns an AI harness into a working assistant for Indian law: case-law research with verified citations, limitation and deadline arithmetic, IPC to BNS mapping, document drafting, matter and hearing tracking, and search over the user's own files. Success on the website: a visitor configures their harness with the server (the one primary action, confirmed).

## Positioning

The server distinguishes what it knows from what it does not and never closes the gap on its own. Citations are checked against a real corpus and marked VERIFIED, NOT_FOUND, AMBIGUOUS or UNCHECKED; statutory text is labelled authentic or summary; deadlines carry calendar confidence; templates refuse to render with a placeholder. Free case law with no API key.

## Operating Context

Advocates work from a court diary, cause lists, case files, judgments with reported/neutral citations (AIR, SCC, S.C.R.), the Limitation Act schedule, notices (for example s.138 NI Act cheque bounce), and the 1 July 2024 switch from IPC/CrPC/Evidence Act to BNS/BNSS/BSA. Default forum is Maharashtra / Bombay High Court. The server runs over HTTP at `http://localhost:5001/mcp`, optionally behind OAuth, locally, in a container or on OpenShift.

## Capabilities and Constraints

- 42 tools in seven groups (generated into `site/tools.json` from source; 6 write state).
- Case law from the AWS Open Data release of Indian judgments (CC-BY-4.0): Supreme Court from 1950 plus 25 High Courts / 45 benches, about 17.8M judgments.
- 19 bundled Acts, 2,040 sections offline; no API keys needed for core features.
- Harness configs the site must generate: Claude Code, Claude Desktop (mcp-remote), Cursor, VS Code, Windsurf, Codex CLI, Gemini CLI, Zed, OpenCode, AIS-OS, Python (FastMCP); bearer token, scope and URL options; `.env` builder.
- AIS-OS harness pack in `harness/ais-os/` (installer, 4 skills, reference guide).
- Tools draft and organise; they never file, send or serve anything. Not legal advice.

## Brand Commitments

Name: Legal MCP / Legal MCP Server. Repository `github.com/bsahane/legal-open-mcp-server`. Built on Red Hat's template-mcp-server. Voice: direct, technically precise, honest about limits.

## Evidence on Hand

Real tool outputs captured this session (cheque-bounce timeline, IPC 420 to BNS 318(4) mapping, limitation with acknowledgment, a citation sweep with one NOT_FOUND). No users, testimonials, firm logos, benchmarks or adoption numbers exist; never invent them.

## Product Principles

1. Show the check, not the claim: every promise on the site should be demonstrated by real tool output.
2. Honest about unknowns: UNVERIFIED stays visible; limits are stated plainly.
3. Lawyer's question first, developer's config second.
4. Zero-cost start: free corpus, no keys, local first.

## Accessibility & Inclusion

WCAG AA contrast, keyboard-operable configurator, full prefers-reduced-motion support; content must read without WebGL.
