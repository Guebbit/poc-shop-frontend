---
source: tests/unit/app/tour-host.spec.ts
source_sha256: 44283aabf69be6efef24a3850bf4567f07c9d9c0fb3ffb61040dc316ff0e380d
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-19T12:16:25.370061+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/unit/app/tour-host.spec.ts

## Purpose
Unit tests for `AppTourHost.vue`, the component that decides when a guided tour opens. It covers two triggers: the welcome tour on a signed-in account's first visit, and a `?tour=` query parameter. The `useTour` composable is mocked, so the tour library's own behavior is out of scope here.

## Key elements
- `startTour` / `seen`: a `vi.fn` that resolves `true`, and a `Set<string>` of tour ids reported as already seen. Both are exposed through the mocked tour-runner module (`startTour`, `hasSeen`).
- `makeRouter()`: memory-history router with routes `Home` (`/`) and `Login` (`/login`), both using a stub page component.
- `mountHost(path)`: pushes the path, mounts `AppTourHost` with the router, flushes promises, and returns `{ router, wrapper }`.
- `signIn(rules)`: fills the session store with a viewer and calls `setAbilities` with `rules` packed tenant rules and no platform rules.
- `beforeEach`: creates a fresh Pinia, clears `startTour` calls, and empties `seen`.

Test cases in `describe('AppTourHost')`:
- Opens `welcome` for a signed-in account that hasn't seen it.
- Does nothing for a guest.
- Waits for abilities: `signIn(0)` leaves no tour started.
- Doesn't reopen a tour already in `seen`.
- Doesn't start a tour on `/login`, even when signed in.
- A known `?tour=checkout&page=2` starts `checkout` and strips only `tour`, leaving `page=2`.
- An unknown `?tour=nonsense` starts nothing, and the parameter is removed.

## Relationships
This file has no neighbors in the dependency graph. It is a standalone spec that imports the component under test, the session store, and the router/Pinia/test-utils libraries, and it mocks the tour-runner module.

## Notes
- The tests don't mock the router. The "known tour id" test relies on `tour=checkout` being accepted, and the file doesn't show where the list of known ids is defined.
- Abilities count as "arrived" when at least one rule is present. The header says the welcome tour waits because the menu it points at renders from the abilities.
