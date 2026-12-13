# Angular feature development

## Components and routing

- Follow the target feature's component and template conventions. For new standalone code, use signal inputs and built-in template control flow where supported and adopted. Give inputs clear types, represent user intent with outputs, and use stable item identity when rendering a collection. Preserve existing public bindings and selectors during a refactor.
- Give fields labels, use native controls, and make loading, empty, validation, and error states distinguishable. Preserve keyboard operation and keep status messages available to assistive technology.
- Use `loadComponent` for an independently lazy page or `loadChildren` for a route tree that owns its own entry point. Use `withComponentInputBinding` when it is configured and fits the contract, or observe `ActivatedRoute` parameter maps for a reused page. Normalize values at the route boundary. Check deep links, back/forward behavior, parameter changes, and the instance lifetime of any scoped services.

## Spartan, Tailwind, and AG Grid

- When the project uses Spartan, check the resolved Spartan and Tailwind versions, `components.json` if present, and nearby components. Reuse the local Helm components, their Brain behavior, and the theme's semantic tokens. Use Tailwind for layout and write complete class names so the build can detect them. Preserve labels, keyboard interaction, and focus behavior when composing controls or overlays.
- Use AG Grid for data tables in the project. Verify the resolved AG Grid version, the existing row model, module registration, and Community or Enterprise edition before choosing APIs. Type row data, column definitions, and events. Supply a stable `getRowId` when row identity must survive updates. Keep column definitions and cell renderers with the feature that owns the table.
- Keep table state inside the grid when it only controls that grid. When sort or filter state must appear in a shareable URL, make the Router its authority and drive the grid from it. Give the data source responsibility for server-side sorting and filtering, and keep those requests coordinated with the active grid state. Use the installed version's grid theming API or theme configuration to align colors with the application's semantic tokens.

## Forms and testing

- Continue established forms conventions when editing a feature. For greenfield work, use Signal Forms when the required APIs exist and are stable in the resolved `@angular/forms` version and the project permits them. Use typed Reactive Forms as a fallback where available. Confirm exact exports and directive signatures before applying a newer recipe.
- Keep the editor's working copy local. Initialize it from loaded data, define when it resets, and keep the draft through failed submissions. Surface field and server feedback in the relevant place. Keep network writes on an explicit submit path and handle pending validation and duplicate submissions.
- Assert observable behavior through the rendered DOM, public store methods and signal values, the active URL, and HTTP requests. Use `HttpTestingController` for transport contracts and `RouterTestingHarness` where supported for routing behavior. Use controlled requests and timers to make async tests deterministic.
- Use the configured Angular runner for focused store, component, and router behavior. Use the app's existing Playwright suite for journeys where real browser behavior matters, such as opening a deep link to a filtered grid or restoring keyboard focus after a dialog closes. Follow the app's Playwright config, fixtures, and test command. Prefer user-facing locators, web-first assertions, and tests with isolated state. [Playwright best practices](https://playwright.dev/docs/best-practices)
- Run the smallest suite that demonstrates the changed behavior. Report any checks you could not run and the concrete reason.

## Angular references

- [Angular component inputs](https://angular.dev/guide/components/inputs)
- [Angular route definitions](https://angular.dev/guide/routing/define-routes)
- [Angular forms overview](https://angular.dev/guide/forms)
- [Angular Signal Forms submission](https://angular.dev/guide/forms/signals/form-submission)
- [Angular testing](https://angular.dev/guide/testing)
- [Spartan theming](https://spartan.ng/documentation/theming)
- [Tailwind class detection](https://tailwindcss.com/docs/detecting-classes-in-source-files)
- [AG Grid Angular compatibility](https://www.ag-grid.com/angular-data-grid/compatibility/)
- [AG Grid modules](https://www.ag-grid.com/angular-data-grid/modules/)
- [AG Grid row IDs](https://www.ag-grid.com/angular-data-grid/row-ids/)
