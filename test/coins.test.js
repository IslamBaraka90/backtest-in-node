import test from 'node:test'
import assert from 'node:assert/strict'
import { coinReplay, futures } from '../src/coins.js'

test('match the original article replay and continuation counts', () => {
  const { p, leaked, walk } = coinReplay(33386)
  assert.equal(p.length, 17)
  assert.deepEqual(p.slice(6, 8), [96, 97])
  assert.equal(leaked.window, 4)
  assert.equal((leaked.cashValue - walk).toFixed(2), '229.57')
  assert.deepEqual(futures(), { loss: 305, flat: 52, gain: 155 })
})
