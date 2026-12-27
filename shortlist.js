import { adjust } from './src/adjust.js'

const names = ['A', 'B', 'C', 'D', 'E']
const example = [0.003, 0.021, 0.026, 0.044, 0.17]
console.log('Teaching example. These numbers are invented.')
for (const [method, kept] of Object.entries(adjust(example))) {
  console.log(method, kept.map(i => names[i]).join(' '))
}
