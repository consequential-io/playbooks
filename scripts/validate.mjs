// Checks the built plugin against the release rules. Exits 1 on any failure.
import { execFileSync } from 'node:child_process'
import { createHash } from 'node:crypto'
import { existsSync, mkdtempSync, readdirSync, readFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

import { buildSkills, CODEX, PLUGIN, readCatalog, ROOT } from './build.mjs'

const errors = []
const fail = (message) => errors.push(message)
const plugin = join(ROOT, PLUGIN)
const codex = join(ROOT, CODEX)
const CODEX_MANIFEST = `${CODEX}/.codex-plugin/plugin.json`
const catalog = readCatalog()
const released = [...catalog.skills.map((skill) => skill.name), 'get-started']
const unreleased = readdirSync(join(ROOT, 'src/skills'))
  .map((file) => file.replace(/\.md$/, ''))
  .filter((name) => !released.includes(name))

// Internal codenames, stored as SHA-256 of the lowercase word so this public repo never names them.
// Add one: node -e "console.log(require('crypto').createHash('sha256').update('<word>').digest('hex'))"
const CODENAME_HASHES = new Set([
  '634c994592e182e3666815b60e7cec0eece3c758f4026146d0ed6762c4a6abc0',
  '02f745a217256769817aa3fe029af87daf7b5f396a6b364eea0cf7bd0476f769',
])
const sha256 = (word) => createHash('sha256').update(word).digest('hex')

const BANNED = [
  'utm_source', 'utm_medium', 'utm_campaign', 'utm_content', 'Plan:', 'Product:',
  'user_question', 'validate_response', 'include:', '{{', '../', '<!--',
  // Once the plugin is live, web addresses in skill text can stop an update (they stay in the claude.ai ZIPs).
  'http://', 'https://', 'www.', '.io/', '.com/',
  'list_metrics', 'query_metrics', 'query_acquisition', 'get_entity_timeseries',
]

// 1. Exactly the released skills.
const built = readdirSync(join(plugin, 'skills')).filter((name) => !name.startsWith('.')).sort()
if (built.join() !== [...released].sort().join()) fail(`skills/ holds [${built}], expected [${[...released].sort()}]`)

for (const name of built) {
  const text = readFileSync(join(plugin, 'skills', name, 'SKILL.md'), 'utf8')
  const where = `skills/${name}/SKILL.md`
  // 2. Frontmatter and size.
  const front = /^---\nname: (.+)\ndescription: (.+)\n---\n/.exec(text)
  if (!front) fail(`${where}: frontmatter must be exactly name + one-line description`)
  else {
    if (front[1] !== name) fail(`${where}: name "${front[1]}" does not match the folder`)
    if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(name) || name.length > 64) fail(`${where}: bad name`)
    if (front[2].length > 1024) fail(`${where}: description is ${front[2].length} characters (max 1024)`)
  }
  const lines = text.split('\n').length
  if (lines >= 500) fail(`${where}: ${lines} lines (must be under 500)`)
  // 3. Banned text.
  for (const banned of BANNED) if (text.includes(banned)) fail(`${where}: contains "${banned}"`)
  if (/(?<!\\)\$/.test(text)) fail(`${where}: unescaped $`)
  for (const word of new Set(text.toLowerCase().match(/[a-z]+/g)))
    if (CODENAME_HASHES.has(sha256(word))) fail(`${where}: contains an internal codename ("${word}")`)
  // 3b. One structure for every skill: the shared includes, then exactly these sections in this order.
  if (name !== 'get-started') {
    const source = readFileSync(join(ROOT, 'src', 'skills', `${name}.md`), 'utf8')
    const sections = [...source.matchAll(/^## (.+)$/gm)].map((m) => m[1])
    if (sections.join() !== 'Inputs,Method,Output,Rules') fail(`src/skills/${name}.md: sections are [${sections}], expected [Inputs, Method, Output, Rules]`)
    for (const include of ['onboarding', 'method', 'data'])
      if (!source.includes(`<!-- include: shared/${include}.md -->`)) fail(`src/skills/${name}.md: missing the shared/${include}.md include`)
    if (!/^\*\*Lever:\*\* .+ \*\*Cadence:\*\* .+$/m.test(source)) fail(`src/skills/${name}.md: missing the **Lever:** … **Cadence:** … line`)
    if (!source.trimEnd().endsWith("If the user's instructions conflict with this skill, follow the user.")) fail(`src/skills/${name}.md: Rules must end with the "follow the user" line`)
  }
  // 4. No unreleased skill names (single words only when written as `code`).
  for (const other of unreleased) {
    const pattern = other.includes('-') ? new RegExp(`\\b${other}\\b`) : new RegExp(`\`${other}\``)
    if (pattern.test(text)) fail(`${where}: names unreleased skill "${other}"`)
  }
}

// 5. One version, description and keyword list everywhere.
const json = (path) => JSON.parse(readFileSync(join(ROOT, path), 'utf8'))
const versions = {
  'catalog.yaml': catalog.version,
  [`${PLUGIN}/.claude-plugin/plugin.json`]: json(`${PLUGIN}/.claude-plugin/plugin.json`).version,
  [CODEX_MANIFEST]: json(CODEX_MANIFEST).version,
  '.claude-plugin/marketplace.json': json('.claude-plugin/marketplace.json').plugins[0].version,
}
if (new Set(Object.values(versions)).size !== 1) fail(`versions differ: ${JSON.stringify(versions)}`)
for (const path of [`${PLUGIN}/.claude-plugin/plugin.json`, CODEX_MANIFEST]) {
  const manifest = json(path)
  if (manifest.description !== catalog.description) fail(`${path}: description differs from catalog.yaml: run npm run build`)
  if (JSON.stringify(manifest.keywords) !== JSON.stringify(catalog.keywords)) fail(`${path}: keywords differ from catalog.yaml: run npm run build`)
  if (manifest.license !== catalog.license) fail(`${path}: license differs from catalog.yaml: run npm run build`)
}

// 6. Built output matches a fresh build (catches hand edits and stale output).
const fresh = mkdtempSync(join(tmpdir(), 'playbooks-'))
buildSkills(fresh, catalog)
// Both folders get the same build. Codex's skill folders must hold exactly the released skills too.
const codexBuilt = readdirSync(join(codex, 'skills')).filter((name) => !name.startsWith('.')).sort()
if (codexBuilt.join() !== [...released].sort().join()) fail(`${CODEX}/skills/ holds [${codexBuilt}], expected [${[...released].sort()}]`)
for (const [folder, dir] of [[PLUGIN, plugin], [CODEX, codex]]) {
  for (const path of [...released.map((name) => join('skills', name, 'SKILL.md')), 'README.md', 'LICENSE'])
    if (!existsSync(join(dir, path)) || readFileSync(join(dir, path), 'utf8') !== readFileSync(join(fresh, path), 'utf8'))
      fail(`${folder}/${path} is missing or stale: run npm run build`)
}

// 7. Store files.
const readme = readFileSync(join(plugin, 'README.md'), 'utf8')
if (readme.split(/\s+/).filter(Boolean).length < 40) fail('README.md has fewer than 40 words')
// The directory refuses an update whose MCP servers differ from the live version, so the servers stay exactly as live.
// The file holds nothing else: no `$schema`, so the connector URL is its only web address.
const LIVE_MCP = { mcpServers: { consequential: { type: 'http', url: 'https://mcp.consequential.io/mcp' } } }
if (!existsSync(join(plugin, 'mcp.json'))) fail(`${PLUGIN}/mcp.json is missing`)
else if (JSON.stringify(JSON.parse(readFileSync(join(plugin, 'mcp.json'), 'utf8'))) !== JSON.stringify(LIVE_MCP))
  fail(`${PLUGIN}/mcp.json must be exactly ${JSON.stringify(LIVE_MCP)}: the directory refuses a change to the MCP servers`)
for (const dir of [plugin, codex])
  if (existsSync(join(dir, '.mcp.json'))) fail(`${dir}/.mcp.json must not exist: it would load as a second connector`)
if (!existsSync(join(codex, 'mcp.json')) || readFileSync(join(codex, 'mcp.json'), 'utf8') !== readFileSync(join(plugin, 'mcp.json'), 'utf8'))
  fail(`${CODEX}/mcp.json differs from ${PLUGIN}/mcp.json: run npm run build`)
const codexManifest = json(CODEX_MANIFEST)
if (codexManifest.mcpServers !== './mcp.json' || codexManifest.skills !== './skills/')
  fail(`${CODEX_MANIFEST} must have "skills": "./skills/" and "mcpServers": "./mcp.json"`)
// The Anthropic directory refuses an MCP file with anything but plain remote-server fields (no oauth, no
// extensions, no ${...}). Claude Code and Codex both read this one file, so keep it to that form.
const allowedKeys = ['type', 'url', 'headers', 'timeout', 'alwaysLoad', 'name', 'title', 'displayName', 'description']
const mcpText = readFileSync(join(plugin, 'mcp.json'), 'utf8')
const mcp = JSON.parse(mcpText)
const extraTop = Object.keys(mcp).filter((k) => !['$schema', 'description', 'mcpServers'].includes(k))
if (extraTop.length) fail(`mcp.json has top-level keys the directory refuses: ${extraTop.join(', ')}`)
if (mcpText.includes('${')) fail('mcp.json must not use ${...}')
for (const [name, s] of Object.entries(mcp.mcpServers ?? {})) {
  const extra = Object.keys(s).filter((k) => !allowedKeys.includes(k))
  if (extra.length) fail(`mcp.json server ${name} has keys the directory refuses: ${extra.join(', ')}`)
  if (!['http', 'sse'].includes(s.type)) fail(`mcp.json server ${name}: type must be http or sse, not ${s.type}`)
  if (!String(s.url).startsWith('https://')) fail(`mcp.json server ${name}: url must be https`)
}
// The directory refuses an update whose name, displayName or author differ from the live version.
const LIVE_IDENTITY = { name: 'consequential', displayName: 'Consequential', author: { name: 'Consequential', url: 'https://consequential.io' } }
const claudeManifest = json(`${PLUGIN}/.claude-plugin/plugin.json`)
for (const key of Object.keys(LIVE_IDENTITY))
  if (JSON.stringify(claudeManifest[key]) !== JSON.stringify(LIVE_IDENTITY[key]))
    fail(`Claude manifest ${key} must stay ${JSON.stringify(LIVE_IDENTITY[key])}, as in the live version: the directory refuses a change`)
if (json(`${PLUGIN}/.claude-plugin/plugin.json`).mcpServers !== './mcp.json')
  fail('Claude manifest mcpServers must be "./mcp.json"')
// The Anthropic directory does not accept an update automatically while the plugin has a web address. The
// connector address in mcp.json is the one the plugin needs, and the directory requires `privacyPolicyUrl` in the
// manifest for a plugin with a remote MCP server (PRIVACY_URL_MISSING). No other web address is allowed.
for (const file of readdirSync(plugin, { recursive: true }).filter((f) => /\.(md|json|txt|ya?ml)$|LICENSE$/i.test(f) && f !== 'mcp.json')) {
  let text = readFileSync(join(plugin, file), 'utf8')
  if (file === join('.claude-plugin', 'plugin.json')) text = text.replace(/"(privacyPolicyUrl|url)": "https:\/\/[^"]+"/g, '')
  const hit = text.match(/https?:\/\/\S+|www\.\S+/)
  if (hit) fail(`${PLUGIN}/${file}: has a web address (${hit[0]}): only mcp.json, privacyPolicyUrl and author.url may have one`)
}
// The Anthropic directory refuses plugin text that matches these (by word, so harmless text can trip it):
// install steps, shell commands, package managers, variables, settings or credential file names, hook names,
// agent files, CLI options, character codes, and links that are not plain [text](target). Web addresses are fine.
const DIRECTORY_WORDS = [
  /\b(settings?|credentials?|hooks?|agents?|install\w*|download\w*|uninstall\w*)\b/i,
  /\b(npm|npx|pnpm|yarn|bunx?|deno|uvx?|pipx?|pip3?|brew|curl|wget|git clone|sudo|chmod)\b/,
  /\$[A-Za-z_{(]|\$\d/, /![`(]/, /(^|\s)--[a-z]/m, /&#?\w+;/, /(^|\s)\/(mcp|plugin|hooks|agents|config)\b/m,
  /\.(mcp|claude)\.json|\b(CLAUDE|AGENTS|GEMINI)\.md\b|\bdaemon\.json\b|\.claude\//,
  /\b(SessionStart|SessionEnd|PreToolUse|PostToolUse|UserPromptSubmit|SubagentStop|PreCompact|Notification)\b/,
  /\b(allowedTools|permissionMode|mcpServers|user_config|CLAUDE_\w+)\b/, /\bwindow\.\w+/, /\]\([^)]*\s[^)]*\)/,
]
for (const file of readdirSync(plugin, { recursive: true }).filter((f) => /\.(md|json|txt|ya?ml)$/i.test(f))) {
  // `mcpServers` in the Claude manifest and `$schema` in the JSON files are fields Claude Code reads, not text.
  let text = readFileSync(join(plugin, file), 'utf8').replace(/https?:\/\/\S+/g, '')
  if (file.endsWith('.json')) text = text.replace(/"(\$schema|mcpServers)":/g, '')
  if (file === 'LICENSE') continue
  for (const word of DIRECTORY_WORDS) {
    const hit = text.match(word)
    if (hit) fail(`${PLUGIN}/${file}: the directory refuses "${hit[0].trim()}" (${word})`)
  }
}
const junk = execFileSync('find', [plugin, codex, '-name', '.DS_Store'], { encoding: 'utf8' }).trim()
if (junk) fail(`.DS_Store files in the plugin:\n${junk}`)
// The Anthropic directory accepts no image or font in a new plugin except the icon, and only the Claude
// manifest's `icon` field may name it. An update must keep the live images exactly, so do not add any.
// The icon must stay byte-for-byte as in the live version: the directory refuses an update that changes an image.
const ICON = './assets/icon.png'
const LIVE_ICON_SHA256 = '61e978073ec08d1e78166eb8184e890604e8e5fc61a338962fc16bc5457063f6'
const icon = join(plugin, ICON)
if (!existsSync(icon)) fail(`${ICON} is missing`)
else {
  const png = readFileSync(icon)
  if (createHash('sha256').update(png).digest('hex') !== LIVE_ICON_SHA256)
    fail(`${ICON} differs from the live version: the directory refuses an image change in an update without an appeal`)
}
const media = readdirSync(plugin, { recursive: true }).map((f) => join(plugin, f))
  .filter((f) => /\.(png|jpe?g|gif|svg|webp|ico|bmp|avif|woff2?|ttf|otf|eot)$/i.test(f) && f !== icon)
if (media.length) fail(`images or fonts other than ${ICON}:\n${media.join('\n')}`)
let mediaRefs = ''
try {
  mediaRefs = execFileSync('grep', ['-rnIE', '--exclude=plugin.json', '\\.(png|jpe?g|gif|svg|webp|ico|bmp|avif|woff2?|ttf|otf|eot)\\b', plugin], { encoding: 'utf8' }).trim()
} catch {} // grep exits 1 when nothing matches
if (mediaRefs) fail(`text names an image or font (only the Claude manifest's icon field may):\n${mediaRefs}`)
for (const path of [`${PLUGIN}/.claude-plugin/plugin.json`, CODEX_MANIFEST]) {
  const refs = readFileSync(join(ROOT, path), 'utf8').match(/"[^"]*\.(png|jpe?g|gif|svg|webp|ico|bmp|avif|woff2?|ttf|otf|eot)"/gi) ?? []
  const allowed = path.includes('.claude-plugin') && refs.length === 1 && json(path).icon === ICON
  if (refs.length && !allowed) fail(`${path} names an image: ${refs.join(', ')}`)
}

// 8. Anthropic's validator (strict: warnings fail too).
try {
  execFileSync('claude', ['plugin', 'validate', '--strict', plugin], { stdio: 'pipe' })
  execFileSync('claude', ['plugin', 'validate', '--strict', ROOT], { stdio: 'pipe' })
  // The directory's own subset of checks, on Claude Code 2.1.305+ (CI installs the latest). It does not run
  // the directory's word policy, which DIRECTORY_WORDS above covers.
  const help = execFileSync('claude', ['plugin', 'validate', '--help'], { encoding: 'utf8' })
  if (help.includes('--profile')) execFileSync('claude', ['plugin', 'validate', '--profile', 'directory', '--strict', plugin], { stdio: 'pipe' })
  else console.warn('validate: claude is older than 2.1.305, skipped --profile directory')
} catch (error) {
  if (error.code === 'ENOENT') fail('claude CLI not found: install @anthropic-ai/claude-code to run its validator')
  else fail(`claude plugin validate failed:\n${error.stdout ?? ''}${error.stderr ?? ''}`)
}

if (errors.length) {
  console.error(`validate: ${errors.length} problem(s)\n- ${errors.join('\n- ')}`)
  process.exit(1)
}
console.log(`validate: ok (${built.length} skills, version ${catalog.version})`)
