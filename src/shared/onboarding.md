## Before you start

Do these steps in order, before the first query.

1. **Check the connector.** Call `get_tenant_context`. If it returns a workspace, use that workspace and continue with this skill.
2. **No connector?** Tell the user how to connect, then stop until it is connected:
   - **With the Consequential plugin:** the connector is already added. Sign in when the assistant asks.
   - **Without the plugin:** add a custom connector in the assistant's connector list, with the address https://mcp.consequential.io/mcp, then sign in.
3. **No Consequential account?** Give this link: https://app.consequential.io/signup?skill={{skill}}
   - Sign-up methods: Google, an email magic link, or company SSO.
   - Before sign-up, the page answers questions about Consequential.
   - After sign-in, Consequential guides the user through connecting Shopify and the ad accounts.
4. **Cannot connect now?** Offer export mode (mode 3 under "Data") if this skill can run on exports. Otherwise say what the skill needs and stop.
