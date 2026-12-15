---
source: scripts/audit/code-shape/scripts/shallow-candidates.ts
source_sha256: a4efa95f47e9fee4b9c3c64b1a2e1c1d15832488c6eaa3e59dc41594de90ee29
context_sha256: 6cc77fd04a4db9ee07c6d5d75fdbe59dab9fb498926b1fc3d499d8c76eed9f16
generated_at: 2026-12-14T09:26:18.838682+00:00
model: claude-code:claude-sonnet-5-5
---

# scripts/audit/code-shape/scripts/shallow-candidates.ts

## Purpose

Counts the facts the `code-shape` audit uses to judge shallow code: small functions with one or two users, pure forwarders, optional parameters no caller passes, and files with one or two importers. It only produces counts; verdicts belong to the audit itself (`scripts/audit/code-shape/SKILL.md`). It is built on the TypeScript type checker rather than text search, so import aliases, re-exports, `obj.fn` reads off `{ fn }` objects, and destructured names resolve to the single function they name.

## Key elements

- **Thresholds** (constants): `SMALL_BODY_LINES = 3` (body line span), `FEW_USERS = 2`, `FEW_EXPORTS = 2`.
- **Path rules** (regexes): `BARREL` (module `index.ts` barrels, the published surface), `NEVER_A_CANDIDATE` (module tests, `tests/`, `*.generated.ts`, `contracts/`, `src/types/`; still counted as users), and `LAID_OUT_FILE` (module-layout role files and every `.vue` file, never lazy files).
- **`FunctionFacts`** (exported interface): per-function facts: file, line, name, `bodyLines`, `references`, `referencedFrom`, optional `forwardsTo`, `optionalNeverPassed`, and `published`.
- **`FileFacts`** (exported interface): per-file facts: `exports`, `importedBy`, `published`.
- **`ShallowReport`** (exported interface): the four candidate lists: `smallAndRare`, `passThroughs`, `optionalNeverPassed`, `lazyFiles`.
- **`Usage`** and **`NamedFunction`** (internal types): `Usage` holds per-symbol reference counts, referencing files, and per-call argument counts (`Infinity` for a spread). `NamedFunction` is a function declaration, or a variable holding an arrow or function expression, with its name, body, and parameters.
- **`PLUMBING`**: the set of import/export syntax kinds that are not counted as uses.
- **`targetOf`**: resolves an identifier to its final symbol, following shorthand properties, import aliases, and `{ fn }` slots.
- **`slotValueOf` / `followProperty`**: map an object-literal member (`{ fn }` or `{ x: fn }`) back to the function it holds.
- **`destructuredTargetOf`**: resolves names bound by object destructuring, including on `import()` results.
- **`callArgumentsOf`**: returns the argument count when an identifier (or `obj.fn`) is the callee of a call.
- **`projectFiles`**: the program's source files, excluding declaration files and external libraries.
- **`namedFunctionOf`**: extracts a named function from a node. Overload signatures without bodies are skipped.
- **`isBoundToLocal`**: true for an object literal that initialises an untyped, unexported local variable.

The file continues beyond the portion documented here. The code shown contains the helpers and types, not the code that assembles the report.

## Relationships

- `generate-shallow-candidates.ts` is the generator that builds the TypeScript program, which includes the Vue virtual sources described below. This module's header says it supplies the facts from that program.
- `tests/unit/scripts/audit/shallow-candidates.spec.ts` is the unit test for this module.
- `src/modules/locales/tests/use-dictionary-aggregation.spec.ts` is linked in the graph. The visible code does not show how it interacts with this module, apart from the `NEVER_A_CANDIDATE` rule that module tests count as users but are never candidates.

## Notes

- A self-call is not a use. A `{ fn }` slot in an unexported, untyped local object is plumbing. In a call argument, or in a returned, exported, or interface-typed object, it is a use (that is how handlers get registered).
- Known limit: `obj.fn` on an interface-typed object is not followed, so its `{ fn }` slot counts instead.
- Vue-aware: `.vue` scripts appear as virtual `<file>.vue.ts` sources with line numbers preserved. `relativeOf` reports them under their real `.vue` name.
- `optionalNeverPassed` is reported only when every use of the function is a direct call.
- Body size is measured in lines, not statements, because one statement can span thirty lines.
