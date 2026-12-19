---
source: tests/support/e2e/harness.ts
source_sha256: 318afcdaac8b417f0375dbc6815e7dae5e57fea0a589fae00ecbccaee0d9fb77
context_sha256: e4d22c6e193f3b7c242e01f3a1516138cd5f8c8fbf964da1f01def6d23ca4fdf
generated_at: 2026-12-19T12:10:05.739513+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/harness.ts

## Purpose
Typed wrappers over the Cypress Node-side tasks used by E2E specs. They cover a second signed-in device, API calls made with an API key or with no credential, TOTP codes, a second browser tab, and webhook receiving. Each helper is a plain function that names what it returns, so specs can write `loginDevice('user').then((device) => …)` and get types. The logic lives in `scripts/e2e/`, and the tasks are registered in `cypress.config.ts`.

## Key elements
- **Type re-exports**: `Device`, `DeviceResponse`, `SessionMode`, `SinkRequest` and `ReceivedWebhook` are re-exported for specs.
- **`skipUnlessSessionMode(context, mode)`**: skips the running test unless the `sessionMode` env value equals `mode`. It needs a regular `function` spec so it can use Mocha's `this`.
- **`loginDeviceWith(email, password, totpSecret?)`**: runs the `deviceLogin` task against `apiUrl` for credentials the seed doesn't know.
- **`loginDevice(role = 'user')`**: looks up a seeded account with `cy.accountOf(role)`, then calls `loginDeviceWith`.
- **`refreshDevice(device)`**: runs the `deviceRefresh` task. In `jwt` mode this is `POST /account/refresh`. In `cookie` mode it is `GET /account`. A refusal comes back as a response, not a failure.
- **`requestAsDevice(device, method, path, body?)`**: runs the `deviceRequest` task with the device's bearer token. Non-2xx responses are returned, not thrown.
- **`requestWithKey(credential, method, path, body?)`**: builds a `jwt`-mode pseudo-device holding the bearer value (such as an `sk_…` key) and calls `requestAsDevice`.
- **`requestAsGuest(method, path)`**: runs the `guestApi` task and yields only the status number.
- **`totpCodeFor(secret, stepsFromNow = 0)`**: runs the `totpCode` task to get the code an authenticator app would show.
- **`webhookSink`**: has `clear()` and `requests()`, backed by the `webhookSinkClear` and `webhookSinkRequests` tasks. It is demo profile only.
- **`forgetWebhooks()`**: clears the demo sink. On the live profile it does nothing.
- **`webhooksReceived(subscriptionUrl)`**: on live, runs the `webhookTesterRequests` task. On demo, reads the sink and keeps requests whose `path` matches the URL's pathname.
- **`signatureVerifies(received, secret)`**: runs the `webhookSignatureValid` task with the request's headers and body.
- **`otherTab`**: simulates a second tab on the `session` `BroadcastChannel`.
  - `post(message)` opens a new channel in the page, posts the message and closes the channel.
  - `signIn(role)` does a `cy.request` login so the cookies land in the browser jar, then posts `{ type: 'login' }`.

## Relationships
- Imports its types from `scripts/e2e/device-session.ts` (`Device`, `DeviceResponse`, `SessionMode`), `scripts/e2e/webhook-sink.ts` (`SinkRequest`) and `scripts/e2e/webhook-tester.ts` (`ReceivedWebhook`). Those files hold the task logic behind the task names used here.
- It is used by the Cypress specs in the neighbor list:
  - `tests/e2e/specs/harness.cy.ts`
  - the journey specs `ac2`, `ac4`, `ac12`, `ac13`, `ac14`, `ac17`, `ac21`, `ac25` and `at10`
  - the module specs `src/modules/account/tests/e2e/auth.cy.ts` and `profile.cy.ts`

## Notes
- Non-2xx responses from device and key calls are returned as data, so specs assert on them.
- Device logins and requests are made from Node, so the page's own cookies and session are untouched. `otherTab.signIn` does the opposite: it logs in through the browser, so the shared cookie jar changes.
- The backend accepts each TOTP step only once. The enrolment-confirming code is step 0, and later codes need a higher `stepsFromNow`.
- On live, the `webhook-tester` keeps session history and `forgetWebhooks` doesn't clear it. Journeys should pick their own deliveries by the record they name.
- It reads the `apiUrl`, `sessionMode` and `liveProfile` env values through `cy.env`.
- It relies on the custom `cy.accountOf` command, and its docs point to `cy.skipUnlessDemo()` for sink use.
