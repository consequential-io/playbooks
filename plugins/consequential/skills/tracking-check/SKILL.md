---
name: tracking-check
description: Check whether a brand's tracking and attribution can be trusted before acting: unattributed revenue, platform vs settled-order gaps, signal breaks, GA4 cross-check. Use when numbers don't match, conversions drop with spend flat, or before any budget move on a new account.
---

# Tracking check

**Lever:** tracking repair. **Cadence:** Monthly; before every budget skill on a new account.

## Before you start

Do these steps in order, before the first query.

1. **Check the connector.** Call `get_tenant_context`. If it returns a workspace, use that workspace and continue with this skill.
2. **No connector?** Give the user the setup steps for their assistant, then stop until it is connected:
   - **Consequential plugin installed:** the connector is already added. Sign in when the assistant asks.
   - **Claude or Claude Desktop:** Settings → Connectors → Add custom connector → paste `https://mcp.consequential.io/mcp` → sign in.
   - **Claude Code:** run `claude mcp add --transport http consequential https://mcp.consequential.io/mcp`, then `/mcp` to sign in.
   - **ChatGPT:** add `https://mcp.consequential.io/mcp` as a connector in Settings, then sign in.
3. **No Consequential account?** Give this link: https://app.consequential.io/signup?skill=tracking-check
   - Sign-up methods: Google, an email magic link, or company SSO.
   - The link opens the Consequential visitor agent, which answers questions before sign-up.
   - After sign-in, the onboarding agent helps connect Shopify and the ad accounts.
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
- Connector: the campaign report at level `channels`, same period, once with `model: last_click` and once with `model: platform` (two tables, never merged); store orders and revenue from a metric query.
- Optional exports: GA4 acquisition and landing page reports; UTM/campaign naming list.
- Period: last 30 days, plus prior 30 for trend.

## Method
1. **Coverage.** Unattributed share = (store revenue − attributed revenue) / store revenue. Size it in dollars.
2. **Platform gap per channel.** Gap ratio = platform conversions / last-click settled orders. Platform runs higher on upper-funnel channels (view-through, 7-day click). Flag a channel when the ratio moved > 15% vs prior period, or platform reports conversions while settled orders are ~0 (marketplaces excluded).
3. **Signal breaks.** A channel whose settled orders fell > 30% with spend within ±10%; a store or geo with orders but no paid source; paid clicks landing on pages with sessions but no orders; blank campaign or UTM values; PMax with no ad name.
4. **GA4 (if supplied).** Paid vs other channel engagement; pages where paid clicks don't engage; GA4 conversions vs settled orders differing > 15%.
5. **Gate.** Pass = unattributed share and every flagged gap explained. Fail = budget skills output fixes, not budget moves.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: unattributed revenue in dollars for the period, and pass/fail.
- Table: channel · spend · settled orders (last_click) · platform conversions · gap ratio · change vs prior · flag.
- Breaks ranked by dollars: what broke, where, since when, monthly impact, evidence.
- Top three fixes: owner (UTM Health write-back, Pixel, engineer), confidence, check-back date.

## Rules
- Pixel collects; it does not reconcile. Consequential reports against actual orders.
- A gap is a finding, not proof of over-reporting. Name the likely cause (window, view-through, consent, tag, UTM).
- If the user's instructions conflict with this skill, follow the user.
