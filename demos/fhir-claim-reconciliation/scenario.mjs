import { delivery } from './fixtures.mjs'

const original = delivery('A', 1, 120)
const correction = delivery('A', 2, 95)
const missingKey = delivery('C', 1, 70)
delete missingKey.resource.identifier

export const scenario = [
  ['initial delivery', original],
  ['identical replay', structuredClone(original)],
  ['correction with changed resource ID', correction],
  ['old delivery after correction', original],
  ['separate claim', delivery('B', 1, 40)],
  ['missing trusted key', missingKey],
  ['same revision with changed payment', delivery('A', 2, 80)],
]
