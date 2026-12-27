import test from 'node:test'
import assert from 'node:assert/strict'
import { ticket, execute } from '../src/fill.js'

test('100 requested, 40 at the offer, 60 cancelled', () => {
  const fill = execute(ticket)
  assert.equal(fill.filled, 40)
  assert.equal(fill.cancelled, 60)
  assert.equal(fill.cashChange, -40005)
})

test('no fill means no fee and no stock', () => {
  const fill = execute({ ...ticket, available: 0 })
  assert.equal(fill.charged, 0)
  assert.equal(fill.shareChange, 0)
  assert.equal(fill.cashChange, 0)
})

test('the order can be smaller than supply', () => {
  const fill = execute({ ...ticket, requested: 5 })
  assert.equal(fill.filled, 5)
  assert.equal(fill.cancelled, 0)
})

test('buy then sell at one reference loses sixteen cents under the toy model', () => {
  const one = { requested: 1, available: 1, reference: 1000 }
  const buy = execute({ ...one, side: 'buy' })
  const sell = execute({ ...one, side: 'sell' })
  assert.equal(buy.cashChange + sell.cashChange, -16)
  assert.throws(() => execute({ ...ticket, requested: -1 }))
})
