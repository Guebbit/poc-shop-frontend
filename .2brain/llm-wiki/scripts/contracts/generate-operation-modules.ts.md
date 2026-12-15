---
source: scripts/contracts/generate-operation-modules.ts
source_sha256: 7604006276243acc43a2ac9f8cb03a89a48e5892f743426fd2c641009ccb6801
context_sha256: 3e329361d3f0c4b5be7e634db3ce9be5efc4b7f8ac1766f4d0dc9107669589aa
generated_at: 2026-12-14T09:30:26.933116+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-operation-modules.ts

## Purpose
A `tsx` script that reads the bundled `openapi.yaml` and emits a generated TypeScript file exporting `OPERATION_MODULES`, a map from each generated `@api` function name to the backend module that owns it. The module is taken from each operation's `x-module` stamp. The contract doesn't otherwise say which module owns an operation, so this map gives lint or test checks (the module-coupling cross-cutting spec) something to compare an import against `dependsOn`.

## Key elements
- `OpenApiOperation` / `OpenApiDocument`: minimal types covering only the fields read (`operationId`, `x-module`, `requestBody.content`, `paths`).
- `ROOT`, `INPUT`: repo root (derived from `import.meta.url`, since the script runs as ESM) and the `openapi.yaml` path at that root.
- `OUTPUT`: absolute output path from the required `--out` argument, via `requiredPath('out', ROOT)`.
- `OPERATION_METHODS`: the HTTP methods checked on each path item.
- `isOperation`: type guard that accepts any non-null object.
- `functionNames(operationId, operation)`: returns `[operationId]`, or `[operationId, operationId + 'WithMultipart']` when the request body declares more than one content type.
- Top-level script body: parses the YAML with `yaml`, walks every path and method, collects `[name, module]` pairs, sorts them by name with `localeCompare`, and writes the file with a "DO NOT EDIT" header. It then logs `✓ Generated <path>`.

## Relationships
- `scripts/cli.ts`: supplies `requiredPath`, which resolves the `--out` argument for this script.

## Notes
- The `WithMultipart` renaming is copied by hand from the orval config's `contentTypeOperationNames`. If that rule changes, update it here too. The module-coupling spec fails if the map and the generated client disagree.
- The generated header names `npm run gen:api` as the regeneration command.
- Operations with no `operationId` or no `x-module` (system endpoints declared directly in the root document) are skipped and get no entry.
- All the work happens at module top level on import, so the script has no exported API and requires `--out` to run.
- Any operation with more than one request content type gets the `WithMultipart` name, not only JSON-plus-multipart ones. The header comment describes the rule as covering JSON or multipart.
