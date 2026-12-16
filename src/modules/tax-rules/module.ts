/**
 * @module
 * Module manifest for the tax-rules domain: its two routes, their nav entries, the response
 * schemas and the locale loaders, wired into the kernel's registry.
 */
import { Landmark, Percent } from 'lucide-vue-next';
import { dictionary } from '@/kernel/registry';
import type { AppModule } from '@/kernel/registry';
import routes from './routes';

/**
 * The shop's VAT rules: dated, add-only rates, the categories and stamp a country allows, and
 * the exemption reasons.
 *
 * Depends on nothing. `meta.can` gates both routes on `read:TaxRule`, which the server's
 * published rules give to the administrator only; nothing here names a role.
 *
 * Context map: `docs/modules/tax-rules.md` § "Its neighbourhood".
 *
 * Subdomain: `supporting`.
 */
export default {
    name: 'tax-rules',
    // Development only: Vite folds `import.meta.env.DEV` to false in a build, so no text reaches production.
    devBlocks: import.meta.env.DEV
        ? [
              {
                  title: 'VAT rules',
                  docs: 'docs/modules/tax-rules.md',
                  lines: [
                      {
                          text: 'Rates by class and start day, add-only, the history on one screen',
                          route: 'TaxRates'
                      },
                      {
                          text: "A country's allowed categories, exemption reasons and stamp rule",
                          route: 'TaxCountryRules'
                      },
                      {
                          text: 'A product whose class has no rate cannot be sold; the shop staff get a to-do',
                          serverOnly: true
                      }
                  ]
              }
          ]
        : undefined,
    loadingKeys: ['tax-rules'],
    routes,
    navigation: [
        {
            name: 'TaxRates',
            label: 'navigation.label-tax-rates',
            plural: 2,
            order: 65,
            section: 'admin',
            icon: Percent
        },
        {
            name: 'TaxCountryRules',
            label: 'navigation.label-tax-country-rules',
            plural: 1,
            order: 66,
            section: 'admin',
            icon: Landmark
        }
    ],
    responseSchemas: () => import('./response-schemas').then((m) => m.taxRulesResponseSchemas),
    locales: {
        en: () => import('./locales/en.json').then(dictionary),
        it: () => import('./locales/it.json').then(dictionary)
    }
} satisfies AppModule;
