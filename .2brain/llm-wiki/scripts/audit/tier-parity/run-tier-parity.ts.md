---
source: scripts/audit/tier-parity/run-tier-parity.ts
source_sha256: 714b68983bac382fcbdba0845b42b3828b74a47587d3339a0ee8eecb2eca3aca
context_sha256: bf9618bc8517f4e587292ce6eeac8cf49f8e9bbfcb6adc3abf1bdeae4e42c593
generated_at: 2026-12-19T10:47:03.332422+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/tier-parity/run-tier-parity.ts

## Purpose
Command-line entry point for the tier-parity check, run with `npm run audit:tier-parity` from the repo root. It prints the differences between neighbouring tiers that `tier-parity.yaml` does not explain. It is a report, not a gate.

## Key elements
- **Top-level script (no exports):** Loads the config, runs the check against the current working directory, formats the result and writes it to stdout with `console.log`.
  - Config path: `scripts/audit/tier-parity/tier-parity.yaml`, joined onto `process.cwd()`.
  - Call chain: `loadConfig(...)`, then `tierParity(process.cwd(), config)`, then `formatReport(...)`.
- **Shebang:** `#!/usr/bin/env tsx`, so the file is run with `tsx`.

## Relationships
- Imports `formatReport`, `loadConfig` and `tierParity` from `./tier-parity`. That module holds the logic: config loading, the comparison, and report formatting. This file only wires them together.

## Notes
- **Exit code:** Exit is 0 whatever differences are found. Only git's own error stops it, for example when a tier's branch is missing in the local repo.
- **`process.cwd()`, not `__dirname`:** The config path is relative to the working directory on purpose. The file is byte-identical in a CommonJS repo and an ESM repo, and `__dirname` and `import.meta` each exist in only one of them. Run it from the repo root.
