---
name: limitation-check
description: Use when someone describes a dispute, claim, loan, contract breach, appeal or complaint that has a date in it, or asks "am I still in time", "is this time-barred", "what is the limitation".
argument-hint: "<what happened and when>"
---

# Limitation check

Settle whether the claim is in time before anyone discusses merits. Input: `$ARGUMENTS` or the facts in the conversation.

1. Pull every date from the facts: cause of action, loan, breach, decree, notice, acknowledgment, part payment, certified-copy application and readiness, time spent in a wrong forum. Ask one short question only if the start date is missing.
2. If the claim type is unclear, call `find_limitation_rule` with a plain description. Pick the rule key it returns.
3. Call `compute_limitation` with `claim_type`, `start_date` and every exclusion you have (`acknowledgment_date`, `copy_application_date`, `copy_ready_date`, `wrong_forum_days`). For a cheque bounce, use `/cheque-bounce` instead.
4. Report, in this order:
   - **Expiry date, days remaining, urgency** (IN_TIME / URGENT / EXPIRED).
   - **Article and Act** relied on, plus each exclusion applied and why.
   - **Calendar caveat** if `calendar_confidence` says the holiday calendar is not installed.
   - One plain-language line on what it means for the user.
5. If expired or under 30 days left, say so first and recommend engaging an advocate now.
6. Append one line to `decisions/log.md` if this was for a live matter: date, matter, expiry, article.

Never compute limitation by hand. If the tool returns `error` or the rule is not modelled, say "not modelled here" and stop.
