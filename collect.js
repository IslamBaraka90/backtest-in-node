import { spawnSync } from 'node:child_process'
import { setTimeout as wait } from 'node:timers/promises'
import stocks from './data/dow-2024.json' with { type: 'json' }
import { members } from './src/universe.js'

const date = process.argv[2]
const list = date === 'year' ? stocks : members(date ?? '2024-01-02')
const failed = []
for (const company of list) {
  console.log('Requesting', company.code, company.name)
  const result = spawnSync(process.execPath, ['fetch.js', company.code], { stdio: 'inherit' })
  if (result.status !== 0) failed.push(company.code)
  await wait(5000)
}
console.log('Requests that failed', failed)
if (failed.length) process.exitCode = 1
