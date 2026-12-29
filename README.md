# Consequential skills

Skills for ecommerce ad spend, by [Consequential](https://consequential.io). They judge spend on settled store orders and profit, not on what the ad platforms report.

## Skills

<!-- skills:start -->
| Skill | What it does |
|---|---|
| `tracking-check` | Check whether tracking and attribution can be trusted before acting on the numbers. |
| `google-says` | Put Google Ads' reported conversions next to settled orders and profit, per campaign. |
| `anomaly-alert` | Scan daily performance against 30-day baselines and flag what moved, in dollars per day. |
| `shift-diagnosis` | Find why CPA, nCAC, POAS or ROAS moved in a known window, cause by cause. |
| `weekly-digest` | The Monday performance digest, with pace to plan, highlights, flags and up to three actions. |
| `exec-summary` | A monthly summary for a CEO or founder, in under 400 words. |
| `forecast` | Forecast settled orders, revenue, contribution and POAS 30/60/90 days out, with spend scenarios. |
| `wasted-spend-audit` | Find recoverable spend across Meta, Google, Amazon and TikTok, split into cut now and test first. |
| `budget-reallocation` | Model where the next ad dollar should go, with shift scenarios, a ramp plan and rollback triggers. |
| `incrementality-design` | Design a geo-lift test that shows whether a channel is incremental, on the brand's own orders. |
| `negative-keywords` | Mine negative keywords for a new Google search campaign, ready to import. |
| `search-term-leakage` | Find spend leaking through irrelevant search terms, cross-campaign bleed and brand contamination. |
| `quality-score` | Find the keywords with weak Quality Score that cost the most, and the fix for each. |
| `impression-share` | Split lost impression share into budget and rank, and find the quick wins on settled orders. |
| `bid-strategy` | Pick the right Google bid strategy per campaign from settled conversions, with a staged switch. |
| `competitor-benchmark` | Benchmark Google search position against competitors from auction insights and sourced averages. |
| `creative-test` | Design an ad creative test from the ads that earned settled orders, with copy and stop rules. |
| `page-match` | Find landing pages that lose orders, score ad-to-page match and write the fixes. |
| `get-started` | Sets up the connector and your Consequential account. |
<!-- skills:end -->

## Install

- **Claude Code:** `/plugin marketplace add consequential-io/playbooks`, then `/plugin install consequential@consequential`.
- **Codex:** `codex plugin marketplace add consequential-io/playbooks`, then `codex plugin add consequential@consequential`.
- **Claude.ai:** download a skill ZIP, then upload it in Settings → Capabilities → Skills.

## Data

The skills load without sign-in. To read your data, connect the Consequential connector and sign in. In Claude, add it from the connector directory. In Codex, it comes with the plugin. As a custom connector, its address is https://mcp.consequential.io/mcp. No account yet? Signing in creates one, with Google, an email sign-in link or company SSO.

The skills read your data only through the Consequential connector, with your own sign-in, one workspace at a time. They never change budgets, bids, ads or tracking. Without the connector, a skill can run on exports you supply.

The skills send data requests only to the connector. Page match and competitor benchmark can also read public web pages that you name: your landing pages, competitor sites and benchmark sources. Nothing else is fetched or sent.

## Examples

- "Can I trust my tracking this month?"
- "What does Google Ads say vs. what actually made money, per campaign?"
- "Write this week's Monday digest."

## Support

- Website: https://consequential.io
- Privacy policy: https://consequential.io/privacy
- Terms: https://consequential.io/terms

## Contributing

This repo does not accept outside pull requests. To report a problem, open an issue. To report a security problem, read [SECURITY.md](https://github.com/consequential-io/playbooks/blob/main/SECURITY.md).

## Developers

To change or release these skills, read [DEVELOPER.md](https://github.com/consequential-io/playbooks/blob/main/DEVELOPER.md).
