import { members, missingOn } from './src/universe.js'
import { local, sessions } from './src/prices.js'
import stocks from './data/dow-2024.json' with { type: 'json' }

const day = process.argv[2] ?? '2024-01-02'
if (!sessions().includes(day)) throw Error('Choose a 2024 trading day')
const feeds = {}
for (const { code } of stocks) {
  try {
    feeds[code] = await local(code)
  } catch (error) {
    if (error.code !== 'ENOENT') console.log(code, error.message)
  }
}
const gaps = missingOn(day, feeds)
console.log(day, members(day).length, 'required,', gaps.length, 'missing')
if (gaps.length) {
  console.log(gaps.join(' '))
  console.log('INCOMPLETE. Do not claim a full Dow result.')
} else {
  console.log('All members present on this date. Review prices and actions separately.')
}
