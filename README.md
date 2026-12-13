# Modern Angular workflow kit

This kit combines seven workflow skills with six official skills for Angular, Spartan, AG Grid, and Playwright. It uses the Angular CLI with role-suffixed filenames and plain Angular signals, with injectable services for coordinated feature state. The catalog is the Angular 22.3 reference. In each target repo, check the affected package's resolved versions, conventions, forms API, and test runner before choosing an approach.

## Add it to a repo

1. Copy the 13 complete folders from [.agents/skills](.agents/skills/) into your repo's `.agents/skills/`, including bundled references and licenses. If a folder already exists, compare it with the kit copy and keep the project-specific changes you need.
2. Copy [the standards](docs/standards/) and [documentation images](docs/images/) to your repo's `docs/`, preserving both directory names so the diagram links work. Compare and merge any same-name files before copying.
3. For a repo without an agent entry point, copy [AGENTS.md](AGENTS.md) to the repo root. If one exists, merge the skill table and standards links into it. Preserve the target repo's conventions, instruction order, and any existing reference to `AGENTS.local.md`. Use the project instructions and the kit standards for project decisions, and use the official skills for version-specific APIs and tooling.
4. Open Codex from the target repo and use `/skills` or type a skill name with `$`. Restart Codex if the skills list needs a refresh. [Codex skill discovery](https://learn.chatgpt.com/docs/build-skills#where-codex-loads-local-skills)

## How the kit fits together

![AGENTS.md routes a request to the applicable standards and task skills. The review skill checks changes against those standards.](docs/images/workflow/kit-workflow.svg)

Components use colocated TypeScript, HTML, and SCSS by default. Tailwind-only components keep their separate HTML and can omit SCSS. [Naming and component files](docs/standards/angular-feature-development.md#naming-and-component-files)

## Try the skills

| Skill | Example prompt |
| --- | --- |
| `$angular-service-store` | Give catalog search a service store. A newer query should cancel the previous request, and retry should work after an error. |
| `$angular-feature-architecture` | Plan a catalog slice that owns product search and editing. Show where API access and state live, and what the rest of the app may import. |
| `$angular-signal-components` | Extract a reusable result list from catalog search. Keep keyboard navigation and loading, empty, and error feedback. |
| `$angular-feature-routing` | Lazy-load catalog search and product editing. Make the search query shareable and check what happens when the product ID changes in place. |
| `$angular-feature-forms` | Add a product name editor using this repo's forms setup. Keep the draft after a failed save and make retry safe. |
| `$angular-feature-testing` | Add focused tests for overlapping searches and a failed product save with the runner already configured here. |
| `$angular-feature-review` | Review my staged and unstaged catalog changes against the standards. Check component files, state ownership, accessibility, and test gaps. Report the most severe findings first with file and line references. |
| `$angular-developer` | Check which Angular reactive read APIs are available and stable in this package. |
| `$angular-new-app` | Scaffold a new app with the Angular CLI. |
| `$spartan` | Build an editor using the project's Spartan Field and Input components and its existing forms API. |
| `$ag-dev` | Add an AG Grid results table with typed columns and stable row IDs using the installed Grid version. |
| `$ag-update` | Plan an AG Grid upgrade from this workspace's installed version to my specified target. |
| `$playwright-cli` | Use the app's existing Playwright suite to verify that a deep link restores the grid filters and opening and closing a row dialog returns keyboard focus to its trigger. |

## Official skill sources

The kit includes complete skill folders at the commits below. When updating a vendor skill, review the upstream changes, copy its folder and applicable license notice, and update the recorded revision.

| Source | Skills | Revision |
| --- | --- | --- |
| Angular | `angular-developer`, `angular-new-app` | [dc7f943](https://github.com/angular/skills/tree/dc7f943cf55ccc7bb8bf8abe88ca0ecd2a53afde) |
| AG Grid | `ag-dev`, `ag-update` | [ef483f7](https://github.com/ag-grid/skills/tree/ef483f7f9e8cc9e5f359144d11317cd4094d5b8e) |
| Spartan | `spartan` | [bbdfe3c](https://github.com/spartan-ng/spartan/tree/bbdfe3c28a5cf187c135bd41b27354355f739848) |
| Playwright | `playwright-cli` | [9d4d8e9](https://github.com/microsoft/playwright-cli/tree/9d4d8e9a9070b2cb3438e64477b2f2674f52bce0/skills/playwright-cli) |

The Angular skill copies include the MIT notice from the Angular source revision identified in the skills build metadata. [Angular license](https://github.com/angular/angular/blob/5dd2c450a1caaaadb11ccdb9b323b3f152883375/LICENSE)

## Catalog example

The [catalog example](examples/catalog/README.md) ties together lazy search, a component-provided service store, a local Signal Forms draft, and Vitest coverage. It is a dependency-light Angular CLI project with simulated HTTP responses.

## Sources

Inspired by Manfred Steyer's *Modern Angular: Architecture, Concepts, Implementation*. The kit includes its own instructions and catalog example. The Angular documentation links in the standards support version-specific decisions.

The packaging follows the public workflow kit's arrangement of a repo entry point, engineering standards, and task skills. [Agent Workflow Kit](https://github.com/thisiszoaib/agent-workflow-kit)
