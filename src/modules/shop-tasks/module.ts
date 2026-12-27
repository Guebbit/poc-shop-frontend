/**
 * @module
 * Shop-tasks module manifest. Declares no routes and no menu entry: it is the shop's words and
 * links for the notices the core's bell shows, plus the shop's half of the task words
 * (`review-reason`, `task-outcome`, `task-category`, `task-link` and the review bodies), which the
 * tasks screens read, and the feed of the staff nav badge counts (`GET /shop-tasks/summary`, read
 * by the screens through `@/kernel/work-counts`).
 */
import { defineAsyncComponent } from 'vue';
import { dictionary } from '@/kernel/registry';
import type { AppModule } from '@/kernel/registry';
import { logger } from '@/infrastructure/utils/logger.ts';
import { registerRecordRoutes, registerReviewWords } from '@/modules/tasks';

/**
 * The shop's to-dos and notices on the client: how each `shop-tasks.*` notification code reads and
 * where it links, how each shop review reads, and the labels of its categories and link types.
 *
 * Depends on `notifications` and `tasks`, whose registries it fills from `setup`. A link names a
 * sibling's route and the bell binds it only when this build ships that route, so removing that
 * sibling removes the link and nothing else.
 *
 * Deleting it costs the shop's notices their wording (they read as a generic notification), never
 * the bell or the tasks inbox.
 *
 * Subdomain: `supporting`.
 */
export default {
    name: 'shop-tasks',
    // Development only: Vite folds `import.meta.env.DEV` to false in a build, so no text reaches production.
    devBlocks: import.meta.env.DEV
        ? [
              {
                  title: "The shop's staff work",
                  docs: 'docs/modules/shop-tasks.md',
                  lines: [
                      { text: "The words and links of the shop's notification codes" },
                      { text: 'The counts on the staff navigation badges' }
                  ]
              }
          ]
        : undefined,
    routes: [],
    // The shop's notification codes, review words, and the staff pages a task linked to an order, a
    // return or a product opens.
    setup: () => {
        registerRecordRoutes({
            order: 'OrderTarget',
            return: 'ReturnTarget',
            product: 'ProductTarget'
        });
        // Lazy, as the notices below: the sentences stay out of the entry chunk.
        import('./review-words')
            .then(({ shopReviewWords }) => {
                registerReviewWords(shopReviewWords);
            })
            .catch((error: unknown) => {
                logger.error('[ShopTasks] Could not register the shop review words:', error);
            });
        // Lazy: the notifications barrel carries the bell's store, and the notices their wording,
        // both of which the first-paint budget (`tests/cross-cutting/entry-chunk-budget.spec.ts`)
        // keeps out of the entry. The registry is reactive, so a row rendered before this lands is
        // worded once it does.
        Promise.all([import('@/modules/notifications'), import('./notices')])
            .then(([{ registerNotices }, { shopNotices }]) => {
                registerNotices(shopNotices);
            })
            .catch((error: unknown) => {
                logger.error('[ShopTasks] Could not register the shop notices:', error);
            });
    },
    responseSchemas: () => import('./response-schemas').then((m) => m.shopTasksResponseSchemas),
    locales: {
        en: () => import('./locales/en.json').then(dictionary),
        it: () => import('./locales/it.json').then(dictionary)
    },
    // The feed behind the staff nav badges: mounted with the shell, renders nothing.
    slots: {
        'app-bar': [defineAsyncComponent(() => import('./components/ShopWorkFeed.vue'))]
    }
} satisfies AppModule;
