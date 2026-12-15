---
source: tests/e2e/specs/harness.cy.ts
source_sha256: bcc9cc7d83896b809b864a2aa6d6b0d9caf8fd9d2b5c98d08d4cda679438277e
context_sha256: 8962b51e2f00a5513a690aa856a94325c399e1e75638f9b8eabc05b559409f7c
generated_at: 2026-12-14T13:43:06.636598+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/harness.cy.ts

## Purpose
A Cypress spec that tests the journey harness itself: `cy.travel`, the session mode, persona and staff accounts, a second device, the webhook sink, the job lever, and browser helpers. Journey specs depend on these, so they are verified once here instead of by whichever journey is written first. The shop-only levers are covered in `harness.shop.cy.ts`.

## Key elements
- `clockOffset()`: reads the backend's `offsetMs` from `GET {apiUrl}/__test/clock`.
- `HOUR_MS` and `DRIFT_MS`: constants (one hour, and a 5000 ms tolerance for real time passing between clock reads).
- `DeliveriesBody`: the slice of `GET /webhooks/deliveries` the sink case reads.
- Test groups under `describe('The journey harness')`:
  - **cy.travel**: jumps the clock forward an hour, and `cy.restore()` puts it back.
  - **session mode**: `GET /config` `session.mode` must equal the `sessionMode` env value, so mode-specific skips work.
  - **persona accounts**: `unverified`, `twoFactor`, `pendingEmail`, `banned` and `secondUser` are described by `cy.accountOf`. The two-factor account has 5 backup codes. The unverified and pending-email accounts can sign in. The two-factor account stops at `#two-factor-challenge-page`. The banned account gets no session.
  - **staff accounts**: `manager`, `support` and `operator` are described as `<role>@example.com`, and each signs in through the real form.
  - **second device**: `loginDevice`, `requestAsDevice` and `refreshDevice` cover a bearer-token request, a cookie refresh, and sign-out everywhere. After sign-out the next refresh returns 401.
  - **webhook sink**: publishes a note, waits for a `note.published` delivery, runs `sweep-webhook-retries`, replays the delivery, then checks that exactly one request reached the sink with a valid signature and a JSON body that has a `type`.
  - **job lever**: `cy.runJob('reap-account-exports')` returns `{rows: 0, files: 0}`, and an unknown job returns 404.
  - **browser helpers**: `cy.grantClipboard` allows a clipboard write and read-back. `cy.stubWindowOpen` makes `window.open` assertable through the `@windowOpen` alias.

## Relationships
- `tests/support/e2e/harness.ts`: provides `loginDevice`, `requestAsDevice`, `refreshDevice` and `webhookSink`, which this spec imports directly. The `cy.*` commands used here (`travel`, `restore`, `accountOf`, `loginAs`, `logout`, `runJob`, `apiAs`, `createNote`, `skipUnlessDemo`, `grantClipboard`, `stubWindowOpen`, `step`) are custom commands this spec uses without importing. Their definitions are not in this file.
- `tests/support/e2e/steps.ts`: provides `eventually`, which polls for the delivery and the sink request.

## Notes
- The clock, webhook sink and job lever cases call `cy.skipUnlessDemo()`, because they rely on the backend's demo-only `/__test/*` endpoints and a listener hosted by this process. The other cases run on both profiles.
- `beforeEach` visits `/en` and calls `cy.restore()`, so each case starts from a restored state.
- In the sink test, the demo has no broker. The delivery stays `pending` until `sweep-webhook-retries` sends it. The sink is then cleared before the replay, so the final assertion sees only the replayed request.
