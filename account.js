import { prices } from './src/prices.js'
import { signals, orderAt } from './src/signal.js'
import { replay, dollars } from './src/account.js'

const { bars: year, symbol } = await prices(process.argv[2])
const bars = year.slice(0, 10)
const decisions = signals(bars, 5)
const plans = bars.map((bar, i) => orderAt(decisions, i))
const ledger = replay(bars, plans)
console.log(symbol, 'one-share account')
for (const row of ledger.slice(4, 10)) {
  console.log(row.day, row.trade?.side ?? 'wait', 'cash', dollars(row.cash),
    'shares', row.shares, 'total', dollars(row.equity))
}
