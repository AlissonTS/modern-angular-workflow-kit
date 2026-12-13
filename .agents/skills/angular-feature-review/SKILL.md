---
name: angular-feature-review
description: Review an Angular PR, staged or unstaged diff, or scoped feature for regressions, conventions, accessibility, and missing behavior tests. Use when asked for a code review, standards check, or audit.
---

# Angular feature review

Read the nearest repo instructions. Use the target project's standards and explicit conventions when applying the kit's defaults. Inspect the affected package's resolved Angular and library versions, test configuration, and nearby code.

## Set the review scope

- Use the requested files, feature, or revision range. For a PR, inspect the diff from the merge base of its target and head. Use `git diff --cached` for staged work and `git diff` for unstaged work. When the request covers the working tree, read both diffs and include nonignored untracked files from `git ls-files --others --exclude-standard`.
- Read files from the version under review. Use the PR head for a PR and the index for a staged-only review when the checkout differs.
- Identify each affected file by what it does. Use decorators, exported types, metadata, providers, routes, and consumers to recognize components, clients, stores, and tests with or without role suffixes. Follow renames and deleted files to their previous callers where needed. Read the affected component and its full inline or external template, and inspect related styles when they affect the result.

## Apply the relevant standards

| Standard | What to inspect |
| --- | --- |
| [Feature development](../../../docs/standards/angular-feature-development.md) | File layout and naming, public bindings, accessible controls and feedback, router behavior, and validation and submit flows. Follow the project's UI libraries and check the installed API when compatibility is in question. |
| [State and architecture](../../../docs/standards/angular-state-and-architecture.md) | Trace user actions through routing, public commands, and transport and follow results back to the UI. Check state ownership, provider scope and cleanup, stale results, duplicate writes, preserved drafts, and cross-feature imports. Follow the dependency chain to confirm cycles. |
| [Testing](../../../docs/standards/angular-testing.md) | Look for tests that prove the change through UI interactions or public store commands and signals, even when the diff has no spec. Check relevant failure, retry, concurrency, and provider lifetime. |

Use focused configured tests or boundary checks when they can confirm a concern without editing the reviewed code. Keep review-only work read-only. When fixes are requested, demonstrate the issue where practical, apply the smallest correction, and rerun the relevant checks.

## Report findings

Lead with findings in descending severity. For each, give the file and line, concrete trigger and impact, and a suggested correction. Cite the applicable convention for a standards finding. Identify coverage gaps and context-dependent questions as such. State when the review found no issues. Close with the applicable standards and checks covered and any material verification limits.

For the catalog, an independently subscribed search request is a finding when a slow old response can overwrite the visible results for the current URL. Cite the request initiation or write and recommend a latest-query-wins lifecycle.
