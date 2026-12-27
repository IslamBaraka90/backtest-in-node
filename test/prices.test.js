import test from 'node:test'
import assert from 'node:assert/strict'
import { practice, checked, prices, sessions } from '../src/prices.js'

test('the teaching calendar has the right trading days', () => {
  const days = sessions()
  assert.equal(days.length, 252)
  assert.equal(days.at(-1), '2024-12-31')
  assert(!days.includes('2024-03-29'))
  assert(days.includes('2024-11-29'))
})

test('replay needs no network and is clearly labelled', async () => {
  assert.deepEqual(await prices(), practice())
  assert.equal(practice().source, 'Synthetic')
  await assert.rejects(prices('UNKNOWN'))
})

test('a skipped session or split stops the one-share example', () => {
  const feed = practice()
  assert.throws(() => checked({ ...feed, splits: 1 }), /split/)
  feed.bars.splice(4, 1)
  assert.throws(() => checked(feed), /Check feed/)
})
