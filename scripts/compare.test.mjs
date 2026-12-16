import assert from 'node:assert/strict'
import { spawnSync } from 'node:child_process'
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { test } from 'node:test'
import { fileURLToPath } from 'node:url'

const tool = fileURLToPath(new URL('../skills/codify/scripts/compare.mjs', import.meta.url))
const counts = { id: 'private-brief', input: 80, output: 20, cached: 50, cost: 2, accepted: true }
const task = { ...counts, model: 'model-a', commit: 'abc123', acceptanceSuiteHash: 'def456', currency: 'USD' }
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

test('checks every paired task before reporting savings', () => {
  for (const field of ['acceptanceSuiteHash', 'model', 'commit', 'currency']) {
    const changed = { ...failed, [field]: 'different', cost: 0.1 }
    const other = field === 'currency' ? { ...task, currency: 'different' } : task
    const { status, report } = compare([task, failed], [changed, other])
    assert.equal(status, 1)
    assert.equal(report.comparable, false)
    assert.deepEqual(report.unmatchedConditions, [field])
    assert.equal(report.costPerAcceptedChangePct, null)
    assert.equal(report.tokensPerAcceptedChangePct, null)
  }
})

test('legacy runs still show totals but cannot prove savings', () => {
  const { status, report } = compare([counts], [{ ...counts, cost: 1 }])
  assert.equal(status, 1)
  assert.equal(report.baseline.tokens, 100)
  assert.equal(report.candidate.cost, 1)
  assert.equal(report.costPerAcceptedChangePct, null)
  assert.ok(report.unmatchedConditions.includes('acceptanceSuiteHash'))
})

test('blank or missing conditions fail closed and do not expose metadata', () => {
  for (const model of [undefined, '  ', 1, 'private-brief']) {
    const { status, report } = compare([task], [{ ...task, model }])
    assert.equal(status, 1)
    assert.deepEqual(report.unmatchedConditions, ['model'])
  }
})

test('handles zero spend and zero accepted tasks', () => {
  assert.equal(compare([{ ...task, cost: 0 }], [task]).report.costPerAcceptedChangePct, null)
  assert.equal(compare([failed], [failed]).status, 1)
})

test('rejects mismatched IDs, duplicate tasks and malformed counts', () => {
  const mixed = [task, { ...failed, currency: 'EUR' }]
  assert.equal(compare(mixed, mixed).status, 2)
  for (const rows of [[failed], [task, task], [{ ...task, cached: 90 }], [{ ...task, cost: -1 }], []]) {
    assert.equal(compare([task], rows).status, 2)
  }
})
