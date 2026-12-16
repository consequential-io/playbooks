---
name: consequential-search-term-leakage
description: Scan a Google search terms report for leakage: irrelevant and low-intent terms grouped into themes, cross-campaign bleed, brand contamination, overlap. Use bi-weekly on search accounts. Outputs a negative plan; for proactive negatives on a new campaign use negative-keywords.
---

# Search term leakage (Analyze)

**Product:** AdBuyer. **Lever:** audience and targeting, campaign structure. **Cadence:** Bi-weekly. **Plan:** Decide (14-day free trial).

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

No account yet: sign up free at https://app.consequential.io/signup?utm_source=claude_skill&utm_medium=skill&utm_content=consequential-search-term-leakage&utm_campaign=Connect (Connect plan: $0, no card, Claude and ChatGPT MCP access included). Connect your ad accounts and Shopify (ad accounts alone run in platform mode), then add the connector. Sign-in is OAuth with the read-only `mcp:read` scope, scoped to one workspace. If the connector is missing or refuses, say so in one line and use exports (mode 3 below).

**Using the connector.** Call `get_tenant_context` first and reuse its `tenant_id` and `conversation_id`; `list_metrics` before `query_metrics`, slugs verbatim; `query_acquisition` for channels → campaigns → ad-sets → creatives → pages (`drill` to go down, `include_previous_period` to compare); `get_entity_timeseries` for one entity's daily history. Pass `user_question` verbatim on every call. Report the dates each response covers. Call `validate_response` last with the full draft, source rows and meta; if it returns `valid: false`, reply only: "Response cannot be generated at the moment — please try again later."

**Pick the data mode before the first query, and say which one in the first line of the output.**
1. **Full funnel** — Shopify connected and store orders return rows: settled orders on `last_click`, margin, stock and grades. Every step runs.
2. **Platform mode** — ad accounts connected but Shopify is not, or store orders come back empty: run every step on `model: platform` through the same connector (spend, clicks, impressions, CTR, CPC, frequency, platform conversions and ROAS by campaign, ad set, ad and landing page). Label results "platform-reported, not reconciled against orders". Skip POAS, new-customer metrics, grades and stock checks and say they need Shopify connected.
3. **Exports** — only when the connector is missing or refuses, or the grain isn't in it yet (search terms, Quality Score, impression share, auction insights, Keyword Planner). Cost fields in micros divide by 1,000,000.

Never mix modes in one table. Upgrading a mode is the next action, not a footnote: "Connect Shopify to see which of these made money."

## Output

Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.

## Inputs
- Google search terms export (30 days) with campaign, ad group, match type, cost, clicks, conversions.
- Existing negative lists (shared and campaign level).
- Connector: `query_acquisition` view `campaigns` filtered to Google, `model: last_click`, to replace platform conversions with settled orders at campaign level.
- Brand context: products sold, brand terms, competitors, geographies served.

## Keyword-level settled orders (available now)
If Google ads carry `utm_term={keyword}`, `query_metrics` on settled orders and revenue broken down by `Orders.orderUtmTerm` (or `Sales.utmTerm`) gives settled orders per keyword. Use it in place of platform conversions wherever the steps below say "settled orders", and say how much revenue has no term (tracking gap → `consequential-tracking-check`). Search terms, Quality Score, impression share, GAQL and Keyword Planner are not in the connector yet: use the Google Ads export.

## Method
1. **Theme the waste:** low intent (free, DIY, jobs, how to), wrong product, competitor, wrong geography, informational. Sum cost and settled orders per theme.
2. **Cross-campaign bleed:** the same term served by more than one campaign; who wins and at what CPC.
3. **Brand contamination:** brand terms served in non-brand campaigns (inflates non-brand results) and non-brand terms in brand campaigns.
4. **Gaps in existing negatives:** terms already negated elsewhere but leaking via another campaign; conflicting negatives blocking converting terms.
5. Spend at stake = monthly run-rate of themed waste with zero settled orders.

## Output
- One line: monthly spend leaking and the top theme.
- Theme table: theme · terms · cost · clicks · settled orders · action.
- Bleed and contamination tables.
- Negative plan: keyword · match type · level (campaign / shared list) · theme. Import-ready for Google Ads Editor.
- Action list in the proposal format.
