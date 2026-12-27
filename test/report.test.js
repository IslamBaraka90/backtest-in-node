import test from 'node:test'
import assert from 'node:assert/strict'
import { report } from '../src/report.js'

test('the browser receives only the first 200 candles before the reveal', async () => {
  const data = await report()
  assert.equal(data.bars.length, 200)
  assert.equal(data.plan.through, data.bars.at(-1).day)
  assert.equal(data.forward.ledger.length, 140)
  assert(!JSON.stringify(data).includes('2024-10-17'))
  await assert.rejects(report('DEMO', 'wrong plan'))
  const final = await report('DEMO', data.plan.historyId)
  assert.equal(final.ledger.length, 52)
  assert.equal(final.ledger[0].day, '2024-10-17')
})
