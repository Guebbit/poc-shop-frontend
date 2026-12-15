---
source: src/modules/account/tests/idle-clock.spec.ts
source_sha256: e6677863c772c855442be676f8482405fe733375a94072782d2fc741c80792b2
context_sha256: 29eebe6e62077422e29a19c5b1c269f243edcef139093a130a2e914ac7371770
generated_at: 2026-12-14T10:22:48.798345+00:00
model: claude-code:claude-sonnet-5-5
---

# src/modules/account/tests/idle-clock.spec.ts

## Purpose
Vitest spec for the staff "idle clock" held on the credential store. It checks that the idle deadline and the session lifetime deadline are derived from the server's answer (as seconds remaining, converted to this browser's milliseconds), advanced by this tab's own activity, and cleared with the session. Only the HTTP transport is mocked.

## Key elements
- **`touchAnswer`** – module-level variable holding what the mocked `POST /account/sessions/current/touch` returns in the current test.
- **`vi.mock('@/infrastructure/http')`** – replaces `orvalMutator` with a mock that resolves through `parseOrvalFixture(method, url, body)`. The body is `touchAnswer` for the touch URL and `undefined` for any other URL.
- **`STAFF_ACTIVITY`** – a `SessionActivity` fixture: 1800 s idle timeout, 1200 s idle remaining, 7200 s lifetime remaining.
- **`BROWSER_NOW`** – the fake system time, set 3 hours ahead of the fixture's `lastActiveAt`.
- **Setup/teardown** – each test gets a fresh Pinia and a cleared `orvalMutator` mock, and fake timers are used and then restored.
- **Describe "carried by the answer that sets the viewer"** – exercises `applyActivity` directly:
  - The deadline is computed from the remaining seconds, with no touch request.
  - Browser clock skew of ±1 h has no effect, because `lastActiveAt` is never used for the deadline.
  - A customer answer (no timeout) leaves `idle` and `lifetimeEndsAt` undefined. `clearSession` clears both.
  - A missing `lifetimeRemainingSeconds` gives no lifetime deadline but keeps the idle one.
  - `setViewer` keeps previously set abilities.
- **Describe "the idle clock"** – exercises `touchSession`, `noteActivity` and `signalIdle`:
  - `touchSession` reads the clock from the server.
  - A customer answer gives no clock.
  - `noteActivity` sets `endsAt` to now + timeout − 60 s, the server's stamp interval.
  - With a pause of 25 minutes the two-minute warning window is not open, and at 27 minutes it is.
  - `noteActivity` never moves `lifetimeEndsAt`.
  - `signalIdle` clears `idle`, sets `idleSignal` to 1 and leaves `expiredSignal` on the session store at 0.
  - A rejected touch request resolves to `undefined` and leaves `idle` undefined.

## Relationships
- **`src/modules/account/stores/credential.ts`** – the unit under test. The spec uses `useCredentialStore` and its `applyActivity`, `touchSession`, `noteActivity`, `signalIdle`, `clearSession`, `idle`, `lifetimeEndsAt` and `idleSignal`.
- **`tests/support/unit/orval-fixture-schema.ts`** – supplies `parseOrvalFixture`, which the mocked transport uses to build the touch answer (and the default answers for other calls).

## Notes
- The clock is set from the seconds the server says remain, not from timestamps. Skew between server and browser therefore doesn't matter.
- `noteActivity` deliberately guesses the deadline as timeout minus one minute, so it never extends past what the server would grant.
- `touchAnswer` is shared module state and is not reset between tests. The touch tests set it before use. The `signalIdle` and failed-read tests don't depend on a stale value.
- `signalIdle` is an inactivity signal (`idleSignal`) and is separate from the session store's `expiredSignal`.
