/**
 * @module
 * Route table for the invoicing module: the settings page. An entry is never edited or removed,
 * so there is no detail page.
 */
import type { RouteRecordRaw } from 'vue-router';

/**
 * Route records for the invoicing module, mounted under the app's module registry. The path is the
 * staff page a to-do or a mail opens (`staffPages.invoicingSettings`).
 */
export default [
    {
        path: 'invoicing/settings',
        name: 'InvoicingSettings',
        meta: {
            access: 'auth',
            can: ['readAll', 'InvoicingSetting'],
            title: 'invoicing-settings-page.page-title'
        },
        component: () => import('./views/InvoicingSettings.vue')
    }
] satisfies RouteRecordRaw[];
