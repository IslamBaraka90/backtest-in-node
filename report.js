import { report } from './src/report.js'

const result = await report(process.argv[2])
console.log(result.source, result.symbol, 'practice and development only')
console.log('Sessions shown', result.bars.length)
console.log('Refits', result.forward.fits.length)
console.log('Rules checked', result.search.trials.length)
console.log('Final 52 sessions are still hidden')
