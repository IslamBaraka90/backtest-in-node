import { mkdir, writeFile, rename } from 'node:fs/promises'
import { history } from './src/yahoo.js'

const symbol = (process.argv[2] ?? 'MSFT').toUpperCase()
try {
  const data = await history(symbol)
  const file = 'cache/' + symbol + '.json'
  await mkdir('cache', { recursive: true })
  await writeFile(file + '.tmp', JSON.stringify(data, null, 2))
  await rename(file + '.tmp', file)
  console.log(symbol, data.bars.length, 'daily candles, USD')
  console.log(data.bars[0])
  console.log('Last session', data.bars.at(-1).day)
  console.log('Dividend events', data.dividends, 'Splits', data.splits)
  console.log('Local file', file)
} catch (error) {
  console.error(symbol, 'unavailable.', error.message)
  console.error('No replacement prices were written. Check any old cache date before reuse.')
  process.exitCode = 1
}
