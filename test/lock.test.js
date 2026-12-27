import test from 'node:test'
import assert from 'node:assert/strict'
import { practice } from '../src/prices.js'
import { lock, reveal } from '../src/lock.js'

test('a saved decision sees exactly 200 sessions', () => {
  const feed = practice()
  assert.throws(() => lock('DEMO', feed.bars))
  const saved = lock('DEMO', feed.bars.slice(0, 200))
  const result = reveal(feed, saved)
  assert.equal(result.ledger.length, 52)
  assert.equal(result.ledger[0].plan.decided, saved.through)
  assert(result.ledger.every(row => row.plan.window === saved.window))
  feed.bars[249].close += 20
  assert.deepEqual(lock('DEMO', feed.bars.slice(0, 200)), saved)
  assert.deepEqual(reveal(feed, saved).ledger.slice(0, 49), result.ledger.slice(0, 49))
})

test('the plan detects a revision and a switched winner', () => {
  const feed = practice()
  const saved = lock('DEMO', feed.bars.slice(0, 200))
  assert.throws(() => reveal(feed, { ...saved, window: 42 }))
  feed.bars[0].close += 0.01
  assert.throws(() => reveal(feed, saved))
})
