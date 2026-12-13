---
name: angular-feature-testing
description: Choose a test level and write or debug Angular behavior tests for signals, services, components, routing, forms, and HTTP using the configured runner.
---

# Angular feature testing

Read the repo instructions and the [testing standard](../../../docs/standards/angular-testing.md). Inspect the resolved Angular version, test target, package scripts, setup files, and nearby specs. Use the configured runner and its conventions. Use Vitest syntax in a Vitest project and the existing equivalent in other projects.

1. Identify the externally observable behavior and the smallest level that can prove it. For a store, drive commands and read public signals with the configured Angular test runner. For template behavior, interact through the rendered form or controls. For navigation, exercise the configured router with `RouterTestingHarness` where supported. When the journey depends on real browser behavior, use [playwright-cli](../playwright-cli/SKILL.md) and follow the target app's Playwright Test setup.
2. Replace only the boundary needed for the test. Provide `provideHttpClient()` before `provideHttpClientTesting()` when the test configures both, then assert matching requests and verify leftovers with `HttpTestingController`. Use controlled request completion or the runner's fake timers where they exercise meaningful timing. Assert cancellation if superseding a request is the intended behavior.
3. Exercise the failure most likely to regress, such as an old result replacing a new query, a shared provider leaking state across instances, or an editor losing its draft on an HTTP error. Check the recovery path as well as the failure when the UI offers a retry.
4. Run the narrowest configured command first. Report which tests ran, which existing spec already proves the changed behavior when reusing coverage, and any missing prerequisite.

For Vitest catalog coverage, open request A then request B, assert A is cancelled, flush B, and inspect the public result. For a failed editor save, submit through the form, flush the HTTP error, inspect the input value, and submit again.
