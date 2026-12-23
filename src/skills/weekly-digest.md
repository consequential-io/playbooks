---
name: weekly-digest
description: Write the Monday performance digest: pace to plan, outcome metrics week over week and vs same week last month, channel and campaign highlights, flags and up to three actions. Use weekly for operators. For the monthly CEO version use exec-summary.
---

# Weekly digest

**Lever:** flags route to levers. **Cadence:** Mondays.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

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
