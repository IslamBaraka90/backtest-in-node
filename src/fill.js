// All money in this file is in cents. One price level, no queue.
export const exampleCosts = { halfSpread: 2, slippage: 1, fee: 5 }

export function execute({ side, requested, available, reference, costs = exampleCosts }) {
  if (!['buy', 'sell'].includes(side)) throw Error('Choose buy or sell')
  const { halfSpread, slippage, fee } = costs
  const units = [requested, available, reference, halfSpread, slippage, fee]
  if (!units.every(n => Number.isSafeInteger(n) && n >= 0)) throw Error('Invalid units')
  if (reference <= 0) throw Error('Expected a positive reference price')

  const filled = Math.min(requested, available)
  const cancelled = requested - filled
  const sign = side === 'buy' ? 1 : -1
  const price = reference + sign * (halfSpread + slippage)
  if (price <= 0) throw Error('Bad execution price')
  const charged = filled ? fee : 0
  const cashChange = -sign * filled * price - charged
  if (!Number.isSafeInteger(cashChange)) throw Error('Order too large')
  return { side, requested, filled, cancelled, price, charged,
    shareChange: sign * filled, cashChange: cashChange || 0 }
}

// A firm offer is already a selling price. Do not add another half spread here.
export const ticket = {
  side: 'buy', requested: 100, available: 40, reference: 1000,
  costs: { halfSpread: 0, slippage: 0, fee: 5 }
}
