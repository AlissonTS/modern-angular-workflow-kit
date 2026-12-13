---
name: angular-feature-routing
description: Add or refactor Angular routes, lazy loading, URL parameters, and route or component providers. Use for navigation behavior, deep links, and state lifetime across route changes.
---

# Angular feature routing

Read the repo instructions and the [feature development](../../../docs/standards/angular-feature-development.md) and [testing](../../../docs/standards/angular-testing.md) standards. Inspect the resolved Router version, route tree, router configuration, provider locations, and nearby route tests.

1. Define the URL contract, including defaults and handling of missing or invalid values. Use `loadChildren` for a lazy route tree and `loadComponent` for a separately loaded page. Verify the lazy code is reached through dynamic imports and follow the existing route ordering.
2. Prefer the URL for shareable search, selection, and filters. Normalize parameters at the route boundary. Use component input binding if configured and suitable, or observe path and query parameter maps. Use snapshots only when the value cannot change within that instance. Preserve unrelated query parameters when the feature is only updating its own keys.
3. Decide which state persists across child navigation, parameter changes, and leaving or returning to the feature. Check actual reuse and cleanup settings before assuming route-level providers are recreated. For guaranteed per-view reset, use a component provider tied to the view lifetime. Handle identity changes explicitly when Angular reuses a view.
4. Verify deep linking, back/forward or an equivalent URL-driven transition, and navigation between parameter values on the same route declaration. Assert the UI or state resets when its owner changes.

The catalog loads under `/catalog`. Its search query is a shareable query parameter. Editing a new product ID starts a new editor session even if Angular keeps the route component.
