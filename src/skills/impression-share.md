---
name: impression-share
description: Find Google impression share gaps: split lost IS into budget vs rank, classify campaigns into quick wins, optimize and deprioritize by POAS on settled orders, and set IS targets by marginal return rather than a flat 90%. Use monthly on search accounts.
---

# Impression share

**Lever:** budget and pacing, campaign structure. **Cadence:** Monthly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Google campaign export, 30 days: search IS, IS lost (budget), IS lost (rank), cost, clicks.
- Connector: the campaign report at level `campaigns` filtered to Google, `model: last_click`, for settled orders and POAS.

## Keyword-level settled orders (available now)
If Google ads carry `utm_term={keyword}`, a metric query on settled orders and revenue broken down by the order UTM term gives settled orders per keyword. Use it in place of platform conversions wherever the steps below say "settled orders", and say how much revenue has no term (tracking gap → `tracking-check`). Search terms, Quality Score, impression share, GAQL and Keyword Planner are not in the connector yet: use the Google Ads export.

## Method
1. Split lost IS per campaign into budget and rank.
2. Classify:
   - **Quick win:** POAS > 1 on settled orders and IS lost to budget > 10%.
   - **Optimize:** IS lost to rank > 20% (QS, bids, structure first).
   - **Deprioritize:** POAS < 1, whatever the IS.
3. Target IS by return: brand terms near 90%+; non-brand only while marginal POAS stays > 1. No flat 90% target.
4. For quick wins, estimate incremental settled orders from the share gap at current conversion rate, labelled an estimate; diminishing returns apply.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: the quick wins and the spend they could absorb at POAS > 1.
- Table: campaign · IS · lost budget · lost rank · POAS · class · action.
- Action list in the proposal format; budget increases go through `budget-reallocation`.

## Rules
- Tracking before budget applies: no scaling recommendations if the tracking check failed.
- If the user's instructions conflict with this skill, follow the user.
