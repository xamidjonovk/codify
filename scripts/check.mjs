import assert from 'node:assert/strict'
import { existsSync, readFileSync, readdirSync } from 'node:fs'
import { dirname, join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
const skill = 'skills/codify/SKILL.md'
const read = path => readFileSync(join(root, path), 'utf8')
const entry = read(skill)
const metadata = entry.split(/^---\s*$/m)[1]
assert.match(metadata, /^name: codify$/m)
assert.match(metadata, /^description: .+/m)
assert.match(read('skills/codify/agents/openai.yaml'), /\$codify\b/)

const icon = 'skills/codify/assets/codify-mark.png'
assert.deepEqual(readFileSync(join(root, icon)), readFileSync(join(root, 'docs/codify-mark.png')))
const metadataYaml = read('skills/codify/agents/openai.yaml')
for (const size of ['small', 'large']) {
  assert.ok(metadataYaml.includes('icon_' + size + ': "./assets/codify-mark.png"'))
}
assert.ok(read('docs/index.html').includes('codify-mark.png'))

const guides = readdirSync(join(root, 'skills/codify/references'))
  .filter(name => name.endsWith('.md'))
assert.ok(guides.length > 0)
for (const guide of guides) {
  assert.ok(entry.includes('](references/' + guide + ')'), 'Unlinked guide: ' + guide)
}

const pages = ['README.md', 'CONTRIBUTING.md', skill,
  ...guides.map(name => 'skills/codify/references/' + name)]
for (const page of pages) {
  const content = read(page)
  assert.ok(content.trim(), 'Empty file: ' + page)
  for (const [, target] of content.matchAll(/\]\(([^)]+)\)/g)) {
    if (target.startsWith('https://') || target.startsWith('#')) continue
    const path = resolve(root, dirname(page), target.split('#')[0])
    assert.ok(path.startsWith(root) && existsSync(path), page + ' → ' + target)
  }
}
console.log('Verified skill metadata, local links and ' + guides.length + ' guides.')
