const hasText = (value) => typeof value === 'string' && value.trim().length > 0

// Compare JSON values with ordered arrays and unordered object properties.
function samePayload(left, right) {
  if (left === right) return true
  if (!left || !right || typeof left !== 'object' || typeof right !== 'object') return false
  if (Array.isArray(left) !== Array.isArray(right)) return false
  if (Array.isArray(left) && left.length !== right.length) return false

  const keys = Object.keys(left)
  return keys.length === Object.keys(right).length
    && keys.every((key) => Object.hasOwn(right, key) && samePayload(left[key], right[key]))
}

export class ClaimReconciler {
  #claims = new Map()

  ingest({ source, revision, resource }, trustedIdentifierSystem) {
    const patient = resource?.patient?.reference
    const identifiers = resource?.identifier
    const trusted = Array.isArray(identifiers) && hasText(trustedIdentifierSystem)
      ? identifiers.filter((identifier) => identifier?.system === trustedIdentifierSystem)
      : []

    if (resource?.resourceType !== 'ExplanationOfBenefit' || resource.use !== 'claim') {
      throw new Error('Expected an ExplanationOfBenefit for a claim')
    }
    if (!hasText(source) || !hasText(patient) || trusted.length !== 1 || !hasText(trusted[0].value)) {
      throw new Error('Expected a source, patient reference, and exactly one trusted claim identifier')
    }
    if (!Number.isSafeInteger(revision) || revision < 1) {
      throw new Error('Expected a positive integer source revision')
    }

    const { system, value } = trusted[0]
    const key = JSON.stringify([source, patient, system, value])
    const current = this.#claims.get(key)
    if (current && revision < current.revision) return 'stale'
    if (current && revision === current.revision) {
      if (samePayload(resource, current.resource)) return 'replay'
      throw new Error('Conflicting payload at the same source revision')
    }

    this.#claims.set(key, { source, revision, resource: structuredClone(resource) })
    return current ? 'updated' : 'inserted'
  }

  snapshot() {
    return structuredClone([...this.#claims.values()])
  }
}
