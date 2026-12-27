import { prices } from './src/prices.js'
import { cards, split, predict } from './src/folds.js'
import { boundary } from './src/windows.js'

const { bars } = await prices(process.argv[2])
const rows = cards(bars.slice(0, boundary))
for (const group of [0, 1, 2, 3]) {
  const sample = split(rows, [group])
  const guesses = predict(rows, [group])
  console.log('Fold', group, 'train', sample.training.length, 'test', sample.test.length,
    'purge', sample.purged.length, 'gap', sample.embargoed.length, 'leak', sample.leaked.length,
    'correct', guesses.filter(g => g.correct).length)
}
console.log('This is a label check. Later rows may train an earlier test.')
