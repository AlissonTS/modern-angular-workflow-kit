# Angular testing

## Cover behavior where it lives

- Add or extend focused tests whenever practical for new or changed behavior, especially in components that coordinate a feature and in signal stores. Use the smallest test level that proves the behavior. Reuse existing coverage when it exercises the changed behavior, and name the relevant spec or the concrete blocker if you skip adding a test.
- Use the target project's configured Angular runner and conventions. Colocate a unit spec with the code it exercises and append `.spec` to its basename, for example `catalog-search.store.spec.ts`. Keep broader specs with the feature. Prefer observable outcomes a user or caller relies on over assertions about private methods or implementation details.

| Behavior | Exercise it through |
| --- | --- |
| Component rendering, form feedback, and user actions | Render the component, interact through the DOM, and assert visible state or the public output. Prefer roles, labels, or the project's component harnesses where available. |
| Signal store transitions and provider scope | Call public commands and assert read-only signals. Get a scoped store from its owning injector and use multiple owners when isolation matters. |
| Routing and URL state | Exercise configured routes using `RouterTestingHarness` where supported. Check URL changes, deep links, and a reused route when its parameters change. |
| Transport contracts | Use `HttpTestingController` to assert relevant requests, control responses, and verify no unexpected requests remain. When providing both HTTP provider functions, register `provideHttpClient()` before `provideHttpClientTesting()`. |

## Make failure and recovery deterministic

- Cover the success path and the failure most likely to regress. Where applicable, verify loading and error feedback, retry from the same input, duplicate-submit handling, draft retention, or state reset on navigation.
- Control request completion and use fake timers when elapsed time is part of the contract. Test a superseded request completing out of order, or assert cancellation when the owner cancels it. Exercise scope isolation and cleanup when provider lifetime affects behavior.
- Replace only the dependency needed to control the scenario. Keep child components, bindings, or routes in the test when their wiring is the behavior being verified.

## Use browser tests for browser behavior

- Use the project's Playwright suite when the journey depends on browser behavior, such as opening a shared URL to a filtered grid or restoring keyboard focus after closing a dialog. Follow the configured fixtures and commands. Use user-facing locators, web-first assertions, and isolated state. [Playwright best practices](https://playwright.dev/docs/best-practices)
- Run the narrowest configured check that demonstrates the change. Report the checks that ran and give a concrete reason for any material check you could not run. [Angular testing guide](https://angular.dev/guide/testing)
