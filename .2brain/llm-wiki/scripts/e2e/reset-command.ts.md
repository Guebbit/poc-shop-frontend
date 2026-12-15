---
source: scripts/e2e/reset-command.ts
generated_at: 2026-12-14T09:37:34.068159+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/reset-command.ts

## Purpose
Turns the `LIVE_RESET_COMMAND` template into the concrete command that `cy.restore(scenario)` runs. The template carries a `{scenario}` placeholder where the backend takes the scenario name as a positional argument. `{backend}` and `{describeTo}` are already filled in earlier by another script. The scenario varies per call, so it is filled in here at restore time.

## Key elements
- `SCENARIO_PLACEHOLDER` — the exported constant `'{scenario}'`, the marker a reset command carries where the scenario name goes.
- `SCENARIO_NAME` (private) — the regex `/^[\w-]+$/`. It limits scenario names to word characters and hyphens, because the name is spliced into a shell command.
- `withScenario(command, scenario?)` — returns the command to execute:
  - **No scenario:** every placeholder is removed and the result is trimmed, so the backend uses its own default.
  - **Scenario fails the regex:** throws `restore: "<name>" is not a scenario name`.
  - **Scenario given but the command has no placeholder:** throws an error telling the user to add the placeholder. Without the throw, the reset would silently reseed the default scenario and the spec would assert against the wrong rows.
  - **Valid scenario and a placeholder:** every placeholder is replaced with the scenario name.

## Relationships
- `tests/support/e2e/commands.ts` — the support commands file; the doc comment in this file describes its output as the command that `cy.restore()` runs.
- `tests/unit/scripts/e2e/reset-command.spec.ts` — the unit spec for this module.

## Notes
- The replacement uses a function (`() => scenario`) rather than a string. This stops `$` patterns in the replacement from being interpreted. The name is already restricted by the regex.
- Validation runs before the placeholder check, so an unsafe name is rejected even when the command has no placeholder.
