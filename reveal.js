import { readFile } from 'node:fs/promises'
import { prices } from './src/prices.js'
import { reveal } from './src/lock.js'
import { dollars } from './src/account.js'

const feed = await prices(process.argv[2])
const file = 'reports/' + feed.symbol + '-plan.json'
const saved = JSON.parse(await readFile(file, 'utf8'))
const { ledger, stats, hold } = reveal(feed, saved)
console.log(feed.symbol, 'new account,', ledger[0].day, 'to', ledger.at(-1).day)
console.log('Locked SMA', saved.window, 'ending', dollars(stats.ending))
console.log('Trades', stats.trades, 'fees', dollars(stats.fees))
console.log('Buy and hold', dollars(hold.ending))
console.log('Cash 1000.00')
console.log('If you tune now, this test becomes practice.')
