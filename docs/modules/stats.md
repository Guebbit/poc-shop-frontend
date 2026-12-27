---
type: concept
audience: [developer]
group: supporting
---

# stats

::: tip At a glance
**Owns** — the sales dashboard and one product's sales page: headline cards, charts, tables, a "show as table" toggle and a client-side CSV for every block.
**Depends on** — `shop`, for the shop's time zone. It reads eight backend GETs and links to other pages by route name.
**Breaks if you change** — nothing outside this folder. No module depends on it.
:::

| Fact          | This module                                                                    |
| ------------- | ------------------------------------------------------------------------------ |
| **Subdomain** | `supporting` — Specific to this business but not a differentiator. Kept plain. |

## Its neighbourhood

`stats` imports one sibling, `shop`, through its barrel: `loadShop`, `shopTimeZone` and `shopToday`, so "today" is the shop's. The one link out, from a product's page to the staff orders list
(filtered by product and paid days), is resolved with `linkIfRouted`: a build with no `orders`
module renders no button instead of a dead one.

## The story

The page asks one question — _what happened between these two days?_ — and shows the backend's
answer. **Nothing here computes a figure.** Net sales, reversals, the average order value and the
change against the previous period all arrive finished, because the backend takes its money from the
invoices, credit notes and debit notes, which are the shop's frozen record. A second
implementation of "net sales" here would be a second thing that can disagree with them.

```mermaid
sequenceDiagram
    participant P as Period form
    participant V as StatsDashboard
    participant S as stats store
    participant A as GET /stats/*
    P->>V: apply (from, to, interval)
    V->>S: loadDashboard(period)
    par seven reads
        S->>A: sales, products, categories, payments
        S->>A: operations, customers
        S->>A: pipeline (no period: a snapshot of now)
    end
    A-->>S: answers, held as given
    S-->>V: blocks render from the store
```

- **Days are the shop's.** `from` and `to` are calendar days (`YYYY-MM-DD`) and the answer reports
  the zone it used (`period.timeZone`). A bucket's start is read back in that zone, never the
  browser's: a 00:00 Rome bucket would otherwise label as the evening before in London.
- **The presets follow the shop's zone.** "Last 30 days" and "this year" end on today _in the
  shop's time zone_, not the browser's, so the page and the API agree on which day it is. The
  pages wait for `loadShop`, then ask `shopToday` for the day and pass it to the pure period rules in
  `domain/period.ts`, which never read a clock or the shop.
- **The form refuses what the API refuses.** At most two years and 400 buckets
  (`domain/period.ts`), so the visitor reads why instead of a 422. The bucket size follows the
  range until the visitor picks one.
- **Money stays per currency.** One group per currency, never converted, each with its own cards,
  charts and revenue table.
- **A product's page** takes its period from the URL, so the link from the dashboard, a reload and a
  shared address all show the same question.

Known limits are stated on the page itself, not only here: an offline payment counts from the day it
was recorded; shipping is exact for full refunds only; a product in two categories counts in both;
deleting an order drops it from counts but not from the invoices' money.

## Stamp duty by quarter {#stamp-duty}

`StatsStampDuty` (`sales/stats/stamp-duty`, `read:Stats`, linked from the dashboard) shows one year's four quarters, each with two figures from
`GET /stats/stamp-duty`: **via SdI** (the stamps of documents the e-invoice network accepted, which the shop pays each quarter) and **frozen, not sent**
(every other frozen stamp). The year is read in the shop's calendar and moved with the two year buttons; the page sums nothing. The notice above the table is
[LEGAL TEXT NEEDED: what the stamp is, when it applies and that the shop pays it by F24 each quarter, EN + IT. Who writes it: the shop's accountant. Lorem ipsum dolor sit amet, consectetur adipiscing elit.]

## Charts: Mermaid, and why no chart library

The charts are [Mermaid](https://mermaid.js.org/) `xychart-beta` (bars and lines) and `pie`,
drawn from text. Mermaid was already a docs dev-dependency; this promoted it to a runtime
dependency, and it is loaded by a dynamic `import()` inside `MermaidChart.vue`, so it lives in the
stats routes' own chunks and never in the entry bundle (`entry-chunk-budget.spec.ts` holds that).

What this buys is zero new dependencies for six plain bar, line and pie charts. What it costs is
real, and accepted: **no tooltips and no zoom**. That is why every chart has a "show as table"
toggle — the table is the accessible alternative to a picture, and the source of the CSV.

Three rules keep it safe:

- **Labels are escaped before they enter Mermaid's text.** A product or category title is text a shop
  owner typed. `safeLabel` (`domain/mermaid.ts`) keeps letters and digits of any script and a few plain marks, and turns
  everything else (quotes, `#`, `;`, brackets, `%` directives, line breaks) into a space.
- **`securityLevel: 'strict'`** stays on: no clickable nodes, no HTML in labels.
- **The SVG is attached as a parsed node**, not set as `innerHTML`.

The CSV is built in the browser from the rows on screen. An aggregate holds no personal data, so it
needs no server route and no step-up; a cell a spreadsheet would read as a formula is prefixed with
`'`.

## Terms

The words this module uses, as it means them.

| Term          | What it means here                                                                                                        |
| ------------- | ------------------------------------------------------------------------------------------------------------------------- |
| **Net sales** | Goods sold, net of VAT, minus reversals. Computed by the backend from invoices, credit notes and debit notes, never here. |
| **Reversal**  | The goods part of a credit note, dated when it was issued, less what a debit note put back, so a period can be below 0.   |
| **Bucket**    | One day, week (Monday) or month of a series, edged at the shop's local midnight.                                          |
| **Period**    | Two calendar days and a bucket size: the one question every stats page asks.                                              |

## State

State, getters and actions are exactly what the setup function of each store returns: `src/modules/stats/store.ts`.

## Screens

Paths, route names, access and permission per screen: `src/modules/stats/routes.ts`; every module's together are in the generated [sitemap](../understand/sitemap.md).

The permission is `read:Stats`, which the backend grants to `manager` and `admin`. See
[Security](../understand/security.md#route-guards).

## Wiring

#### Endpoints called

Method, path pattern, response schema and owning module of every operation: `contracts/rest.generated/routes.ts` (rows with `module: "stats"`). Auth is in the backend contract.

#### Navigation entries

Entries are declared in `src/modules/stats/module.ts`.

## Libraries

**Mermaid** (`mermaid`), for the charts — see [above](#charts-mermaid-and-why-no-chart-library).
It was weighed against Chart.js and ECharts: both are fine, and either would add a dependency and a
canvas that needs its own accessibility story. Mermaid adds none, at the price of tooltips and zoom.

Nothing else. CSV is a forty-line helper (`domain/csv.ts`), because its only edge case is the
formula guard and a library would not remove the need to test it.

## Files

The folder is `src/modules/stats/`; each file's own `@module` header says what it is.

## Working on it

```bash
# this module's vitest suites
npm run test:unit -- stats

# after the backend changes a stats endpoint
npm run regenerate
```

## Related pages

- [`orders`](./orders.md) — the staff list a product's sales page links to
- [`products`](./products.md) — the product pages the dashboard links into
- [Domain Layer](../understand/domain-layer.md) — why the period and CSV rules are pure
- [Sitemap & Access Control](../understand/sitemap.md) — the `read:Stats` gate on these routes
