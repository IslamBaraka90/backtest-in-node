import { test } from 'node:test'
import assert from 'node:assert/strict'
import { members, compare, missingOn } from '../src/universe.js'

test('a replacement is effective at the new open', () => {
  const codes = day => members(day).map(stock => stock.code)
  assert.ok(codes('2024-02-23').includes('WBA'))
  assert.ok(!codes('2024-02-26').includes('WBA'))
  assert.ok(codes('2024-02-26').includes('AMZN'))
  assert.deepEqual(compare('2024-11-07').omitted, ['DOW', 'INTC'])
  assert.deepEqual(compare('2024-11-08').omitted, [])
  assert.deepEqual(compare('2024-01-02').premature, ['AMZN', 'NVDA', 'SHW'])
})

test('every date in the file has exactly 30 unique names', () => {
  for (let i = 0; i < 366; i++) {
    const day = new Date(Date.UTC(2024, 0, 1 + i)).toISOString().slice(0, 10)
    const stocks = members(day)
    assert.equal(stocks.length, 30)
    assert.equal(new Set(stocks.map(stock => stock.code)).size, 30)
  }
  assert.throws(() => members('2025-01-01'))
  assert.throws(() => members('2024-02-30'))
})

test('missing data does not erase an old constituent', () => {
  const day = '2024-01-02'
  const gaps = missingOn(day, { MSFT: { bars: [{ day }] } })
  assert.equal(gaps.length, 29)
  assert.ok(gaps.includes('WBA'))
})
