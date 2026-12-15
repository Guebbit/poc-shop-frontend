---
source: scripts/docs/document-facts.ts
source_sha256: 562d490d4cf6b5d371bf4ef36e1e7890e65cdbeb5fc4e1fb3241ab60f57e7407
context_sha256: 106866f5a7364f0fe84ace06a3101260800a29c76dc93bc7d877661d4072cbef
generated_at: 2026-12-14T09:34:19.363724+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/docs/document-facts.ts

## Purpose

Pure, text-in/findings-out checks for facts that docs pages state about `package.json` and the generated API contract. It is kept separate from the file-path sweep because these rules need no git tree, only a page's text and a list of names, so each rule is a plain function that a spec can drive with a fixture.

## Key elements

- `DocumentPage` — `{ path, text }`: a page's repo-relative path and markdown.
- `FactFinding` — `{ page, problem }`: one failed claim and the page that makes it.
- `npmScriptsCited(text)` — distinct `npm run <name>` script names in a page, inline or fenced. A trailing `--` argument list is not part of the name.
- `missingScripts(pages, known)` — findings for cited scripts absent from the `known` set (this repo plus the paired backend).
- `listedPackages(text)` — package names in code spans in the second cell of table rows (lines starting with `|`). Only names that look like packages (`vue`, `@scope/name`) are kept.
- `staleListings(page, installed)` — findings for packages the dependencies page lists that are not in `installed`.
- `fencedContractImports(text)` — `{ from, name }` for each binding imported from `@api` or `@api/schemas` inside code fences. `type` markers and `as` aliases are dropped.
- `unknownContractImports(pages, exportsOf)` — findings for imported names not in the export set for that specifier.
- `exportedNames(source)` — regex-reads a generated TS file for `export [declare] const|function|type|interface|enum|class Name` at column zero.
- `missingFrontMatter(pages)` — findings for pages without a front-matter block, a valid `type` (`concept`, `task`, `reference`, `troubleshooting`), or a non-empty `audience` list drawn from `staff`, `owner`, `developer`, `architect`, `operator`, `anyone`. `docs/index.md` is exempt.

## Relationships

- `scripts/docs/check-references.ts` supplies the pages, the script names, the installed packages and the contract export sets. It reports the findings these functions return.
- `tests/unit/scripts/document-facts.spec.ts` exercises these functions directly with fixtures.
- `scripts/lighthouse/evaluate.ts` has no visible interaction in this file's content.

## Notes

- The only external dependency is `yaml`, whose `parse` reads front-matter. A block that parses to something other than a mapping is treated as `{}`, so it yields `type` and `audience` findings rather than "no front-matter block".
- `exportedNames` relies on the generated file (orval output) keeping every export as a plain column-zero `export <kind> Name`. Other export forms, such as `export { … }` lists, would not be seen.
- `unknownContractImports` indexes `exportsOf[from]` directly. The caller must supply an entry for both `@api` and `@api/schemas`.
- `listedPackages` reads only the second cell of each table row, so package names elsewhere on the page do not count as listings.
- `audience` must be a YAML list, not a bare string.
