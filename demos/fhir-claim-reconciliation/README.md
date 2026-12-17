# Reconcile corrected claims

A local Node.js demo of ingesting fabricated ExplanationOfBenefit records. It shows a payer correction that arrives with a new resource ID, followed by an out-of-order delivery of the original.

Run from this directory with Node.js 20 or newer.

```sh
node demo.mjs
```

```sh
node --test reconcile.test.mjs
```

The demo reports inserted, replay, updated, stale, and inserted, then rejects a missing trusted identifier and a same-revision conflict. The two retained claims are A at revision 2 for USD 95 and B at revision 1 for USD 40.

Start the local walkthrough server from this directory with `python3 -m http.server 8000 --bind 127.0.0.1`.
Open [the walkthrough](http://127.0.0.1:8000/).

## Source contract

- Each delivery carries a source namespace and a positive safe integer revision supplied by the synthetic adapter. The adapter guarantees revisions increase within a claim. The reconciler never orders `meta.versionId`.
- A key combines the source namespace, exact patient reference, and identifier system and value. The caller supplies the trusted identifier system for that source. Exactly one identifier must match it and have a nonblank value. Corrections preserve this key even when their resource IDs change.
- The reconciler retains the newest accepted revision per key in memory. At that revision, a structurally equal resource is a replay and a different resource is a conflict. Object property order is immaterial. Array order and all resource fields count in comparisons, including metadata. Older deliveries are ignored.
- The fixtures are partial FHIR-shaped records. They use `resourceType`, `id`, `meta.versionId`, `identifier`, `patient.reference`, `use`, and `payment.amount`. The reconciler checks only the claim type, identity, and adapter revision needed for the demo. The adapter contract is a synthetic assumption. [HL7 FHIR R4 ExplanationOfBenefit](https://hl7.org/fhir/R4/explanationofbenefit.html)
