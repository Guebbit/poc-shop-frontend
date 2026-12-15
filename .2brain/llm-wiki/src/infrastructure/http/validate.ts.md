---
source: src/infrastructure/http/validate.ts
source_sha256: 70f77f08efda83948a4d84aa443bd9c42d2ff02e0e16797d593ff2f04215a706
context_sha256: 759a9aeb9c201611a68218061aea8556a9b6843a1996f17884c52d5541e94bcf
generated_at: 2026-12-14T10:00:10.333483+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/http/validate.ts

## Purpose
Contract validation for `orvalMutator`. It gates and performs Zod parsing of outgoing request bodies and incoming response bodies against the schemas resolved from the response-schema map. The goal is to make the generated API types' promises true at runtime. A mismatch throws in dev, unit and e2e profiles. In production it only reports to observability.

## Key elements
- **`shouldValidateResponses()`**: reads `VITE_VALIDATE_RESPONSES` (`'true'`/`'false'`). When unset it defaults to ON unless `MODE === 'test'`, and that includes production.
- **`shouldValidateRequests()`**: the request twin, driven by `VITE_VALIDATE_REQUESTS` with the same default.
- **`isReportOnly()`**: true when `PROD` is set and `VITE_CONTRACT_THROW !== 'true'`. In this mode a mismatch is reported but never thrown.
- **`formatContractIssues(issues)`**: renders every Zod issue as a `  - <path>: <message>` line, using `(root)` for an empty path.
- **`validateResponseAgainstContract(config, data)`**:
  - Skips `responseType === 'blob'`.
  - Resolves the schema via `resolveResponseSchema`.
  - On an unmapped route it logs a `[contract]` warning and returns. The warning is suppressed while the schema table is still loading.
  - In report-only mode, object schemas are `.strip()`ped first, so unknown keys are tolerated.
  - On failure it sends the diagnostic to `useObservabilityStore().captureException`. Outside report-only mode it also calls `logger.error` and throws a `syntheticProblem(0, 'Contract Mismatch', 'CONTRACT_MISMATCH', translate('api-errors.unknown'))`, typed as `AxiosResponseErrorData`.
- **`validateRequestAgainstContract(config)`**:
  - Skips non-JSON payloads. `isJsonPayload` is a private helper that excludes `FormData`, `Blob`, and non-objects.
  - Returns on an unmapped route.
  - On failure it reports to observability. Outside report-only mode it logs and throws a plain `Error(diagnostic)`.

## Relationships
- **`response-schema-map.ts`**: supplies `resolveResponseSchema`, `resolveRequestSchema` and `isResponseSchemaTableLoading`, which choose the schema for a method and URL.
- **`problem.ts`**: `syntheticProblem` builds the rejection envelope thrown on a response mismatch.
- **`contract-mismatch-text.ts`**: `CONTRACT_MISMATCH_TEXT` is embedded in both diagnostics.
- **`types.ts`**: `AxiosResponseErrorData` is the type the thrown envelope must satisfy.
- **`index.ts`**: a graph neighbor of this file. Its contents are not shown here.
- **External collaborators**:
  - `logger`
  - the observability store (`captureException`)
  - `translate` from i18n
  - `zod` (type-only import)
  - axios's `AxiosRequestConfig`

## Notes
- The `MODE !== 'test'` default is deliberate. Vitest also sets `DEV`, and many unit tests call `orvalMutator` with partial fixtures.
- Production fails open. Only builds with `VITE_CONTRACT_THROW=true` (the `build:e2e` bundle) throw.
- The response rejection carries only a generic translated message. The full field list goes to Faro and, outside report-only mode, to the console. The Cypress `[contract]` hook relies on that console line.
- Request validation only validates and never rewrites a body. Converting `''` to `null` is `toRequestBody`'s job, one layer up.
- `zod` is imported as a type only, to keep it out of the entry chunk. Object schemas are detected by `schema.type === 'object'` and cast, not by `instanceof`.
- `oneOf` responses such as login are not object schemas, so they are never stripped.
- The eslint `only-throw-error` rule is disabled on the throw. The envelope is the client's rejection contract.
