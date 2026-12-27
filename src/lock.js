import { createHash } from 'node:crypto'
import { replay } from './account.js'
import { exampleCosts } from './fill.js'
import { score, hold } from './score.js'
import { orders } from './walk.js'
import { rules, firstTest, boundary } from './windows.js'

// Our final question was declared in advance. Which FIXED window to take forward?
export function lock(symbol, past) {
  if (past.length !== boundary) throw Error('Expected exactly 200 development sessions')
  const ranked = rules.map(window => {
    const plans = orders(past, firstTest, boundary, window)
    const ledger = replay(past.slice(firstTest), plans)
    return { window, ending: ledger.at(-1).equity }
  })
  ranked.sort((a, b) => b.ending - a.ending || a.window - b.window)
  return {
    symbol, through: past.at(-1).day, window: ranked[0].window,
    costs: { ...exampleCosts }, ranked,
    historyId: createHash('sha256').update(JSON.stringify(past)).digest('hex')
  }
}

export function reveal(feed, saved) {
  const { symbol, bars } = feed
  const current = lock(symbol, bars.slice(0, boundary))
  if (JSON.stringify(saved) !== JSON.stringify(current)) {
    throw Error('Different history, costs or selection. Check the saved plan.')
  }
  const test = bars.slice(boundary)
  if (test.length !== 52) throw Error('Expected 52 holdout sessions')
  const plans = orders(bars, boundary, bars.length, saved.window)
  const ledger = replay(test, plans, saved.costs)
  const baseline = hold(test, saved.through, saved.costs)
  return { ledger, baseline, stats: score(ledger), hold: score(baseline) }
}
