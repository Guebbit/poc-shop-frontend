---
source: scripts/eslint/comment-links.ts
source_sha256: 31fdc894a3b03d2c5721643f09f1e25616fbc2fba2e85beea2af05615ae275a5
context_sha256: ced9b2df07acca3455724fe4b961d59a5178e41c790343dba12603130796cc1b
generated_at: 2026-12-14T09:40:25.604035+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/eslint/comment-links.ts

## Purpose
Defines an ESLint rule, `commentLinks`, that flags comments citing a `.ts`/`.tsx` file that no longer exists. It is the comment-side counterpart of `scripts/docs/check-references.ts`, which does the same check for `docs/*.md` pages, and it reuses that machinery so a renamed or removed file doesn't leave a comment pointing at nothing.

## Key elements
- `commentLinks` — the exported rule, built with `ESLintUtils.RuleCreator.withoutDocs`. It has type `problem`, no options and one message id, `stale`. On `Program`, it scans every comment from `context.sourceCode.getAllComments()` and reports each unresolved reference at the comment's location.
- `URL_LIKE` — regex that blanks out URLs (`scheme://…`, `www.…`) before scanning, so external links are never matched.
- `TS_SEGMENT` / `TS_REFERENCE` — regexes that match a `.ts`/`.tsx` path. Segments can be ordinary words or `<placeholder>`s. Placeholders are matched inside the regex so that something like `src/modules/<name>/module.ts` is captured whole and then skipped.
- `targets()` — lazily caches the tracked-file sets from `trackedTargets(ROOT)` in the module-level `targetsCache`, so git is read once per lint run.
- `resolvesTsReference(reference, filename)` — decides whether a reference is valid:
  - A reference containing `<` is always accepted.
  - A `./` or `../` reference is resolved against the directory of the file being linted, using `existsSync`.
  - Anything else is accepted if `claimsAPath` says it doesn't claim a path, if `allowedPathPrefix` allows it, or if `resolves` finds it among the tracked files.

## Relationships
- `scripts/docs/repo-references.ts` — supplies `allowed` (imported as `allowedPathPrefix`), `trackedTargets`, `resolves`, `claimsAPath` and `ROOT`. These are the same helpers the docs reference checker uses.
- `scripts/eslint/index.ts` — a neighbor of this file; presumably where the rule is registered (not visible here).
- `tests/unit/scripts/eslint/comment-links.spec.ts` — unit tests for the rule.

## Notes
- Only `.ts`/`.tsx` references are checked. Markdown or plan-doc names in comments are deliberately not checked, because no reliable pattern was found.
- External URLs are exempt. The repo can't control whether they rot, and linking to third-party `.ts` files is what the third-party-code rule asks for.
- The rule is not type-aware. It works on the comment token stream, since comments are not in the AST.
- `targetsCache` persists for the whole process, so files created after the first lookup are not seen within the same run.
