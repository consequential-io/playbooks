---
name: budget-reallocation
description: Model where the next ad dollar should go across channels and campaigns on marginal return, margin, stock and incrementality: 10/20/35% shift scenarios with before/after contribution, ramp limits and rollback triggers. Use monthly or for any 'move budget' or 'cut/scale' decision.
---

# Budget reallocation

**Lever:** budget and pacing. **Cadence:** Monthly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Gate
Run only if `tracking-check` passed in the last 30 days. In an account's first month, or while the data foundation is being built, output fixes and a measurement plan, not reallocation.

## Inputs
- Connector: the campaign report at levels `channels` and `campaigns`, 60–90 days, `model: last_click`; entity history for top campaigns by spend; grades and the workspace margin setting.
- Google IS lost to budget (export), stock cover for hero SKUs, total budget, fixed commitments.
- Incrementality readouts (calibration factor per channel) if any exist. None → say so and lower confidence on prospecting channels.

## Method
1. **Marginal return per cell:** fit weekly spend vs settled revenue (or contribution) and read the slope at current spend. Too little data → use the last two spend steps, confidence low.
2. **Calibrate** with incrementality factors where a readout exists. Never invent a factor.
3. **Constraints:** stock cover, IS headroom, learning-phase limits, minimum budgets.
4. **Scenarios:** shift 10% / 20% / 35% from the lowest to the highest marginal-POAS cells. Before/after table: spend, settled orders, new customers, revenue, contribution, POAS.
5. **Ramp:** on automated bidding no single change > 20%; stage larger moves weekly with rollback triggers.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: the recommended move, predicted monthly contribution change in dollars, confidence.
- Scenario table · ramp plan with dates and rollback triggers.
- Action list in the proposal format with the check-back date (predicted vs actual).

## Rules
- If the user's instructions conflict with this skill, follow the user.
