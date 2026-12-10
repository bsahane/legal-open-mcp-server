# legal-mcp: API guide

The `legal` MCP server: Indian law research, limitation, drafting and matters. 42 tools.
Source: github.com/bsahane/legal-open-mcp-server

## Connection

- Endpoint: `http://localhost:5001/mcp` (streamable HTTP). Start it with `make local` in the legal-mcp repo.
- Auth: none locally (`ENABLE_AUTH=False`). Hosted: OAuth/OIDC bearer token.
- Health: `GET http://localhost:5001/health`
- Case law needs a one-time sync: ask "Run sync_case_law for the Supreme Court and Bombay High Court, 2015 to 2026". Check with `case_law_status`.
- Matters and documents need PostgreSQL. Without it those tools report `unavailable`. That is not an error in your request.

## Tools that matter most

| Job | Tool | Key inputs |
|---|---|---|
| Is the claim in time? | `compute_limitation` | `claim_type`, `start_date`, optional `acknowledgment_date` |
| Which limitation article? | `find_limitation_rule` | plain-language description |
| Cheque bounce clocks | `compute_cheque_bounce_timeline` | `dishonour_date`, `notice_date`, `notice_served_date` |
| Read a section | `get_section` | Act + section |
| IPC to BNS and back | `map_criminal_code_section` | `section`, `offence_date` |
| Find judgments | `search_case_law` | query, court, year range |
| Read a judgment | `get_judgment` / `search_within_judgment` | doc id, query |
| Check a citation | `verify_citation` / `verify_all_citations` | citation / full text |
| Memo authorities | `build_research_memo` | question |
| Draft | `list_templates`, `draft_document`, `review_draft` | template key + facts |
| Contracts | `ingest_document`, `review_contract`, `extract_clauses` | file path / doc id |
| Diary | `list_upcoming_hearings`, `list_matters` | days ahead |

## Reading results

- Every tool returns `status`: `success`, `error` or `unavailable`.
- Citations come back `VERIFIED`, `NOT_FOUND`, `AMBIGUOUS` or `UNCHECKED`. Show the label. Never upgrade one.
- Statute text is labelled `authentic` or `summary`. Don't quote a summary as the words of the Act.
- Deadlines carry `calendar_confidence`. If no court holiday calendar is installed, say so near any tight date.

## Common queries

- "A cheque for Rs 2,00,000 bounced on 15 July 2026. Deadlines, then draft the notice."
- "Loan given 1 March 2023, borrower acknowledged in writing 10 Nov 2025. Still in time?"
- "Offence on 20 June 2024. Which code, and what is IPC 420 now?"
- "Review this employment agreement for clauses unenforceable in India."
