#!/usr/bin/env bash
# Install the Legal MCP pack into an AIS-OS folder (github.com/nateherkai/AIS-OS).
#
#   bash harness/ais-os/install.sh /path/to/AIS-OS [server-url]
#
# Adds: .mcp.json entry, references/legal-mcp-api.md, four legal skills,
# a connections.md row and a CLAUDE.md routing block. Idempotent: re-running
# skips anything already present. Never deletes or overwrites your files.
set -euo pipefail

TARGET="${1:?usage: install.sh /path/to/AIS-OS [server-url]}"
URL="${2:-http://localhost:5001/mcp}"
PACK="$(cd "$(dirname "$0")" && pwd)"
TODAY="$(date +%Y-%m-%d)"

[ -f "$TARGET/connections.md" ] || { echo "error: $TARGET has no connections.md - is it an AIS-OS folder?" >&2; exit 1; }
cd "$TARGET"

# 1. MCP server registration (Claude Code reads .mcp.json at the project root)
if [ ! -f .mcp.json ]; then
  sed "s#http://localhost:5001/mcp#$URL#" "$PACK/.mcp.json" > .mcp.json
  echo "created .mcp.json"
elif grep -q '"legal"' .mcp.json; then
  echo "skip   .mcp.json already has a \"legal\" server"
else
  echo "manual .mcp.json exists - add this under \"mcpServers\":"
  echo "         \"legal\": { \"type\": \"http\", \"url\": \"$URL\" }"
fi

# 2. API guide + skills (copied only if absent)
mkdir -p references .claude/skills
[ -f references/legal-mcp-api.md ] || cp "$PACK/references/legal-mcp-api.md" references/
for skill in "$PACK"/skills/*/; do
  name="$(basename "$skill")"
  if [ -d ".claude/skills/$name" ]; then echo "skip   skill $name exists"; continue; fi
  cp -R "$skill" ".claude/skills/$name"
  echo "added  /$name"
  if [ -f scripts/sync-codex-skills.sh ]; then bash scripts/sync-codex-skills.sh "$name" >/dev/null; fi
done

# 3. connections.md row, inserted right after the table's last numbered row
if ! grep -q "legal-mcp" connections.md; then
  n=$(grep -cE '^\| [0-9]+ \|' connections.md || true)
  row="| $((n + 1)) | Legal research, deadlines & matters | legal-mcp | mcp | none (local) | $TODAY |"
  awk -v row="$row" -v last="$n" '{ print } /^\| [0-9]+ \|/ && ++seen == last { print row }
    END { if (last == 0) print row }' connections.md > connections.md.tmp && mv connections.md.tmp connections.md
  echo "added  connections.md row"
fi

# 4. CLAUDE.md routing block
if [ -f CLAUDE.md ] && ! grep -q "legal-mcp-api.md" CLAUDE.md; then
  cat "$PACK/CLAUDE.legal.md" >> CLAUDE.md
  echo "added  CLAUDE.md legal routing"
fi

echo "done. Start the server (make local in legal-mcp), then open this folder in Claude Code."
