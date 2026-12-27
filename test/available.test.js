import test from 'node:test'
import assert from 'node:assert/strict'
import { filing, close, nextOpen, canUse, gdpAt } from '../src/available.js'

test('the same date can contain two different answers', () => {
  assert.equal(canUse(filing, close), false)
  assert.equal(canUse(filing, nextOpen), true)
  assert.equal(canUse(filing, '2024-07-30T20:03:21Z'), false)
  assert.equal(canUse(filing, '2024-07-30T20:03:22Z'), true)
  assert.throws(() => canUse(filing, '2024-07-30'))
})

test('the update only appears when it is published', () => {
  assert.equal(gdpAt('2024-04-01T14:00:00Z').value, null)
  assert.equal(gdpAt('2024-05-30T12:29:59Z').value, 1.6)
  assert.equal(gdpAt('2024-05-30T12:30:00Z').value, 1.3)
  assert.equal(gdpAt('2024-06-30T12:30:00Z').value, 1.4)
})
