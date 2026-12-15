---
source: scripts/contracts/generate-shared-rules.ts
source_sha256: 556045fe4d765573e2ecffcfa61495a61a3d8ac78fb1e19a6868b19db120edfe
context_sha256: 21fad2724fa043a5da18aea09a17b84ffef1c567ff540bef343f9e441a69b0de
generated_at: 2026-12-14T09:31:05.523225+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-shared-rules.ts

## Purpose
A `tsx` script that regenerates everything derived from the frontend-owned shared rules YAML files. For each rule in the `SHARED_RULES` registry it emits a committed JSON Schema (from the rule's Zod schema, so other frontends can validate the same YAML without Zod) and a gitignored generated TypeScript file (an `as const` data file) that the code imports. With `--check`, it writes nothing and fails on stale files. The script itself has no argument parsing, so the check/write switch is handled in `writeOrCheck`.

## Key elements
- `ROOT`: repo root, resolved from `import.meta.url` because the script runs as ESM.
- `FIX_COMMAND`: `npm run gen:shared-rules`, the command named in a stale-file failure.
- `readRules(relative, schema)`: reads a repo-relative YAML file, parses it with `yaml`, and validates it with the Zod schema. It is passed to rules as the `LoadRules` implementation.
- `modulesWith(file)`: lists the directories under `src/modules` that contain the given file, sorted alphabetically. It is the `ModulesWith` implementation.
- `documentOf(rule)`: returns the data for a rule. It calls `rule.derive(readRules, modulesWith)` if the rule has one, and otherwise reads `rule.source` with `rule.schema`.
- `formatted(file, content)`: formats text with Prettier, using the config resolved for that path (including `.editorconfig`), so `prettier:check` accepts the output unchanged.
- `writeRule(name, rule)`: builds the JSON Schema with `z.toJSONSchema` and writes it to `shared/rules/schemas/<name>.generated.schema.json`. It also renders the TypeScript with `renderGenerated` and writes it to the path in the rule's `generate.out`. Both outputs go through `writeOrCheck`.
- Top-level call: runs `writeRule` for every `SHARED_RULES` entry in parallel and routes any rejection to `failScript`.

## Relationships
- `./generated-file`: provides `writeOrCheck(file, content, source, fixCommand)`, which does the write-or-compare for each output.
- `./shared-rules/render`: provides `renderGenerated`, which produces the generated TypeScript text from the source list, the rule's generation settings, and the document.
- `./shared-rules/rules`: provides the `SHARED_RULES` registry and the `LoadRules`, `ModulesWith` and `SharedRule` types.
- `../fail-script`: provides `failScript`, the top-level error handler.

## Notes
- Only the JSON Schemas are committed, so only they can go stale. The generated TypeScript files are rebuilt on install.
- The backend runs the same renderer over its own `shared/rules/`. The two sides don't read each other's files except the synced ones.
- Zod 4's built-in `z.toJSONSchema` is used for schema export.
- Further background is in `docs/understand/shared-rules.md`.
