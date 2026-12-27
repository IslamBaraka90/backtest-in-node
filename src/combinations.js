import { predict } from './folds.js'

// Four groups, two hidden at a time. Each pair is used exactly once.
const rounds = [
  [[0, 1], [2, 3]],
  [[0, 2], [1, 3]],
  [[0, 3], [1, 2]]
]

export function combinations(rows) {
  return rounds.map(pairs => {
    const path = pairs.flatMap(pair => predict(rows, pair))
    path.sort((a, b) => a.day.localeCompare(b.day))
    if (path.length !== rows.length || path.some((row, i) => row.day !== rows[i].day)) {
      throw Error('Each observation must occur exactly once per path')
    }
    return { pairs, path, correct: path.filter(row => row.correct).length }
  })
}
