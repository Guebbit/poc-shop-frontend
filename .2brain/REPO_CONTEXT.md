# Repo Context

_Canonical 2brain context source for AI editors._

## Core Artifacts
- `.2brain/graphify-out/GRAPH_REPORT.md` — structural and semantic code graph report
- `.2brain/EXECUTION.md` — runnable build/test/CI/migration knowledge
- `.2brain/llm-wiki/` — per-file machine-oriented pages, one per source file (page path = source path + `.md`)
- `.2brain/modules/` — human-oriented module notes, mirrored into Obsidian
- `.2brain/arch/` — component/topic pages with Mermaid diagrams
- `.2brain/repo-index.json` — semantic retrieval index backing `2brain query` (a query backend, not a document to open directly)

## Where to look

- **First contact with an unfamiliar codebase** → `.2brain/llm-wiki/OVERVIEW.md` for orientation, then `.2brain/modules/target-repo_INDEX.md` for the module map.
- **Editing or reading a source file** → read `.2brain/llm-wiki/<path>.md` first (page path = source path + `.md`). It carries the file's purpose, key elements, graph neighbours, and gotchas not in the source.
- **"How is this structured?" / "where does X live?"** → `.2brain/arch/overview.md`, then the component page it points to.
- **"How do I run / build / test / deploy this?"** → `.2brain/EXECUTION.md`.
- **"How does X reach Y?" / "what depends on X?"** → `2brain structure <repo-path> path <fileA> <fileB>` or `show <file>` (JSON, from the dependency graph).
- **Anything else, or you don't know which file** → `2brain query <repo-path> "question"`.

Artifacts describe commit `d80f8749cb7d9c4b072fdde51ae798daba3fbff8`. Before relying on a wiki page, check its source: `git diff --quiet d80f8749cb7d9c4b072fdde51ae798daba3fbff8 -- <file>` (and `git status` for uncommitted edits). Changed → prefer the source for that file and say so. Unchanged → trust the page.

## Most-used code
Change these with care — widely depended on:
<<<<<<< HEAD
- `wireModulesIntoCore()` (233 edges)
- `asStub()` (148 edges)
- `error()` (142 edges)
- `signInForTest()` (105 edges)
- `orvalMutator()` (97 edges)
- `parseOrvalFixture()` (95 edges)
- `aProblem()` (79 edges)
- `scripts` (61 edges)
- `eventually()` (54 edges)
- `contractBody()` (45 edges)
=======
- `wireModulesIntoCore()` (101 edges)
- `error()` (85 edges)
- `asStub()` (80 edges)
- `scripts` (68 edges)
- `file()` (60 edges)
- `aProblem()` (51 edges)
- `orvalMutator()` (50 edges)
- `parseOrvalFixture()` (47 edges)
- `useAccountProfileStore` (34 edges)
- `key()` (31 edges)
>>>>>>> core

## Cross-cutting flows
- Scheduled workflows reporting via notify-failure
- Workflows that check out the paired backend
- Backend-owned contract synced into this repo
- Modules that contribute to shell or sibling slots instead of importing
- Session credential, cookies and step-up flow
- Cart write and checkout integrity mechanisms
- Components the order page mounts from sibling modules
- Modules contributing buttons to the product-actions slot
- Consent-gated telemetry documentation
- Contract-first codegen pipeline (backend specs to regenerate to generated clients)
- HTTP transport: interceptors, single-flight, step-up and reauth prompt
- Sharded e2e runner (run-shards, balancer, process, verdict, durations)
- Browser storage inventory sources
- Module system core concepts
- Session and route access control flow
- Guebbit favicon and brand icon set
- Audit skills governed by RULES.md
- Open web-defence findings on this frontend
- Audit skills governed by shared RULES.md
- Browser storage declarations joined by regenerate
- Copy terms merged from shared and module YAML

## Index Metadata
<<<<<<< HEAD
- Provider: `ollama`
- Model: `qwen3.8:27b`
- Index revision: `4fdef094a53307f8cfff95e2846cb271403a4f4187948ad8edc1024ac6288b7b`
- Indexed chunks: `11532`
=======
- Provider: `claude-code`
- Model: `claude-sonnet-5-5`
- Index revision: `641271a49ed6331d3104091d9f0b325a47e6308f3c71954228fa7ddac556a8dd`
- Indexed chunks: `7517`
>>>>>>> core
- Memory entries: `0`

## Query
- Semantic query: `2brain query <repo-path> "your question" --top-k 5`
- Structure (how things connect, JSON): `2brain structure <repo-path> overview`, `find <words>`, `show <file-or-symbol>`, `path <from> <to>`
- Add durable memory: `2brain remember <repo-path> "fact/decision/runbook" --kind fact`

