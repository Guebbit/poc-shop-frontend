/**
 * @module
 * Route table for the tax-rules module: the rates, and the country's rules (the allowed
 * categories, the stamp, the exemption reasons). Each page lists its entries and adds one; an entry
 * is never edited or removed, so there is no detail page.
 */
import type { RouteRecordRaw } from 'vue-router';

/**
 * Route records for the tax-rules module, mounted under the app's module registry. The first
 * path is the staff page the shop-tasks to-do and the bell open (`staffPages.taxRules`).
 */
export default [
    {
        path: 'tax-rules',
        name: 'TaxRates',
        meta: {
            access: 'auth',
            can: ['read', 'TaxRule'],
            title: 'tax-rates-page.page-title'
        },
        component: () => import('./views/TaxRates.vue')
    },
    {
        path: 'tax-rules/country',
        name: 'TaxCountryRules',
        meta: {
            access: 'auth',
            can: ['read', 'TaxRule'],
            title: 'tax-country-page.page-title'
        },
        component: () => import('./views/TaxCountryRules.vue')
    }
] satisfies RouteRecordRaw[];
