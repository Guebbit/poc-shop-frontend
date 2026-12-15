---
source: tests/support/unit/human-check-stub.ts
source_sha256: 1642e2d2285db55753d4ca57fd09e19312226e308970b214742c7368ca89123e
context_sha256: 9b26bac0b838492972d937177d3edafa5b1038e8a1d087ed4840d5cc831ae647
generated_at: 2026-12-14T14:33:24.170769+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/unit/human-check-stub.ts

## Purpose
Test helper that stands in for the `human-check` slot's widget when unit-testing forms that host it. The stub emits `solved` with a fixed token as soon as it mounts, mimicking the real widget after a visitor passes the check. The real widget's own branching is covered by each module's `human-check.spec.ts`, not by this file.

## Key elements
- `solvedHumanCheck(token)`: returns a Vue component (`HumanCheckStub`, renders an empty `<span />`) that emits `solved` with `token` in its `mounted()` hook.
- `provideHumanChecks(humanChecks)`: returns a mount option object keyed by `SLOTS_KEY`, supplying `{ 'human-check': humanChecks }`. Intended to be passed as a `provide` mount option. An empty array represents a build without `antibot`.

## Relationships
- Imports `SLOTS_KEY` from `@/kernel/slots` to provide the slot contributions under the same injection key the host forms read.
- Used by the antibot-related specs for the forms that host the slot: `login-antibot.spec.ts` and `signup-antibot.spec.ts` (account), `payment-panel-antibot.spec.ts` (payments), and `contact-view.spec.ts` (tasks).

## Notes
- `SLOTS_KEY` is a Symbol-typed `InjectionKey`, so it is cast `as symbol` to be used as a computed key. `provide` takes the symbol itself.
- The stub solves immediately on mount, so it cannot simulate unsolved, failed, or delayed states.
