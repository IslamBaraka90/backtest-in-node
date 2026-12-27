import { rules, firstTest } from './windows.js'
import { orders, walk } from './walk.js'
import { initialCash, replay } from './account.js'
import { adjust } from './adjust.js'

// Prespecify the complete contest. Cash earns zero. Returns here are daily cents.
export function contest(history) {
  const test = history.slice(firstTest)
  const entries = rules.map(window => ({
    name: 'SMA ' + window,
    ledger: replay(test, orders(history, firstTest, history.length, window))
  }))
  for (const mode of ['rolling', 'expanding']) {
    entries.push({ name: mode, ledger: walk(history, mode).ledger })
  }
  return entries.map(({ name, ledger }) => ({
    name, changes: ledger.map((row, i) =>
      row.equity - (ledger[i - 1]?.equity ?? initialCash))
  }))
}

// Circular blocks keep nearby days together. Every rule gets the same sample of dates.
export function sampleDates(days, length, random) {
  if (!Number.isInteger(days) || days < 1 || !Number.isInteger(length) || length < 1) {
    throw Error('Choose a positive block length and sample size')
  }
  const picks = []
  while (picks.length < days) {
    const start = Math.floor(random() * days)
    for (let j = 0; j < length && picks.length < days; j++) picks.push((start + j) % days)
  }
  return picks
}

export function reality(entries, draws = 999, length = 5) {
  const days = entries[0]?.changes.length
  if (!days || !Number.isInteger(length) || length < 1 || length > days ||
      !Number.isInteger(draws) || draws < 1 ||
      entries.some(e => e.changes.length !== days || !e.changes.every(Number.isFinite))) {
    throw Error('Align the contest first')
  }
  let seed = 24601
  const random = () => (seed = seed * 16807 % 2147483647) / 2147483647
  const totals = entries.map(e => e.changes.reduce((sum, n) => sum + n, 0))
  const best = Math.max(...totals)
  const hits = entries.map(() => 0)
  let wins = 0
  for (let b = 0; b < draws; b++) {
    const dates = sampleDates(days, length, random)
    const centered = entries.map(({ changes }, j) => {
      const sampled = dates.reduce((sum, i) => sum + changes[i], 0)
      // Same number of days. Subtracting the old total removes the old average edge.
      const excess = sampled - totals[j]
      if (excess >= totals[j]) hits[j]++
      return excess
    })
    if (Math.max(...centered) >= best) wins++
  }
  const probabilities = hits.map(count => (count + 1) / (draws + 1))
  return {
    trials: entries.map(({ name }, j) => ({ name, cents: totals[j], p: probabilities[j] })),
    corrected: adjust(probabilities), draws, wins, length,
    winner: entries[totals.indexOf(best)].name, searchP: (wins + 1) / (draws + 1)
  }
}
