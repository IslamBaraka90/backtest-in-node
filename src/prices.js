import { readFile } from 'node:fs/promises'
import { candle } from './yahoo.js'

// Only for the 2024 US equities example. Early closes are still sessions.
export const holidays = new Set([
  '01-01', '01-15', '02-19', '03-29', '05-27',
  '06-19', '07-04', '09-02', '11-28', '12-25'
])

export function sessions() {
  const days = []
  for (let i = 0; i < 366; i++) {
    const date = new Date(Date.UTC(2024, 0, 1 + i))
    const day = date.toISOString().slice(0, 10)
    if ([0, 6].includes(date.getUTCDay())) continue
    if (!holidays.has(day.slice(5))) days.push(day)
  }
  return days
}

// Reproducible pretend prices. They never replace missing network results.
export function practice(seed = 33386) {
  function random() {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0
    return seed / 4294967296
  }
  const round = value => Math.round(value * 100) / 100
  let last = 100
  const bars = sessions().map(day => {
    const open = round(last + random() - 0.5)
    const close = round(open + 4 * (random() - 0.5))
    const high = round(Math.max(open, close) + random())
    const low = round(Math.min(open, close) - random())
    const volume = 1000 + Math.floor(9000 * random())
    last = close
    return { day, open, high, low, close, volume }
  })
  return { symbol: 'DEMO', source: 'Synthetic', bars, splits: 0, dividends: 0 }
}

export async function local(symbol) {
  if (!/^[A-Z]{1,5}$/.test(symbol)) throw Error('Invalid stock code')
  const file = await readFile('cache/' + symbol + '.json', 'utf8')
  const feed = JSON.parse(file)
  if (feed.symbol !== symbol || feed.currency !== 'USD' || feed.source !== 'Yahoo Finance') {
    throw Error('Wrong cache for ' + symbol)
  }
  return feed
}

export function checked(feed) {
  if (feed.splits !== 0) throw Error('Review the split history first')
  const days = sessions()
  const bars = feed.bars.map((bar, i) => {
    if (bar.day !== days[i]) throw Error('Check feed before ' + (days[i] ?? bar.day))
    return candle({ ...bar, date: bar.day })
  })
  if (bars.length !== days.length) throw Error('Incomplete year')
  return { ...feed, bars }
}

export async function prices(symbol = 'DEMO') {
  return checked(symbol === 'DEMO' ? practice() : await local(symbol))
}
