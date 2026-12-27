import test from 'node:test'
import assert from 'node:assert/strict'
import { cards, split, predict } from '../src/folds.js'
import { practice } from '../src/prices.js'

const rows = cards(practice().bars.slice(0, 200))

test('no training answer or lookback reads a held-out label date', () => {
  for (const group of [0, 1, 2, 3]) {
    const { training, test } = split(rows, [group])
    for (const p of training) {
      for (const t of test) assert(p.end < t.start || p.readFrom > t.end)
    }
  }
})

test('purge the touching endpoint, then respect the gap, then the lookback', () => {
  const fold = split(rows, [1])
  assert.equal(fold.purged.length, 4)
  assert.equal(fold.embargoed.length, 1)
  assert.equal(fold.leaked.length, 2)
  assert.equal(split(rows, [1], 3).leaked.length, 0)
})

test('turning the hidden answers over cannot change the guesses', () => {
  const altered = rows.map(row => row.group === 1 ? { ...row, answer: !row.answer } : row)
  const guesses = rows => predict(rows, [1]).map(result => result.up)
  assert.deepEqual(guesses(rows), guesses(altered))
})
