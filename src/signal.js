import { calculateSma } from 'fintech-algorithms/technical-indicators/trend-smoothing/sma'

// One target per CLOSE. A target of one means "own one", never "buy one more".
export function signals(bars, window) {
  // Our lesson prices trade in cents. Add whole cents to avoid tiny false buy signals.
  const closes = bars.map(bar => Math.round(bar.close * 100))
  const means = calculateSma(closes, window)
  return bars.map(({ day }, i) => {
    const close = closes[i] / 100
    const average = means[i] === null ? null : means[i] / 100
    const target = average === null ? null : Number(close > average)
    return { decided: day, close, average, target }
  })
}

// At this morning's open only yesterday's completed decision is allowed.
export function orderAt(decisions, i) {
  return decisions[i - 1] ?? null
}
