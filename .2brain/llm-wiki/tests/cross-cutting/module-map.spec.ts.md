---
source: tests/cross-cutting/module-map.spec.ts
source_sha256: 2dce3973326e08dbe023f54fae8ee9877c60e7bc70fa762bc079d2e8c3ab582c
context_sha256: 57101578fb110c40d5ccd56c3b5a9de4daf258cf5a00be279809442c864947cc
generated_at: 2026-12-19T12:02:00.508242+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/cross-cutting/module-map.spec.ts

## Purpose
A Vitest spec that guards the context map, the Mermaid diagram under "The whole map" in `docs/modules/start.md`. It parses the diagram's edge lines and checks them against `moduleDependsOn` and the module folders from `scripts/module-manifest`. It deliberately does not compare the map to real imports, because `dependsOn` and lint already gate those. Module pages link to the map instead of redrawing it.

## Key elements
- `Edge` is the shape `{ from, to, kind }` for one map edge.
- `DOCS` is the path to `docs/modules`, resolved relative to the spec file.
- `KIND_OF_ARROW` maps Mermaid arrows to relationship kinds: `-->` is conformist, `==>` is customer-supplier, and `-.->` is published-language.
- `NODE` is a regex for node declarations such as `id["label"]` or `id["<b>label</b>"]`.
- `EDGE` is a regex for one edge line: `from`, an arrow, an optional `|"label"|`, and `to`. Lines whose label is not a context-map kind are skipped.
- `mermaidUnder(markdown, heading)` returns the body of the first ```` ```mermaid ```` block after a `## heading`, or `''` if there is none.
- `parseEdges(mermaid)` returns the `Edge[]` in order of appearance, using node labels where declared and the raw id otherwise.
- `nodesAndEnds(mermaid)` returns the declared id-to-label map and the raw ids at the ends of every edge.
- `key(edge)` formats an edge as `from → to (kind)` for failure output.
- `overviewMermaid()` and `overviewEdges()` read `start.md` and return its block and edges.

The tests in `describe('the context map in the overview')` check that:
1. The block is found and declares at least one node.
2. Every edge is allowed by `moduleDependsOn[from]`.
3. Every edge end is a declared node, so a typo can't hide behind the id-as-label fallback.
4. Every declared node label, excluding `subgraph` lines, is a name in `moduleFolderNames`.
5. Every name in `moduleFolderNames` has a node.

## Relationships
- It imports `moduleDependsOn` and `moduleFolderNames` from `scripts/module-manifest.ts`. These are the source of truth for allowed dependencies and for which modules exist.
- The other listed neighbors are not imported here, and the file does not interact with them directly.

## Notes
- Edge endpoints are resolved by node label. Labels must therefore match module folder names for the `dependsOn` lookup to work.
- A label that is not a context-map kind, such as `mounts` or a route, marks a drawing that is not a context-map edge. `EDGE` skips it instead of failing.
- `subgraph ID["label"]` lines are stripped before the node-to-disk check, because they name groups and not modules.
- The first declaration of a node id wins when an id is declared more than once.
