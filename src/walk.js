import { signals } from './signal.js'
import { replay } from './account.js'
import { rank, trainingStart, block, firstTest } from './windows.js'

// A fixed setting can still make a different decision each evening.
export function orders(bars, start, end, window) {
  const plans = []
  for (let i = start; i < end; i++) {
    const seen = bars.slice(0, i)
    const decision = signals(seen, window).at(-1)
    plans.push({ ...decision, window })
  }
  return plans
}

export function walk(bars, mode = 'rolling') {
  const fits = []
  const plans = []
  for (let start = firstTest; start < bars.length; start += block) {
    const end = Math.min(start + block, bars.length)
    const past = bars.slice(0, start)
    const ranking = rank(past, mode)
    const winner = ranking[0].window
    fits.push({ from: past[trainingStart(start, mode)].day, through: past.at(-1).day,
      first: bars[start].day, last: bars[end - 1].day, winner, ranking })
    plans.push(...orders(bars, start, end, winner))
  }
  // Replay once. A new fit must never refill the wallet.
  const ledger = replay(bars.slice(firstTest), plans)
  return { fits, ledger }
}
