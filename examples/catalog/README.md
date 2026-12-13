# Catalog example

Run with Node.js 24.15 or later in the Node 24 line. From this directory run:

```sh
npm ci
npm run build
npm test
npm start
```

Open [the local catalog](http://localhost:4200/catalog). The example starts with three products and simulates HTTP in memory. A full reload restores the example data.

## Follow a feature through the code

- [App routes](src/app/app.routes.ts) lazy-load the [catalog routes](src/app/catalog/catalog.routes.ts). Search uses `/catalog?q=lamp`. The edit route treats each product ID as a separate editor session and preserves the original query on the way back.
- [The search page](src/app/catalog/catalog-search-page.ts) owns the input draft. The URL owns the submitted query. [The search store](src/app/catalog/catalog-search-store.ts) is provided by the page and uses `switchMap` for cancellable requests.
- [The result list](src/app/catalog/catalog-result-list.ts) renders typed inputs and emits product selections. [The catalog client](src/app/catalog/catalog-client.ts) owns HTTP. [The product editor](src/app/catalog/product-editor.ts) uses a reactive read and a local Signal Forms draft. The PUT runs on submit, and failed saves preserve the typed name.
- [Store tests](src/app/catalog/catalog-search-store.spec.ts) exercise request replacement, retry, and provider isolation. [Feature tests](src/app/catalog/catalog-flow.spec.ts) exercise URL changes, form validation, failed saves, and retries against Angular's HTTP test backend.

This example uses Angular 22 Signal Forms and `httpResource`. Reuse the same boundaries in another repo with its installed Angular APIs, forms setup, and runner. [Angular Signal Forms](https://angular.dev/guide/forms/signals/overview) · [Angular HTTP resources](https://angular.dev/guide/http/http-resource)
