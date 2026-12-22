/**
 * @module
 * Module manifest for the invoicing domain: its settings route, the nav entry and the locale
 * loaders, wired into the kernel's registry.
 */
import { FileText } from 'lucide-vue-next';
import { dictionary } from '@/kernel/registry';
import type { AppModule } from '@/kernel/registry';
import routes from './routes';

/**
 * The shop's invoicing settings: who gets a numbered invoice, which buyer IDs checkout asks for,
 * and the stop mark for cross-border digital sales.
 *
 * Depends on nothing. `meta.can` gates the route on `display:InvoicingSetting`, which the server's
 * published rules give to the administrator only; nothing here names a role. Its response schemas
 * stay with `orders`, which already validates every `invoicing` operation.
 *
 * Context map: `docs/modules/invoicing.md`.
 *
 * Subdomain: `supporting`.
 */
export default {
    name: 'invoicing',
    // Development only: Vite folds `import.meta.env.DEV` to false in a build, so no text reaches production.
    devBlocks: import.meta.env.DEV
        ? [
              {
                  title: 'Invoicing settings',
                  docs: 'docs/modules/invoicing.md',
                  lines: [
                      {
                          text: 'Who gets a numbered invoice, the buyer IDs asked for, the stop mark',
                          route: 'InvoicingSettings'
                      }
                  ]
              }
          ]
        : undefined,
    loadingKeys: ['invoicing'],
    routes,
    navigation: [
        {
            name: 'InvoicingSettings',
            label: 'navigation.label-invoicing-settings',
            plural: 2,
            order: 67,
            section: 'admin',
            icon: FileText
        }
    ],
    locales: {
        en: () => import('./locales/en.json').then(dictionary),
        it: () => import('./locales/it.json').then(dictionary)
    }
} satisfies AppModule;
