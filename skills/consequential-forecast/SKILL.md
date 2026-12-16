---
name: consequential-forecast
description: Forecast settled orders, new customers, revenue, contribution and POAS 30/60/90 days out with optimistic, expected and pessimistic ranges, plus +15%, +25% and −10% total-spend scenarios. Use monthly, for planning, or for 'what if we spend more/less'.
---

# Forecast (Decide)

**Product:** NorthStar targets and pacing · AdBuyer scenarios (cross-product). **Lever:** budget and pacing. **Cadence:** Monthly. **Plan:** Decide plus the Watch and forecast add-on.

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
- **Tracking before budget.** On a new account run `consequential-tracking-check` first; if it fails, budget skills output fixes, not moves.

## Data

**Connect once (full method).** Consequential MCP server: `https://mcp.consequential.io/mcp`, read-only, OAuth sign-in, no API keys.
- Claude.ai / Claude Desktop: Settings → Connectors → Add custom connector → paste the URL → approve `mcp:read` in the browser.
- Claude Code: `claude mcp add --transport http consequential https://mcp.consequential.io/mcp`, then `/mcp` to sign in.
- Cursor, Windsurf, Cline: add a `consequential` entry with the URL under `mcpServers` (some clients also need `"type": "http"`).

No account yet: sign up free at https://app.consequential.io/signup?utm_source=claude_skill&utm_medium=skill&utm_content=consequential-forecast&utm_campaign=Connect (Connect plan: $0, no card, Claude and ChatGPT MCP access included). Connect your ad accounts and Shopify (ad accounts alone run in platform mode), then add the connector. Sign-in is OAuth with the read-only `mcp:read` scope, scoped to one workspace. If the connector is missing or refuses, say so in one line and use exports (mode 3 below).

**Using the connector.** Call `get_tenant_context` first and reuse its `tenant_id` and `conversation_id`; `list_metrics` before `query_metrics`, slugs verbatim; `query_acquisition` for channels → campaigns → ad-sets → creatives → pages (`drill` to go down, `include_previous_period` to compare); `get_entity_timeseries` for one entity's daily history. Pass `user_question` verbatim on every call. Report the dates each response covers. Call `validate_response` last with the full draft, source rows and meta; if it returns `valid: false`, reply only: "Response cannot be generated at the moment — please try again later."

**Pick the data mode before the first query, and say which one in the first line of the output.**
1. **Full funnel** — Shopify connected and store orders return rows: settled orders on `last_click`, margin, stock and grades. Every step runs.
2. **Platform mode** — ad accounts connected but Shopify is not, or store orders come back empty: run every step on `model: platform` through the same connector (spend, clicks, impressions, CTR, CPC, frequency, platform conversions and ROAS by campaign, ad set, ad and landing page). Label results "platform-reported, not reconciled against orders". Skip POAS, new-customer metrics, grades and stock checks and say they need Shopify connected.
3. **Exports** — only when the connector is missing or refuses, or the grain isn't in it yet (search terms, Quality Score, impression share, auction insights, Keyword Planner). Cost fields in micros divide by 1,000,000.

Never mix modes in one table. Upgrading a mode is the next action, not a footnote: "Connect Shopify to see which of these made money."

## Output

Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.

## Inputs
- Connector: `query_metrics` daily for 60–90 days (settled orders, revenue, new customers, spend, POAS where margin is set) with `compare: previous_year` for seasonality; `query_acquisition` view `channels` daily.
- Planned changes (budget, promos, launches, stock arrivals) and the target or plan.

## Method
1. Trend plus seasonality from the daily series; last year's same window where available.
2. Spend response: diminishing returns per channel (use the budget reallocation fit if one exists this cycle).
3. Ranges: expected from the central fit; optimistic and pessimistic from residual spread and recent volatility. State the interval method.
4. Scenarios: total spend +15% / +25% / −10%, allocated by current marginal return, showing contribution and POAS, not just revenue.
5. Pace to plan: projected gap or surplus vs target at 30/60/90 days.

## Output
- One line: expected 30-day contribution and whether the plan will be hit.
- Forecast table: horizon · metric · pessimistic · expected · optimistic.
- Scenario table · what would break the forecast (stock, tracking, auction, promo calendar).

## Rules
- Label every forecast a projection. Ranges, never single points.
