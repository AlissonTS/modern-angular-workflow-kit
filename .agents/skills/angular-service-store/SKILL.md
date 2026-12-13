---
name: angular-service-store
description: Design, implement, or refactor Angular state held in an injectable service with native signals. Use for store ownership, provider scope, public signal APIs, and async state transitions.
---

# Angular service store

Read the repo instructions, the [state](../../../docs/standards/angular-state-and-architecture.md) and [testing](../../../docs/standards/angular-testing.md) standards, the resolved Angular and RxJS versions, and the nearest comparable store and consumers.

1. List who reads and writes the state and when it should reset. Keep one-component UI state local. Use a service when the state needs coordinated transitions, an independently testable owner, or sharing. For a new service use the narrowest component, route, or root provider that meets those requirements. Check for duplicate providers and route reuse before changing an existing provider.
2. Define the public API in terms of the feature. Keep source signals private, publish `asReadonly()` views and pure `computed()` projections, and expose commands such as `search(query)`, `retry()`, or `save(draft)`. Use read-only data shapes and immutable updates. Preserve existing callers and their state semantics unless the task changes them.
3. Decide which operation owns loading, error, retry, and cancellation. Delegate HTTP to the feature client. For a latest-query-wins search, use one request stream with `switchMap`, recover each request error inside it, and clean up when the owner is destroyed. For supported reactive reads, a resource can own the equivalent lifecycle. Make writes explicit and choose a concurrency rule based on the operation.
4. Add or extend focused tests for new and changed behavior wherever practical. Exercise public commands and read-only signals with the configured runner. Check an overlapping request, a failure followed by retry, and instance isolation or state reuse whenever the provider lifetime matters. Report the resulting owner and reset behavior.

In the catalog, the search page provides its store. The store holds the current query result state and delegates each request to the catalog client. The URL owns the submitted query. The input draft belongs to the page.
