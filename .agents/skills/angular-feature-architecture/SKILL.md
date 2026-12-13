---
name: angular-feature-architecture
description: Design or refactor Angular feature boundaries, vertical slices, public entry points, and dependency direction. Use when placing routes, UI, state, and data access or untangling dependencies across features.
---

# Angular feature architecture

Read the repo instructions and [state and architecture standard](../../../docs/standards/angular-state-and-architecture.md). Inspect the affected package, resolved Angular version, route entry points, import restrictions, and the nearest comparable feature.

1. Identify the use case, its state owners, consumers, and data sources. Map current imports and data flow before moving code. Decide what the feature must expose to outside callers and what remains private to the slice.
2. Keep code that changes together in the feature. Have the feature page coordinate the flow, keep reusable UI on inputs and outputs, and place shared domain state and transport where their actual consumers can reach them. Use existing folder names, public entry points, and boundary tooling.
3. Trace cross-feature dependencies from callers through public APIs and check for cycles. Move orchestration to the feature or application flow that owns the use case when two stores would otherwise depend on each other. Use one source of truth per fact. During a refactor, preserve existing public routes and exports or migrate affected callers as part of the same change.
4. Return the proposed feature boundary and dependency direction for design requests. For changes, verify the lazy entry point, public imports, and existing lint or architecture checks.

In the catalog, the app shell can lazy-load the public route entry point with `import('./catalog/catalog.routes')`. A sibling feature reaching into `../catalog/catalog-search-store` would be importing private state. If that sibling needs catalog data, expose the specific domain capability through a public entry point. The result list receives products via an input and emits selection.
