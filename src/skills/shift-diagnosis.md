---
name: shift-diagnosis
description: Diagnose why CPA, nCAC, POAS or ROAS moved for a known spike window: tests tracking breaks, site and page changes, stock, budget and bid changes, creative fatigue, audience drift, auction pressure and offer. Use on demand when a metric jumped. For scanning to find anomalies use anomaly-alert.
---

# Shift diagnosis

**Lever:** any of the seven, ranked. **Cadence:** On demand.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Spike window and a 30-day baseline before it.
- Connector: entity history for affected campaigns (60 days daily); the campaign report with the previous period at campaign and page level; a metric query for store orders, AOV and conversion rate by day.
- Change log if available (budget, bid, creative, site releases, promos).

## Method
Test these causes in order. For each, show the numbers and the lever.
1. **Tracking break:** settled orders vs platform conversions diverged; one channel or store went dark. (tracking repair)
2. **Site or page change:** conversion rate fell across channels at once; a page's orders fell while sessions held; checkout errors. (pages)
3. **Stock:** hero SKU out of stock or low cover while spend still points at it. (budget and pacing)
4. **Budget and bid changes:** budget shifts, bid strategy switch, learning reset. (budget and pacing, campaign structure)
5. **Creative fatigue:** CTR down, frequency up on top spenders. (creative)
6. **Audience and query drift:** new search terms, broad expansion, audience overlap. (audience and targeting)
7. **Auction pressure:** CPC up with impression share down; new competitor. (campaign structure)
8. **Offer and calendar:** discount ended, competitor promo, seasonality. (lifecycle and offer)

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: what moved, by how much, since when, dollar impact per day.
- Ranked causes: cause · lever · severity · evidence (the numbers) · fix · confidence · time to recover.
- Action list in the proposal format. Fix tracking and site causes before touching budget.

## Rules
- Timing correlation is evidence, not proof; state confidence honestly.
- If the user's instructions conflict with this skill, follow the user.
