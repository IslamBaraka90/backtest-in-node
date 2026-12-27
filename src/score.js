import { drawdownAndMaximumDrawdown } from
  'fintech-algorithms/foundations/financial-risk-and-performance-statistics/drawdown-and-maximum-drawdown'
import { replay, initialCash } from './account.js'

export function score(ledger) {
  const returns = ledger.map((row, i) => {
    const previous = ledger[i - 1]?.equity ?? initialCash
    return row.equity / previous - 1
  })
  const { maximumDrawdown, drawdowns } = drawdownAndMaximumDrawdown({
    returns, benchmark: returns.map(() => 0), frequency: 252
  })
  return {
    ending: ledger.at(-1).equity,
    trades: ledger.filter(row => row.trade).length,
    fees: ledger.reduce((total, row) => total + (row.trade?.charged ?? 0), 0),
    maximumDrawdown, drawdowns
  }
}

// Decide to hold before the first test day. Mark both accounts at the last close.
export function hold(bars, decided, costs) {
  const plans = bars.map(() => ({ decided, target: 1 }))
  return replay(bars, plans, costs)
}
