import { prices } from './src/prices.js'
import { cards } from './src/folds.js'
import { combinations } from './src/combinations.js'
import { boundary } from './src/windows.js'

const { bars } = await prices(process.argv[2])
const rows = cards(bars.slice(0, boundary))
const rounds = combinations(rows)
for (const { pairs, path, correct } of rounds) {
  console.log(pairs, 'correct', correct, 'of', path.length)
}
console.log('Guesses', rounds.flatMap(round => round.path).length, 'unique dates', rows.length)
