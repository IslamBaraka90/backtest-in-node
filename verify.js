import { report } from './src/report.js'
import { ticket, execute } from './src/fill.js'
import { dollars } from './src/account.js'

const test = await report()
const example = execute(ticket)
console.log('DEMO development sessions', test.bars.length)
console.log('Walk-forward balance', dollars(test.stats.ending))
console.log('Order requested', example.requested, 'filled', example.filled)
console.log('Holdout hidden. Start the viewer with npm start.')
