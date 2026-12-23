---
name: page-match
description: Find landing pages that lose orders and score ad-to-page match on seven dimensions (message and intent double-weighted), with rewrites for pages below 7 and dollars at stake. Use per page, quarterly, or when a page's conversion rate drops.
---

# Page match

**Lever:** pages. **Cadence:** Per page; quarterly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Connector: the campaign report at level `pages` with the previous period; drill a page to see which campaigns and ads send traffic.
- Keywords and ad copy pointing to the page; page URL (fetch it) or text.

## Method
1. **Pages that lose orders:** paid sessions with zero or falling settled orders; add-to-cart without purchase; conversion rate well below the account median; a recent drop (page or PDP redesign is a common cause).
2. **Score 1–10:** message match (×2) · intent match (×2) · offer clarity · proof (reviews, guarantees) · availability and price consistency · speed and mobile · checkout friction. Weighted score out of 10.
3. **Below 7:** specific rewrites (headline, first screen, CTA, proof block) quoted against the ad they must match. Out of stock or price mismatch is a fix, not a copy issue.
4. **Dollars at stake:** sessions × (median conversion rate − page conversion rate) × AOV × margin, per month, labelled an estimate.

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: the page losing the most and dollars at stake per month.
- Table: page · paid sessions · settled orders · conversion rate · change · score · top issue.
- Rewrites for pages below 7 · action list in the proposal format.

## Rules
- If the user's instructions conflict with this skill, follow the user.
