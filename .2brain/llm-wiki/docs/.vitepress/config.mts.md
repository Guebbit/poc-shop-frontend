---
source: docs/.vitepress/config.mts
source_sha256: 04c07c53ef2c669a35ee8f493f6e8affbc2b7093f111ae4c6f0cb29f0695044e
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T09:23:31.453784+00:00
model: claude-code:claude-sonnet-5-5
---

# docs/.vitepress/config.mts

## Purpose

VitePress configuration for the "Boilerplate Vue Frontend" documentation site. It sets site metadata, a custom Mermaid rendering hook, Vite tweaks for bundling Mermaid, the top navigation, and sidebars. The sidebar for module pages is generated from the files in `docs/modules`, and the other sections are hand-written.

## Key elements

- **`ModulePage` interface**: `name`, `title`, `group`, and optional `parent` for a module page's sidebar placement.
- **`modulePages`**: Reads every `.md` file in `docs/modules` at config load, skipping `start` (an overview page, not a module). For each page it takes:
  - `title` from the first `# ` heading, falling back to the file name.
  - `group` from a `group:` frontmatter line, defaulting to `generic`.
  - `parent` from a `parent:` frontmatter line.
  
  The list is sorted by name.
- **`moduleItem(page)`**: Builds a sidebar item linking to `/modules/<name>`. Pages that name it as `parent` are nested below it, using their titles.
- **`moduleGroups`**: Sidebar sections for `core`, `supporting` and `generic`, in that order. Only top-level pages (no `parent`) appear directly, and empty groups are dropped.
- **`mermaidAliases`**: Maps Mermaid's CommonJS-only helpers (dayjs plugins, cytoscape UMD) to their ESM builds so `docs:dev` can bundle them. The comment says this is the list the retired `vitepress-plugin-mermaid` carried.
- **Default export (`defineConfig`)**:
  - `title`, `description`, and `lastUpdated: true`.
  - `markdown.config`: overrides the markdown-it `fence` rule. A ```` ```mermaid ```` fence becomes `<MermaidDiagram code="…" />` with the content URI-encoded. Other fences use the original renderer.
  - `vite.optimizeDeps.include`: pre-bundles `@braintree/sanitize-url`, `dayjs`, `debug`, `cytoscape-cose-bilkent` and `cytoscape`. `vite.resolve.alias` is set to `mermaidAliases`.
  - `themeConfig.search`: local search provider.
  - `themeConfig.nav`: Home, Understand, Build, Modules, Operate, Reference. Each section links to its `start` page, and Home links to `/`.
  - `themeConfig.sidebar`: hand-written sidebars for `/understand/` (The shape, Mechanisms, Design) and `/build/` (Run it, Change it, Test it, Check the interface, and possibly more beyond what is shown here). Several entries nest a "decisions", "recipe" or similar sub-page under a parent page.

## Relationships

No graph neighbors. It reads the `docs/modules/*.md` files from disk at load time. It also emits a `<MermaidDiagram>` component that the theme must provide, which is not defined in this file.

## Notes

- Adding or removing a module page in `docs/modules` changes the sidebar with no edit to this file. The comment says this keeps the file identical across tiers.
- Module metadata is parsed with regexes (`^# (.+)$`, `^group: (.+)$`, `^parent: (.+)$`) rather than a frontmatter parser. These lines must be formatted exactly that way to be picked up.
- `start` is excluded from `modulePages`, so `/modules/start` is only reachable through the nav link.
- The `/understand/` and `/build/` sidebars are static. A new page in those sections needs a manual entry here.
- Mermaid is handled by the custom fence rule and aliases, not by a plugin.
