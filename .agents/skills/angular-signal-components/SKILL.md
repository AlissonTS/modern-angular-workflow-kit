---
name: angular-signal-components
description: Build or refactor standalone Angular components and templates using typed inputs, outputs, local signals, and accessible UI states. Use for component boundaries, rendering, and event handling.
---

# Angular signal components

Read the repo instructions and the [feature development standard](../../../docs/standards/angular-feature-development.md). Check the resolved Angular version and the nearest component, template, and test before choosing syntax and patterns.

1. Identify the component's public bindings and whether it coordinates a feature or renders reusable UI. Keep reusable UI on typed inputs and outputs. Use signal inputs and built-in control flow where the repo supports them and preserve existing bindings, selectors, and defaults during refactors.
2. Keep ephemeral UI state local. Derive view state with `computed()` when the inputs are reactive. Route user intent through outputs or a feature command. Use two-way bindings when two-way ownership is part of the component's contract.
3. Render lists with stable identifiers. Make loading, empty, and error states explicit where relevant. Use native semantics, associated form labels, and keyboard-operable controls. Announce relevant async feedback and preserve focus where it matters.
4. Verify the public behavior through the template and events. Exercise the feature page with the extracted child if the task changes wiring or navigation.

For the catalog result list, pass product records as a read-only input, track rows by product ID, and emit the product ID on selection. The search page owns navigation and the request status.
