import test from 'node:test'
import assert from 'node:assert/strict'
import { replay } from '../src/account.js'

const bars = ['2024-01-03', '2024-01-04', '2024-01-05'].map(day =>
  ({ day, open: 10, close: 10 }))
const plans = [1, 1, 0].map((target, i) => ({
  decided: '2024-01-0' + (i + 2), target, window: 5 + i
}))

test('a change in window need not produce a trade', () => {
  const [buy, hold, sell] = replay(bars, plans)
  assert.equal(buy.shares, 1)
  assert.equal(buy.equity, 99992)
  assert.equal(hold.trade, null)
  assert.equal(hold.cash, buy.cash)
  assert.equal(sell.cash, 99984)
  assert.equal(sell.shares, 0)
})

test('no hindsight or overdrafts', () => {
  assert.throws(() => replay(bars, [plans[1], null, null]), /precede/)
  assert.throws(() => replay([{ ...bars[0], open: 1001 }], [plans[0]]), /enough cash/)
})
