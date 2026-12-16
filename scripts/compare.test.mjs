import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const tool = fileURLToPath(new URL('../skills/codify/scripts/compare.mjs', import.meta.url))
const task = { id: 'private-brief', input: 80, output: 20, cached: 50, cost: 2, accepted: true }
const failed = { ...task, id: 'other', accepted: false }

function compare(before, after) {
  const dir = mkdtempSync(join(tmpdir(), 'codify-test-'))
  try {
    const inputs = [before, after].map((rows, i) => {
      const path = join(dir, i + '.json')
      writeFileSync(path, JSON.stringify(rows))
      return path
    })
    const result = spawnSync(process.execPath, [tool, ...inputs], { encoding: 'utf8' })
    assert.doesNotMatch(result.stdout + result.stderr, /private-brief/)
    return { status: result.status, report: result.stdout && JSON.parse(result.stdout) }
  } finally {
    rmSync(dir, { recursive: true, force: true })
  }
}

test('accounts for failures and counts cached input once', () => {
  const result = compare([task, failed], [failed, { ...task, cost: 1 }])
  assert.equal(result.status, 0)
  assert.equal(result.report.baseline.tokensPerAccepted, 200)
  assert.equal(result.report.costPerAcceptedChangePct, -25)
  assert.equal(result.report.tokensPerAcceptedChangePct, 0)
})

test('a newly passing case cannot conceal a lost pass', () => {
  const result = compare([task, failed], [{ ...failed, accepted: true }, { ...task, accepted: false }])
  assert.equal(result.status, 1)
  assert.equal(result.report.lostPasses, 1)
  assert.equal(result.report.costPerAcceptedChangePct, null)
})

test('handles zero spend and zero accepted tasks', () => {
  assert.equal(compare([{ ...task, cost: 0 }], [task]).report.costPerAcceptedChangePct, null)
  assert.equal(compare([failed], [failed]).status, 1)
})

test('rejects mismatched IDs, duplicate tasks and malformed counts', () => {
  for (const rows of [[failed], [task, task], [{ ...task, cached: 90 }], [{ ...task, cost: -1 }], []]) {
    assert.equal(compare([task], rows).status, 2)
  }
})
