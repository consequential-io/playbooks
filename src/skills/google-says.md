---
name: google-says
description: Put what Google Ads says next to what actually made money: per campaign, Google-reported conversions, value and ROAS beside settled orders, revenue, new customers and POAS on last-click, with the gap ranked in dollars. Use for 'what does Google say vs our numbers', before trusting Google's bidding, or when Google and Shopify disagree.
---

# What Google says vs. what made money

**Lever:** budget and pacing, campaign structure, tracking repair. **Cadence:** Monthly; before any Google budget or bid change.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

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
- Table: campaign · spend · Google conversions · Google value · Google ROAS · settled orders · settled revenue · POAS · gap $ · class.
- Action list in the proposal format: tracking fixes first (`tracking-check`), then bid target changes, then budget moves.

## Rules
- A gap is a finding, not proof Google is wrong; name the likely cause and confidence.
- Two tables, two models, each named. Never blend them into one ROAS.
- If the user's instructions conflict with this skill, follow the user.
