import test from 'node:test'
import assert from 'node:assert/strict'
import { practice, sessions } from '../src/prices.js'
import { sampleDates } from '../src/search.js'
import { execute, ticket } from '../src/fill.js'
import { walk } from '../src/walk.js'
import { members } from '../src/universe.js'

test('every displayed offer conserves quantity and matches the debit', () => {
  for (let available = 0; available <= 100; available++) {
    const trade = execute({ ...ticket, available })
    assert.equal(trade.filled + trade.cancelled, 100)
    assert.equal(trade.filled, available)
    assert.equal(trade.cashChange, available ? -available * 1000 - 5 : 0)
  }
})

test('both training modes conserve cash and shares through every refit', () => {
  for (const seed of [33386, 99, 8180]) {
    for (const mode of ['expanding', 'rolling']) {
      const past = practice(seed).bars.slice(0, 200)
      const { ledger } = walk(past, mode)
      let cash = 100000, shares = 0
      ledger.forEach((row, j) => {
        const bar = past[60 + j]
        const change = row.plan.target - shares
        const reference = Math.round(bar.open * 100)
        if (change) cash -= change * reference + 8
        shares += change
        assert.equal(row.cash, cash)
        assert.equal(row.shares, shares)
        assert.equal(row.equity, cash + shares * Math.round(bar.close * 100))
      })
    }
  }
})

test('trading-day membership covers 33 distinct tickers', () => {
  const all = sessions().flatMap(day => members(day).map(stock => stock.code))
  assert.equal(all.length, 7560)
  assert.equal(new Set(all).size, 33)
})

test('invalid bootstrap lengths terminate immediately', () => {
  assert.throws(() => sampleDates(140, 0, Math.random))
})
