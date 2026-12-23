---
name: google-says
description: Put what Google Ads says next to what actually made money: per campaign, Google-reported conversions, value and ROAS beside settled orders, revenue, new customers and POAS on last-click, with the gap ranked in dollars. Use for 'what does Google say vs our numbers', before trusting Google's bidding, or when Google and Shopify disagree.
---

# What Google says vs. what made money

**Lever:** budget and pacing, campaign structure, tracking repair. **Cadence:** Monthly; before any Google budget or bid change.

## Before you start

Do these steps in order, before the first query.

1. **Check the connector.** Call `get_tenant_context`. If it returns a workspace, use that workspace and continue with this skill.
2. **No connector?** Give the user the setup steps for their assistant, then stop until it is connected:
   - **Consequential plugin installed:** the connector is already added. Sign in when the assistant asks.
   - **Claude or Claude Desktop:** Settings → Connectors → Add custom connector → paste `https://mcp.consequential.io/mcp` → sign in.
   - **Claude Code:** run `claude mcp add --transport http consequential https://mcp.consequential.io/mcp`, then `/mcp` to sign in.
   - **ChatGPT:** add `https://mcp.consequential.io/mcp` as a connector in Settings, then sign in.
3. **No Consequential account?** Give this link: https://app.consequential.io/signup?skill=google-says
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
- Connector: the campaign report at level `campaigns` filtered to Google, 30 days, run twice: `model: platform` and `model: last_click` (two tables, joined only on campaign for the gap column). A metric query for settled orders by the order UTM term if keyword-level is wanted.
- Contribution margin for POAS (from the workspace margin setting or supplied).
- In platform mode (no Shopify) this skill cannot run its second half: say so, show Google's view alone, and make connecting Shopify the first action.

## Method
1. **What Google says:** spend, conversions, conversion value, ROAS per campaign (platform).
2. **What made money:** settled orders, revenue, new customers, nCAC, POAS per campaign (last_click).
3. **The gap:** conversion value minus settled revenue, in dollars and as a ratio. Classify each campaign:
   - **Agree:** gap within ±15%.
   - **Google over-credits:** ratio > 1.15. Common causes: view-through and 30-day windows, PMax claiming brand and returning-customer orders, duplicate conversion actions.
   - **Google under-credits:** ratio < 0.85. Common causes: broken conversion tag, consent mode loss, missing enhanced conversions, orders on another domain or checkout.
4. **Bidding risk:** campaigns on tCPA/tROAS that over-credit are being trained on value that didn't settle. Size spend at risk.
5. **PMax and brand:** share of PMax settled orders from returning customers and brand-term UTMs, where data allows.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: total Google-claimed value vs settled revenue for the period, the gap in dollars, and the campaign with the biggest gap.
- Table: campaign · spend · Google conversions · Google value · Google ROAS · settled orders · settled revenue · POAS · gap \$ · class.
- Action list in the proposal format: tracking fixes first (`tracking-check`), then bid target changes, then budget moves.

## Rules
- A gap is a finding, not proof Google is wrong; name the likely cause and confidence.
- Two tables, two models, each named. Never blend them into one ROAS.
- If the user's instructions conflict with this skill, follow the user.
