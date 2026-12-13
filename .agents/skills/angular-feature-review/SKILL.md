---
name: angular-feature-review
description: Review an Angular diff or audit a feature for behavioral regressions in component boundaries, routing, native signal stores, forms, and tests. Use when asked for findings or an Angular code review.
---

# Angular feature review

Read the repo instructions and the shared [state and architecture](../../../docs/standards/angular-state-and-architecture.md) and [feature development](../../../docs/standards/angular-feature-development.md) standards. Identify the requested diff or files. Inspect the resolved Angular versions, direct callers, providers, and nearby tests before judging deviations. Apply fixes when the request includes them.

1. Follow user actions from the UI through the route, store, and transport as applicable. Check the data path back to the UI. Trace ownership and lifetime through parameter changes, retries, and navigation.
2. Prioritize observable failures. Check stale results, effect-driven state duplication, writes exposed outside the owner, scope leaks, lost drafts, duplicate saves, and missing failure-path coverage when the diff touches those behaviors. Check broken public bindings, inaccessible interactions, and incompatible Angular APIs. When imports change, trace cross-feature imports to their declared public entry points, flag deep imports of private files, and follow the dependency chain to confirm cycles. Use any configured boundary check.
3. Confirm each concern against the changed code or a focused check. Report findings highest severity first with a file and line, a concrete trigger and impact, and a suggested fix. Distinguish a confirmed finding from a test gap or a context-dependent question. If there are no findings, say so and record material checks that were skipped.
4. For a fix request, reproduce or demonstrate the affected behavior where practical, make the smallest correction, and run the relevant checks before reporting it.

For the catalog, an independently subscribed search request is a finding when a slow old response can overwrite the visible results for the current URL. Cite the request initiation or write and recommend a latest-query-wins lifecycle.
