---
source: tests/support/unit/jsdom-quiet-css.environment.ts
source_sha256: bba9a1a2b47b23a02a81a3426087864fb00ac73c13df51f89c01f595480a4f38
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T14:33:42.388555+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/jsdom-quiet-css.environment.ts

## Purpose
A custom Vitest environment that wraps the built-in jsdom environment and suppresses jsdom's "Could not parse CSS stylesheet" errors. Vuetify's stylesheets nest `@media` inside `@layer`, which jsdom's CSS parser cannot read. The resulting noise is harmless, because jsdom keeps every rule it can parse, but it buries more useful warnings. CSS stays fully enabled, so specs can still assert on computed styles, unlike with `css: false`.

## Key elements
- `createFilteredConsole()`: builds a jsdom `VirtualConsole`. It captures the real `console` up front, because jsdom later replaces `globalThis.console` with one that routes back into the virtual console and would cause a loop. Regular `console.*` output is forwarded with `forwardTo(realConsole, { jsdomErrors: 'none' })`. A `jsdomError` handler then does the following:
  - Drops errors whose `type` is `css-parsing`.
  - Prints the `cause.stack` for `unhandled-exception` errors that have an `Error` cause.
  - Prints `error.message` for everything else.
- `withFilteredConsole(options)`: copies the environment options and sets `options.jsdom.virtualConsole` to a fresh filtered console. Vitest spreads these options after its own `virtualConsole`, so this one wins.
- `environment` (default export): a Vitest `Environment` named `jsdom-quiet-css` with `viteEnvironment: 'client'`. Its `setup` and `setupVM` delegate to `builtinEnvironments.jsdom` with the filtered-console options.

## Relationships
No graph neighbors. It depends on `builtinEnvironments` and `Environment` from `vitest/runtime` and on `VirtualConsole` from `jsdom`. Vitest loads this file for specs that name this environment.

## Notes
- The `VirtualConsole` is built inside the environment rather than in the Vitest config, because the config is serialized to worker processes and a `VirtualConsole` is not cloneable.
- jsdom's `type` field on errors is not in the `Error` typings, so the handler casts to read it.
- This is a temporary workaround. The file says to go back to plain `environment: 'jsdom'` once jsdom's parser handles nested at-rules inside `@layer`.
- `setupVM` is called with a non-null assertion (`!`) on the built-in jsdom environment.
