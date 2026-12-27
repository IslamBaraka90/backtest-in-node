import test from 'node:test'
import assert from 'node:assert/strict'
import { practice } from '../src/prices.js'
import { cards, split } from '../src/folds.js'
import { combinations } from '../src/combinations.js'

test('six unique pairs, three paths, one history', () => {
  const rows = cards(practice().bars.slice(0, 200))
  const rounds = combinations(rows)
  const pairs = rounds.flatMap(round => round.pairs)
  assert.equal(rounds.length, 3)
  assert.equal(new Set(pairs.map(pair => pair.join())).size, 6)
  for (const pair of pairs) {
    const fold = split(rows, pair)
    for (const p of fold.training) {
      assert(fold.test.every(t => p.end < t.start || p.readFrom > t.end))
    }
  }
  const all = rounds.flatMap(round => round.path)
  assert.equal(all.length, 585)
  assert.equal(new Set(all.map(row => row.day)).size, 195)
})
