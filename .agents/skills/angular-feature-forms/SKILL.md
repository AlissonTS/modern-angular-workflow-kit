---
name: angular-feature-forms
description: Implement or refactor Angular form drafts, validation, and submission using the repo's Signal Forms or Reactive Forms approach. Use for editors, save failures, duplicate submits, and accessible feedback.
---

# Angular feature forms

Read the repo instructions and the [feature development](../../../docs/standards/angular-feature-development.md) and [testing](../../../docs/standards/angular-testing.md) standards. Check resolved `@angular/forms` and nearby forms and tests. Continue the existing forms API for an existing flow. For new work, prefer an adopted Signal Forms API where its required exports and stability fit the installed version, or use typed Reactive Forms.

1. Define the inputs, initial value, submitted payload, and reset rules. Initialize a local draft from committed data. Handle a record identity change separately from background refresh and decide how a dirty draft should behave. Use a local writable model for Signal Forms or a typed group and controls for Reactive Forms.
2. Add the validators required by the feature. Associate labels and errors with fields. Show errors after interaction or submit, and decide whether pending async validation blocks the write. Map server field errors when the API provides a contract for them. Keep temporary transport errors in submission feedback so the same valid draft remains eligible for retry.
3. Submit through one explicit handler. Use the forms API's submission lifecycle where available, or guard the handler with pending state. Delegate the mutation to the feature's client or store, retain entered values after failure, and reconcile with the successful response. Treat transport cancellation on navigation as cleanup and reconcile server state when a write may already have reached it.
4. Verify invalid input, duplicate submission, a failed save followed by retry, and the identity-change behavior when the form can be reused across records.

In the catalog, the editor initializes a local name draft and writes only when Save is submitted. For an existing Reactive Forms repo, the same workflow fits a non-nullable name control and an `ngSubmit` handler.
