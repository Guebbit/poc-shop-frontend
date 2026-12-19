---
source: tests/cross-cutting/module-map.spec.ts
source_sha256: 2dce3973326e08dbe023f54fae8ee9877c60e7bc70fa762bc079d2e8c3ab582c
<<<<<<< HEAD
context_sha256: 6d52db38bd0f9eaab8d7e8857453ffda99378d6b79e252f5e754c5b328d0757c
generated_at: 2026-12-14T13:38:36.733351+00:00
=======
context_sha256: 2142bf0b48e8522da2d7860e914aab62343f8143f9cee9a3e5322da6f5255a84
generated_at: 2026-12-19T06:27:30.833632+00:00
>>>>>>> core
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/module-map.spec.ts

## Purpose
<<<<<<< HEAD

A Vitest spec that checks the context map in `docs/modules/start.md` (the Mermaid block under the "The whole map" heading). It parses the block's edge lines and fails if the map draws a dependency that `dependsOn` doesn't allow. It also checks that the map's nodes match the module folders that exist. It doesn't compare the map to real imports. The header comment says `dependsOn` and lint already gate those, and that a self-reported scan is what the strategic-DDD page rejects.

## Key elements

- `Edge` is an interface with `from`, `to` and `kind`.
- `DOCS` is the path to `docs/modules`, resolved relative to this file.
- `KIND_OF_ARROW` maps Mermaid arrows to relationship kinds: `-->` is conformist, `==>` is customer-supplier, and `-.->` is published-language.
- `NODE` is a regex for node declarations such as `id["label"]` or `id["<b>label</b>"]`.
- `EDGE` is a regex for one edge line: from-id, an optional node body, an arrow, an optional `|"kind"|` label, then to-id. Lines that don't match are skipped. The header comment says a label that isn't one of the three kinds, such as `mounts` or a route, marks a drawing that isn't a context-map edge.
- `mermaidUnder(markdown, heading)` returns the first ```` ```mermaid ```` block after `## <heading>`, or `''` if there is none.
- `parseEdges(mermaid)` returns the edges with ids resolved to labels from the node declarations. It falls back to the raw id when no label is declared.
- `nodesAndEnds(mermaid)` returns the declared id-to-label map and the raw ids at the ends of all edges. This keeps a typo in an edge from hiding behind the id-as-label fallback.
- `key(edge)` formats an edge as `from → to (kind)` for failure output.
- `overviewMermaid()` and `overviewEdges()` read `start.md` and return its block and edges.

The tests in `describe('the context map in the overview')`:

1. The Mermaid block is found and declares at least one node.
2. Every edge is allowed by `moduleDependsOn[from]`. Refused edges are listed with `key`.
3. Every edge end is a declared node id.
4. Every declared node label, ignoring `subgraph` lines, is a name in `moduleFolderNames`.
5. Every name in `moduleFolderNames` has a node.

## Relationships

- It imports `moduleDependsOn` and `moduleFolderNames` from `scripts/module-manifest.ts`. That manifest is the source of truth the map is checked against.
- The other listed neighbors (generate-asyncapi-types, the e2e scripts, the eslint script, the mutation overlay, and the src files and Vue components) are not imported here. Nothing in the file shows an interaction with them.

## Notes

- Edge matching is line-based and the regex is case-insensitive. An edge has to sit on a single line with simple `id` or `id["label"]` endpoints to be checked.
- Edges are compared by label, which should equal the module folder name. `dependsOn` is keyed by module name, and an unknown `from` is treated as having no allowed dependencies.
- `parseEdges` and `nodesAndEnds` each build the label map with the same first-declaration-wins loop. A repeated id keeps its first label.
=======
A Vitest spec that guards the context map in `docs/modules/start.md` (the "The whole map" Mermaid block). It parses the block's edge lines and fails if the map draws an edge that `dependsOn` does not allow, or if the map and the module folders on disk disagree. It deliberately does not compare the map to real imports. `dependsOn` and lint already gate those, and a self-reported scan is what the strategic-DDD page rejects.

## Key elements
- `Edge` — `{ from, to, kind }`, where `from` depends on `to`.
- `DOCS` — path to `docs/modules`, resolved from the spec's own location.
- `KIND_OF_ARROW` — maps the Mermaid arrows to relationship kinds: `-->` conformist, `==>` customer-supplier, `-.->` published-language.
- `NODE` — regex for node declarations such as `id["label"]` or `id["<b>label</b>"]`.
- `EDGE` — regex for one edge line. A line whose `|"label"|` is not one of the three kinds is not matched, so it is skipped.
- `mermaidUnder(markdown, heading)` — returns the first Mermaid block after a `## ` heading, or `''` if there is none.
- `parseEdges(mermaid)` — returns the edges in order, with node ids resolved to their labels. If an id has no declared label, the id is used as the label.
- `nodesAndEnds(mermaid)` — returns the declared id→label map plus the raw ids at the ends of every edge.
- `key(edge)` — formats an edge as `from → to (kind)` for failure output.
- `overviewMermaid()` / `overviewEdges()` — read `start.md` and return its map block and parsed edges.

## Tests
The tests are in the `describe` block "the context map in the overview".
- The map block is found and declares at least one node.
- Every edge is allowed by `moduleDependsOn[from]`.
- Every edge end is a declared node. This catches id typos that the label fallback would otherwise hide.
- Every declared node label, excluding `subgraph` lines, is a name in `moduleFolderNames`.
- Every name in `moduleFolderNames` has a node on the map.

## Relationships
- Imports `moduleDependsOn` and `moduleFolderNames` from `scripts/module-manifest.ts`. This is the only graph neighbor it uses directly. The manifest supplies the allowed-dependency table and the list of module folders that the map is checked against.
- The other listed neighbors are not imported or referenced in this file.

## Notes
- The spec only reads the docs and the manifest. It does not inspect source imports.
- Edge matching is line-based. A multi-line or differently shaped edge would be silently skipped, not reported.
- `parseEdges` and `nodesAndEnds` each build their own node map, using the first declaration of an id.
>>>>>>> core
