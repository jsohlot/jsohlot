# Jatin Sohlot

[Serelora case](#user-content-serelora) · [Dayweave case](#user-content-dayweave) · [Try Dayweave](https://jsohlot.github.io/dayweave/)

**I build full-stack products that make uncertain results reviewable and recover when an integration fails.**

I work across React interfaces, TypeScript services, and external APIs. Two examples show how I handle the point where software needs a person's judgment.

## Serelora

**Co-Founder & CIO · Clinical document intake**

A clinical document can contain useful text even when automated extraction is incomplete. The intake workflow needed to keep what was recovered and make uncertain results available for review.

I built the workflow across TypeScript services and a React review screen. I preserved partial text from OCR, added validation, and built a fallback so clinicians could review uncertain results. Keeping partial results available made it possible to continue the review when automated processing fell short.

[Serelora product release notes for document processing](https://docs.serelora.com/changelog/v1-8-0#see-when-document-processing-is-incomplete)

## [Dayweave](https://github.com/jsohlot/dayweave)

**Independent project · Scheduling with explicit approval**

Dayweave combines Gmail receipts, Calendar availability, and Sheets preferences to propose a day plan. I built the React interface and TypeScript integrations so users could inspect the exact event before approving it and recover if the Calendar write and Sheets log got out of sync.

**[Try the synthetic demo](https://jsohlot.github.io/dayweave/)** · [Watch the 90-second walkthrough](https://jsohlot.github.io/dayweave/demo.html)

In the demo, on **Give lunch a little space**, select **Include in my plan**, then choose **Review & add** and **Confirm & add 1 event**. Repeat the same approval and open **Activity**. The demo retains one sample event for that action and one activity row. Calendar and Sheets writes are simulated, and the demo needs no sign-in.

### Engineering decisions

- **Keep the planner in charge of actions.** The planner validates proposed times and actions. Optional model review can choose which evidence to emphasize, and the plan remains usable when that review fails. The user approves the exact Calendar change before it is applied. [Model selection and fallback](https://github.com/jsohlot/dayweave/blob/924c40c12938dcae567bff6235755c7df8f0f434/src/lib/agent.ts#L83-L102)
- **Retry the missing step.** Calendar and Sheets write separately. If Calendar succeeds and the log fails, an approved retry looks up and verifies the original event, then adds the log row if it is missing. This lets the app distinguish a successful reservation from an incomplete activity log. [Write and recovery code](https://github.com/jsohlot/dayweave/blob/924c40c12938dcae567bff6235755c7df8f0f434/src/lib/google.ts#L241-L279)

The pinned tests simulate both failed and lost Sheets responses and assert that retry leaves one event and one row. The verification record separately documents authorized Google test-account checks. [Retry tests](https://github.com/jsohlot/dayweave/blob/924c40c12938dcae567bff6235755c7df8f0f434/src/lib/google.test.ts#L192-L231) · [Verification record](https://github.com/jsohlot/dayweave/blob/924c40c12938dcae567bff6235755c7df8f0f434/docs/VERIFICATION.md)

<a href="https://jsohlot.github.io/dayweave/">
  <img src="assets/dayweave-approval.png" width="440" alt="Dayweave synthetic approval dialog. It previews a fictional lunch event and a Sheets activity log before confirmation.">
</a>

*The hosted demo previews the Calendar event and activity log before the user confirms.*

### Additional work

[Invoice Evidence Check](https://github.com/jsohlot/jsohlot/tree/934a20fbdd4b319870dad43a70b6d7db3604a9c7/demos/agent-evidence-check) is a locally runnable example in which a scripted agent proposes payment claims and deterministic checks compare them with fictional ledger records.

[LinkedIn](https://www.linkedin.com/in/jatinsohlot/)
