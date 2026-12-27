import { signals } from './signal.js'
import { replay } from './account.js'

// Decide these values BEFORE opening the last 52 rows.
export const rules = [3, 5, 10, 20]
export const warmup = Math.max(...rules)
export const firstTest = 60
export const block = 20
export const boundary = 200

export function trainingStart(stop, mode) {
  if (mode === 'expanding') return warmup
  if (mode === 'rolling') return Math.max(warmup, stop - 40)
  throw Error('Choose expanding or rolling')
}

// Score the same sessions for every contender. Earlier prices warm up the average.
export function rank(history, mode = 'rolling') {
  const start = trainingStart(history.length, mode)
  if (history.length < firstTest) throw Error('Collect more practice days')
  const candidates = rules.map(window => {
    const decisions = signals(history, window)
    const plans = decisions.slice(start - 1, -1)
    const log = replay(history.slice(start), plans)
    return {
      window, ending: log.at(-1).equity,
      pattern: log.map(row => row.shares).join('')
    }
  })
  // In a tie use the shorter window.
  return candidates.sort((a, b) => b.ending - a.ending || a.window - b.window)
}
