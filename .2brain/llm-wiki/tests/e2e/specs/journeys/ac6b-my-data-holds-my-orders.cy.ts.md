---
source: tests/e2e/specs/journeys/ac6b-my-data-holds-my-orders.cy.ts
source_sha256: ba29d1bef9cdf60ab0463e34b1473bdfa0f7580ea1c8a366d1cb96ad7d5e0b08
context_sha256: 0bb0c8910c1c245af69f409d0a715ae593690fc49f76f0d62c6b091e51a42c5b
generated_at: 2026-12-14T13:48:28.874052+00:00
model: claude-code:claude-sonnet-5-5
---

# tests/e2e/specs/journeys/ac6b-my-data-holds-my-orders.cy.ts

## Purpose
A Cypress end-to-end journey for acceptance criterion AC6b ("My data holds my orders"). It checks the shop's half of AC6. The customer's data-export file must contain their own address book and orders, and it must not contain any other shopper's orders. The test needs the mail outbox, because the download link arrives by email.

## Key elements
- **File header `// requires-module: account, addresses, orders`**: declares the app modules this spec depends on.
- **`ExportData` interface**: the part of the export document this journey reads. It has `addresses: unknown[]` and `orders: { id, userId, email }[]`.
- **`describe('AC6b · My data holds my orders')`**: contains a single test. Its `beforeEach` visits `/en`, calls `cy.restore()`, then visits `/en` again.
- **The test flow**:
  1. Skips unless a mailbox is available (`cy.skipUnlessMailbox()`).
  2. Logs in as `user` and opens `/en/profile`.
  3. Clicks the export button (`[data-test=profile-export-data] button`) and expects `POST **/account/export` to return 202.
  4. Fetches the mail sent to the account's email and visits the link from `exportLinkOf(mail)`.
  5. Clicks `[data-test=account-export-download]` and reads the body of `GET **/account/export/file`.
  6. Asserts that addresses and orders are non-empty.
  7. Asserts every order's `userId` and `email` match the logged-in user.
  8. Asserts the order `order.paid` is present.
  9. Asserts `order.otherPending` is absent.

## Relationships
- Imports `exportLinkOf` from `tests/support/e2e/commands.ts`, which the test uses to get the export link from the received email.

## Notes
- The test is skipped when no mail outbox is available.
- The "not somebody else's" check relies on a seeded fixture order named `order.otherPending`.
- The download response body is cast to `ExportData` without runtime validation.
