import test from 'node:test'
import assert from 'node:assert/strict'
import { sampleDates, contest, reality } from '../src/search.js'
import { practice } from '../src/prices.js'

test('a block can wrap around the last session', () => {
  assert.deepEqual(sampleDates(5, 3, () => 0.8), [4, 0, 1, 4, 0])
})

test('a tied zero never becomes evidence of profit', () => {
  const flat = { name: 'cash', changes: [0, 0, 0, 0, 0] }
  assert.equal(reality([flat, flat], 99).searchP, 1)
  assert.throws(() => reality([flat], 10, 0))
})

test('the search includes all candidates and cannot improve the raw winner p', () => {
  const entries = contest(practice().bars.slice(0, 200))
  assert.equal(entries.length, 6)
  assert(entries.every(e => e.changes.length === 140))
  const report = reality(entries)
  const best = report.trials.find(r => r.name === report.winner)
  assert(report.searchP >= best.p)
  assert.deepEqual(reality(entries), report)
})
