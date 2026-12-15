---
source: src/globals.d.ts
source_sha256: 45006b3512aaf244cccf79afa7013693d2ec7d94e77b69a386005c9096c2e90c
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:54:59.866205+00:00
model: claude-code:claude-sonnet-5-5
---

# src/globals.d.ts

## Purpose
Ambient type declarations for globals that Vite's `define` option replaces with literal values at build time. These identifiers don't exist at runtime, so they are declared here instead of imported.

## Key elements
- `__APP_VERSION__: string`: this package's own version, taken from `package.json`. It supplies the default Faro `appVersion` telemetry tag.

## Relationships
No graph neighbors.

## Notes
- It is not a `VITE_*` env var. It is meant to always match what was actually built, so an operator can't override it by accident.
- The file only contains a type declaration and emits no code. The actual value substitution is configured in Vite's `define`, not here.
- The file's comments say `__APP_VERSION__` is used for the default Faro `appVersion` tag in `src/infrastructure/observability/config.ts`.
