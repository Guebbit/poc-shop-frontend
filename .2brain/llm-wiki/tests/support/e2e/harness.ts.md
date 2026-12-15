---
source: tests/support/e2e/harness.ts
source_sha256: 318afcdaac8b417f0375dbc6815e7dae5e57fea0a589fae00ecbccaee0d9fb77
context_sha256: af3c1f867a61185f19a548d93131a8d125d02f65424dc09c06b4fc7c13d75496
generated_at: 2026-12-14T14:26:52.936075+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/support/e2e/harness.ts

## Purpose
Typed wrappers over Cypress's Node-side `cy.task` calls for the E2E suite. They cover a second "device" session, API calls made with an API key or no credential, a webhook receiver (demo sink or live `webhook-tester`), TOTP codes, and a simulated second browser tab. They are plain functions, not custom commands, so specs get typed return values, for example `loginDevice('user').then((device) => …)`. The logic lives in `scripts/e2e/`, and the tasks are registered in `cypress.config.ts`.

## Key elements
- `skipUnlessSessionMode(context, mode)` skips the running test unless `E2E_SESSION_MODE` matches. It needs a regular `function` spec so that Mocha's `this` is available.
- `loginDevice(role = 'user')` does a server-side login as a seeded account and returns a `Device`. The page's own cookies are untouched.
- `loginDeviceWith(email, password, totpSecret?)` does the same for accounts the seed doesn't know, such as ones a journey created.
- `refreshDevice(device)` renews the device's session. It uses `POST /account/refresh` in `jwt` mode and `GET /account` in `cookie` mode. A refusal comes back as a response, not a failure.
- `requestAsDevice(device, method, path, body?)` makes one call with the device's bearer token and returns a `DeviceResponse`.
- `requestWithKey(credential, method, path, body?)` makes a call with an arbitrary bearer value such as an `sk_…` key. It is built on `requestAsDevice`.
- `requestAsGuest(method, path)` makes a call with no credential and yields only the status code.
- `webhookSink.clear()` / `.requests()` control the Cypress-hosted demo sink. `requests()` returns `SinkRequest[]` with `signatureValid`.
- `forgetWebhooks()` clears the demo sink and does nothing on the live profile.
- `webhooksReceived(subscriptionUrl)` returns the captured webhooks as `ReceivedWebhook[]`. It reads from `webhook-tester` on live. On demo it reads the sink, filtered by the URL's pathname.
- `signatureVerifies(received, secret)` checks a webhook's signature. Any one `v1,` entry matching is enough.
- `totpCodeFor(secret, stepsFromNow = 0)` returns the authenticator code for a secret.
- `otherTab.post(message)` and `otherTab.signIn(role)` play a second tab. They send a message on the `session` `BroadcastChannel` from the page under test. `signIn` first logs in through `cy.request`, so the cookies land in the browser's jar.
- It re-exports the types `Device`, `DeviceResponse`, `SessionMode`, `SinkRequest` and `ReceivedWebhook`.

## Relationships
- Types come from `scripts/e2e/device-session.ts`, `scripts/e2e/webhook-sink.ts` and `scripts/e2e/webhook-tester.ts`. Those files hold the Node-side logic behind the `deviceLogin`, `deviceRefresh`, `deviceRequest`, `webhookSink*`, `webhookTesterRequests` and `webhookSignatureValid` tasks.
- It is used by `tests/e2e/specs/harness.cy.ts`, the journey specs (`ac2`, `ac4`, `ac12`, `ac13`, `ac14`, `ac17`, `ac21`, `ac25`) and the module specs `src/modules/account/tests/e2e/auth.cy.ts` and `profile.cy.ts`.
- It is described in `docs/reference/tests-e2e.md`.

## Notes
- A non-2xx response from the device and API-call helpers is returned as an answer, not thrown. Specs assert on it.
- `webhookSink` is demo only, so open those tests with `cy.skipUnlessDemo()`. On live, `webhook-tester` keeps session history, so a journey should pick out its own deliveries by the record they name.
- The backend accepts each TOTP step only once. The code that confirms an enrolment is step 0, and each later code must use a higher `stepsFromNow`.
- The `liveProfile` and `apiUrl` env values select the webhook receiver and the API base. `sessionMode` selects the session mode.
- API calls are made from Node, so no browser cookie is sent with them.
