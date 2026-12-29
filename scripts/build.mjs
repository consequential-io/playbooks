// Builds the released skills from src/ and catalog.yaml into two plugin folders:
// plugins/consequential/ (Claude, submitted to the Anthropic directory) and plugins/consequential-codex/ (Codex/OpenAI).
// The Claude folder has no connector file: users add the Consequential connector from Claude's connector directory,
// because the directory does not accept an update automatically while the plugin has a web address.
// Only skills listed in catalog.yaml are built; the rest stay as sources.
import { execFileSync } from 'node:child_process'
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parse } from 'yaml'

export const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..')
export const PLUGIN = 'plugins/consequential'
// Codex/OpenAI copy. Its manifest keeps the website, privacy and terms links, which the Claude folder must not have.
export const CODEX = 'plugins/consequential-codex'
const INCLUDE = /^<!-- include: (shared\/[a-z-]+\.md) -->$/gm

export const readCatalog = () => parse(readFileSync(join(ROOT, 'catalog.yaml'), 'utf8'))

const read = (path) => readFileSync(join(ROOT, path), 'utf8')

/**
 * Expands include markers, fills {{skill}} and escapes `$` so no assistant reads it as an argument.
 * A line ending in `<!-- plugin -->` (Claude), `<!-- codex -->` or `<!-- zip -->` goes only into that target. The plugin
 * copies have no web addresses in skill text: the Anthropic directory can stop an update over them.
 */
export function renderSkill(source, name, target = 'plugin') {
  const expanded = source.replace(INCLUDE, (_, path) => read(join('src', path)).trimEnd())
  return expanded
    .replace(/^.* <!-- (plugin|codex|zip) -->\n/gm, (line, only) => (only === target ? line.replace(` <!-- ${only} -->`, '') : ''))
    .replaceAll('{{skill}}', name)
    .replace(/(?<!\\)\$/g, '\\$')
}

function getStarted(catalog) {
  const list = catalog.skills.map((skill) => `- **${skill.title}:** ${skill.line}`).join('\n')
  return [
    '---',
    'name: get-started',
    'description: Use when the user wants to set up, sign up for, or connect Consequential, or asks what the Consequential skills can do.',
    '---',
    '',
    '# Get started with Consequential',
    '',
    read('src/shared/onboarding.md')
      .trimEnd()
      .replace('continue with this skill', 'go to "When the connector works"')
      .replace('Offer export mode (mode 3 under "Data") if this skill can run on exports. Otherwise say what the skill needs and stop.', 'Say that most skills can also run on exports the user supplies.'),
    '',
    '## When the connector works',
    'Name the workspace, then offer these skills:',
    list,
    '',
  ].join('\n')
}

/** Writes the built skills, README and LICENSE for every catalog entry into `out`. */
export function buildSkills(out, catalog = readCatalog(), target = 'plugin') {
  rmSync(join(out, 'skills'), { recursive: true, force: true })
  const write = (name, text) => {
    mkdirSync(join(out, 'skills', name), { recursive: true })
    writeFileSync(join(out, 'skills', name, 'SKILL.md'), renderSkill(text, name, target))
  }
  for (const { name } of catalog.skills) write(name, read(`src/skills/${name}.md`))
  write('get-started', getStarted(catalog))
  // The plugin README is its own short file, not the repo README: the Anthropic directory does not accept an
  // update automatically while the plugin has web addresses, and the repo README has links for GitHub readers.
  cpSync(join(ROOT, 'src/plugin/README.md'), join(out, 'README.md'))
  cpSync(join(ROOT, 'LICENSE'), join(out, 'LICENSE'))
}

/** Writes the catalog's shared fields into a JSON file (a manifest, or a marketplace entry). */
function syncJson(path, fields, entry) {
  const file = join(ROOT, path)
  const json = JSON.parse(readFileSync(file, 'utf8'))
  Object.assign(entry ? json.plugins[0] : json, fields)
  writeFileSync(file, `${JSON.stringify(json, undefined, 2)}\n`)
}

/** Rewrites the skills table in the root README from the catalog, so the two cannot drift. */
function syncReadme(catalog) {
  const rows = [...catalog.skills, { name: 'get-started', line: 'Sets up the connector and your Consequential account.' }]
    .map((skill) => `| \`${skill.name}\` | ${skill.line} |`)
  const table = ['| Skill | What it does |', '|---|---|', ...rows].join('\n')
  const path = join(ROOT, 'README.md')
  const readme = readFileSync(path, 'utf8')
  const next = readme.replace(/<!-- skills:start -->\n[\s\S]*?<!-- skills:end -->/, `<!-- skills:start -->\n${table}\n<!-- skills:end -->`)
  if (next === readme && !readme.includes('<!-- skills:start -->')) throw new Error('README.md has no skills:start/skills:end markers')
  writeFileSync(path, next)
}

function main() {
  const catalog = readCatalog()
  syncReadme(catalog)
  const plugin = join(ROOT, PLUGIN)
  buildSkills(plugin, catalog)
  const manifest = { version: catalog.version, description: catalog.description, keywords: catalog.keywords, license: catalog.license }
  syncJson(`${PLUGIN}/.claude-plugin/plugin.json`, manifest)
  const codex = join(ROOT, CODEX)
  buildSkills(codex, catalog, 'codex')
  // Only the Codex copy bundles the connector.
  cpSync(join(ROOT, 'src/plugin/mcp.json'), join(codex, 'mcp.json'))
  syncJson(`${CODEX}/.codex-plugin/plugin.json`, manifest)
  syncJson('.claude-plugin/marketplace.json', { version: catalog.version, keywords: catalog.keywords }, true)

  const dist = join(ROOT, 'dist')
  rmSync(dist, { recursive: true, force: true })
  mkdirSync(join(dist, 'zips'), { recursive: true })
  // claude.ai uploads have no plugin, so their copy carries the connector address and sign-up link.
  buildSkills(join(dist, 'zip-src'), catalog, 'zip')
  for (const name of [...catalog.skills.map((skill) => skill.name), 'get-started']) {
    // ZIP root is the skill folder itself (claude.ai upload format).
    execFileSync('zip', ['-qr', join(dist, 'zips', `${name}.zip`), name], { cwd: join(dist, 'zip-src', 'skills') })
  }
  rmSync(join(dist, 'zip-src'), { recursive: true, force: true })
  writeFileSync(
    join(dist, 'catalog.json'),
    `${JSON.stringify({ version: catalog.version, skills: catalog.skills }, undefined, 2)}\n`
  )
  console.log(`built ${catalog.skills.length} skills + get-started, version ${catalog.version}`)
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
