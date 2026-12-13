# Modern Angular workflows

Read the nearest repo instructions and inspect the affected workspace package, its resolved Angular and library versions, nearby files, and build or test configuration before choosing APIs. Follow the project's conventions and use the standards below where the project leaves a decision open. Use official skills for version-specific APIs and follow their Angular CLI commands in Angular CLI workspaces.

- [State and architecture](docs/standards/angular-state-and-architecture.md) for state ownership, dependency direction, and async flows.
- [Feature development](docs/standards/angular-feature-development.md) for component files, templates, routes, forms, Spartan, Tailwind, and AG Grid.
- [Testing](docs/standards/angular-testing.md) for Angular behavior tests and Playwright journeys.

| Task | Skill |
| --- | --- |
| Choose a state owner or build a service store | [angular-service-store](.agents/skills/angular-service-store/SKILL.md) |
| Design a feature boundary or fix dependencies between features | [angular-feature-architecture](.agents/skills/angular-feature-architecture/SKILL.md) |
| Build or refactor Angular components and templates | [angular-signal-components](.agents/skills/angular-signal-components/SKILL.md) |
| Change routes, URL state, or route-level providers | [angular-feature-routing](.agents/skills/angular-feature-routing/SKILL.md) |
| Add or change a form and its save flow | [angular-feature-forms](.agents/skills/angular-feature-forms/SKILL.md) |
| Choose a test level or write focused Angular behavior tests | [angular-feature-testing](.agents/skills/angular-feature-testing/SKILL.md) |
| Debug a page in the browser or write, run, or maintain Playwright end-to-end tests | [playwright-cli](.agents/skills/playwright-cli/SKILL.md) |
| Review an Angular PR, working-tree changes, or a feature against the standards | [angular-feature-review](.agents/skills/angular-feature-review/SKILL.md) |
| Look up Angular APIs, CLI tooling, or framework guidance | [angular-developer](.agents/skills/angular-developer/SKILL.md) |
| Scaffold a new Angular CLI application | [angular-new-app](.agents/skills/angular-new-app/SKILL.md) |
| Add or customize Spartan components | [spartan](.agents/skills/spartan/SKILL.md) |
| Build or debug an AG Grid table | [ag-dev](.agents/skills/ag-dev/SKILL.md) |
| Plan an explicitly requested AG Grid version upgrade | [ag-update](.agents/skills/ag-update/SKILL.md) |
