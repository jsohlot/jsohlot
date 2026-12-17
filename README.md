<picture>
  <source media="(max-width: 600px) and (prefers-color-scheme: dark)" srcset="./assets/profile-header-mobile-dark.svg">
  <source media="(max-width: 600px) and (prefers-color-scheme: light)" srcset="./assets/profile-header-mobile-light.svg">
  <source media="(prefers-color-scheme: dark)" srcset="./assets/profile-header-dark.svg">
  <source media="(prefers-color-scheme: light)" srcset="./assets/profile-header-light.svg">
  <img width="100%" src="./assets/profile-header-dark.svg" alt="Jatin Sohlot. Software engineer and Co-Founder &amp; CIO at Serelora. AI, full-stack development, and healthcare.">
</picture>

<p>
  <a href="https://serelora.com/about"><strong>Co-Founder &amp; CIO, Serelora</strong></a> &nbsp; / &nbsp;
  <a href="https://www.linkedin.com/in/jatinsohlot/">LinkedIn</a> &nbsp; / &nbsp;
  <a href="#what-i-work-with">Technical skills</a>
</p>

I'm Jatin. I build software for healthcare, working across AI, web applications, backend services, and native iOS. At Serelora, I help turn complicated clinical and administrative workflows into software people can use in their daily work.

I work on the interfaces, APIs, data access, and failure handling around those AI features. I also build Parivar, a family health app that keeps each adult in control of their own information.

## Selected work samples

- **Dayweave** shows how a user reviews AI-proposed planning actions before applying them. The provider test covers retry after a Calendar write succeeds and the activity log fails. [Synthetic demo](https://jsohlot.github.io/dayweave/demo.html) · [Pinned provider test](https://github.com/jsohlot/dayweave/blob/924c40c12938dcae567bff6235755c7df8f0f434/src/lib/google.test.ts#L211-L218)
- **Claim reconciliation** shows how a small adapter handles corrections, replays, and conflicting revisions using fabricated FHIR-shaped records. [Run locally](./demos/fhir-claim-reconciliation/README.md) · [Reconciliation logic](./demos/fhir-claim-reconciliation/reconcile.mjs)
- **Wearable data demo** shows how a weekly sleep summary changes when one device reading is missing and the self-reported check-in stays visible. [Run locally](./demos/health-summary/README.md) · [Tests](./demos/health-summary/summary.test.mjs)
- **Invoice evidence check** runs a scripted agent through a real tool call and releases an invoice status only when its cited evidence supports it. The sample runs locally with fictional records and no API key. [Run locally](./demos/agent-evidence-check/README.md) · [Tests](./demos/agent-evidence-check/test_demo.py)
- **Kidney transplant intake** is a team project. I contributed a backend correction to intake stage calculation and regression coverage. [Stage correction commit](https://github.com/spencerwozniak/kidney-transplant-backend/commit/79e8b309593569275f86b2e2a8a941fb1cb91855)
- **Facemask detection study**. I coauthored a study reporting detection performance across lighting conditions and different numbers of people in frame. [Paper on arXiv](https://arxiv.org/abs/2401.15675)

## The work

<table>
  <tr>
    <td width="50%" valign="top">
      <img src="./assets/serelora-project.svg" width="100%" alt="Serelora: healthcare AI">
      <h3>Serelora</h3>
      <p><strong>Co-Founder &amp; CIO</strong></p>
      <p>AI software for practice operations, including intake, clinical documentation, and administrative work. I contribute across product development, platform architecture, security, and delivery.</p>
      <p>My engineering work includes application and API development, document workflows, access controls, and the infrastructure behind patient and practice experiences.</p>
      <p><code>Healthcare AI</code> <code>Full-stack</code> <code>Platform engineering</code></p>
      <p><a href="https://serelora.com">Product</a> &nbsp; / &nbsp; <a href="https://serelora.com/about">Team</a></p>
    </td>
    <td width="50%" valign="top">
      <img src="./assets/parivar-project.svg" width="100%" alt="Parivar: native iOS and family health">
      <h3>Parivar</h3>
      <p><strong>Personal and family health app</strong></p>
      <p>An iPhone-first app I built around personal health information, selective sharing, and family follow-up. Family organisation and access to someone's health information are separate permissions.</p>
      <p>The work includes a SwiftUI app, shared domain models, a Vapor API foundation, PostgreSQL authorization, and consent and privacy lifecycle features.</p>
      <p><code>SwiftUI</code> <code>Vapor</code> <code>PostgreSQL</code></p>
      <p><strong>V1 candidate, tested with fictional data.</strong> Live integrations and rollout remain gated.</p>
    </td>
  </tr>
</table>

## What I work with

| Area | Technologies and engineering work |
| :--- | :--- |
| **AI applications** | LLM APIs, tool calling, model integrations, structured responses, and validation around AI outputs. |
| **Web and services** | TypeScript, React, Next.js, Node.js, APIs, streaming interfaces, and document workflows. |
| **Native apps** | Swift, SwiftUI, Vapor, shared domain models, and OpenAPI contracts. |
| **Data and access** | PostgreSQL, Prisma, authentication, scoped permissions, row-level authorization, and audit trails. |
| **Infrastructure** | AWS, containers, infrastructure changes, and CI/CD. |
| **Testing** | Vitest, Testing Library, API and authorization checks, and testing failure and retry paths. |

## Some of the problems I care about

**Giving AI the right amount of access.** Tool permissions, validated inputs, and clear review points matter as much as the model. I work on the application code that connects those pieces.

**Keeping health information understandable.** A value needs its source, units, and context. In Parivar, health summaries account for freshness and sharing permissions, and explain why information is visible.

**Building beyond the happy path.** Expired sessions, denied access, failed requests, and changed permissions are part of the product. I spend time on those cases, along with the testing and delivery work behind them.

---

I'm interested in healthcare AI, full-stack engineering, and native health products.

<a href="https://www.linkedin.com/in/jatinsohlot/"><strong>Let's connect on LinkedIn</strong></a> &nbsp; / &nbsp; <a href="https://serelora.com">Serelora</a>
