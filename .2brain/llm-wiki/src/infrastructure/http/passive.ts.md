---
source: src/infrastructure/http/passive.ts
source_sha256: 3e1888099269b98171d6174311d91c150216f5ecb020836c7bdcae2504f2e37f
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:58:47.793482+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/passive.ts

## Purpose
Provides the per-call axios config that marks a request as passive, meaning it was not made by the person acting. The server counts every other request as activity for the staff idle clock. Reads the app makes on its own, such as a token refresh, an abilities re-read or the notifications sync, must carry this header. Otherwise an unattended staff tab would never idle out.

## Key elements
- `SESSION_PASSIVE_HEADER`: constant holding the header name `'Session-Passive'`. The paired backend's session guard (`src/app/guards/authentications.ts`) reads it.
- `asPassive(options?)`: takes optional `AxiosRequestConfig` overrides and returns a shallow copy with `headers['Session-Passive'] = 'true'` added. Any headers already in `options` are kept.

## Relationships
The dependency graph lists no neighbors. The only import is the `AxiosRequestConfig` type from `axios`. The header contract is shared with the paired backend's session guard.

## Notes
- The input is not mutated. `options` and `options.headers` are spread into a new object.
- Headers are merged with an object spread. An eslint-disable comment for `no-misused-spread` explains that this copies `AxiosHeaders`' own enumerable entries, and says `orvalMutator` merges headers the same way.
- If `options` already sets `Session-Passive`, `asPassive` overrides it with `'true'`.
