---
name: cheque-bounce
description: Use when a cheque was dishonoured or bounced, or someone asks about a section 138 Negotiable Instruments Act notice or complaint.
argument-hint: "<amount, dishonour date, notice dates if any>"
---

# Cheque bounce (section 138 NI Act)

Get the three clocks right, then draft. Input: `$ARGUMENTS` or the conversation.

1. Collect: date the bank's dishonour memo was received, notice date and service date (if sent), amount, drawer and payee names, cheque number, bank.
2. Call `compute_cheque_bounce_timeline` with the dates you have. Lead with `next_action` and `next_deadline`. Say plainly that the 30-day notice period cannot be extended.
3. If the notice is still to be sent and time remains: `list_templates`, then `draft_document` with the s138 notice template and the facts. Never fill a missing fact with a guess; ask.
4. Run `review_draft` on the result, then `verify_all_citations`. Fix what it flags. Keep any UNVERIFIED label.
5. Save the draft to `legal/drafts/<YYYY-MM-DD>-s138-<drawer>.md` and show the user the path.
6. If the deadline is MISSED, say so first. Mention that re-presenting the cheque within its validity can create a fresh cause of action, and recommend an advocate.

This drafts. It never sends or serves anything.
