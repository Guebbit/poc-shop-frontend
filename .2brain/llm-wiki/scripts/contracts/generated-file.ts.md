---
source: scripts/contracts/generated-file.ts
source_sha256: 52be0c5e45c0ced5bd3296a1093b429dd8190ef06ec6ee7f2de5072922124b81
context_sha256: 6cd0273cbb437752c74e30093c04edefa7b852df85b9e813c5fa2c6bcdbb9368
generated_at: 2026-12-14T09:31:21.404937+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/contracts/generated-file.ts

## Purpose
Provides the shared "write-or-verify" tail that every contract generator ends with. A generator hands it the expected file text. The helper then either writes that text to disk or, under `--check`, verifies the file on disk matches. The file is marked as a shared script that is byte-identical in both repos of the pair.

## Key elements
- `writeOrCheck(output, text, label, fixCommand = 'npm run gen:api')`: the only export.
  - `output`: absolute path of the generated file.
  - `text`: the file's full expected text.
  - `label`: what the file is generated from (e.g. `openapi.yaml`), used in messages.
  - `fixCommand`: the command named in the failure message.
  - **Normal mode:** creates the parent directory recursively, writes the file as UTF-8, and logs `✓ Generated <output>`.
  - **`--check` mode:** writes nothing. If the file exists and equals `text`, it logs `✓ <output> is current with <label>`. Otherwise it prints an error with the fix command and a reminder to commit the result, and sets `process.exitCode = 1`.

## Relationships
- Imports `hasFlag` from `scripts/cli.ts` to detect the `--check` flag.
- Called by the generators in `scripts/contracts/`, such as `generate-module-registry.ts` and `generate-shared-rules.ts`, as the last step that writes or checks their output.

## Notes
- Failure is signalled through `process.exitCode` rather than `process.exit()`, so the error message flushes before the process ends.
- The directory is created before writing because `regenerate` writes some of these files before orval creates `api/`.
- A missing file under `--check` counts as a mismatch.
- Comparison is an exact string match against the file contents.
- Because the file is byte-identical across both repos, any edit has to be mirrored in the paired repo.
