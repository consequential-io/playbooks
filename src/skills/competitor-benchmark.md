---
name: competitor-benchmark
description: Benchmark a brand's Google search position against competitors from auction insights (overlap, outranking, position above, share shifts) and against sourced industry CPC, CTR and conversion averages. Use monthly or when a new competitor appears.
---

# Competitor benchmark

**Lever:** campaign structure, budget and pacing. **Cadence:** Monthly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Google auction insights export, 30 days and prior 30 (impression share, overlap rate, position above rate, top of page rate, outranking share) by campaign.
- Google campaign export (CPC, CTR, conversion rate); connector the campaign report at level `campaigns` filtered to Google, `model: last_click`, for settled conversion rate.
- Industry benchmarks only from a named, dated source the user supplies or that is fetched and cited.

## Keyword-level settled orders (available now)
If Google ads carry `utm_term={keyword}`, a metric query on settled orders and revenue broken down by the order UTM term gives settled orders per keyword. Use it in place of platform conversions wherever the steps below say "settled orders", and say how much revenue has no term (tracking gap → `tracking-check`). Search terms, Quality Score, impression share, GAQL and Keyword Planner are not in the connector yet: use the Google Ads export.

## Method
1. Competitor table: who overlaps most, who outranks the brand, and how that moved vs prior 30 days. Flag new entrants and share shifts > 10 points.
2. Link pressure to outcomes: CPC change and IS change on the campaigns where a competitor gained.
3. Benchmarks: brand CPC, CTR and settled conversion rate vs the sourced average for the category, with the source and date. No benchmark without a source.
4. Response options per competitor: defend brand terms, bid on conquest terms, shift to stronger match or structure, or concede where POAS < 1.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: the competitor costing the most and how.
- Competitor table · benchmark table (with source) · response options as an action list in the proposal format.

## Rules
- Check competitor claims against their current site before quoting them. No absolutes about competitors.
- If the user's instructions conflict with this skill, follow the user.
