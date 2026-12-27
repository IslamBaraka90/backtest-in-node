// Diagnostic only. Some practice rows occur AFTER the test.
export function cards(bars) {
  const rows = []
  for (let i = 3; i + 2 < bars.length; i++) {
    rows.push({
      day: bars[i].day,
      readFrom: i - 3, start: i, end: i + 2,
      upRecently: bars[i].close > bars[i - 3].close,
      answer: bars[i + 2].close > bars[i].close
    })
  }
  return rows.map((row, i) => ({ ...row, group: Math.floor(4 * i / rows.length) }))
}

export function split(rows, hidden, gap = 1) {
  const test = rows.filter(row => hidden.includes(row.group))
  const training = [], purged = [], embargoed = [], leaked = []
  for (const row of rows) {
    if (hidden.includes(row.group)) continue
    // Endpoint contact counts as overlap. Even one shared price can reveal an answer.
    if (test.some(t => row.start <= t.end && row.end >= t.start)) {
      purged.push(row)
    } else if (test.some(t => row.start > t.end && row.start <= t.end + gap)) {
      embargoed.push(row)
    } else if (test.some(t => row.readFrom <= t.end && row.start >= t.start)) {
      leaked.push(row)
    } else {
      training.push(row)
    }
  }
  if (!training.length || !test.length) throw Error('Empty split')
  return { test, training, purged, embargoed, leaked }
}

// Fit a tiny classifier. When the input direction matched, did most prices go up?
export function predict(rows, groups) {
  const { training, test } = split(rows, groups)
  return test.map(card => {
    const similar = training.filter(row => row.upRecently === card.upRecently)
    const votes = similar.length ? similar : training
    const up = votes.filter(row => row.answer).length > votes.length / 2
    return { day: card.day, group: card.group, up, correct: up === card.answer }
  })
}
