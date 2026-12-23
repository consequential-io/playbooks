---
name: bid-strategy
description: Recommend the right Google bid strategy per campaign from 90+ days of settled conversions (manual or capped under ~15/month, tCPA at ~30+, tROAS at ~50+ with stable AOV) with a staged transition plan. Use quarterly or when changing strategy.
---

# Bid strategy

**Lever:** campaign structure. **Cadence:** Quarterly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Connector: the campaign report at level `campaigns` filtered to Google, 90 days, `model: last_click`; entity history for AOV and volume stability.
- Google export: current bid strategy and targets per campaign; platform conversions (compare, don't decide on them).

## Keyword-level settled orders (available now)
If Google ads carry `utm_term={keyword}`, a metric query on settled orders and revenue broken down by the order UTM term gives settled orders per keyword. Use it in place of platform conversions wherever the steps below say "settled orders", and say how much revenue has no term (tracking gap → `tracking-check`). Search terms, Quality Score, impression share, GAQL and Keyword Planner are not in the connector yet: use the Google Ads export.

## Method
1. Monthly settled conversions per campaign over 90 days, and AOV variance.
2. Fit:
   - < 15 / month → manual CPC or maximize clicks with a CPC cap; consider consolidating.
   - ~30+ / month → tCPA.
   - ~50+ / month with stable AOV → tROAS.
   - In between → maximize conversions with a budget cap.
3. If platform conversions far exceed settled orders, the bidder optimizes on the wrong signal: fix the conversion action first (`tracking-check`).
4. Transition: one campaign at a time; initial target at current actual; ≤ 20% target change per two weeks; allow the learning period; rollback trigger stated.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: which campaigns should change strategy and why.
- Table: campaign · current strategy · settled conversions/month · AOV variance · recommended · target · start date.
- Transition plan with check-back dates; action list in the proposal format.

## Rules
- If the user's instructions conflict with this skill, follow the user.
