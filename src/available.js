import { asOfSnapshot, leakageAudit } from
  'fintech-algorithms/market-data-engineering/data-quality/point-in-time-availability-guard'

// Observation time describes the quarter. Availability describes the copy we had.
const gdp = [
  ['2024-04-25T08:30:00-04:00', 1.6],
  ['2024-05-30T08:30:00-04:00', 1.3],
  ['2024-06-27T08:30:00-04:00', 1.4]
].map(([available_at, value], i) => ({
  entity: 'US', feature: 'real GDP growth, annualized percent',
  observation_time: '2024-03-31T23:59:59-04:00',
  record_id: 'GDP-' + (i + 1), revision: i + 1, available_at, value
}))

export function gdpAt(decision) {
  const [known] = asOfSnapshot(gdp, decision)
  const rejected = leakageAudit(gdp, decision)
  return { value: known?.value ?? null, copy: known?.record_id ?? null,
    excluded: rejected.map(record => record.record_id) }
}

// This hypothetical program reads this specific copy of the Microsoft filing.
export const filing = '2024-07-30T16:03:22-04:00'
export const close = '2024-07-30T16:00:00-04:00'
export const nextOpen = '2024-07-31T09:30:00-04:00'

export function canUse(availableAt, decision) {
  const instant = s => {
    if (!/(Z|[+-]\d\d:\d\d)$/.test(s) || !Number.isFinite(Date.parse(s))) {
      throw Error('Include the UTC offset')
    }
    return Date.parse(s)
  }
  return instant(availableAt) <= instant(decision)
}
