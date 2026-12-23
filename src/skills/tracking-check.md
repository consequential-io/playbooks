---
name: tracking-check
description: Check whether a brand's tracking and attribution can be trusted before acting: unattributed revenue, platform vs settled-order gaps, signal breaks, GA4 cross-check. Use when numbers don't match, conversions drop with spend flat, or before any budget move on a new account.
---

# Tracking check

**Lever:** tracking repair. **Cadence:** Monthly; before every budget skill on a new account.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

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
