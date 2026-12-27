import test from 'node:test'
import assert from 'node:assert/strict'
import { signals, orderAt } from '../src/signal.js'
import { practice } from '../src/prices.js'

test('two closes warm up a three-day average', () => {
  const rows = [10, 9, 11, 10].map((close, day) => ({ close, day }))
  const decisions = signals(rows, 3)
  assert.deepEqual(decisions.map(row => row.target), [null, null, 1, 0])
  assert.equal(decisions[2].average, 10)
  assert.equal(orderAt(decisions, 3).decided, 2)
  assert.equal(orderAt(decisions, 0), null)
})

test('changing the future cannot change this morning’s order', () => {
  const { bars } = practice()
  const before = signals(bars, 5)
  for (const bar of bars.slice(10)) bar.close *= 10
  const after = signals(bars, 5)
  assert.deepEqual(orderAt(after, 10), orderAt(before, 10))
  assert.deepEqual(after.slice(0, 10), before.slice(0, 10))
})

test('a close equal to its moving average stays in cash', () => {
  // These September closes are $97.55, $97.43 and $97.49 in practice(14).
  const decisions = signals(practice(14).bars, 3)
  const tie = decisions.find(row => row.decided === '2024-09-19')
  assert.equal(tie.close, 97.49)
  assert.equal(tie.average, tie.close)
  assert.equal(tie.target, 0)
})
