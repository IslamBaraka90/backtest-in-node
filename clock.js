import { filing, close, nextOpen, canUse, gdpAt } from './src/available.js'

console.log('Can our bot read the filing at the close?', canUse(filing, close))
console.log('Before the next open?', canUse(filing, nextOpen))
console.log('May 1', gdpAt('2024-05-01T12:00:00-04:00'))
console.log('July 1', gdpAt('2024-07-01T12:00:00-04:00'))
