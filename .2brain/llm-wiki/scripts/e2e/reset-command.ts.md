---
source: scripts/e2e/reset-command.ts
source_sha256: 950d88165effecdb1f0960ef93542e6f79a75549e9e8da9b6d7018e8292416b1
context_sha256: 3a0f31dbac8103b77572eb1a05b97b4bc21b71f2a0cedebef695e9e32fb71246
generated_at: 2026-12-19T10:51:30.360537+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/e2e/reset-command.ts

## Purpose
Turns the resolved `LIVE_RESET_COMMAND` into the command that the e2e restore step actually runs. The command carries a `{scenario}` placeholder where the backend takes the scenario name as a positional argument. `{backend}` and `{describeTo}` are already filled in earlier, so only the per-call scenario is filled in here, at restore time.

## Key elements
- `SCENARIO_PLACEHOLDER` (`'{scenario}'`): exported constant for the placeholder a reset command carries.
- `SCENARIO_NAME` (private): regex `/^[\w-]+$/`. It restricts scenario names to word characters and hyphens, because the name is spliced into a shell command.
- `withScenario(command, scenario?)`: returns the command to execute.
  - If `scenario` is `undefined`, it removes every placeholder and trims the result, so the backend uses its own default scenario.
  - If `scenario` doesn't match `SCENARIO_NAME`, it throws `restore: "<name>" is not a scenario name`.
  - If a scenario is named but the command has no placeholder, it throws an error telling the user to add `{scenario}` where the backend takes the scenario name.
  - Otherwise it replaces every placeholder with the scenario name. A replacer function is used, so the name is inserted literally.

## Relationships
- `tests/support/e2e/commands.ts` is the neighbor on the e2e support side. The file's own docs describe `withScenario` as producing the command that the restore command runs.
- `tests/unit/scripts/e2e/reset-command.spec.ts` is the unit spec for this module.

## Notes
- Throwing when a scenario is named but the placeholder is missing is deliberate. Running the reset anyway would silently reseed the default scenario, and the spec would assert against the wrong rows.
- Validation happens before the placeholder check, so an unsafe name fails even if the command has no placeholder.
- The empty-scenario path only trims the result. It does not collapse any whitespace left inside the command where the placeholder was.
