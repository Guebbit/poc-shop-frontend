/**
 * @module
 * The shop's two prose pages, About and FAQ. Public: anyone may read them, signed in or not.
 */
import type { RouteRecordRaw } from 'vue-router';
import { staticPageRouteName } from '@/infrastructure/static-pages.ts';

/**
 * Route records for the shop module. Every word on the pages comes from the dictionary, the
 * structure (feature grid, FAQ topics) from the view. About the SHOP, not a domain.
 */
export default [
    {
        path: 'about',
        name: staticPageRouteName('about'),
        meta: { title: 'static-pages.about.title' },
        component: () => import('./views/AboutPage.vue')
    },
    {
        path: 'faq',
        name: staticPageRouteName('faq'),
        meta: { title: 'static-pages.faq.title' },
        component: () => import('./views/FaqPage.vue')
    }
] satisfies RouteRecordRaw[];
