import YahooFinance from 'yahoo-finance2'

const yahoo = new YahooFinance({ suppressNotices: ['yahooSurvey'] })
const period1 = '2024-01-01'
const period2 = '2025-01-01' // First day OUTSIDE this exercise

// A daily candle describes one completed session. A missing price is never zero.
export function candle(quote) {
  const { open, high, low, close, volume } = quote
  const day = new Date(quote.date).toISOString().slice(0, 10)
  if (!quote.date || day < period1 || day >= period2) throw Error('Unexpected date ' + day)
  if (![open, high, low, close].every(p => Number.isFinite(p) && p > 0) ||
      high < Math.max(open, close) || low > Math.min(open, close) ||
      !Number.isSafeInteger(volume) || volume < 0) {
    throw Error('Bad candle on ' + day)
  }
  return { day, open, high, low, close, volume }
}

// Tests pass a fake client. Only the command line needs a network connection.
export async function history(symbol, client = yahoo) {
  if (!/^[A-Z]{1,5}$/.test(symbol)) throw Error('Use a US stock code, for example MSFT')
  const reply = await client.chart(symbol, { period1, period2, interval: '1d' })
  const { meta, quotes, events } = reply
  if (meta.symbol !== symbol || meta.currency !== 'USD' ||
      meta.exchangeTimezoneName !== 'America/New_York' || meta.instrumentType !== 'EQUITY') {
    throw Error('Unexpected instrument or exchange for ' + symbol)
  }
  if (!quotes?.length) throw Error('No candles for ' + symbol)
  const bars = quotes.map(candle)
  bars.forEach((row, i) => {
    if (i && row.day <= bars[i - 1].day) throw Error('Bad order or duplicate on ' + row.day)
  })
  const splits = Object.values(events?.splits ?? {}).length
  const dividends = Object.values(events?.dividends ?? {}).length
  return { source: 'Yahoo Finance', symbol, fetchedAt: new Date().toISOString(),
    currency: meta.currency, splits, dividends, bars }
}
