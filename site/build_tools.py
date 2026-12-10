"""Generate site/tools.json from the tool modules' structured docstrings.

Stdlib only, so the Pages workflow can run it without installing the server.
Run: python3 site/build_tools.py
"""

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TOOLS_DIR = ROOT / "legal_mcp_server" / "src" / "tools"
ANNOTATIONS = (ROOT / "legal_mcp_server" / "src" / "tool_annotations.py").read_text()

GROUPS = {
    "research_tools": "Research & citations",
    "statute_tools": "Statutes & criminal codes",
    "deadline_tools": "Limitation & deadlines",
    "matter_tools": "Matters & hearings",
    "document_tools": "Your documents",
    "drafting_tools": "Drafting",
    "court_tools": "Courts & jurisdiction",
}

FIELD = re.compile(
    r"TOOL_NAME=(\S+)\s+DISPLAY_NAME=(.+?)\s*\n\s+USECASE=(.+?)\s*\n", re.S
)


def writes(name: str) -> bool:
    """Return True when the tool's annotation marks it as changing state."""
    m = re.search(rf'"{re.escape(name)}":\s*\{{(.*?)\}}', ANNOTATIONS, re.S)
    return bool(m and "destructiveHint" in m.group(1))


def main() -> None:
    """Write tools.json next to this script."""
    tools = []
    for module, group in GROUPS.items():
        text = (TOOLS_DIR / f"{module}.py").read_text()
        for name, display, usecase in FIELD.findall(text):
            tools.append(
                {
                    "name": name,
                    "display": display.strip(),
                    "usecase": " ".join(usecase.split()),
                    "group": group,
                    "writes": writes(name),
                }
            )
    assert len(tools) >= 40, f"only parsed {len(tools)} tools"
    out = Path(__file__).with_name("tools.json")
    out.write_text(json.dumps(tools, indent=1, ensure_ascii=False) + "\n")
    print(f"wrote {len(tools)} tools to {out.relative_to(ROOT)}")


if __name__ == "__main__":
    main()
