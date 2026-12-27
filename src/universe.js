import stocks from '../data/dow-2024.json' with { type: 'json' }

// Dates are New York calendar dates. A replacement takes effect before that open.
export function members(day) {
  if (!/^2024-\d\d-\d\d$/.test(day) || !Number.isFinite(Date.parse(day)) ||
      new Date(day).toISOString().slice(0, 10) !== day) throw Error('Choose a date in 2024')
  return stocks.filter(stock => stock.from <= day && day < stock.until)
}

export function compare(day, reference = '2024-12-31') {
  const then = members(day).map(stock => stock.code)
  const later = members(reference).map(stock => stock.code)
  return {
    omitted: then.filter(code => !later.includes(code)),
    premature: later.filter(code => !then.includes(code))
  }
}

// This check reports coverage. It never changes membership to match the feed.
export function missingOn(day, feeds) {
  return members(day).filter(stock =>
    !feeds[stock.code]?.bars.some(bar => bar.day === day)
  ).map(stock => stock.code)
}
