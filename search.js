import { prices } from './src/prices.js'
import { contest, reality } from './src/search.js'
import { boundary } from './src/windows.js'

const { bars, symbol } = await prices(process.argv[2])
const entries = contest(bars.slice(0, boundary))
const report = reality(entries)
console.log(symbol, 'development period vs cash, after costs')
for (const row of report.trials) console.log(row.name, row.cents, 'cents, p', row.p)
console.log('Winner', report.winner)
console.log('Matched or beaten in', report.wins, 'of', report.draws, 'centered contests')
console.log('Search p', report.searchP)
console.log('BY shortlist', report.corrected.BY.map(index => report.trials[index].name))
