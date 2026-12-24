# Consequential skills

Skills for ecommerce ad spend, by [Consequential](https://consequential.io). They judge spend on settled store orders and profit, not on what the ad platforms report.

**Not launched.** This repo is private until launch and will become public, history included. Do not commit customer names or data, credentials, internal system details or unreleased plans.

## Skills

| Skill | What it does |
|---|---|
| `tracking-check` | Checks whether tracking and attribution can be trusted before you act on the numbers. |
| `google-says` | Puts Google Ads' reported conversions next to settled orders and profit, per campaign. |
| `weekly-digest` | Writes the Monday performance digest: pace to plan, highlights, flags and up to three actions. |
| `exec-summary` | Writes the monthly summary for a CEO or founder, in under 400 words. |
| `negative-keywords` | Mines negative keywords for a new Google search campaign, ready to import. |
| `get-started` | Sets up the connector and your Consequential account. |

## Install

- **Claude Code:** `/plugin marketplace add consequential-io/playbooks`, then `/plugin install consequential@consequential`.
- **Codex:** `codex plugin marketplace add consequential-io/playbooks`, then `codex plugin add consequential@consequential`.
- **Claude.ai:** download a skill ZIP, then upload it in Settings → Capabilities → Skills.

The skills load without sign-in. To read your data, sign in to the Consequential connector (`https://mcp.consequential.io/mcp`) when your assistant asks. No account yet? Each skill gives you the sign-up link: Google, email magic link or company SSO.

## Data

The skills read your data only through the Consequential connector, with your own sign-in, one workspace at a time. They never change budgets, bids, ads or tracking. Without the connector, a skill can run on exports you supply.

## Support

https://consequential.io

## Contributing

This repo does not accept outside pull requests. To report a problem, open an issue. To report a security problem, read [SECURITY.md](https://github.com/consequential-io/playbooks/blob/main/SECURITY.md).

## Developers

To change or release these skills, read [DEVELOPER.md](https://github.com/consequential-io/playbooks/blob/main/DEVELOPER.md).
