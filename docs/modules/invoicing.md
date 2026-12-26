---
type: concept
audience: [developer]
group: supporting
---

# invoicing

::: tip At a glance
**Owns** — the screen of the shop's invoicing settings (who gets a numbered invoice, which buyer IDs checkout asks for, the stop mark for
cross-border digital sales) and the buyer-ID fields every form that asks for them shares. A list of dated entries with one form to add the
next. No edit, no delete, no detail page.
**Depends on** — nothing.
**Breaks if you change** — `addresses` (the address dialog), `orders` (the staff billing correction) and `cart` (the checkout boxes) read its
store and its barrel; none of them reads the settings list.
:::

| Fact          | This module                                                                                      |
| ------------- | ------------------------------------------------------------------------------------------------ |
| **Subdomain** | `supporting` — the invoice is a legal document, but nothing here sets the shop apart from others |

## Its neighbourhood

`addresses`, `cart` and `orders` import it, through its barrel (`index.ts`): `BuyerIdFields` and `buyerIdsBody` for the forms that carry a buyer's IDs,
and `useInvoicingStore` for what checkout needs of the newest setting. The backend module of the same name owns the data
(`docs/modules/invoicing.md` there); the to-do that tells staff to look at the settings links here through `staffPages.invoicingSettings`
(`contracts/frontend-links.yaml`). Its response schemas stay with `orders`, which already validates every `invoicing` operation.

## The story

**Entries are history, so nothing is edited.** The page lists every entry, newest first, and the form adds the next. A new entry replaces the older
from now on; the older stays in the list for the accountant. Adding is a critical step-up: the shared reauth prompt opens before the write goes through.

**The IDs are asked by the shop, not by the form.** `GET /invoicing/settings/current` is open to guests, so a checkout can ask before sign-in. The store
reads it once (`fetchCurrent`); a failed read asks for nothing and the buyer is never held back by it. `BuyerIdFields` shows only the IDs
the setting asks for (the tax code, the VAT number, the e-invoice address) or any the form already holds. The staff correction of an order's billing
address shows all three, because there the buyer's own words decide.

**The IDs are flat in a form and nested on the wire.** The e-invoice address is `{ kind, value }` in the contract; a form holds `networkKind` and
`networkValue`. `buyerIdsBody` is the one translation (the VAT number upper-cased, an empty address as an empty string that `toRequestBody` turns into
the clear a PATCH needs).

**Only `admin` reads or adds** (`readAll:InvoicingSetting`, `create:InvoicingSetting`). A reader without the create permission sees the list and no form.

## Terms

| Term          | What it means here                                                                                           |
| ------------- | ------------------------------------------------------------------------------------------------------------ |
| **Policy**    | Whether a consumer gets a numbered invoice: always, only when they ask, or never (a VAT number always does). |
| **Asked IDs** | The buyer IDs checkout asks for when an invoice will be issued.                                              |
| **Stop mark** | The yearly cross-border digital sales amount at which checkout pauses those sales.                           |

## State

State, getters and actions are exactly what the setup function of the store returns: `src/modules/invoicing/store.ts`. Store `invoicing`: the
entries (`settings`), the newest entry's checkout fields (`current`), `fetchSettings`, `addSetting` (reloads the list) and `fetchCurrent`.

## Screens

Paths, route names, access and permission per screen: `src/modules/invoicing/routes.ts`; every module's together are in the generated [sitemap](../understand/sitemap.md).

## Wiring

#### Endpoints called

Method, path pattern, response schema and owning module of every operation: `contracts/rest.generated/routes.ts` (rows with `module: "invoicing"`). Auth is in the backend contract.

#### Navigation entries

Entries are declared in `src/modules/invoicing/module.ts`.

## Files

The folder is `src/modules/invoicing/`; each file's own `@module` header says what it is.

## Working on it

```bash
# this module's vitest suites
npm run test:unit -- invoicing
```

## Deeper in

Nothing in this domain needs a page of its own — the story above is the whole of it.

## Related pages

- [`orders`](./orders.md) — the staff's tax-documents panel, the credit-note, reversal and line-category dialogs
- [`addresses`](./addresses.md) — the address dialog carries the buyer IDs
- [Sitemap & Access Control](../understand/sitemap.md) — the `meta.can` gate on the route here
