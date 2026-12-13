# Angular feature development

## Naming and component files

- Use kebab-case filenames with a role suffix. Use `.component.ts` for components, `.service.ts` for injectable services and clients, `.store.ts` for signal stores, `.model.ts` for domain models, and `.routes.ts` for route definitions. Use `.directive.ts`, `.pipe.ts`, `.guard.ts`, `.resolver.ts`, and `.interceptor.ts` for the corresponding Angular roles. Match exported component and service classes to their role, as in `ProductEditorComponent` and `CatalogClientService`. Follow explicit conventions in the target project.
- Default to three colocated files with the same role-suffixed basename, such as `product-editor.component.ts`, `product-editor.component.html`, and `product-editor.component.scss`. Reference the HTML and SCSS through relative component metadata paths. Keep the stylesheet empty if the component needs no local styles. Append `.spec` before `.ts` for a colocated unit spec, as in `product-editor.component.spec.ts`.
- Use two implementation files for a component styled entirely with Tailwind utilities. Keep `.component.ts` and the external `.component.html`, and omit the SCSS file and stylesheet metadata. With the catalog's generator defaults, use `ng generate component <name> --style=none` for this layout.
- A small presentational component or static shell may use a single `.component.ts` file with brief inline markup and little or no local styling. Components that coordinate a feature, own a form or feature store, or need a substantial template use external HTML. Set generator defaults to match the project's filenames and styling.
- For new standalone code, use signal inputs and built-in template control flow where supported and adopted. Give inputs clear types, represent user intent with outputs, and use stable item identity when rendering a collection. Keep complex view derivations in TypeScript. Split independently understandable flows into colocated children when that makes the template easier to follow. Preserve existing public bindings and selectors during a refactor.
- Give fields labels, use native controls, and make loading, empty, validation, and error states distinguishable. Preserve keyboard operation and keep status messages available to assistive technology.

## Routing

- Use `loadComponent` for an independently lazy page or `loadChildren` for a route tree that owns its own entry point. Use `withComponentInputBinding` when it is configured and fits the contract, or observe `ActivatedRoute` parameter maps for a reused page. Normalize values at the route boundary. Check deep links, back/forward behavior, parameter changes, and the instance lifetime of any scoped services.

## Spartan, Tailwind, and AG Grid

- When the project uses Spartan, check the resolved Spartan and Tailwind versions, `components.json` if present, and nearby components. Reuse the local Helm components, their Brain behavior, and the theme's semantic tokens. Use Tailwind for layout and write complete class names so the build can detect them. Preserve labels, keyboard interaction, and focus behavior when composing controls or overlays.
- Use AG Grid for data tables in the project. Verify the resolved AG Grid version, the existing row model, module registration, and Community or Enterprise edition before choosing APIs. Type row data, column definitions, and events. Supply a stable `getRowId` when row identity must survive updates. Keep column definitions and cell renderers with the feature that owns the table.
- Keep table state inside the grid when it only controls that grid. When sort or filter state must appear in a shareable URL, make the Router its authority and drive the grid from it. Give the data source responsibility for server-side sorting and filtering, and keep those requests coordinated with the active grid state. Use the installed version's grid theming API or theme configuration to align colors with the application's semantic tokens.

## Forms

- Continue established forms conventions when editing a feature. For greenfield work, use Signal Forms when the required APIs exist and are stable in the resolved `@angular/forms` version and the project permits them. Use typed Reactive Forms as a fallback where available. Confirm exact exports and directive signatures before applying a newer recipe.
- Keep the editor's working copy local. Initialize it from loaded data, define when it resets, and keep the draft through failed submissions. Surface field and server feedback in the relevant place. Keep network writes on an explicit submit path and handle pending validation and duplicate submissions.

## Testing

Cover new and changed behavior using the [Angular testing standard](angular-testing.md), especially in components that coordinate a feature and in signal stores.

## Angular references

- [Angular component inputs](https://angular.dev/guide/components/inputs)
- [Angular route definitions](https://angular.dev/guide/routing/define-routes)
- [Angular forms overview](https://angular.dev/guide/forms)
- [Angular Signal Forms submission](https://angular.dev/guide/forms/signals/form-submission)
- [Angular component styling](https://angular.dev/guide/components/styling)
- [Spartan theming](https://spartan.ng/documentation/theming)
- [Tailwind class detection](https://tailwindcss.com/docs/detecting-classes-in-source-files)
- [AG Grid Angular compatibility](https://www.ag-grid.com/angular-data-grid/compatibility/)
- [AG Grid modules](https://www.ag-grid.com/angular-data-grid/modules/)
- [AG Grid row IDs](https://www.ag-grid.com/angular-data-grid/row-ids/)
