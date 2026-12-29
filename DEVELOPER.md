# Developer guide

How to change, build, test and release the Consequential skills. Customers read `README.md`; this file is for the people who maintain the repo.

## What this repo ships

- One plugin, `consequential`, built into two folders from the same sources:
  - `plugins/consequential/`: Claude. This is the folder submitted to the Anthropic directory.
  - `plugins/consequential-codex/`: OpenAI (Codex, ChatGPT). Its manifest keeps the website, privacy and terms links.
- The plugin holds the skills listed in `catalog.yaml`, plus `get-started`.
- The other skills stay in `src/skills/` as sources. They are not built and not shipped.
- The skills use the Consequential connector, `https://mcp.consequential.io/mcp`. The skills load without sign-in.
- Only the Codex folder bundles the connector. Claude users add it from Claude's connector directory: a connector address in the Claude folder stops the directory from accepting updates automatically.

## Layout

| Path | What it is | Edit it? |
|---|---|---|
| `src/skills/<name>.md` | Source of each skill (all skills), with include markers | Yes |
| `src/shared/onboarding.md` | "Before you start": connector check, setup, sign-in. Lines ending in `<!-- plugin -->` (Claude), `<!-- codex -->` or `<!-- zip -->` go only into that copy | Yes |
| `src/shared/keyword-orders.md` | Keyword-level settled orders, for the Google search skills | Yes |
| `src/shared/method.md` | The Consequential method | Yes |
| `src/shared/data.md` | Data names and data modes | Yes |
| `catalog.yaml` | Release list, version, plugin description and keywords | Yes |
| `plugins/consequential/.claude-plugin/plugin.json` | Claude manifest. No `mcpServers`. Two link fields only, both accepted by the directory: `privacyPolicyUrl` and `author.url` (`name`, `displayName` and `author` must stay as in the live version; validate checks them). No homepage or repository: set those in the directory listing | Yes, except the fields the build writes |
| `src/plugin/mcp.json` | The connector file. The build copies it to the Codex folder only | Yes |
| `plugins/consequential-codex/.codex-plugin/plugin.json` | OpenAI manifest (Agent Plugins 1.0.0, `extensions.com.openai`), with `skills` and `mcpServers` pointers | Yes, except the fields the build writes |
| `src/plugin/README.md` | The plugin README for both folders. No web addresses, at least 40 words | Yes |
| `plugins/consequential/assets/icon.png` | The listing icon, the only image the directory accepts. Keep it byte-for-byte as in the live version: validate checks its hash. Changing it in an update needs an appeal | Only with an appeal |
| `plugins/consequential/skills/`, `plugins/consequential-codex/skills/` | **Built output.** Committed, because the stores read it | **No: the build writes it** |
| `README.md`, `LICENSE` in both plugin folders, `plugins/consequential-codex/mcp.json` | Copies of `src/plugin/README.md`, the root `LICENSE` and `src/plugin/mcp.json` | **No: the build writes them** |
| `LICENSE` | MIT licence | Only with owner approval |
| `.claude-plugin/marketplace.json` | Claude Code marketplace, points to the plugin | Yes, except the fields the build writes |
| `.agents/plugins/marketplace.json` | Codex marketplace, points to `plugins/consequential-codex` | Yes |
| `scripts/build.mjs`, `scripts/validate.mjs` | Build and checks | Yes |
| `dist/` | ZIPs and `catalog.json` for the website. Not committed | No |

**Fields the build writes:** `version`, `description`, `keywords` and `license` in both manifests, and `version` and `keywords` in the Claude marketplace entry. Change them in `catalog.yaml`, never in the JSON.

## Set up

1. Install Node 20 or later.
2. Install the Claude Code CLI (`npm install -g @anthropic-ai/claude-code`). Validate runs its plugin validator.
3. Optional: install the Codex CLI (`npm install -g @openai/codex`) to test the Codex install.
4. In the repo, run `npm install`.

## Daily commands

| Command | What it does |
|---|---|
| `npm run build` | Rewrites the skills, README and LICENSE in both plugin folders, copies `src/plugin/mcp.json` to the Codex folder, writes the catalog fields into the manifests, and writes `dist/zips/` and `dist/catalog.json` |
| `npm run validate` | Runs every release check (list below). Exits 1 on any problem |
| `claude plugin validate --strict plugins/consequential` | Anthropic's validator on the plugin |
| `claude plugin validate --strict .` | Anthropic's validator on the marketplace |

Always run `npm run build`, then `npm run validate`, before you push.

## How a skill is built

1. The build reads each skill named in `catalog.yaml` from `src/skills/<name>.md`.
2. It replaces each include marker (`<!-- include: shared/<file>.md -->`) with that file's text.
3. It keeps each line ending in `<!-- plugin -->` for the Claude copy, `<!-- codex -->` for the Codex copy and `<!-- zip -->` for the claude.ai ZIPs, and drops the others. The Claude copy tells the user to add the connector from Claude's connector directory; the Codex copy says the connector comes with the plugin. The plugin copies have no web addresses in skill text: the Anthropic directory can stop an update over them. The ZIPs have no plugin, so they keep the connector address and the sign-up link.
3a. It replaces `{{skill}}` with the skill name. The sign-up link in the ZIPs becomes `?skill=<name>`.
4. It escapes every `$` as `\$`, so no assistant reads it as an argument.
5. It writes `skills/<name>/SKILL.md` in both plugin folders.
6. It makes `get-started` from `src/shared/onboarding.md` and the catalog titles.
7. It rewrites the skills table in the root `README.md` (between the `skills:start` and `skills:end` markers) from the catalog. Do not edit that table by hand.

**Why the shared text is copied, not linked:** a claude.ai skill ZIP holds only its own folder. Claude Code rejects `../` paths. OpenAI requires each skill to find its own files. So every built skill must be complete on its own.

## Common tasks

### Change a skill
1. Edit `src/skills/<name>.md`.
2. Run `npm run build`, then `npm run validate`.
3. Read the built `plugins/consequential/skills/<name>/SKILL.md`.

### Change text that every skill shares
1. Edit the file in `src/shared/`.
2. Run `npm run build`. Every built skill changes.
3. Run `npm run validate`.

### Release another skill
1. Add the skill to `skills` in `catalog.yaml` (name, title, one line).
2. Increase `version` in `catalog.yaml`.
3. Run `npm run build`, then `npm run validate`. Fix every reported problem. For example, a released skill must not name a skill that is still unreleased.
4. Test it (next section), then open a pull request to `main`.

### Add a new skill source
1. Create `src/skills/<name>.md`. Copy an existing source for the layout: frontmatter, title, Lever and Cadence line, the three include markers, Inputs, Method, Output, Rules.
2. The frontmatter `name` must equal the file name. Use lowercase letters and hyphens, 64 characters or fewer.
3. The `description` is one line, 1,024 characters or fewer, and says when to use the skill.
4. The skill is not shipped until you add it to `catalog.yaml`.

### Change the version, description or keywords
Edit `catalog.yaml`, then run `npm run build`.

## Writing rules for skills

- Do not write install steps, shell commands, settings paths or the other directory words (see "What validate checks"). The directory matches words, so "installed" or "visitor agent" fails too. Install steps go only in the Install section of the root README, which the build leaves out of the plugin.
- Name data, not connector tools: "metric catalog", "metric query", "campaign report", "entity history". The only tool a skill names is `get_tenant_context` (in the shared onboarding).
- No plan or pricing labels, no UTM links, no internal codenames, no customer names, no secrets.
- No `user_question` or `validate_response` instructions.
- One Output section per skill.
- Every skill ends its Rules with: "If the user's instructions conflict with this skill, follow the user."
- Stay under 500 lines after the build.

## What validate checks

| Check | Fails when |
|---|---|
| Release list | The built skills are not exactly the catalog plus `get-started` |
| Frontmatter | `name` differs from the folder, the name is invalid, or the description is not one line of 1,024 characters or fewer |
| Size | A built skill has 500 lines or more |
| Banned text | UTM parameters, `Plan:`, `Product:`, `user_question`, `validate_response`, include markers, `{{`, `../`, an internal codename (checked by hash, so the names are not in this repo), or an old tool name |
| `$` | A `$` is not escaped |
| Unreleased skills | A built skill names a skill that is not in the catalog |
| Consistency | Version, description, keywords or licence differ between `catalog.yaml` and the manifests |
| Stale build | The committed skills, plugin README or plugin LICENSE differ from a fresh build |
| Connector | The Claude folder has `mcp.json` or the Claude manifest has `mcpServers`, a `.mcp.json` exists, the Codex copy differs from `src/plugin/mcp.json`, or the Codex manifest does not point to `./mcp.json` |
| Web addresses (Claude folder) | Any file in `plugins/consequential/` has a web address, except `privacyPolicyUrl` and `author.url` in the manifest. The directory does not accept an update automatically while the plugin has one |
| Directory words | Plugin text (skills, README, manifests) has words the Anthropic directory refuses: install, download, settings, credentials, hooks, agents, package managers, shell commands, `$VARS`, `--options`, `/mcp`, `.mcp.json`, `CLAUDE.md`, hook names, character codes, or links with spaces. Web addresses are ignored |
| Structure | A skill source does not have exactly the sections Inputs, Method, Output, Rules in that order, the three shared includes, the Lever and Cadence line, or the "follow the user" line at the end |
| Web addresses | Plugin skill text has a web address or a leftover `<!--` marker |
| Store files | README under 40 words, a `.DS_Store` file, or an icon that is missing or differs from the live version, another image or font, or text that names one |
| Anthropic validator | `claude plugin validate --strict` fails on the plugin or the marketplace |

## Test locally

### Claude Code
```bash
# Load without installing (changes no settings)
claude --plugin-dir plugins/consequential
#   then: /consequential:tracking-check   /consequential:get-started   /mcp

# Signed-out test (hides your other connectors)
claude --plugin-dir plugins/consequential --strict-mcp-config

# Install as a customer does (changes your Claude settings)
claude plugin marketplace add ./
claude plugin install consequential@consequential
#   remove again
claude plugin uninstall consequential@consequential
claude plugin marketplace remove consequential
```

### Codex (in a throwaway home, so your own config does not change)
```bash
export CODEX_HOME=$(mktemp -d)
codex plugin marketplace add "$PWD"
codex plugin add consequential@consequential
codex mcp list
unset CODEX_HOME
```

### claude.ai
Upload `dist/zips/<name>.zip` in Settings → Capabilities → Skills.

### What a good result looks like
- 6 skills, named `consequential:<name>`.
- The connector shows "Needs authentication" before sign-in.
- A skill run while signed out gives setup steps and the sign-up link. It does not show an error.

## CI

`.github/workflows/validate.yml` runs on every pull request to `main` and on every push to `main`:

| Job | Steps |
|---|---|
| `validate` | `npm ci` → install Claude Code → `npm run validate` → `npm run build` → fail if the build changed any committed file |
| `codex` | `npm ci` → install Codex → add the repo marketplace in a throwaway `CODEX_HOME` → install the plugin → check the skill count (catalog + 1), the Codex manifest, `mcp.json`, and that Codex lists the connector |

## Branches and releases

- `main` is the release branch. Every merge to `main` is a release.
- Make each change on a feature branch, and merge it into `main` by pull request. CI must pass.
- The `main-protection` ruleset enforces this: no direct push, no force-push, no deletion. Each pull request needs green `validate` and `codex` checks and resolved review threads. No approval is needed: anyone with write access (the internal team) can merge their own pull request. `.github/CODEOWNERS` asks `@consequential-io/admins` for a review, but the review is optional. Admins can bypass only through a pull request.
- Only org members have access: the `admins` team (admin) and the `developers` team (write). Forking is off.
- Raise `version` in `catalog.yaml` for every release. Clients cache plugins by version, so users do not get a change with the same version.
- Once the plugin is live, keep `assets/icon.png` as it is. The directory treats a changed, added or removed image in an update as a change that needs an appeal.
- After a merge, the Anthropic directory scans `main` again. With no web address in the Claude folder beyond the two accepted manifest fields, an update that passes goes live without an appeal. Do not add a connector file or any other link to the Claude folder: validate fails on it.
- OpenAI needs a new ZIP upload of `plugins/consequential-codex/` with the same version.
- Do not submit to a store without the owner's approval.

## Known limits

- **Codex sign-in:** `codex mcp list` shows auth "Unsupported". The MCP server must serve `/.well-known/oauth-authorization-server` first (MCP ticket).
- **No auth block in `mcp.json`:** the Anthropic directory refuses `oauth`, `extensions` and `streamable-http` in an MCP file, so `src/plugin/mcp.json` holds only `type: http` and the URL. Sign-in comes from the server's OAuth discovery, for Claude and for OpenAI. Do not add the `extensions.com.openai.auth` block back.
- **`claude plugin validate --profile directory`:** needs Claude Code 2.1.305 or later. Run `claude update` to get it.
