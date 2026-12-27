// Values are one-sided p-values, all in the same predeclared family.
export function adjust(values, alpha = 0.05) {
  const size = values.length
  const valid = p => Number.isFinite(p) && p >= 0 && p <= 1
  if (!size || !values.every(valid) || !valid(alpha)) throw Error('Invalid probabilities')
  const sorted = values.map((p, i) => ({ p, i })).sort((a, b) => a.p - b.p)
  const harmonic = sorted.reduce((sum, row, i) => sum + 1 / (i + 1), 0)

  // Step down for Holm. Once one fails, stop.
  const holm = []
  for (const row of sorted) {
    if (row.p > alpha / (size - holm.length)) break
    holm.push(row.i)
  }

  // Step up for BH and BY. Include everyone through the last passing rank.
  function stepUp(factor) {
    let last = 0
    sorted.forEach(({ p }, i) => {
      if (p <= alpha * (i + 1) / (size * factor)) last = i + 1
    })
    return sorted.slice(0, last).map(row => row.i)
  }

  return {
    Bonferroni: sorted.filter(row => row.p <= alpha / size).map(row => row.i),
    Holm: holm, BH: stepUp(1), BY: stepUp(harmonic)
  }
}
