import { ClaimReconciler } from './reconcile.mjs'
import { identifierSystem } from './fixtures.mjs'
import { scenario } from './scenario.mjs'

const store = new ClaimReconciler()
for (const [label, input] of scenario) {
  try {
    console.log(label, '→', store.ingest(input, identifierSystem))
  } catch (error) {
    console.log(label, '→ rejected:', error.message)
  }
}

console.log('Retained claims')
for (const { revision, resource } of store.snapshot()) {
  const { value, currency } = resource.payment.amount
  console.log(`  ${resource.identifier[0].value}, revision ${revision}, ${currency} ${value}`)
}
