---
source: src/infrastructure/utils/request-ticket.ts
source_sha256: 53246d1ab1654506957b08c7bb7d1a96e4e7dcc5bdc7d6a0f4ba4dbacbea4c35
context_sha256: 1db6f1e92515af6467e76d17917651897685b578d8c480dda6db78731674b2a0
generated_at: 2026-12-14T10:03:44.255129+00:00
model: claude-code:claude-sonnet-5-5
---

# src/infrastructure/utils/request-ticket.ts

## Purpose
Orders the answers of concurrent requests that write the same piece of state. Each request takes a ticket when it is sent, and its answer is applied only if no fresher answer has been applied since, so a slow, older response cannot overwrite a newer one. A reset acts as a barrier that invalidates every earlier ticket, which keeps a late answer for a previous person out of the next person's store. The module is pure: no Vue, no timers.

## Key elements
- `createRequestTickets()`: factory returning a `RequestTickets` object. Each call creates an independent ordering, e.g. one for a store's cart and another for its list.
- `RequestTickets.take()`: hands out the next ticket as a `RequestClaim`. It should be called synchronously where the request is sent.
- `RequestTickets.reset()`: kills every ticket taken so far and starts a new era. It returns nothing.
- `RequestClaim` (callable): returns `true` if the answer is fresher than everything applied so far and no reset has happened since the request left. A `true` result also makes it the freshest applied answer. It should be called once per answer.
- `RequestClaim.isSameEra()`: returns `true` if no reset has happened since the request left. It does not check freshness and does not change any state.

## Relationships
None. The file has no graph neighbors and no imports.

## Notes
- Internal state is three counters: `issued` (newest ticket handed out), `applied` (newest applied ticket, or the barrier raised by a reset), and `era` (number of resets).
- `reset()` increments `era` and `issued`, then sets `applied = issued`. Every earlier ticket is therefore rejected, both by the era check and by the `mine <= applied` check.
- Calling a claim is not idempotent. After a successful call, a second call on the same claim returns `false`, because `mine <= applied`.
- `isSameEra()` can be `true` while the claim call returns `false`. This happens when a fresher answer already won, and it lets the caller tell "stale but same person" apart from "different person".
- The claim is built with `Object.assign` so that it is one callable that also carries the `isSameEra` property.
