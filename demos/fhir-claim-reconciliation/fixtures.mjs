export const identifierSystem = 'https://example.invalid/synthetic-claim-number'

export function delivery(number, revision, amount) {
  return {
    source: 'synthetic-payer',
    revision,
    resource: {
      resourceType: 'ExplanationOfBenefit',
      id: `synthetic-${number}-${revision}`,
      // The correction has a deliberately smaller-looking opaque FHIR version ID.
      meta: { versionId: revision === 1 ? '9' : '2' },
      identifier: [{ system: identifierSystem, value: number }],
      use: 'claim',
      patient: { reference: 'Patient/synthetic-001' },
      payment: { amount: { value: amount, currency: 'USD' } },
    },
  }
}
