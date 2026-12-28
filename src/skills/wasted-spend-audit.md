---
name: wasted-spend-audit
description: Find recoverable ad spend across Meta, Google, Amazon and TikTok: zero-order spend, below-break-even POAS, dead reach, spend on out-of-stock products, D-graded cells. Use for week-one audits and 'where is money leaking'. Not for search-term themes (search-term-leakage) or building negative lists (negative-keywords).
---

# Wasted spend audit

**Lever:** budget and pacing, audience and targeting, campaign structure. **Cadence:** Weekly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Connector: the campaign report at levels `campaigns`, then `ad-sets` and `creatives` where spend concentrates; last 30 days; `model: last_click`; performance columns; sorted by spend; grades included.
- Brand context: what they sell, target CPA or nCAC, contribution margin %, out-of-stock SKUs.

## Method
1. Pull campaigns; drill only into the top 80% of spend.
2. Apply the thresholds, relative to the brand's targets with fixed floors. A cell hit by several counts once, at its highest-confidence reason.
   - **Zero-order spend:** spend ≥ 2× target CPA (floor of 25 in the account currency) with zero settled orders.
   - **Below break-even:** POAS < 1 over ≥ 14 days with spend ≥ 3× target CPA.
   - **Dead reach:** search CTR < 1% on ≥ 100 impressions; Meta CTR in the account's bottom decile with frequency > 3.
   - **Stock waste:** spend pointing at products out of stock or below cover.
   - **Grade signal:** D-graded cells whose recommended action is cut.
3. Recoverable spend = monthly run-rate of flagged spend that would not cost settled orders. Split **high confidence** (zero orders, irrelevant, out of stock) from **test before cutting** (low POAS with some orders; possible assist).

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: recoverable spend per month in dollars, split high confidence / test first.
- Table sorted by spend: entity · channel · spend · settled orders · POAS (if margin known) · grade · reason · action.
- Action list in the proposal format. Search waste → `search-term-leakage`.

## Rules
- Last-click zero on prospecting or upper-funnel cells is not proof of waste: mark test first; large cells → `incrementality-design`.
- Never flag marketplace or Amazon cells on last-click alone.
- If the user's instructions conflict with this skill, follow the user.
