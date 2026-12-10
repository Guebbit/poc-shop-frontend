/**
 * @module
 * Module manifest: wires the tasks routes, nav entries, response schemas
 * and locale loaders into the app's module registry.
 */
import { defineAsyncComponent } from 'vue';
import { Inbox, LifeBuoy, Mail } from 'lucide-vue-next';
import { dictionary } from '@/kernel/registry';
import type { AppModule, AppNavigationEntry } from '@/kernel/registry';
import routes, { helpdeskUrl } from './routes';
import { useTaskBadge } from './composables/use-task-badge';
import { registerRecordRoutes } from './record-routes';

/**
 * The helpdesk's address, as a container value (`config.js`) and as a build-time one
 * (`helpdesk.ts`). Deleting this folder takes both names with it.
 */
declare module '@/infrastructure/runtime-config.ts' {
    /**
     * The name belongs to the module being augmented, not to this one: declaration merging only
     * works against the exact interface it declares.
     */
    interface RuntimeConfig {
        ZAMMAD_URL?: string;
    }
}

declare global {
    /**
     * The build-time name of the helpdesk's address (`readZammadUrl`).
     */
    interface ImportMetaEnv {
        readonly VITE_ZAMMAD_URL?: string;
    }
}

/**
 * The contact form and its admin tasks page.
 *
 * Depends on nothing: a task references no other domain's records, and both views talk only
 * to this module's own endpoints.
 *
 * A contact form and an inbox. Every application grows one, none of them differ, and this one
 * references no other domain’s records.
 *
 * Its one contribution: a line in the red box of `site`'s privacy page, through the `privacy-sections`
 * slot (`components/TasksPrivacyItem.vue`).
 *
 * Context map: `docs/modules/tasks.md` § "Its neighbourhood".
 *
 * Subdomain: `generic`.
 */
export default {
    name: 'tasks',
    // Development only: Vite folds `import.meta.env.DEV` to false in a build, so no text reaches production.
    devBlocks: import.meta.env.DEV
        ? [
              {
                  title: 'Contact and staff tasks',
                  docs: 'docs/modules/tasks.md',
                  lines: [
                      { text: 'The public contact form', route: 'Contact' },
                      {
                          text: 'The staff inbox of tasks; one task opens from it',
                          route: 'TaskInbox'
                      },
                      { text: 'A link to the helpdesk, when the deployment runs one' }
                  ]
              }
          ]
        : undefined,
    loadingKeys: ['tasks'],
    // The staff page a task linked to an account opens; `shop-tasks` registers the shop's records.
    setup: () => registerRecordRoutes({ user: 'UserTarget' }),
    routes,
    navigation: [
        {
            name: 'Contact',
            label: 'navigation.label-contact',
            plural: 1,
            order: 95,
            section: 'main',
            icon: Mail
        },
        {
            name: 'TaskInbox',
            label: 'navigation.label-tasks',
            plural: 1,
            order: 45,
            section: 'admin',
            icon: Inbox,
            // Tasks waiting for someone plus the ones the viewer holds; see the composable.
            badge: () => useTaskBadge()
        },
        // The route behind it exists only when the deployment sets a helpdesk URL.
        ...(helpdeskUrl
            ? [
                  {
                      name: 'Helpdesk',
                      label: 'navigation.label-helpdesk',
                      plural: 1,
                      order: 46,
                      section: 'admin',
                      icon: LifeBuoy
                  } satisfies AppNavigationEntry
              ]
            : [])
    ],
    responseSchemas: () => import('./response-schemas').then((m) => m.tasksResponseSchemas),
    // What the copies of contact-form messages need written on the privacy page.
    slots: {
        'privacy-sections': [
            defineAsyncComponent(() => import('./components/TasksPrivacyItem.vue'))
        ]
    },
    locales: {
        en: () => import('./locales/en.json').then(dictionary),
        it: () => import('./locales/it.json').then(dictionary)
    }
} satisfies AppModule;
