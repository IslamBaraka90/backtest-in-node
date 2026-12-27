// Bonus from Part 2. Open-to-open returns, the entire balance, 0.1% per switch.
// The candle tutorial uses one share and different costs. Keep accounts separate.
export function moves(code, count) {
  return code.toString(2).padStart(count, '0').split('').map(bit => bit === '1' ? 1 : -1)
}

export function path(code) {
  const p = [100]
  for (const move of moves(code, 16)) p.push(p.at(-1) + move)
  return p
}

function run(prices, start, end, window, account = { held: false, cashValue: 10000 }) {
  for (let t = start; t < end; t++) {
    const known = prices.slice(t - window, t)
    const average = known.reduce((a, b) => a + b, 0) / window
    const want = known.at(-1) > average
    if (want !== account.held) account.cashValue *= 0.999
    if (want) account.cashValue *= prices[t + 1] / prices[t]
    account.held = want
  }
  return account
}

function winner(p, start, end) {
  let best = { window: null, cashValue: -Infinity }
  for (const window of [2, 3, 4]) {
    const { cashValue } = run(p, start, end, window)
    if (cashValue > best.cashValue + 1e-8) best = { window, cashValue }
  }
  return best
}

export function coinReplay(code = 33386) {
  const p = path(code)
  const leaked = winner(p, 8, 16)
  const account = { held: false, cashValue: 10000 }
  for (const start of [8, 12]) {
    // Three settled moves. The most recent open-to-open move has not finished yet.
    const pick = winner(p, start - 4, start - 1)
    run(p, start, start + 4, pick.window, account)
  }
  return { p, leaked, walk: account.cashValue }
}

export function futures(code = 33386) {
  const { p, leaked } = coinReplay(code)
  const results = { loss: 0, flat: 0, gain: 0 }
  for (let i = 0; i < 512; i++) {
    const future = [...p]
    for (const move of moves(i, 9)) future.push(future.at(-1) + move)
    const { cashValue } = run(future, 17, 25, leaked.window)
    if (Math.abs(cashValue - 10000) < 1e-8) results.flat++
    else if (cashValue < 10000) results.loss++
    else results.gain++
  }
  return results
}
