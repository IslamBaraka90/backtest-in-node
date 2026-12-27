import test from 'node:test'
import assert from 'node:assert/strict'
import { adjust } from '../src/adjust.js'

test('BH can retain a failed earlier rank and restore original identities', () => {
  const selected = adjust([0.044, 0.021, 0.003, 0.17, 0.026])
  assert.deepEqual(selected.BH, [2, 1, 4])
  assert.deepEqual(selected.BY, [2])
  assert.deepEqual(selected.Holm, [2])
  assert.deepEqual(selected.Bonferroni, [2])
})

test('Holm stops at the first miss and can be less strict than Bonferroni', () => {
  const { Holm, Bonferroni } = adjust([0.01, 0.02, 0.2])
  assert.deepEqual(Holm, [0, 1])
  assert.deepEqual(Bonferroni, [0])
  assert.deepEqual(adjust([1, 1]).BH, [])
  assert.throws(() => adjust([1.1]))
})
