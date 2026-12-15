---
source: src/modules/tasks/tests/e2e/resilience.cy.ts
source_sha256: 9c7c9b90001349f4e330483f22bd9683ae61dde78acd4580a7d907cbdd723089
context_sha256: b16aed7059b08b112c54efd3bf21ba0f56b1376d27ca88139961362ec28725fa
generated_at: 2026-12-14T13:01:25.850363+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/tasks/tests/e2e/resilience.cy.ts

## Purpose
Cypress spec covering the Tasks module's share of the shell's central resilience sweep (`tests/e2e/specs/resilience.cy.ts`). It checks that the public contact form and the staff inbox render, log nothing unexpected, and fit the viewport, whatever the inbox holds. Like the central file, it names no specific value.

## Key elements
- `describe('the contact form and the inbox render whatever the inbox holds')`: the single suite.
- `beforeEach`: visits `/en`, then calls `cy.restore()`.
- Test "serves the contact form to a visitor…": calls `assertRouteIsHealthy('/en/contact', '#contact-page')` with no login.
- Test "serves the staff inbox…": runs `cy.loginAs('admin')`, then `assertRouteIsHealthy('/en/tasks', '#tasks-page')`.

## Relationships
- Imports `assertRouteIsHealthy` from `tests/support/e2e/resilience`. That shared helper performs the actual checks, and this file only supplies the route and the page-root selector.

## Notes
- Routes are locale-prefixed (`/en/...`).
- The contact test is anonymous and the inbox test is authenticated as `admin`.
- The relative import path climbs five levels to reach the repo-root `tests/` directory.
- `cy.restore()` and `cy.loginAs()` are custom Cypress commands whose definitions are not in this file.
