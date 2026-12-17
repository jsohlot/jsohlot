import assert from 'node:assert/strict'
import test from 'node:test'
import { ClaimReconciler } from './reconcile.mjs'
import { delivery, identifierSystem } from './fixtures.mjs'

test('replay, correction and stale delivery leave one corrected record', () => {
  const store = new ClaimReconciler()
  const original = delivery('A', 1, 120)
  const correction = delivery('A', 2, 95)

  assert.equal(store.ingest(original, identifierSystem), 'inserted')
  assert.equal(store.ingest(structuredClone(original), identifierSystem), 'replay')
  assert.equal(store.ingest(correction, identifierSystem), 'updated')
  assert.equal(store.ingest(original, identifierSystem), 'stale')
  assert.deepEqual(store.snapshot(), [correction])
})

test('source, patient and business identifier each scope identity', () => {
  const store = new ClaimReconciler()
  const otherPatient = delivery('A', 1, 65)
  otherPatient.resource.patient.reference = 'Patient/synthetic-002'

  for (const input of [
    delivery('A', 1, 120),
    delivery('B', 1, 40),
    { ...delivery('A', 1, 75), source: 'other-synthetic-payer' },
    otherPatient,
  ]) {
    assert.equal(store.ingest(input, identifierSystem), 'inserted')
  }
  assert.equal(store.snapshot().length, 4)
})

test('absent, untrusted and ambiguous identifiers leave the store empty', () => {
  const store = new ClaimReconciler()
  const input = delivery('A', 1, 120)
  const [trusted] = input.resource.identifier

  for (const identifiers of [undefined, [{ ...trusted, system: 'untrusted' }], [trusted, trusted]]) {
    input.resource.identifier = identifiers
    assert.throws(() => store.ingest(input, identifierSystem), /trusted claim identifier/)
  }
  assert.deepEqual(store.snapshot(), [])
})

test('a same-revision conflict preserves the accepted payload', () => {
  const store = new ClaimReconciler()
  const accepted = delivery('A', 1, 120)

  store.ingest(accepted, identifierSystem)
  assert.throws(
    () => store.ingest(delivery('A', 1, 80), identifierSystem),
    /Conflicting payload/,
  )
  assert.deepEqual(store.snapshot(), [accepted])
})
