/**
 * @module
 * App-module manifest: a plain object satisfying `AppModule`. The module loads the shop's settings
 * at boot, validates their response, and contributes the storefront landing to the Home page. It
 * also adds two items to the Terms page's red box (the backorder promise and the accessibility
 * statement), and owns the About and FAQ pages with their menu entry.
 */

import { defineAsyncComponent } from 'vue';
import { Info } from 'lucide-vue-next';
import { dictionary } from '@/kernel/registry';
import type { AppModule } from '@/kernel/registry';
import { loadShop } from './shop';
import ShopLanding from './components/ShopLanding.vue';
import routes from './routes';

/**
 * The shop's settings, loaded once at boot, and the storefront landing on the Home page.
 *
 * Owned by the shop tier: deleting it removes the load, its readers and the About and FAQ pages
 * together, and the core, which reads `GET /config`, never notices.
 *
 * Context map: `docs/modules/shop.md`.
 */
export default {
    name: 'shop',
    // Development only: Vite folds `import.meta.env.DEV` to false in a build, so no text reaches production.
    devBlocks: import.meta.env.DEV
        ? [
              {
                  title: 'Shop settings',
                  docs: 'docs/modules/shop.md',
                  lines: [
                      {
                          text: 'Currency, decimal places, ship-to countries, backorder promise and time zone, read once from the API'
                      },
                      { text: 'The storefront landing on the Home page', route: 'Home' }
                  ]
              }
          ]
        : undefined,
    routes,
    // One entry reaches both prose pages (and the legal ones): they cross-link at the bottom.
    navigation: [
        { name: 'StaticAbout', label: 'navigation.label-about', plural: 1, order: 99, icon: Info }
    ],
    responseSchemas: () => import('./response-schemas').then((m) => m.shopResponseSchemas),
    locales: {
        en: () => import('./locales/en.json').then(dictionary),
        it: () => import('./locales/it.json').then(dictionary)
    },
    /*
     * The Home page's landing, imported statically on purpose: it is the page, so a lazy chunk
     * would land after the route's own and shift the page (content and a scrollbar appearing).
     */
    slots: {
        home: [ShopLanding],
        // What the backorder promise and the accessibility statement need written on the terms page.
        'terms-sections': [
            defineAsyncComponent(() => import('./components/ShopTermsItem.vue')),
            defineAsyncComponent(() => import('./components/ShopAccessibilityStatement.vue'))
        ]
    },
    setup: () => {
        /** loadShop never rejects (it logs and leaves the shop empty), so a floating promise is safe. */
        // eslint-disable-next-line @typescript-eslint/no-floating-promises -- see above
        void loadShop();
    }
} satisfies AppModule;
