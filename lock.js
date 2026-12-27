import { mkdir, writeFile } from 'node:fs/promises'
import { prices } from './src/prices.js'
import { boundary } from './src/windows.js'
import { lock } from './src/lock.js'

const { symbol, bars } = await prices(process.argv[2])
const frozen = lock(symbol, bars.slice(0, boundary))
await mkdir('reports', { recursive: true })
const file = 'reports/' + symbol + '-plan.json'
await writeFile(file, JSON.stringify(frozen, null, 2))
console.log(symbol, 'locked through', frozen.through)
console.log('Fixed average', frozen.window, 'sessions')
console.log('Saved', file)
