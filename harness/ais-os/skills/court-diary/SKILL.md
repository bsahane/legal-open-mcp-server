---
name: court-diary
description: Use when someone asks what is coming up in court, for their weekly legal brief, hearing diary, or which matters need attention.
argument-hint: "[days ahead, default 14]"
---

# Court diary

A short brief of what needs action across every matter. Input: `$ARGUMENTS` (days ahead, default 14).

1. Call `list_upcoming_hearings` for the window and `list_matters` for limitation alerts. If either returns `unavailable`, say PostgreSQL is not connected and stop.
2. Lead with what needs action:
   - **Limitation alerts**: matters whose limitation date is within 60 days, nearest first.
   - **Hearings**: date, court, matter, purpose. Flag any with no preparation logged.
3. For each hearing in the next 3 days, call `get_matter_timeline` and give a 3-line refresher: what the matter is, what happened last time, what is due now.
4. Where a date falls near a holiday, check `get_court_holidays`. Mention the caveat if no calendar is installed.
5. Keep it under 25 lines. Bullets, no fluff.

For case status on eCourts, `get_case_status` gives portal steps; the portal is CAPTCHA-gated and is not automated.
