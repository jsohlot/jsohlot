# Reconcile corrected claims

A payer corrects a fabricated FHIR ExplanationOfBenefit from USD 120 to USD 95 and sends it under a new resource ID. A delayed copy of the original then arrives. The reconciler uses the trusted claim identifier and the source adapter’s revision to keep the correction.

| Delivery for claim A | Result | Retained payment |
| --- | --- | --- |
| Original, revision 1 | Inserted | Revision 1 · USD 120 |
| Identical replay, revision 1 | Replay | Revision 1 · USD 120 |
| Correction with a new resource ID, revision 2 | Updated | Revision 2 · USD 95 |
| Delayed copy of the original, revision 1 | Stale | Revision 2 · USD 95 |
| A second payload claims revision 2 and changes the payment to USD 80 | Rejected as a conflict | Revision 2 · USD 95 |

The walkthrough also inserts a separate claim for USD 40 and rejects a delivery without a trusted identifier. The [scenario](scenario.mjs), [walkthrough](index.html), and [regression tests](reconcile.test.mjs) are all in this directory.

Run from this directory with Node.js 20 or newer.

```sh
node demo.mjs
```

```sh
node --test reconcile.test.mjs
```

Start the local walkthrough server from this directory with `python3 -m http.server 8000 --bind 127.0.0.1`.
Open [the walkthrough](http://127.0.0.1:8000/).

## Source contract

- Each delivery carries a source namespace and a positive safe integer revision supplied by the synthetic adapter. The adapter guarantees revisions increase within a claim. The reconciler never orders `meta.versionId`.
- A key combines the source namespace, exact patient reference, and identifier system and value. The caller supplies the trusted identifier system for that source. Exactly one identifier must match it and have a nonblank value. Corrections preserve this key even when their resource IDs change.
- The reconciler retains the newest accepted revision per key in memory. At that revision, a structurally equal resource is a replay and a different resource is a conflict. Object property order is immaterial. Array order and all resource fields count in comparisons, including metadata. Older deliveries are ignored.
- The fixtures are partial FHIR-shaped records. They use `resourceType`, `id`, `meta.versionId`, `identifier`, `patient.reference`, `use`, and `payment.amount`. The reconciler checks only the claim type, identity, and adapter revision needed for the demo. The adapter contract is a synthetic assumption. [HL7 FHIR R4 ExplanationOfBenefit](https://hl7.org/fhir/R4/explanationofbenefit.html)
