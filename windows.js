import { prices } from './src/prices.js'
import { trainingStart, rank } from './src/windows.js'
import { dollars } from './src/account.js'

const { bars } = await prices(process.argv[2])
for (const mode of ['expanding', 'rolling']) {
  const past = bars.slice(0, 100)
  const ranked = rank(past, mode)
  console.log(mode, 'from', past[trainingStart(past.length, mode)].day, 'to', past.at(-1).day)
  for (const rule of ranked) console.log(rule.window, 'days', dollars(rule.ending))
  console.log('Distinct paths', new Set(ranked.map(rule => rule.pattern)).size)
}
