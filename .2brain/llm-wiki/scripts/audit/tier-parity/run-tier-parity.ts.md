---
source: scripts/audit/tier-parity/run-tier-parity.ts
<<<<<<< HEAD
source_sha256: 714b68983bac382fcbdba0845b42b3828b74a47587d3339a0ee8eecb2eca3aca
context_sha256: bf9618bc8517f4e587292ce6eeac8cf49f8e9bbfcb6adc3abf1bdeae4e42c593
generated_at: 2026-12-14T09:28:53.541873+00:00
=======
generated_at: 2026-12-19T05:59:59.535149+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/tier-parity/run-tier-parity.ts

## Purpose
<<<<<<< HEAD
Command-line entry point for the tier-parity check, run with `npm run audit:tier-parity` from the repo root. It prints the differences between neighbouring tiers that `tier-parity.yaml` does not explain. It is a report: it exits 0 whatever it finds.

## Key elements
- **Top-level script (no exports):** a single `console.log` call that chains three functions from `./tier-parity`:
  1. `loadConfig` reads `scripts/audit/tier-parity/tier-parity.yaml`.
  2. `tierParity` takes `process.cwd()` and the loaded config and computes the differences.
  3. `formatReport` turns the result into the text that gets printed.

## Relationships
- Depends only on `scripts/audit/tier-parity/tier-parity.ts`, which provides `loadConfig`, `tierParity` and `formatReport`. This file contains no comparison logic of its own and only wires those functions to the working directory and stdout.

## Notes
- The config path is built from `process.cwd()` rather than `__dirname` or `import.meta`. The file is meant to be byte-identical in a CommonJS repo and an ESM repo, and each of those two constructs exists in only one of them. The script therefore has to be run from the repo root.
- Findings never change the exit code. Only an error from git itself, such as a tier's branch missing in the local repo, stops the script.
- It has a `#!/usr/bin/env tsx` shebang.
=======
Command-line entry point for the tier-parity check, run with `npm run audit:tier-parity` from the repo root. It prints the differences between neighbouring tiers that the tier-parity config does not explain. It is a report, not a gate.

## Key elements
- **Top-level script (no exports):** It loads the config with `loadConfig`, passes the result and `process.cwd()` to `tierParity`, then passes that result to `formatReport` and writes it with `console.log`.
- **Config path:** `scripts/audit/tier-parity/tier-parity.yaml`, joined onto `process.cwd()`. It is passed to `loadConfig` and is not read directly by this file.

## Relationships
- Imports `formatReport`, `loadConfig` and `tierParity` from `./tier-parity` (`scripts/audit/tier-parity/tier-parity.ts`). That module holds all of the logic. This file only wires the three calls together.

## Notes
- The script exits 0 whatever differences it finds. Only git's own error stops it, for example when a tier's branch is missing locally.
- The config path is `process.cwd()`-relative on purpose. The file is byte-identical in a CommonJS repo and an ESM repo, and `__dirname` and `import.meta` each exist in only one of them. Run it from the repo root.
- The shebang is `#!/usr/bin/env tsx`.
>>>>>>> core
