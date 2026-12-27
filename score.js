import { prices } from './src/prices.js'
import { signals, orderAt } from './src/signal.js'
import { replay, dollars } from './src/account.js'
import { score, hold } from './src/score.js'

const feed = await prices(process.argv[2])
const bars = feed.bars.slice(0, 200)
const decisions = signals(bars, 5)
const sample = bars.slice(60)
const plans = sample.map((bar, i) => orderAt(decisions, i + 60))
console.log(feed.symbol, 'development period, price only')
for (const ledger of [replay(sample, plans), hold(sample, bars[59].day)]) {
  const result = score(ledger)
  console.log('Ending', dollars(result.ending), 'trades', result.trades,
    'fees', dollars(result.fees), 'worst drawdown', (100 * result.maximumDrawdown).toFixed(2) + '%')
}
console.log('Holding cash would finish at 1000.00')
