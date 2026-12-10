---
name: research-memo
description: Use when someone asks a legal research question, wants authorities or case law on a point of Indian law, or asks for a research memo or opinion note.
argument-hint: "<the legal question, court and jurisdiction if known>"
---

# Research memo

Answer a legal question with retrieved, verified authority only. Input: `$ARGUMENTS`.

1. Restate the question in one line. Default forum: Bombay High Court; ask if the user means another.
2. Call `case_law_status`. If the courts or years needed are not synced, say so and offer `sync_case_law`. Don't treat an unsynced range as "no authority".
3. Call `build_research_memo` with the question. For each authority you plan to rely on, call `search_within_judgment` on the exact point, and `get_section` for each statute.
4. Write the memo to `legal/memos/<YYYY-MM-DD>-<slug>.md`:
   - **Question** · **Short answer** · **Statutory framework** (section, Act, year) · **Authorities** (case name, citation, the passage relied on) · **Settled / contested / inference** (label each proposition) · **Weaknesses** · **Next steps**.
5. Run `verify_all_citations` over the full memo. Paste the verification table at the end, labels unchanged.
6. Close with one line: legal information, not the advice of an engaged advocate.

If nothing on point comes back, write "no authority found". That is a real answer.
