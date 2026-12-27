---
type: concept
audience: [developer]
group: core
---

# orders

::: tip At a glance
**Owns** — a customer's order history, the staff's page over every order, the detail screen, and the admin status edit.
**Depends on** — four modules: two only for components it mounts, two for a call that makes something happen (the cart's refill, a payment's refund).
**Breaks if you change** — nothing outside this folder. No module depends on it.
:::

| Fact          | This module                                                              |
| ------------- | ------------------------------------------------------------------------ |
| **Subdomain** | `core` — The reason the product exists. Worth its own client-side rules. |

## Its neighbourhood

The context map is drawn once, in [the whole map](./start.md#the-whole-map).

- → `cart` **customer-supplier** — The reorder button asks the cart store to refill itself from a past order. The purchase-hold notice goes into the cart's `cart-notices` slot.
- → `account` **customer-supplier** — Reads `GET /account` for the buyer's own purchase hold, and fills the profile page's `profile-sections` slot with the notice.
- → `users` **customer-supplier** — The held-accounts picker searches accounts through the same read as the order form's.
- → `delivery` **published-language** — Mounts `ShipmentPanel`; the parcel renders itself and this module never touches a shipment.
- → `payments` **customer-supplier** — Calls `useOrderRefund` to refund an order from the staff edit screen; also mounts `PaymentPanel`, `RecordOfflinePaymentForm` and `OrderReferenceSearch`, which on their own would be `published-language`.
- → `returns` **published-language** — Mounts `WithdrawalPanel`; the withdrawal and the order's returns list are the component's own business.

## The story

The order page is the most composed screen in the application, and it is composed out of other
people's components. Most of its edges are components:

| Mounted           | From                        | What this module learns                                  |
| ----------------- | --------------------------- | -------------------------------------------------------- |
| `PaymentPanel`    | [`payments`](./payments.md) | nothing — not that a provider exists, not what a card is |
| `ShipmentPanel`   | [`delivery`](./delivery.md) | nothing — not what a tracking code is                    |
| `WithdrawalPanel` | [`returns`](./returns.md)   | nothing — not what a return record holds                 |

That is the strongest kind of edge: neither side touches the other's store. The panels
render their own concern, fetch their own data, and this module holds the layout around them.

The `payments` edge is not only components, because of one import: the staff edit screen
refunds through `useOrderRefund`. That composable answers one question (is a refund open?) and
performs one action, so the edge stays narrow, but it is a call, not vocabulary.

::: tip The cart edge runs against the server's arrow, deliberately
Reaching into `cart` is the **reorder button** — the order page refills the visitor's cart through
the cart barrel. On the server the arrow points the other way, because a checkout creates an order.

Both are correct. A module's imports are what it depends on, and the import here is
order-page → cart store.
:::

Reads are scoped: a customer sees only their own orders, an admin reaches all of them through the
write screens. That scoping is enforced server-side — this client renders whatever the endpoint
answers, which is what [Domain layer](../understand/domain-layer.md) means by the domain living behind
the API.

## Two lists, one component

`OrdersList.vue` serves two routes, and the route says which through its `scope` prop:

| Route         | Scope  | Who it is for                 | What it lists                                                            |
| ------------- | ------ | ----------------------------- | ------------------------------------------------------------------------ |
| `OrdersList`  | `mine` | everyone signed in            | the viewer's own orders — the owner is **pinned** in the search, always  |
| `SalesOrders` | `all`  | whoever holds `readAll:Order` | every order, with the id/user/product/email boxes and the transfer queue |

The split is the A2 decision of the sales plan, and it prevents a real bug: an account page that sends
`userId` only when set shows a staff account the whole shop under "My orders". So the account
page pins the viewer's id (`pinOwner`, re-applied after Reset, kept out of the URL), and the staff
page drops an owner left behind by it. `SalesOrders` asks `can: ['readAll', 'Order']`, because `['read',
'Order']` would admit a customer holding `read:Order`; it sits in the admin menu's
"Sales" group.

Both pages narrow by status, fulfilment, payment state, return state and two date ranges (placed,
paid), and show when each order was paid. The four dates are calendar days in the store and are sent
as inclusive instants (`src/infrastructure/utils/day-range.ts`), in the browser's zone.

## Permanent delete: cancel first

The list offers **Delete**, **Hard delete** and **Restore** from `actions.delete`, `actions.hardDelete`
and `actions.restore` (list rows carry them); the server decides, from the caller's `deleteAll:Order` key
and the order's state. A refused one would answer `409 ORDER_NOT_CANCELED` for an open order,
`409 ORDER_INVOICED` for a paid one, `409 ORDER_HAS_MONEY_HISTORY` for one handed money after its cancel. Cancelling is what releases the stock
and cancels the open payment intent, so the delete is pure cleanup. A refusal that slips through
(the order changed under the viewer) shows the API's own sentence in the row-action alert; the
copy is the API's, in the viewer's language, so this app holds none for it.

```mermaid
flowchart LR
    open[pending order] -- Cancel --> canceled[canceled, unpaid]
    canceled -- Hard delete --> gone[removed]
    open -. no action offered .-> gone
    paid[paid or refunded] -. no action offered .-> gone
```

## Correcting the shipping address

`OrderEdit` shows `ShippingAddressForm` while the order's own `actions.correctAddress` is true: the
server says staff hold `updateAll:Order`, the order has a shipping address and nothing has shipped. It
sends `PUT /orders/{id}/shipping-address` with the whole address, so a held `incorrect_address`
group has a way out. A refusal that slipped through (it shipped meanwhile) blocks the form in place
with the server's `ORDER_ADDRESS_LOCKED` message; the form decides nothing about when it may run.

## Correcting the billing address

`OrderEdit` shows `BillingAddressForm` while the order's own `actions.correctBilling` is true: staff
hold `updateAll:Order` and retention has not erased the order's data. The form carries the address
and an optional buyer VAT number (typed in any case, sent upper-cased; the contract's pattern is the
rule) and sends `PUT /orders/{id}/billing-address` with the whole of it. The server cancels an
invoice already issued with a credit note and issues a new one, a moment after it answers, so the page
re-reads the order. The order's detail page reads its history and its documents again, now and
once more two seconds later (`documentsRevision` in the store), since the reissue runs off an event. A credit note issued for such a
correction is listed as "invoice corrected": it names no refund. A refusal that slipped through
(`ORDER_BILLING_LOCKED`) blocks the form in place; the form decides nothing about when it may run.

## Tax documents, credit notes and line categories {#tax-documents}

Staff who may read every payment see **Tax documents** on the order page (`OrderDocumentsPanel`): every document (invoices, credit notes, debit notes) with its number, date, total and e-invoice status, and **Send again** on an
invoice the network never issued (`updateAll:Order`). Whoever holds `create:CreditNote` also gets three actions, each behind a fresh sign-in:

- **Issue credit note** (`CreditNoteDialog`): returned goods (a quantity per line) or a goodwill amount, plus a reason. Past the payment's goodwill-VAT day the same warning as on the refund screens shows, never a block.
  No money moves. A refund issues its own credit note, so the dialog says to stop while one is still to be made; the refund screens say the same. It also shows [what was already credited](#already-credited).
- **Reverse** (`ReverseCreditNoteDialog`), on a credit note row the server marks `reversible`: a numbered debit note cancels the note, and the invoice has again what the note took off it (on a sale record a debit record cancels the credit record, and the dialog says so).
  It reads the documents again and says [what follows from the figures](#reverse). It points at the to-do of a refused VAT category fix, which gives the steps or says to ask the accountant first. A refusal (the note cannot be reversed, or already was)
  blocks the dialog in place. Its own idempotency scope, keyed by order and note, so a lost answer resends the same key.
- **Fix a line's VAT category** (`LineCategoryDialog`): the line, `Z` or `E` and, for `E`, the legal reason, from `GET /products/tax-options`. `E` and the reasons are offered only to whoever holds `read:TaxRule`.
  A fix the server refuses with `ORDER_INVOICE_LINE_ALREADY_DISCOUNTED` (money with no product sits on the line's VAT row) is an expected state: the server's message, which says what is in the way and what to do, shows as a
  warning in the dialog and nothing is sent to the error monitor (`line-category-blocked.ts`).

After a note is issued by hand or reversed, or a line's VAT category is fixed, the page reads its documents, its credit and debit note lists and the history again.

The order page lists the debit notes beside the credit notes (`GET /orders/{id}/debit-notes`), each with a download, for the buyer and for staff alike (`useOrderDocuments`).

The order's VAT summary reads Subtotal, Shipping and Total, then one "of which VAT" line per taxed rate. A shopper sees no 0 % line; staff who may edit the order see them labelled
"Exempt" or "Not taxable". The staff billing correction carries the buyer IDs (`invoicing`'s `BuyerIdFields`).

### What the credit-note window shows as already credited {#already-credited}

The server refuses a note only past what the invoice has left. With two units bought and one back, a second note for the same unit still passes, so the window shows what is there
(the [reverse window](#reverse) lists the same notes for a product credited twice):

- every credit note and credit record on the order, oldest first, with its source (by hand or by a refund) and its products. Reversed notes and invoice corrections are left out.
- under each line, how many were bought and how many of them are already credited.

It reads the documents again when it opens and at every press, before it sends:

```mermaid
flowchart TD
    press[Press: the body is built from the form] --> read[Read the documents again]
    read -->|the read failed| failed[Say so, send nothing]
    read -->|the window was closed meanwhile| cancelled[Send nothing]
    read -->|a note is new on the list| warn[Show it, send nothing]
    read -->|nothing new| send[Send the note]
```

It is a warning, not a lock: a note issued while the person types their password still passes.

### What the reverse window says, and the notice after it {#reverse}

The server works out every figure on the note's row (`GET /orders/{id}/documents`, only where `reversible` is true). The window shows, in this order:

| Block                                                                                        | Field                            | Shown when                   |
| -------------------------------------------------------------------------------------------- | -------------------------------- | ---------------------------- |
| Ask the accountant first, with each reason                                                   | `accountantFirst`                | the list is not empty        |
| Units credited, and how many came back or were cancelled before shipping                     | `duplicate.units`                | the note credits goods twice |
| The notes that credited those products ([as already credited](#already-credited)) and "stop" | `duplicate.units[].productId`    | the same                     |
| What to issue again by hand: goods, then a goodwill amount                                   | `issueAgain`, `issueAgainAmount` | there is something to issue  |

The goodwill-VAT warning (never a block) does not show on a duplicate.

The window reads the documents on opening and again at the press. While the note can still be reversed, it sends only what it showed:

```mermaid
flowchart TD
    press[Press] --> read[Read the documents again]
    read -->|the read failed| failed[Say so, send nothing]
    read -->|the window was closed meanwhile| cancelled[Send nothing]
    read -->|still reversible, but a figure or a listed note changed| changed[Show the new figures, send nothing]
    read -->|same as on screen, or no longer reversible| send[Reverse]
    send -->|something to issue again| notice[Close, keep a notice on the order page]
    send -->|nothing| close[Close]
```

A note reversed already, or no longer `reversible`, shows no figures and is sent as it is: the server replays its own success, as after a lost answer, or refuses with the reason, shown in place. The notice then keeps the figures of the last read in which the note was reversible.
**Limit:** a refund that settles, or a note that is written, while the password is being asked is not seen: the send and the notice use the figures read before it.

The notice is an alert above the panel's buttons, with what to issue again and "Done". It takes the focus once the reload has removed the pressed button, and is not a live region. It goes on "Done", on another reversal, on another order, or once a note is issued if it held one sentence.
**Limit:** leaving or reloading the page loses it.

## The timeline

`src/modules/orders/components/OrderTimeline.vue` sits under the order's details and lists what happened to it, newest first, a
page at a time (`GET /orders/{id}/timeline?page=`); a "show older" button reads the next page. **The server decides who sees what**: staff (`readAll:Order`) get
every row with the acting account and any note, the buyer only the buyer-visible rows and never an
actor. The component filters nothing; it only flags, for staff, the rows the buyer cannot see
(each row carries the server's own `audience`, `buyer` or `staff`; the client keeps no table).

Each line is `describeTimelineEntry`'s: a title per type, and a detail built from the row's ids and
codes (an amount, a parcel number, a reason code through its own dictionary). A code the dictionary
does not know is shown raw, so a newer API never leaves a blank. The page re-reads the timeline when
the order's status, payment, fulfilment or return state changes.

A row is a union keyed by `type` (`OrderTimelineEntry`), so each type's detail reads the `data` shape
the contract gives that type: the table of details is a mapped type over the types, and a field
renamed in the contract fails to compile there. `text` exists only on the variants that carry it
(`status_overridden` and `note_added`).

**Staff notes.** A holder of `updateAll:Order` also gets a box above the history to leave a note
(`POST /orders/{id}/timeline/notes`, `useOrdersStore().addNote`). It says what the server does with
it: customers do not see the note on their order, but it is included if they request their data, so
no phone numbers, addresses or health details. On success the box clears and the history reads
again; a refusal (a 429, say) shows beside the box and keeps the text. The row comes back as
`note_added`, flagged for staff like any other staff-only row.

**Withdrawing a note.** A `note_added` row that still has text shows a "Remove text" button to the
same holders (`DELETE .../notes/{eventId}`, `useOrdersStore().deleteNote`). The server unsets the
text and keeps the row, so the history still shows that a note was written and withdrawn; the
history reads again and the row shows without its text and without the button. A refusal shows
beside that row.

```mermaid
flowchart LR
    page[OrderTarget.vue] -- orderId + refreshKey --> tl[OrderTimeline]
    tl --> api["GET /orders/id/timeline"]
    api -- rows for this caller --> tl
    tl --> dom[describeTimelineEntry]
    dom --> line[title + detail]
```

## A new order for a walk-in {#new-order}

The staff list (`/sales/orders`) has a **New order** button for whoever holds `create:Order`; it opens
`OrderCreate` (`sales/orders/new`). The buyer is **No account (walk-in)** unless the viewer also holds
`read:User` and picks an account, searched as they type (`use-account-picker.ts`). Lines come from
`inventory`'s product picker, one product and quantity at a time, so a manager can ring up a counter
sale without being shown the customer list. The call carries an `Idempotency-Key` (`createOrder` in
`store.ts`), and success opens the order page.

The form takes no payment. The order opens waiting for payment and holds its stock for about 15
minutes, so staff record the cash on it at once (the cash form is on `OrderEdit`), then ship and deliver
it from the order page. What the server does with a walk-in buyer's email is in the contract's
`POST /orders` description (`openapi.yaml`).

```mermaid
flowchart LR
    L["Staff list<br/>New order"] --> F["OrderCreate<br/>walk-in or account, email, lines"]
    F -->|"POST /orders<br/>Idempotency-Key"| O["Order page<br/>waiting for payment"]
    O --> P["OrderEdit<br/>record the cash"]
    P --> S["Order page<br/>ship, deliver"]
```

## The CSV export

The staff list (`/sales/orders`) offers **Export CSV** to whoever holds `export:Order`
(manager, admin). It sends the filters on screen through the same mapping as the search
(`criteriaOf` in `store.ts`), so the file is the list the viewer was looking at, minus paging. The
key is step-up gated: the HTTP layer's prompt asks for the password and replays the request. Two
refusals have their own words: `422 ORDER_EXPORT_TOO_LARGE` (narrow the filters) and `429` (the
per-account budget is spent); anything else shows the server's sentence.

## Held accounts {#held-accounts}

The shop's pause on a buyer's checkout is this module's (the backend's `orders` owns it). `HeldAccounts`
(`sales/held-accounts`, `read:PurchaseHold`) lists every account the shop paused or flagged for review,
with its hold and the flag; the filters are `held` and `review`. A person with `update:PurchaseHold`
also pauses an account (a row's "Replace the hold", or the picker above the table, which reuses the
order form's account search) through `UserPurchaseHoldDialog`, lifts a hold at once with no
confirmation, or marks a flagged account reviewed (the same lift). The nav entry wears the number of
flagged accounts nobody has acted on (`held-accounts-badge-store.ts`). The buyer's side is
`PurchaseHoldNotice`, contributed to the `profile-sections` slot of `account` and the `cart-notices`
slot of `cart`; it reads the `purchaseHold` member of `GET /account` itself (`own-purchase-hold-store.ts`),
because the profile store keeps the writable `Account` and drops what other modules add to the view.
It also adds its item to the red box on the privacy page (`OrdersPrivacyItem`, the `privacy-sections` slot of
[`site`](./site.md)): what the operator must write about the hold.

## The statuses beside `status`, and the withdrawal button

The detail page shows three read-only words next to the order's own status, each straight from the
server: `paymentStatus` (`unpaid` · `paid` · `partially_refunded` · `refunded`), `fulfillmentStatus`
(`unfulfilled` · `in_progress` · `on_hold` · `partially_fulfilled` · `shipped` · `fulfilled`) and
`returnStatus`. None is derived here. The list shows `fulfillmentStatus` as a chip beside the
status and filters by it (`GET /orders` search), so a held or part-shipped order can be found. The withdrawal control is [`returns`](./returns.md)'
`WithdrawalPanel`, handed `actions.withdraw` and `Order.withdrawUntil` untouched; a line whose
product carries `noWithdrawal` says so on the page. The operator's "Refund payment" button takes an
optional amount for a partial refund — empty still means everything still refundable.

A line sold before its release date (`product.preorder`, frozen at checkout) reads "Preorder: ships
from {date}". When that preorder runs late, the buyer reads it on this same page: the
`ShipmentPanel`'s card shows the new date (see [delivery](./delivery.md#a-late-preorder)), and the
order's own cancel is there if they do not want to wait. Nothing is asked of them.

## In the browser tests

No mail carries an invoice: the PDF is issued on payment and fetched from the order page.

## Examples

- **The tag a write forgets.** `PUT /orders/1/shipping-address` changes the row and answers no tag, so everything held under that path is dropped rather than sent stale. A cancel is the exception: its answer carries the order's new tag and `Content-Location: /orders/1`, which is kept. The order is re-read after an address `PUT`, a payment or a note ([Request flow](../understand/request-flow-strategies.md)).
- **Files the server names.** The invoice, a credit note and the orders CSV come with `Content-Disposition` (RFC 6266): `invoice-<number>.pdf`, `orders-<shop date>.csv`. `GET /orders/1/invoice` answers `filename="invoice-2026-0042.pdf"`.
- **Record not there.** `OrderTarget.vue` and `ReturnTarget.vue` (in `returns`) are detail pages whose id the API answers 404 or 403; the answer is the same for an order another customer owns, so the visitor learns no more than "not found".

## Terms

The words this module uses, as it means them.

| Term        | What it means here                                                                                                                             |
| ----------- | ---------------------------------------------------------------------------------------------------------------------------------------------- |
| **Order**   | What a customer bought, frozen. This client renders it and never edits its substance — only a caller holding `orders.update` moves its status. |
| **Status**  | Where an order is in its lifecycle. A closed set the server enforces; this module maps each value to a label and a colour.                     |
| **Reorder** | Refilling the cart from a past order. The one write this module makes into another module’s state.                                             |

## State

State, getters and actions are exactly what the setup function of each store returns: `src/modules/orders/store.ts`.

The list answers a `OrderListItem`, not the whole order: the table's fields, and the full record comes
from the audited detail read. The list view reads with `partial: true`, so a row merges over a full
order the store already holds instead of replacing it, and the detail page still reads the whole
record. A list row is a preview: the store types its records `Order | OrderListItem`, and a
detail-only part waits for `isWholeOrder` before it renders.

## Screens

Paths, route names, access and permission per screen: `src/modules/orders/routes.ts`; every module's together are in the generated [sitemap](../understand/sitemap.md).

## Wiring

#### Endpoints called

Method, path pattern, response schema and owning module of every operation: `contracts/rest.generated/routes.ts` (rows with `module: "orders"` or `"invoicing"`). Auth is in the backend contract.

#### Navigation entries

Entries are declared in `src/modules/orders/module.ts`. Badges: `SalesOrders` — `salesOrders`: orders paid and not yet with a carrier; `HeldAccounts` — the total of the held accounts list filtered to `review=true`: accounts the shop flagged that nobody has acted on.

#### Terms page items

Fills the `terms-sections` slot of [`account`](./account.md) with `components/OrdersTermsItem.vue`: what the operator must write about the pause on new orders after repeated cancellations. A description, never the text; a build without this module lists none of it.

## Files

The folder is `src/modules/orders/`; each file's own `@module` header says what it is.

## Working on it

```bash
# this module's vitest suites
npm run test:unit -- orders

# this module's cypress suites
npm run test:e2e -- --spec 'src/modules/orders/tests/e2e/*.cy.ts'

# after the backend changes an endpoint this module calls
npm run regenerate
```

## Deeper in

Nothing in this domain needs a page of its own — the story above is the whole of it.

## Related pages

- [`payments`](./payments.md) · [`delivery`](./delivery.md) — the two panels this page mounts
- [`cart`](./cart.md) — where the reorder button writes
- [Domain Layer](../understand/domain-layer.md) — why the rules are not in this repository
- [Strategic DDD](../understand/strategic-ddd.md) — what `published-language` buys
- [Sitemap & Access Control](../understand/sitemap.md) — the admin/customer split on these routes
