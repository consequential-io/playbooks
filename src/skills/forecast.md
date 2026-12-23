---
name: forecast
description: Forecast settled orders, new customers, revenue, contribution and POAS 30/60/90 days out with optimistic, expected and pessimistic ranges, plus +15%, +25% and −10% total-spend scenarios. Use monthly, for planning, or for 'what if we spend more/less'.
---

# Forecast

**Lever:** budget and pacing. **Cadence:** Monthly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Connector: a metric query daily for 60–90 days (settled orders, revenue, new customers, spend, POAS where margin is set) with `compare: previous_year` for seasonality; the campaign report at level `channels` daily.
- Planned changes (budget, promos, launches, stock arrivals) and the target or plan.

## Method
1. Trend plus seasonality from the daily series; last year's same window where available.
2. Spend response: diminishing returns per channel (use the budget reallocation fit if one exists this cycle).
3. Ranges: expected from the central fit; optimistic and pessimistic from residual spread and recent volatility. State the interval method.
4. Scenarios: total spend +15% / +25% / −10%, allocated by current marginal return, showing contribution and POAS, not just revenue.
5. Pace to plan: projected gap or surplus vs target at 30/60/90 days.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: expected 30-day contribution and whether the plan will be hit.
- Forecast table: horizon · metric · pessimistic · expected · optimistic.
- Scenario table · what would break the forecast (stock, tracking, auction, promo calendar).

## Rules
- Label every forecast a projection. Ranges, never single points.
- If the user's instructions conflict with this skill, follow the user.
