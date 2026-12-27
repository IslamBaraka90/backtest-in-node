import assert from 'node:assert/strict'
import { execute, ticket } from './src/fill.js'

// Isolate the bug. This line never enters the account.
if (process.argv.includes('--bug')) {
  const booked = ticket.requested
  assert.equal(booked, ticket.available, 'Booked more than the offer')
} else {
  const fill = execute(ticket)
  assert.equal(fill.filled, 40)
  assert.equal(fill.filled + fill.cancelled, ticket.requested)
  assert.equal(fill.cashChange, -40005)
  console.log('Immediate or cancel')
  console.log('Requested', fill.requested, 'Filled', fill.filled, 'Cancelled', fill.cancelled)
  console.log('Paid $' + (-fill.cashChange / 100).toFixed(2), 'including the fee')
}
