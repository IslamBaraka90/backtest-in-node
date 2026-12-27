import { coinReplay, futures } from './src/coins.js'

const { leaked, walk } = coinReplay()
console.log('Part 2, path 33386. Both accounts start at 10000.')
console.log('Chosen in hindsight', leaked.cashValue.toFixed(2), 'window', leaked.window)
console.log('Chosen in time', walk.toFixed(2))
console.log('Gap', (leaked.cashValue - walk).toFixed(2))
let count = 0
for (let i = 0; i < 65536; i++) {
  const result = coinReplay(i)
  if (result.leaked.cashValue > 10000 + 1e-8 && result.walk < 10000 - 1e-8) count++
}
console.log('Opposite signs, hindsight positive', count, 'of 65536')
console.log('512 fresh endings', futures())
