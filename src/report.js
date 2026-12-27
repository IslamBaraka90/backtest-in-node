import { prices, local } from './prices.js'
import { members, compare, missingOn } from './universe.js'
import { orderAt, signals } from './signal.js'
import { replay } from './account.js'
import { score, hold } from './score.js'
import { walk } from './walk.js'
import { boundary, firstTest } from './windows.js'
import { cards, split } from './folds.js'
import { combinations } from './combinations.js'
import { reality, contest } from './search.js'
import { lock, reveal } from './lock.js'

// Each view calls the same functions as the command line.
export async function report(symbol = 'DEMO', open = '') {
  const feed = await prices(symbol)
  const past = feed.bars.slice(0, boundary)
  const plan = lock(symbol, past)
  if (open) {
    if (open !== plan.historyId) throw Error('History changed. Review the plan first.')
    return reveal(feed, plan)
  }
  const decisions = signals(past, 5)
  const account = replay(past, past.map((bar, i) => orderAt(decisions, i)))
  const forward = walk(past)
  const passive = hold(past.slice(firstTest), past[firstTest - 1].day)
  const rows = cards(past)
  const folds = [0, 1, 2, 3].map(group => {
    const parts = split(rows, [group])
    return Object.fromEntries(Object.entries(parts).map(([key, list]) => [key, list.length]))
  })
  const pairs = combinations(rows).map(round => ({
    pairs: round.pairs, correct: round.correct, size: round.path.length
  }))
  return {
    symbol, source: feed.source, fetchedAt: feed.fetchedAt, dividends: feed.dividends,
    bars: past, decisions, account, forward, passive, stats: score(forward.ledger),
    folds, pairs, search: reality(contest(past)), plan
  }
}

export async function coverage(day) {
  const roster = members(day)
  const feeds = {}
  for (const { code } of roster) {
    try {
      feeds[code] = await local(code)
    } catch (error) {
      if (error.code !== 'ENOENT') throw error
    }
  }
  return { day, roster, changes: compare(day), missing: missingOn(day, feeds) }
}
