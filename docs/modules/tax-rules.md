---
type: concept
audience: [developer]
group: supporting
---

# tax-rules

::: tip At a glance
**Owns** — the screens of the shop's VAT rules: the rates, the categories and stamp a country allows,
and the exemption reasons. Each is a list of dated entries with one form to add the next. No edit, no
delete, no detail page.
**Depends on** — nothing. No sibling module's store or schema is imported.
**Breaks if you change** — nothing outside this folder. The product forms name the classes as plain
values from the contract, not through this module.
:::

| Fact          | This module                                                                                   |
| ------------- | --------------------------------------------------------------------------------------------- |
| **Subdomain** | `supporting` — VAT rules the shop must keep right, but nothing that sets it apart from others |

## Its neighbourhood

`tax-rules` sits on no edge of the context map: nothing imports it and it imports nothing. The
backend module of the same name owns the data; the to-do that tells staff a class has no rate links
here through `staffPages.taxRules` (`contracts/frontend-links.yaml`).

## The story

Two screens over the six endpoints of the backend module (`docs/modules/tax-rules.md` there): `TaxRates`
lists every rate and adds one, `TaxCountryRules` lists the country's settings and its exemption
reasons and adds to each.

**Entries are history, so nothing is edited.** A new rate for a class replaces the older one from its
first day, and the older one stays in the list for the accountant. The add form says so before it is
pressed. The first day is a date input that starts at today. A rate or a reason may start before today when it is the first for its class or key, so those two forms do not
refuse a past day and the server decides on the shop's own calendar (a `422` on the field); the country setting form still refuses a day before today.

**The rate is typed in percent.** Staff say "22", the request carries `0.22`. A comma is accepted
as the decimal mark. The percentage is divided by a hundred once, in the form, and shown back through the
shared percent formatter.

**The country form starts from what is in force.** An entry replaces the whole setting from its day on, so a field left out would be dropped. The form seeds its categories, its stamp
and its goodwill window from the newest entry in force today, and adds an optional months field for the window in which a goodwill refund still carries its VAT back.

**The stamp is all or nothing.** A setting may carry a stamp duty (a threshold, an amount, and the
Natura codes whose VAT-free amount counts toward it). The three fields are filled together or left
empty, and the schema says which one is wrong.

**Adding is a critical step-up.** `POST` on every list asks for a fresh session, so the shared reauth
prompt opens before the write goes through. A refusal that names a field lands on it; anything else
blocks the form in place.

**Only `admin` reads or adds** (`read:TaxRule`, `create:TaxRule`). A reader without the create
permission sees the lists and no form.

::: tip Deleting this module
Nothing outside `src/modules/tax-rules/` references it. `rm -rf` the folder and regenerate the module
registry; the backend module is unaffected, and the to-do's link then opens a page that is not there.
:::

## Terms

The words this module uses, as it means them.

| Term                 | What it means here                                                                             |
| -------------------- | ---------------------------------------------------------------------------------------------- |
| **Class**            | A name a product carries for its rate: standard, reduced, second reduced, super-reduced, zero. |
| **Category**         | The VAT category of an invoice line: `S` standard, `Z` zero-rated, `E` exempt.                 |
| **Exemption reason** | The wording, codes and legal reference printed on a line that carries no VAT.                  |
| **Stamp**            | The duty on a document whose VAT-free amount passes a threshold.                               |

## State

State, getters and actions are exactly what the setup function of each store returns: `src/modules/tax-rules/store.ts`.

Store `tax-rules`, from `store.ts` — three lists, each a page of entries and the number of pages, with
a read and an add for each. An add reloads the first page, where the newest entry sits.

## Screens

Paths, route names, access and permission per screen: `src/modules/tax-rules/routes.ts`; every module's together are in the generated [sitemap](../understand/sitemap.md).

## Wiring

#### Endpoints called

Method, path pattern, response schema and owning module of every operation: `contracts/rest.generated/routes.ts` (rows with `module: "tax-rules"`). Auth is in the backend contract.

#### Navigation entries

Entries are declared in `src/modules/tax-rules/module.ts`.

## Files

The folder is `src/modules/tax-rules/`; each file's own `@module` header says what it is.

## Working on it

```bash
# this module's vitest suites
npm run test:unit -- tax-rules
```

## Deeper in

Nothing in this domain needs a page of its own — the story above is the whole of it.

## Related pages

- [`products`](./products.md) — the product forms choose among the same classes
- [Sitemap & Access Control](../understand/sitemap.md) — the `meta.can` gate on both routes here
- [State & Routing](../understand/state-and-routing.md) — the store behind the two screens
