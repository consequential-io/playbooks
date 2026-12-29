---
name: quality-score
description: Analyze Google Ads Quality Score: spend-weighted distribution, top keywords by spend with weak QS, fixes by weakest component (expected CTR, ad relevance, landing page) and the CPC saving range. Use monthly on search accounts.
---

# Quality score

**Lever:** campaign structure (with creative and pages for fixes). **Cadence:** Monthly.

## Before you start

Do these steps in order, before the first query.

1. **Check the connector.** Call `get_tenant_context`. If it returns a workspace, use that workspace and continue with this skill.
2. **No connector?** Ask the user to add the Consequential connector from Claude's connector directory: search for Consequential, select Connect, and sign in. Stop until it is connected.
3. **No Consequential account?** Signing in to the connector creates one, with Google, an email sign-in link, or company SSO.
   - After sign-in, Consequential guides the user through connecting Shopify and the ad accounts.
4. **Cannot connect now?** Offer export mode (mode 3 under "Data") if this skill can run on exports. Otherwise say what the skill needs and stop.

## The Consequential method (applies to every step below)

- **Settled orders are the result.** Judge on orders reconciled against your actual store orders. Platform-reported conversions are an input; the gap between the two is a finding.
- **One attribution model per table, always named:** `last_click` (default), `first_click` or `platform`. Marketplace and Amazon orders read near zero on last-click: flag it, never cut on it.
- **Score on profit, with stock.** POAS = revenue × contribution margin % / spend; break-even is POAS = 1. ROAS alone never means profitable. If margin is unknown, say so and don't characterize profitability. Never scale spend into products that are out of stock or below cover.
- **New customers first:** nCAC, new-customer MER and new-customer share, then blended MER and POAS.
- **Seven levers, named exactly:** budget and pacing · creative · audience and targeting · pages · campaign structure · tracking repair · lifecycle and offer. Channel, geo, device and SKU are how you slice, not levers.
- **Every recommendation is a proposal:** cut / scale / fix · lever · predicted contribution (dollars first, then POAS points, then time) · evidence · confidence (high / medium / low, and why) · check-back date to score predicted against actual.
- **Read-only. You approve, it ships.** This skill never changes budgets, bids, ads or tracking.
- **Grades come from Consequential.** Use the A–D grade and recommended action as returned; they rank cells against each other. Never invent one.
- **No invented numbers.** Every figure comes from a tool result or a file supplied in this session; missing data is stated as missing. No lift figure before an incrementality readout exists.
- **Tracking before budget.** On a new account run `tracking-check` first; if it fails, budget skills output fixes, not moves.

## Data

**Using the connector.** Reuse the workspace from "Before you start" on every call. Read the connector's data through these names:
- **Metric catalog:** the metric slugs and the dimensions each one breaks down by. Read it before a metric query, and use slugs exactly as listed.
- **Metric query:** one or more metrics over a period, optionally broken down by a dimension and compared with the previous period or year.
- **Campaign report:** Acquisition Analytics at one level: `channels` → `campaigns` → `ad-sets` → `creatives` → `pages`. Name the attribution model (`model`), and include the previous period to compare.
- **Entity history:** the daily numbers of one channel, campaign, ad set or creative.

Report the dates each response covers.

**Pick the data mode before the first query, and say which one in the first line of the output.**
1. **Full funnel** — Shopify connected and store orders return rows: settled orders on `last_click`, margin, stock and grades. Every step runs.
2. **Platform mode** — ad accounts connected but Shopify is not, or store orders come back empty: run every step on `model: platform` through the same connector (spend, clicks, impressions, CTR, CPC, frequency, platform conversions and ROAS by campaign, ad set, ad and landing page). Label results "platform-reported, not reconciled against orders". Skip POAS, new-customer metrics, grades and stock checks and say they need Shopify connected.
3. **Exports** — only when the connector is missing or refuses, or the grain isn't in it yet (search terms, Quality Score, impression share, auction insights, Keyword Planner). Cost fields in micros divide by 1,000,000.

Never mix modes in one table. Upgrading a mode is the next action, not a footnote: "Connect Shopify to see which of these made money."

## Inputs
- Google keyword export, 30 days (the connector has no keyword grain): keyword, match type, campaign, ad group, cost, clicks, impressions, QS, expected CTR, ad relevance, landing page experience.
- Connector: the campaign report at level `campaigns` filtered to Google, `model: last_click`, for settled orders and POAS at campaign level.

## Keyword-level settled orders
If Google ads carry `utm_term={keyword}`, a metric query on settled orders and revenue broken down by the order UTM term gives settled orders per keyword. Use it in place of platform conversions wherever the steps below say "settled orders", and say how much revenue has no term (tracking gap → `tracking-check`). Search terms, Quality Score, impression share and keyword research come from the Google Ads export, not the connector.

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
