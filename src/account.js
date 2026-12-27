import { execute, exampleCosts } from './fill.js'

export const initialCash = 100_000 // $1,000 in cents
export const cents = dollars => Math.round(dollars * 100)
export const dollars = cents => (cents / 100).toFixed(2)

// plans[i] must be known before bars[i] opens. Carry the same account forward.
export function replay(bars, plans, costs = exampleCosts) {
  if (bars.length !== plans.length) throw Error('One plan per morning')
  let cash = initialCash
  let shares = 0
  return bars.map((bar, i) => {
    const plan = plans[i]
    if (plan && !(plan.decided < bar.day)) throw Error('Decision must precede this open')
    const target = plan?.target ?? shares
    if (![0, 1].includes(target)) throw Error('Choose cash or one share')
    const change = target - shares

    let trade = null
    if (change !== 0) {
      trade = execute({
        side: change > 0 ? 'buy' : 'sell',
        requested: Math.abs(change), available: 1,
        reference: cents(bar.open), costs
      })
      if (cash + trade.cashChange < 0) throw Error('Not enough cash')
      cash += trade.cashChange
      shares += trade.shareChange
    }

    // Value the share at the close. No sale or extra fee at the end.
    const equity = cash + shares * cents(bar.close)
    return { day: bar.day, plan, trade, cash, shares, equity }
  })
}
