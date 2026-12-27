import { prices } from './src/prices.js'
import { signals, orderAt } from './src/signal.js'

const feed = await prices(process.argv[2])
const decisions = signals(feed.bars.slice(0, 10), 5)
console.log(feed.source, feed.symbol)
for (let i = 4; i < 10; i++) {
  const order = orderAt(decisions, i)
  const today = feed.bars[i]
  console.log(order.decided, 'target', order.target ?? 'warming up',
    '->', today.day, 'open', today.open.toFixed(2))
}
