---
name: quality-score
description: Analyze Google Ads Quality Score: spend-weighted distribution, top keywords by spend with weak QS, fixes by weakest component (expected CTR, ad relevance, landing page) and the CPC saving range. Use monthly on search accounts.
---

# Quality score

**Lever:** campaign structure (with creative and pages for fixes). **Cadence:** Monthly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs (export; the connector has no keyword grain)
- Keyword report, 30 days: keyword, match type, campaign, ad group, cost, clicks, impressions, QS, expected CTR, ad relevance, landing page experience.
- Connector: the campaign report at level `campaigns` filtered to Google, `model: last_click`, for settled orders and POAS at campaign level.

## Keyword-level settled orders (available now)
If Google ads carry `utm_term={keyword}`, a metric query on settled orders and revenue broken down by the order UTM term gives settled orders per keyword. Use it in place of platform conversions wherever the steps below say "settled orders", and say how much revenue has no term (tracking gap → `tracking-check`). Search terms, Quality Score, impression share, GAQL and Keyword Planner are not in the connector yet: use the Google Ads export.

## Method
1. Spend-weighted QS distribution (share of spend at QS 1–4, 5–6, 7–10).
2. Top 10 keywords by spend with QS ≤ 6.
3. Fix by weakest component: expected CTR → new copy (`creative-test`); ad relevance → split the ad group, tighter keyword-to-ad themes; landing page → `page-match`.
4. CPC saving: a range from moving priority keywords up two QS points, labelled an estimate, never a promise.
5. Weight priorities by campaign POAS: fixing QS on a below-break-even campaign may not be worth it.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: share of spend at QS ≤ 6 and the saving range per month.
- Distribution table · priority keyword table (keyword · spend · QS · weakest component · fix).
- Action list in the proposal format.

## Rules
- If the user's instructions conflict with this skill, follow the user.
