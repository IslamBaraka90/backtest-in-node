import { prices } from './src/prices.js'
import { walk } from './src/walk.js'
import { boundary } from './src/windows.js'
import { dollars } from './src/account.js'

const feed = await prices(process.argv[2])
const research = feed.bars.slice(0, boundary)
const { fits, ledger } = walk(research)
console.log(feed.symbol, 'Practice through -> first test open -> chosen days')
for (const fit of fits) console.log(fit.through, '->', fit.first, '->', fit.winner)
console.log('One account,', ledger.length, 'test mornings, ending', dollars(ledger.at(-1).equity))
