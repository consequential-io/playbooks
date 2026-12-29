## Before you start

Do these steps in order, before the first query.

1. **Check the connector.** Call `get_tenant_context`. If it returns a workspace, use that workspace and continue with this skill.
2. **No connector?** Ask the user to add the Consequential connector from Claude's connector directory: search for Consequential, select Connect, and sign in. Stop until it is connected. <!-- plugin -->
2. **No connector?** The Consequential connector comes with this plugin. Ask the user to sign in to it when the assistant asks, then stop until it is connected. <!-- codex -->
2. **No connector?** Ask the user to add a custom connector in the assistant's connector list, with the address https://mcp.consequential.io/mcp, and sign in. Stop until it is connected. <!-- zip -->
3. **No Consequential account?** Signing in to the connector creates one, with Google, an email sign-in link, or company SSO.
   - Sign-up page, which also answers questions about Consequential: https://app.consequential.io/signup?skill={{skill}} <!-- zip -->
   - After sign-in, Consequential guides the user through connecting Shopify and the ad accounts.
4. **Cannot connect now?** Offer export mode (mode 3 under "Data") if this skill can run on exports. Otherwise say what the skill needs and stop.
