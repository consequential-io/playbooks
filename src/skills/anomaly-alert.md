---
name: anomaly-alert
description: Scan daily performance for anomalies against 30-day rolling baselines (critical > 3 SD, warning > 2 SD, watch for 5% drift) across spend, settled orders, nCAC, POAS, CTR, conversion rate and AOV. Use weekly, or daily with the connector. Hands confirmed anomalies to shift-diagnosis.
---

# Anomaly alert

**Lever:** flags only; diagnosis routes to the right lever. **Cadence:** Weekly; daily with connector.

<!-- include: shared/onboarding.md -->

<!-- include: shared/method.md -->

<!-- include: shared/data.md -->

## Inputs
- Connector: a metric query daily for 60 days (settled orders, revenue, new customers, nCAC, POAS where margin is set, conversion rate, AOV); the campaign report at level `channels` daily (raise the row limit) and `campaigns` for the top spenders.
- Known events calendar (promos, launches, BFCM) if the brand supplies it.

## Method
1. Baseline per metric and per top entity: 30-day rolling mean and SD, weekday-adjusted where data allows.
2. Severity: **Critical** > 3 SD · **Warning** > 2 SD · **Watch** one-direction drift > 5% over 30 days.
3. Suppress anomalies explained by a supplied known event; list them separately.
4. De-duplicate: a store-level drop explained by one channel is reported once, at the channel.
5. Dollar impact per day = deviation from baseline × value (orders × AOV × margin, or spend).

## Output
Lead with one line: the dollars at stake and the top action. Then the skill's table, sorted by dollars. Then the proposal list. Assumptions inline, one line each.
- One line: count by severity and the biggest anomaly in dollars per day.
- Table: severity · metric · entity · today/period value · baseline · SD · first seen · dollar impact.
- For each critical: hand off to `shift-diagnosis` with the window.

## Rules
- An alert is not a cause. Never recommend budget changes from this skill.
- If the user's instructions conflict with this skill, follow the user.
