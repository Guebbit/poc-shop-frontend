---
source: tests/e2e/specs/journeys/ac12-my-privacy-choices-stick.cy.ts
source_sha256: 006a3ae1b95163fad60a56ab0249dc0c831d6c6281dc4524ba8fcaff252b37f9
context_sha256: cdf9ad8dde8406a5a35b1b1b5087f4f090020cafa31260a1b0df4f20a45195fc
generated_at: 2026-12-14T13:44:04.106184+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac12-my-privacy-choices-stick.cy.ts

## Purpose
A Cypress end-to-end journey (AC12) checking that a visitor's analytics-consent choice persists across the account lifecycle. A new user signs up with analytics unticked, so no consent is stored and no Umami tag loads. They enable it in the profile, which loads the tag and starts backend recording. Logging out silences the tag, and logging back in restores the choice. It requires the `account`, `cart`, and `products` modules and only runs on a consent build with Umami configured.

## Key elements
- `TRACKER`: selector `script[data-website-id]` for the tag Umami's loader injects.
- `VISITOR`: the story's account, with a timestamped email so each run is unique.
- `OPT_OUT_KEY` (`umami.disabled`): the localStorage key the tracker checks before sending. A truthy value silences it.
- `trackerIsSilenced(silenced)`: asserts that the opt-out key is set or unset in the page's localStorage.
- `storedConsent(device)`: calls `GET /account` as the second device and returns whether `analyticsConsent === true`. A missing value reads as `false`.
- `addLine(name)`: resolves a seeded product by its `product.*` guarantee name, visits `/en/products/<id>`, and adds it to the cart. A new line produces one `cart_item_added` event if the account consents.
- `beforeEach`: restores state, clears cookies and localStorage so the visitor is new, and skips the test if the consent banner is absent.
- The single `it` walks these steps:
  - Sign up.
  - Add a line without consent.
  - Enable consent in the profile and reload.
  - Add a line with consent.
  - Log out.
  - Sign back in.
  - Add another line.
  - Clear only the `analyticsConsent` guest cookie and confirm there is no banner.
  - Withdraw via the "Privacy choices" link and decline, which writes the account.
  - Finally assert that Umami holds exactly 2 new `cart_item_added` rows.

## Relationships
- `tests/support/e2e/harness.ts`: provides `loginDeviceWith` (a second device logged in as the visitor), `requestAsDevice` (API calls as that device), and the `Device` type.
- `tests/support/e2e/steps.ts`: provides the UI steps `signUp`, `signInWith`, and `addOpenProductToCart`.
- `tests/support/e2e/umami.ts`: provides `withUmami`, `eventCounts`, and `waitForEvent`, used to read Umami rows before and after the story.
- `scripts/e2e/device-session.ts`: not imported directly. It sits in the graph as the device-session support behind the harness.

## Notes
- The backend is probed from the browser, not from a script, because Umami discards events whose user agent looks like a script's. The second device only reads what the account holds.
- While signed in, the account's answer overrides the guest cookie (`docs/operate/umami.md#consent`). On demo, the tag, the switch, and the account record are the evidence rather than Umami rows.
- The profile form is treated as hydrated only once the email field carries the record, and the switch is checked with `force: true`.
- Only `analyticsConsent` is cleared in the banner step, so the session cookies survive.
- Products are added by address rather than by category chip, since a large shelf's chip pages past what the chip helper can count.
- The header comment cites `consent.cy.ts` as the model for skipping when Umami isn't configured.
