import { readFileSync } from 'node:fs'

function requireValid(condition, message) {
  if (!condition) throw new Error(message)
}

function readRun(file) {
  const rows = JSON.parse(readFileSync(file, 'utf8').replace(/^\uFEFF/, ''))
  requireValid(Array.isArray(rows) && rows.length > 0, 'Expected a nonempty array')
  const tasks = new Map()
  for (const row of rows) {
    requireValid(typeof row?.id === 'string' && row.id.trim() && !tasks.has(row.id),
      'Task IDs must be nonempty and unique')
    const tokens = [row.input, row.cached, row.output]
    requireValid(tokens.every(n => Number.isSafeInteger(n) && n >= 0) && row.cached <= row.input,
      'Expected nonnegative token counts with cached input included in input')
    requireValid(Number.isFinite(row.cost) && row.cost >= 0 && typeof row.accepted === 'boolean',
      'Expected a nonnegative cost and boolean acceptance result')
    tasks.set(row.id, row)
  }
  return tasks
}

function unmatchedConditions(before, after) {
  const fields = ['model', 'commit', 'acceptanceSuiteHash', 'currency']
  const rows = [...before.values()]
  return fields.filter(field => rows.some(row => {
    const value = row[field]
    return typeof value !== 'string' || !value.trim() || value !== after.get(row.id)[field]
  }))
}

function summarize(tasks) {
  const rows = [...tasks.values()]
  const currencies = new Set(rows.map(row => row.currency).filter(value => typeof value === 'string' && value.trim()))
  requireValid(currencies.size <= 1, 'Cannot sum costs in different currencies')
  const sum = field => rows.reduce((total, row) => total + row[field], 0)
  const accepted = rows.filter(row => row.accepted).length
  const tokens = sum('input') + sum('output')
  const cost = sum('cost')
  requireValid(Number.isSafeInteger(tokens) && Number.isFinite(cost), 'Totals out of range')
  return {
    tasks: rows.length, accepted, tokens, cachedInput: sum('cached'), cost,
    tokensPerAccepted: accepted ? tokens / accepted : null,
    costPerAccepted: accepted ? cost / accepted : null
  }
}

try {
  requireValid(process.argv.length === 4, 'Usage: node compare.mjs baseline.json candidate.json')
  const before = readRun(process.argv[2])
  const after = readRun(process.argv[3])
  requireValid(before.size === after.size && [...before.keys()].every(id => after.has(id)),
    'Both runs must include the same tasks')
  const lostPasses = [...before.values()].filter(row => row.accepted && !after.get(row.id).accepted).length
  const baseline = summarize(before)
  const candidate = summarize(after)
  const unmatched = unmatchedConditions(before, after)
  const comparable = !unmatched.length && baseline.accepted > 0 && candidate.accepted > 0 && lostPasses === 0
  const change = field => comparable && baseline[field] > 0
    ? 100 * (candidate[field] / baseline[field] - 1)
    : null
  const report = {
    baseline, candidate, lostPasses, comparable, unmatchedConditions: unmatched,
    costPerAcceptedChangePct: change('costPerAccepted'),
    tokensPerAcceptedChangePct: change('tokensPerAccepted')
  }
  console.log(JSON.stringify(report, null, 2))
  if (!comparable) process.exitCode = 1
} catch (error) {
  console.error(error instanceof SyntaxError || error.code ? 'Unable to read valid JSON files' : error.message)
  process.exitCode = 2
}
