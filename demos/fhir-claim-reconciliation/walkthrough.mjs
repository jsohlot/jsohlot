import { identifierSystem } from './fixtures.mjs'
import { ClaimReconciler } from './reconcile.mjs'
import { scenario } from './scenario.mjs'

const steps = document.querySelector('#steps')
const before = document.querySelector('#before')
const current = document.querySelector('#current')
const status = document.querySelector('#status')
const history = document.querySelector('#history')

let store
let nextStep

function describe(claims) {
  if (!claims.length) return 'No claims.'
  return claims.map(({ revision, resource }) => {
    const { value, currency } = resource.payment.amount
    return `Claim ${resource.identifier[0].value} (${resource.id}), revision ${revision}, ${currency} ${value}.`
  }).join(' ')
}

const buttons = scenario.map(([label, input], index) => {
  const button = document.createElement('button')
  button.type = 'button'
  const { value, currency } = input.resource.payment.amount
  button.textContent = `${label[0].toUpperCase()}${label.slice(1)} (rev. ${input.revision}, ${currency} ${value})`
  button.addEventListener('click', () => {
    if (index !== nextStep) return

    before.textContent = describe(store.snapshot())
    let outcome
    try {
      outcome = store.ingest(input, identifierSystem)
    } catch (error) {
      outcome = `rejected. ${error.message}`
    }
    current.textContent = describe(store.snapshot())
    const entry = document.createElement('li')
    entry.textContent = `${label}: ${outcome}`
    history.append(entry)
    nextStep += 1
    updateSteps()
    status.textContent = `${entry.textContent}. Currently retained: ${current.textContent}`
    if (nextStep < buttons.length) buttons[nextStep].focus()
    else document.querySelector('#reset').focus()
  })

  const item = document.createElement('li')
  item.append(button)
  steps.append(item)
  return button
})

function updateSteps() {
  buttons.forEach((button, index) => {
    button.setAttribute('aria-disabled', String(index !== nextStep))
    button.tabIndex = index === nextStep ? 0 : -1
  })
}

function reset() {
  store = new ClaimReconciler()
  nextStep = 0
  history.replaceChildren()
  before.textContent = 'No claims.'
  current.textContent = 'No claims.'
  status.textContent = 'Ready for the first delivery.'
  updateSteps()
}

document.querySelector('#reset').addEventListener('click', () => {
  reset()
  buttons[0].focus()
})
reset()
