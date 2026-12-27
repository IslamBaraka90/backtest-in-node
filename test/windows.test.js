import test from 'node:test'
import assert from 'node:assert/strict'
import { trainingStart, rank } from '../src/windows.js'
import { practice } from '../src/prices.js'

test('expanding keeps the first eligible day, rolling drops old scores', () => {
  assert.equal(trainingStart(60, 'rolling'), 20)
  assert.equal(trainingStart(100, 'rolling'), 60)
  assert.equal(trainingStart(100, 'expanding'), 20)
  const past = practice().bars.slice(0, 100)
  for (const rule of rank(past, 'rolling')) assert.equal(rule.pattern.length, 40)
  for (const rule of rank(past, 'expanding')) assert.equal(rule.pattern.length, 80)
})

test('ties go to the shortest rule and a common pattern counts once', () => {
  const flat = practice().bars.slice(0, 60).map(row => ({ ...row, open: 100, close: 100 }))
  const ranked = rank(flat)
  assert.equal(ranked[0].window, 3)
  assert.equal(new Set(ranked.map(rule => rule.pattern)).size, 1)
})
