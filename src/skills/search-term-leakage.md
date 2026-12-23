---
name: search-term-leakage
description: Scan a Google search terms report for leakage: irrelevant and low-intent terms grouped into themes, cross-campaign bleed, brand contamination, overlap. Use bi-weekly on search accounts. Outputs a negative plan; for proactive negatives on a new campaign use negative-keywords.
---

# Search term leakage

**Lever:** audience and targeting, campaign structure. **Cadence:** Bi-weekly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Google search terms export (30 days) with campaign, ad group, match type, cost, clicks, conversions.
- Existing negative lists (shared and campaign level).
- Connector: the campaign report at level `campaigns` filtered to Google, `model: last_click`, to replace platform conversions with settled orders at campaign level.
- Brand context: products sold, brand terms, competitors, geographies served.

## Keyword-level settled orders (available now)
If Google ads carry `utm_term={keyword}`, a metric query on settled orders and revenue broken down by the order UTM term gives settled orders per keyword. Use it in place of platform conversions wherever the steps below say "settled orders", and say how much revenue has no term (tracking gap → `tracking-check`). Search terms, Quality Score, impression share, GAQL and Keyword Planner are not in the connector yet: use the Google Ads export.

## Method
1. **Theme the waste:** low intent (free, DIY, jobs, how to), wrong product, competitor, wrong geography, informational. Sum cost and settled orders per theme.
2. **Cross-campaign bleed:** the same term served by more than one campaign; who wins and at what CPC.
3. **Brand contamination:** brand terms served in non-brand campaigns (inflates non-brand results) and non-brand terms in brand campaigns.
4. **Gaps in existing negatives:** terms already negated elsewhere but leaking via another campaign; conflicting negatives blocking converting terms.
5. Spend at stake = monthly run-rate of themed waste with zero settled orders.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: monthly spend leaking and the top theme.
- Theme table: theme · terms · cost · clicks · settled orders · action.
- Bleed and contamination tables.
- Negative plan: keyword · match type · level (campaign / shared list) · theme. Import-ready for Google Ads Editor.
- Action list in the proposal format.

## Rules
- If the user's instructions conflict with this skill, follow the user.
