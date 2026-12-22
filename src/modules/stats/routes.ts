/**
 * @module
 * Route table for the stats domain — three admin pages, lazy-loaded so the chart library behind them
 * downloads only when one is opened.
 */
import type { RouteRecordRaw } from 'vue-router';

/**
 * Stats routes: the dashboard, one product's sales and the year's stamp duty. Both need `read:Stats`, which the
 * server grants to manager and admin; the subject has no own-rows rule, so the plain action is the staff door.
 */
export default [
    {
        path: 'sales/stats',
        name: 'StatsDashboard',
        component: () => import('./views/StatsDashboard.vue'),
        meta: { access: 'auth', can: ['read', 'Stats'], title: 'stats-page.page-title' }
    },
    {
        path: 'sales/stats/products/:productId',
        name: 'StatsProductSales',
        component: () => import('./views/StatsProductSales.vue'),
        props: true,
        meta: { access: 'auth', can: ['read', 'Stats'], title: 'stats-page.product-sales-title' }
    },
    {
        path: 'sales/stats/stamp-duty',
        name: 'StatsStampDuty',
        component: () => import('./views/StatsStampDuty.vue'),
        meta: { access: 'auth', can: ['read', 'Stats'], title: 'stats-page.stamp-duty-title' }
    }
] satisfies RouteRecordRaw[];
