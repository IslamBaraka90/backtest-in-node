import test from 'node:test'
import assert from 'node:assert/strict'
import { hold, score } from '../src/score.js'
import { practice } from '../src/prices.js'

test('a recovery cannot conceal the fall from a peak', () => {
  const rows = [120000, 90000, 130000].map(equity => ({ equity }))
  const stats = score(rows)
  assert(Math.abs(stats.maximumDrawdown - (-0.25)) < 1e-10)
  assert.equal(stats.ending, 130000)
})

test('buy and hold incurs its one entry fee and no made-up exit', () => {
  const bars = practice().bars
  const report = score(hold(bars.slice(60, 200), bars[59].day))
  assert.equal(report.trades, 1)
  assert.equal(report.fees, 5)
})
