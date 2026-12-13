# Angular state and architecture

## Place state where it is owned

- Keep one-component UI state in that component. Use an injectable service store when state has a shared owner, needs coordinated transitions, or warrants an independently testable lifetime.
- Provide a service at the narrowest scope that satisfies its lifetime. A component provider gives each owner a separate instance, shared with descendants. Route providers can serve a route subtree. Check the installed Router behavior, route reuse, cleanup settings, and parameter-only transitions before relying on that lifetime for reset. Use root scope for intentionally application-wide state.
- Keep URL-backed state in the Router and derive the delivered value from it. An unsubmitted search query or form draft can stay local until the user commits it.
- Keep writable signals private. Expose read-only signals and use immutable object and collection updates. `asReadonly()` protects the signal setter, so use read-only value types and avoid mutating returned objects. Use `computed()` for pure derivations and an explicit method for each meaningful transition. Use effects for integrations that need a side effect.
- Use `linkedSignal()` for writable state that should reset when a source changes, such as a selection when its available options change. Define which source changes reset the value and when to preserve it. For a form draft, use record identity and the editor lifecycle to decide what a background refresh should do to unsaved edits.

## Give async work a clear owner

- Keep HTTP in the feature's data-access client. Let the feature owner choose request timing and describe the visible state. Model idle, loading, success, and error states when the UI needs to distinguish them. Decide whether to retain previous data during refresh.
- For replaceable reads such as search, cancel prior work or guard results against stale completions. In RxJS, recover request errors inside the `switchMap` branch so retries can reuse the stream. Bind subscription cleanup to the lifetime of its owner. Use an explicit command for saves and decide whether duplicate writes are ignored, queued, or otherwise handled by the API.
- Consider `resource`, `rxResource`, or `httpResource` for reactive reads when the project's adoption policy fits. Verify the API's availability, stability, and signature against the resolved Angular version. Guard reads with `hasValue()` where applicable and use the transport client for mutations.

## Keep feature boundaries visible

- Organize an Angular CLI app around business features. Colocate use-case-specific routes, pages, stores, and helpers. Let the app shell compose feature route trees through lazy imports. Expose a narrow public API when another feature needs a domain capability, and move a model or service into a domain data layer when real consumers share it.
- Keep feature-specific UI with its feature. Shared UI takes inputs and emits events so consumers can use it independently of any feature store or client.
- Start with a feature-local model, client, and store. When another use case genuinely shares one of them, give the shared capability a domain owner and expose it through the project's public entry point. Keep framework and infrastructure utilities in the project's shared technical area.
- Identify one authority per piece of state. When a flow spans features, compose their public APIs from an owner above them or through an existing application boundary. Keep dependencies acyclic and use declared entry points to cross feature boundaries.
- Use the target repo's boundary checks when available. An Angular CLI repo can opt into [Sheriff](https://github.com/sheriff-arch/sheriff) to enforce folder boundaries and public entry points through ESLint.

## Catalog example

The app shell lazy-loads the catalog route entry point. Search and editing live in the same feature with their components, state, data access, and tests. The result list receives products and emits a selection. The search page coordinates routing and supplies the store.

![The app shell lazy-loads the catalog routes. The catalog feature colocates search, editing, the product model, the HTTP client, and behavior tests.](../images/architecture/catalog-structure.svg)

For search, a form submission updates the query in the Router. The page reads that query, calls the store, and renders the store's read-only state. The store coordinates request cancellation and delegates HTTP to the feature client. The editor owns its working draft for the current product. This gives the URL, search results, and unsaved edits a clear owner. See the [testing standard](angular-testing.md) for ways to verify each boundary.

![Search submission updates the URL. The page sends the active query to the store, the client handles HTTP, and the store returns read-only state to the page.](../images/architecture/catalog-data-flow.svg)

## Angular references

- [Angular signals](https://angular.dev/guide/signals)
- [Angular linked signals](https://angular.dev/guide/signals/linked-signal)
- [Angular style guide](https://angular.dev/style-guide)
- [Angular hierarchical dependency injection](https://angular.dev/guide/di/hierarchical-dependency-injection)
- [Angular signals and RxJS interop](https://angular.dev/ecosystem/rxjs-interop)
- [Angular HTTP resources](https://angular.dev/guide/http/http-resource)
- [Angular route injector cleanup API](https://angular.dev/api/router/withExperimentalAutoCleanupInjectors)
