---
name: incrementality-design
description: Design a geo-lift incrementality test for a channel or tactic on the brand's own order data (built on Google's Meridian GeoX and Meta's GeoLift): geo selection, power and minimum detectable effect, duration, setup checklist and readout plan. Use for 'is this channel incremental' or before scaling a large prospecting channel.
---

# Incrementality design

**Lever:** budget and pacing (feeds the budget decision as a calibrated return). **Cadence:** Per test.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Connector: a metric query settled orders and revenue by day by geo (state or DMA), 90+ days; the campaign report at level `channels` for spend by channel.
- The channel or tactic to test, budget tolerance, and the decision the result will drive.

## Method
1. **Question and decision:** one channel or tactic; write the decision each outcome triggers (scale / hold / cut).
2. **Geo selection:** geos with stable, correlated order history; match test and control on pre-period orders; exclude geos with promos or stock issues in the window.
3. **Power:** minimum detectable effect at the planned spend change and duration. If the MDE exceeds the plausible effect, extend, widen or don't run.
4. **Design:** holdout or spend increase, duration (typically 3–6 weeks plus cool-down), what is frozen during the test, contamination risks.
5. **Readout plan:** lift in settled orders and contribution, confidence interval, calibration factor for `budget-reallocation`.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: test question, design, duration, cost to run.
- Geo assignment table · power and MDE · setup and teardown checklist · readout plan.

## Rules
- This skill designs the test. Running, reading out and calibrating it is the Incrementality product.
- No lift figure, benchmark or expected result before a readout exists. A result becomes a marketing claim only with a named, sourced readout.
- If the user's instructions conflict with this skill, follow the user.
