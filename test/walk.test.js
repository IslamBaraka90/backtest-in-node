import test from 'node:test'
import assert from 'node:assert/strict'
import { walk } from '../src/walk.js'
import { practice } from '../src/prices.js'

test('each fit ends before deployment and every test date appears once', () => {
  const bars = practice().bars.slice(0, 200)
  const run = walk(bars)
  assert.equal(run.fits.length, 7)
  for (const fit of run.fits) assert(fit.through < fit.first)
  assert.deepEqual(run.ledger.map(row => row.day), bars.slice(60).map(row => row.day))
  for (const row of run.ledger) assert(row.plan.decided < row.day)
})

test('hidden future prices cannot change deployed history', () => {
  const bars = practice().bars.slice(0, 200)
  const prefix = walk(bars.slice(0, 112))
  for (const bar of bars.slice(112)) bar.close += 30
  const full = walk(bars)
  assert.deepEqual(full.ledger.slice(0, 52), prefix.ledger)
  assert.deepEqual(full.fits[2].ranking, prefix.fits[2].ranking)
})
