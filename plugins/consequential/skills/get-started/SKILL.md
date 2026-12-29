---
name: get-started
description: Use when the user wants to set up, sign up for, or connect Consequential, or asks what the Consequential skills can do.
---

# Get started with Consequential

## Before you start

Do these steps in order, before the first query.

1. **Check the connector.** Call `get_tenant_context`. If it returns a workspace, use that workspace and go to "When the connector works".
2. **No connector?** Ask the user to add the Consequential connector from Claude's connector directory: search for Consequential, select Connect, and sign in. Stop until it is connected.
3. **No Consequential account?** Signing in to the connector creates one, with Google, an email sign-in link, or company SSO.
   - After sign-in, Consequential guides the user through connecting Shopify and the ad accounts.
4. **Cannot connect now?** Say that most skills can also run on exports the user supplies.

## When the connector works
Name the workspace, then offer these skills:
- **Tracking check:** Check whether tracking and attribution can be trusted before acting on the numbers.
- **What Google says vs. what made money:** Put Google Ads' reported conversions next to settled orders and profit, per campaign.
- **Anomaly alert:** Scan daily performance against 30-day baselines and flag what moved, in dollars per day.
- **Shift diagnosis:** Find why CPA, nCAC, POAS or ROAS moved in a known window, cause by cause.
- **Weekly digest:** The Monday performance digest, with pace to plan, highlights, flags and up to three actions.
- **Exec summary:** A monthly summary for a CEO or founder, in under 400 words.
- **Forecast:** Forecast settled orders, revenue, contribution and POAS 30/60/90 days out, with spend scenarios.
- **Wasted spend audit:** Find recoverable spend across Meta, Google, Amazon and TikTok, split into cut now and test first.
- **Budget reallocation:** Model where the next ad dollar should go, with shift scenarios, a ramp plan and rollback triggers.
- **Incrementality design:** Design a geo-lift test that shows whether a channel is incremental, on the brand's own orders.
- **Negative keywords:** Mine negative keywords for a new Google search campaign, ready to import.
- **Search term leakage:** Find spend leaking through irrelevant search terms, cross-campaign bleed and brand contamination.
- **Quality score:** Find the keywords with weak Quality Score that cost the most, and the fix for each.
- **Impression share:** Split lost impression share into budget and rank, and find the quick wins on settled orders.
- **Bid strategy:** Pick the right Google bid strategy per campaign from settled conversions, with a staged switch.
- **Competitor benchmark:** Benchmark Google search position against competitors from auction insights and sourced averages.
- **Creative test:** Design an ad creative test from the ads that earned settled orders, with copy and stop rules.
- **Page match:** Find landing pages that lose orders, score ad-to-page match and write the fixes.
