import test from 'node:test'
import assert from 'node:assert/strict'
import { candle, history } from '../src/yahoo.js'

const quote = { date: '2024-01-02', open: 9, high: 11, low: 8, close: 10, volume: 410 }
const meta = { symbol: 'MSFT', currency: 'USD', exchangeTimezoneName: 'America/New_York',
  instrumentType: 'EQUITY' }
const client = quotes => ({ chart: async () => ({ meta, quotes }) })

test('keep all five fields in a daily candle', async () => {
  const reply = await history('MSFT', client([quote]))
  assert.deepEqual(reply.bars[0], { day: quote.date, open: 9, high: 11, low: 8, close: 10, volume: 410 })
})

test('reject a missing close, an impossible high or an empty response', async () => {
  assert.throws(() => candle({ ...quote, close: null }), /Bad candle/)
  assert.throws(() => candle({ ...quote, high: 9 }), /Bad candle/)
  await assert.rejects(history('MSFT', client([])), /No candles/)
})

test('keep a broken feed visible', async () => {
  await assert.rejects(history('MSFT', client([quote, quote])), /duplicate/)
  await assert.rejects(history('INTC', client([quote])), /Unexpected instrument/)
  await assert.rejects(history('../MSFT', client([quote])), /stock code/)
})
