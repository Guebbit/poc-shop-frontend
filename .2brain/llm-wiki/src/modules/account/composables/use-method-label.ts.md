---
source: src/modules/account/composables/use-method-label.ts
source_sha256: d0ec4470865aa62007da634a66906cee8d2691edad17703fc71f1be808efba71
context_sha256: e51eef7b00de06b46d60b7b3c473cbf46e47adcb4946995b43e4a17292aa6c06
generated_at: 2026-12-14T10:13:08.072913+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/composables/use-method-label.ts

## Purpose
Provides a composable that turns a two-factor method's wire name (e.g. `'email'`, `'totp'`) into display copy. It never branches on the method: if a locale key exists for the name it uses the translation, otherwise it shows the raw wire string. A method added later (e.g. `sms`) therefore stays readable without a code change here.

## Key elements
- `useMethodLabel()` — composable that calls `useI18n()` and returns `{ methodLabel }`, resolved against the active locale.
- `methodLabel(method: string): string` — builds the key `two-factor.method-${method}`. It returns `i18n.t(key)` when `i18n.te(key)` is true, and `method` unchanged otherwise.

## Relationships
- Depends on `vue-i18n` (`useI18n`) for `t` and `te`.
- The neighbors `ProfileTwoFactor.vue` and `TwoFactorChallenge.vue` are the likely consumers that render method names. This is inferred from the graph, since the file itself doesn't show its callers.
- `src/modules/account/index.ts` is a graph neighbor, probably because the module exposes or wires up this composable. The file doesn't say how.
- `tests/cross-cutting/module-map.spec.ts` is also a graph neighbor. Nothing in this file shows what that spec checks.

## Notes
- It must be called inside a component `setup` context, because it uses `useI18n()`.
- `te` is deliberately called as `i18n.te(...)` and not destructured. Its method-shorthand signature carries an implicit `this`, which destructuring would unbind.
- The locale keys known to this build are `two-factor.method-email` and `two-factor.method-totp`.
- It is a composable rather than a pure helper that takes `t`, because resolving copy is an i18n concern. Passing `t`/`te` through call sites only moved the dependency into the arguments.
