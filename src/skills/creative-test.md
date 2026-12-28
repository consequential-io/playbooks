---
name: creative-test
description: Design an ad creative test grounded in which ads earned settled orders: winner patterns, fatigue flags, two Google RSAs (15 headlines ≤ 30 chars, 4 descriptions ≤ 90) and Meta variants, with a test plan and stop rules. Use per ad group refresh or when creative fatigues.
---

# Creative test

**Lever:** creative. **Cadence:** Per refresh.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Connector: the campaign report at level `creatives`, 30–60 days, with grades; entity history for top creatives (CTR and spend trend). Attribution is campaign-grain, so creative rows lean on platform and engagement metrics: say which.
- Product, audience, target keywords, current top ads, competitor ads (supplied), the brand's allowed claims.

## Method
1. **Learn from what earned orders:** top vs bottom creatives by settled orders and grade; extract angle, offer, proof and format. Fatigue: CTR down > 20% over 14 days with frequency rising.
2. **Hypothesis:** one variable per test (angle, offer, proof or format), in one line.
3. **Google RSA:** control and challenger: 15 headlines ≤ 30 characters, 4 descriptions ≤ 90; count characters. Pin only what must lead; explain pins.
4. **Meta:** three to five variants: primary text, headline ≤ 40 characters, description, format note, destination page.
5. **Test design:** split, budget per arm, minimum run (7+ days and 30+ settled orders per arm, whichever is later), stop rule, success metric (settled-order CPA or POAS, not CTR).

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: hypothesis and the metric that decides it.
- Winner-pattern evidence table · copy with character counts · test plan · action list in the proposal format.

## Rules
- Never change an ad. Output copy and a test plan for the user to launch.
- No claims the brand can't back: no absolutes, invented stats or reviews. A weak destination page → `page-match`.
- If the user's instructions conflict with this skill, follow the user.
