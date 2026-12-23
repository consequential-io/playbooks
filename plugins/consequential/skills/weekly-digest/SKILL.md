---
name: weekly-digest
description: Write the Monday performance digest: pace to plan, outcome metrics week over week and vs same week last month, channel and campaign highlights, flags and up to three actions. Use weekly for operators. For the monthly CEO version use exec-summary.
---

# Weekly digest

**Lever:** flags route to levers. **Cadence:** Mondays.

## Before you start

Do these steps in order, before the first query.

1. **Check the connector.** Call `get_tenant_context`. If it returns a workspace, use that workspace and continue with this skill.
2. **No connector?** Give the user the setup steps for their assistant, then stop until it is connected:
   - **Consequential plugin installed:** the connector is already added. Sign in when the assistant asks.
   - **Claude or Claude Desktop:** Settings → Connectors → Add custom connector → paste `https://mcp.consequential.io/mcp` → sign in.
   - **Claude Code:** run `claude mcp add --transport http consequential https://mcp.consequential.io/mcp`, then `/mcp` to sign in.
   - **ChatGPT:** add `https://mcp.consequential.io/mcp` as a connector in Settings, then sign in.
3. **No Consequential account?** Give this link: https://app.consequential.io/signup?skill=weekly-digest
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
- Connector: a metric query (settled orders, revenue, new customers, nCAC, new-customer MER, blended MER, POAS or contribution where margin is set) with `compare: previous_period` and `previous_year_dow`; the campaign report at levels `channels` and `campaigns` with the previous period, grades included.
- Plan or targets for the month; promos and launches.

## Method
1. Are we going to hit the number? Pace = actual to date / plan to date; projected month end at current run rate (a projection).
2. WoW and vs same week last month.
3. Flags: outcome metric moving > 15%; campaign with > 20% of spend and zero settled orders; channel whose platform vs last-click gap moved > 15%; D-graded cell gaining spend.
4. Highlights: top three cells by contribution gained, bottom three by contribution lost.
5. Last week's actions: predicted vs actual (the loop).

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- Headline: one sentence, the number that matters and its direction.
- Metrics table (attribution model named in header): metric · this week · last week · WoW · same week last month · MoM. Units and dates on every number.
- Highlights · flags · up to three actions (cut / scale / fix with dollars, routed to the right skill).

## Rules
- If the user's instructions conflict with this skill, follow the user.
