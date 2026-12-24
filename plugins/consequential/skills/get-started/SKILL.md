---
name: get-started
description: Use when the user wants to set up, sign up for, or connect Consequential, or asks what the Consequential skills can do.
---

# Get started with Consequential

## Before you start

Do these steps in order, before the first query.

1. **Check the connector.** Call `get_tenant_context`. If it returns a workspace, use that workspace and go to "When the connector works".
2. **No connector?** Tell the user how to connect, then stop until it is connected:
   - **With the Consequential plugin:** the connector is already added. Sign in when the assistant asks.
   - **Without the plugin:** add a custom connector in the assistant's connector list, with the address https://mcp.consequential.io/mcp, then sign in.
3. **No Consequential account?** Give this link: https://app.consequential.io/signup?skill=get-started
   - Sign-up methods: Google, an email magic link, or company SSO.
   - Before sign-up, the page answers questions about Consequential.
   - After sign-in, Consequential guides the user through connecting Shopify and the ad accounts.
4. **Cannot connect now?** Say that most skills can also run on exports the user supplies.

## When the connector works
Name the workspace, then offer these skills:
- **Tracking check:** Check whether tracking and attribution can be trusted before acting on the numbers.
- **What Google says vs. what made money:** Put Google Ads' reported conversions next to settled orders and profit, per campaign.
- **Weekly digest:** The Monday performance digest, with pace to plan, highlights, flags and up to three actions.
- **Exec summary:** A monthly summary for a CEO or founder, in under 400 words.
- **Negative keywords:** Mine negative keywords for a new Google search campaign, ready to import.
