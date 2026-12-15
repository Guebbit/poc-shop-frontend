---
source: tests/unit/scripts/e2e/reset-command.spec.ts
source_sha256: b319396c5df58b101fa5ffd9a416dcabca8e1f51f651e1c6dc7ec0dbda69fdbc
context_sha256: 3af6d203e79587e3384b0b92f9c9f4dcdc7684b63c7129d8ab75a9d7bb9c9954
generated_at: 2026-12-14T15:00:51.037402+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/scripts/e2e/reset-command.spec.ts

## Purpose
Vitest unit spec for `withScenario` from `scripts/e2e/reset-command.ts`, the helper behind what `cy.restore(scenario)` runs on the live profile. It guards against the silent failure where a named scenario is paired with a reset command that cannot take it, which would reseed the default and let a spec assert against the wrong rows.

## Key elements
- `COMMAND` — fixture reset command containing a `{scenario}` placeholder: `npm run host -- scenario:apply:reset -- {scenario} --describe-to=<path>` (the fixture uses a throwaway temp-file path for `--describe-to`).
- `describe('withScenario')` — covers five cases:
  - A named scenario (`'blank'`) is substituted where the placeholder is.
  - No scenario leaves the placeholder replaced with an empty string, so the backend uses its default. The output has a double space before `--describe-to`.
  - A named scenario with a command lacking a placeholder throws an error matching `/no \{scenario\} placeholder/`.
  - An unnamed restore with a placeholder-less command is returned unchanged.
  - A name that could escape the shell command (`'shop; rm -rf /'`) throws an error matching `/not a scenario name/`.

## Relationships
- Imports and tests only `withScenario` from `scripts/e2e/reset-command.ts`. No mocks are used; the tests are pure string-in, string-out or throw.

## Notes
- The empty-scenario case asserts the exact output, including the doubled space (`-- ` followed by ` --describe-to`), so whitespace changes in the implementation will break it.
- The shell-injection case documents that scenario names are validated, not escaped. The error says the value is "not a scenario name".
