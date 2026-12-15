---
source: scripts/contracts/generate-permission-vocabulary.ts
source_sha256: 1f82c26f2888760b05951b7e71ecfe566cea8f7216632f526e938492226f5604
context_sha256: 10a64cd4e9049030df76ce3cb7406fa335f633448441cb75b55968c13bab4437
generated_at: 2026-12-14T09:30:36.805094+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generate-permission-vocabulary.ts

## Purpose
A small CLI script (run with `tsx`) that generates the permission vocabulary module from `authorization-keys.generated.yaml`. The output contains actions, subjects, rule ids, set names, scopes, step-up tiers and the subject-to-actions pair map. Each is emitted as a runtime array plus its union type. It exists so the backend and frontend share one generated vocabulary derived from the same YAML document.

## Key elements
- `ROOT`: the repo root, resolved from `import.meta.url` (the script runs as ESM, so `__dirname` is not used).
- `INPUT`: the YAML path, taken from the `--in` argument via `requiredPath('in', ROOT)`.
- `OUTPUT`: the destination file path, taken from the `--out` argument via `requiredPath('out', ROOT)`.
- Main flow (top-level, no exported functions): reads the YAML as UTF-8, passes it through `readPermissionVocabulary` and then `renderPermissionVocabulary`, writes the resulting text to `OUTPUT`, and logs `✓ Generated <path>`.

Usage: `tsx scripts/contracts/generate-permission-vocabulary.ts --in <yaml> --out <path>`

## Relationships
- `scripts/cli.ts`: provides `requiredPath`, which resolves the `--in` and `--out` arguments relative to `ROOT`.
- `scripts/contracts/permission-vocabulary-render.ts`: provides `readPermissionVocabulary` (parses the YAML text) and `renderPermissionVocabulary` (produces the output text). All parsing and rendering logic lives there.

## Notes
- The render module is the same text in both the backend and frontend repos. It is kept identical by hand, not synced automatically.
- Both repos write a `permission-vocabulary` module beside their other generated contract types.
- The input YAML is the same document in both repos. In this repo it is the copy at `contracts/authorization-keys.generated.yaml`, which `sync:frontend` hands over. The backend reads its own copy of the document.
- The script runs on import, with no `main` function or exports, so it is only meant to be invoked directly.
