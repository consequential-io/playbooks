---
name: negative-keywords
description: Proactively mine negative keywords for a new or refreshed Google search campaign from the business description, keyword list and existing negatives, by category, import-ready for Google Ads Editor. Use per new campaign and bi-weekly. For negatives found in live search terms, start from the search terms report instead.
---

# Negative keywords

**Lever:** audience and targeting. **Cadence:** Per new campaign; bi-weekly.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Business description: products, price point, who it's for, what it is not.
- Target keywords with match types; existing negatives.
- Optional: search terms export, to validate against real queries.

## Keyword-level settled orders (available now)
If Google ads carry `utm_term={keyword}`, a metric query on settled orders and revenue broken down by the order UTM term gives settled orders per keyword. Use it in place of platform conversions wherever the steps below say "settled orders", and say how much revenue has no term (tracking gap → `tracking-check`). Search terms, Quality Score, impression share, GAQL and Keyword Planner are not in the connector yet: use the Google Ads export.

## Method
1. **Generate by category:** intent (free, cheap, DIY, jobs, repair, used), product mismatch (adjacent products the brand doesn't sell), audience mismatch (wholesale, B2B, kids if adult-only), competitor names (only if the brand won't conquest), geography (markets not served), informational (what is, meaning, reviews if not wanted).
2. **Match type** per negative: exact for single risky queries, phrase for patterns, broad only for unambiguous words.
3. **Collision check:** no negative may block a target keyword or a term that has produced settled orders. List any blocked term and drop or narrow it.
4. **Level:** account shared list for universal negatives; campaign level for structure (brand vs non-brand separation).

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: count of negatives by category, and collisions removed.
- Import-ready table: keyword · match type · level · list name · category.
- Action list in the proposal format.

## Rules
- If the user's instructions conflict with this skill, follow the user.
