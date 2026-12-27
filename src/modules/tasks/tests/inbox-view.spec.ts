/**
 * @module
 * Mounts the real staff inbox over the shared MSW server: the filters in the address reach the
 * search body, a typed filter is sent on submit, and "take" assigns the task to the viewer.
 * The store, the generated client and the interceptors are real; only the wire is faked.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { http, HttpResponse } from 'msw';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createApp } from 'vue';
import { createRouter, createMemoryHistory, RouterView } from 'vue-router';
import TaskInbox from '../views/TaskInbox.vue';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { useSessionStore } from '@/infrastructure/session.ts';
import { useDialogStore } from '@/ui/dialog.ts';
import type { VSelect } from 'vuetify/components';
import { TaskReason } from '../enums.ts';
import { collectModuleRoutes } from '@/kernel/registry';
import { enabledModules } from '@/modules';
import { server } from '../../../../tests/support/unit/msw-server.ts';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { aTask, aTaskListItem } from '../../../../tests/support/unit/fixtures-tasks.ts';
import type { Task } from '@types';

wireModulesIntoCore();

/**
 * The real app router: the page reads the filters off the address it was opened on.
 */
const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/:locale', component: RouterView, children: collectModuleRoutes(enabledModules) }
    ]
});

/**
 * A second app on the router, never unmounted. The router resets its current route when the LAST
 * app using it unmounts, and a task row's link inherits `locale` from that route, so the reset
 * made the unmounting page throw "Missing required param".
 */
createApp({}).use(router);

/**
 * Every body `POST /tasks/search` arrived with, and every body of `POST /tasks/t1/assign`.
 */
let searchBodies: Record<string, unknown>[];

let assignBodies: Record<string, unknown>[];

/**
 * Opens the inbox on `address`, waits for the first search to settle.
 *
 * @param address - the path and query staff arrived on
 */
const openInbox = (address: string) =>
    router
        .push(address)
        .then(() => router.isReady())
        .then(() => mount(TaskInbox, { global: { plugins: [router, vuetify, i18n] } }))
        .then((wrapper) => flushPromises().then(() => wrapper));

beforeEach(() => {
    setActivePinia(createPinia());
    searchBodies = [];
    assignBodies = [];
    server.use(
        http.post('*/tasks/search', async ({ request }) => {
            searchBodies.push((await request.json()) as Record<string, unknown>);
            return HttpResponse.json({
                items: [aTaskListItem({ actions: { ...aTaskListItem().actions, assign: true } })],
                meta: { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 }
            });
        }),
        http.post('*/tasks/t1/assign', async ({ request }) => {
            assignBodies.push((await request.json()) as Record<string, unknown>);
            return HttpResponse.json(aTask({ assigneeId: 'staff-1', assigneeName: 'Sam' }));
        })
    );
    return loadLocale('en');
});

describe('TaskInbox filters', () => {
    it('sends the filters named in the address with the first search', () =>
        openInbox('/en/tasks?status=resolved&assignee=me&overdue=true&kind=contact').then(() => {
            expect(searchBodies[0]).toMatchObject({
                status: 'resolved',
                assignee: 'me',
                overdue: true,
                kind: 'contact'
            });
        }));

    it('sends a typed text filter when the form is submitted', () =>
        openInbox('/en/tasks')
            .then((wrapper) =>
                wrapper
                    .get('[data-test=filter-text] input')
                    .setValue('parcel')
                    .then(() => wrapper.get('form').trigger('submit'))
            )
            .then(flushPromises)
            .then(() => {
                expect(searchBodies.at(-1)).toMatchObject({ text: 'parcel', page: 1 });
            }));
});

describe('TaskInbox reference', () => {
    it('shows the same short reference as the mail subject on each row', () => {
        server.use(
            http.post('*/tasks/search', () =>
                HttpResponse.json({
                    items: [aTaskListItem({ id: '65dc8a99604c307b702aaaaa' })],
                    meta: { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 }
                })
            )
        );

        return openInbox('/en/tasks').then((wrapper) => {
            expect(wrapper.get('[data-test=task-item] [data-test=task-ref]').text()).toBe(
                '#702aaaaa'
            );
        });
    });
});

describe('TaskInbox message', () => {
    it('shows the preview the list carries, and the whole message only on the detail page', () => {
        server.use(
            http.post('*/tasks/search', () =>
                HttpResponse.json({
                    items: [aTaskListItem({ messagePreview: 'The checkout button does nothi…' })],
                    meta: { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 }
                })
            )
        );

        return openInbox('/en/tasks').then((wrapper) => {
            expect(wrapper.get('[data-test=task-message-preview]').text()).toBe(
                'The checkout button does nothi…'
            );
            expect(wrapper.get('[data-test=task-open]').attributes('href')).toContain('/tasks/t1');
        });
    });
});

/**
 * A row for a to-do the system opened: a reason, no subject and no message preview.
 */
const reviewRow = () =>
    aTaskListItem({
        source: 'system',
        kind: 'review',
        email: undefined,
        subject: undefined,
        messagePreview: undefined,
        review: { reason: 'export_failed' },
        actions: { ...aTaskListItem().actions, resolve: true, reopen: true, delete: true }
    });

describe('TaskInbox review', () => {
    beforeEach(() => {
        server.use(
            http.post('*/tasks/search', async ({ request }) => {
                searchBodies.push((await request.json()) as Record<string, unknown>);
                return HttpResponse.json({
                    items: [reviewRow()],
                    meta: { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 }
                });
            })
        );
    });

    it('titles and previews the row from the reason', () =>
        openInbox('/en/tasks').then((wrapper) => {
            expect(wrapper.get('[data-test=task-item] h2').text()).toBe('Data export failed');
            expect(wrapper.get('[data-test=task-message-preview]').text()).toContain(
                'ask them to request it again'
            );
            expect(wrapper.get('[data-test=task-item]').text()).toContain('To review');
        }));

    it('names the row by its worded title in every button', () =>
        openInbox('/en/tasks').then((wrapper) => {
            expect(
                ['task-resolve', 'task-spam', 'task-reopen', 'task-delete'].map((name) =>
                    wrapper.get(`[data-test=${name}]`).attributes('aria-label')
                )
            ).toEqual([
                'Resolve "Data export failed"',
                'Mark as spam: Data export failed',
                'Reopen "Data export failed"',
                'Delete "Data export failed"'
            ]);
        }));

    it('confirms a delete by the worded title', () => {
        const confirm = vi.spyOn(useDialogStore(), 'confirm').mockResolvedValue(false);

        return openInbox('/en/tasks')
            .then((wrapper) => wrapper.get('[data-test=task-delete]').trigger('click'))
            .then(flushPromises)
            .then(() => {
                expect(confirm).toHaveBeenCalledWith(
                    expect.objectContaining({
                        message: 'Permanently delete "Data export failed"? This cannot be undone.'
                    })
                );
            });
    });

    it('sends the reason named in the address with the first search', () =>
        openInbox('/en/tasks?kind=review&reason=export_failed').then(() => {
            expect(searchBodies[0]).toMatchObject({ kind: 'review', reason: 'export_failed' });
        }));

    it('offers the reason filter, one option per reason plus any', () =>
        openInbox('/en/tasks?reason=export_failed').then((wrapper) => {
            const select = wrapper.getComponent<typeof VSelect>('[data-test=filter-reason]');
            const titles = (select.props('items') as { title: string }[]).map(({ title }) => title);
            expect(titles).toHaveLength(Object.values(TaskReason).length + 1);
            expect(titles).toContain('Any reason');
            expect(titles).toContain('Data export failed');
            expect(titles.join(' ')).not.toContain('review-reason.');
        }));
});

describe('TaskInbox unknown reason', () => {
    beforeEach(() => {
        vi.stubEnv('PROD', true);
        vi.stubEnv('VITE_CONTRACT_THROW', '');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('titles the row "To-do" and leaves the preview empty, never a key', () => {
        server.use(
            http.post('*/tasks/search', () =>
                HttpResponse.json({
                    items: [
                        {
                            ...aTaskListItem({
                                source: 'system',
                                kind: 'review',
                                email: undefined,
                                subject: undefined,
                                messagePreview: undefined
                            }),
                            // A newer backend's reason: the fixture's contract check would refuse it.
                            review: { reason: 'reason_from_the_future' }
                        }
                    ],
                    meta: { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 }
                })
            )
        );

        return openInbox('/en/tasks').then((wrapper) => {
            expect(wrapper.get('[data-test=task-item] h2').text()).toBe('To-do');
            expect(wrapper.get('[data-test=task-item]').text()).not.toContain('review-reason.');
            expect(wrapper.find('[data-test=task-message-preview]').exists()).toBe(false);
        });
    });
});

describe('TaskInbox unknown kind', () => {
    /**
     * Production validation is report-only: a response passes through as it arrived
     * (`isReportOnly` in `src/infrastructure/http/validate.ts`).
     */
    beforeEach(() => {
        vi.stubEnv('PROD', true);
        vi.stubEnv('VITE_CONTRACT_THROW', '');
    });

    afterEach(() => {
        vi.unstubAllEnvs();
    });

    it('shows the generic word, not a raw key, for a kind this client does not know', () => {
        server.use(
            http.post('*/tasks/search', () =>
                HttpResponse.json({
                    // Spread after the fixture: its own contract check would refuse the unknown kind.
                    items: [
                        {
                            ...aTaskListItem({ email: undefined }),
                            kind: 'kind_from_the_future' as Task['kind']
                        }
                    ],
                    meta: { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 }
                })
            )
        );

        return openInbox('/en/tasks').then((wrapper) => {
            const row = wrapper.get('[data-test=task-item]').text();
            expect(row).toContain('Task');
            expect(row).not.toContain('task-kind.');
        });
    });
});

describe('TaskInbox take', () => {
    it('assigns the task to the signed-in viewer', () => {
        useSessionStore().viewer = { id: 'staff-1', email: 'sam@example.com' };

        return openInbox('/en/tasks')
            .then((wrapper) => wrapper.get('[data-test=task-take]').trigger('click'))
            .then(flushPromises)
            .then(() => {
                expect(assignBodies).toEqual([{ userId: 'staff-1' }]);
                // The list reloads after the assignment; waiting for that search keeps it from landing in the next case's count.
                return vi.waitFor(() => {
                    expect(searchBodies).toHaveLength(2);
                });
            });
    });
});

/**
 * Makes every search answer with a server error, noting each body it arrived with.
 */
const failSearch = () =>
    server.use(
        http.post('*/tasks/search', async ({ request }) => {
            searchBodies.push((await request.json()) as Record<string, unknown>);
            return HttpResponse.json({}, { status: 500 });
        })
    );

describe('TaskInbox failed load', () => {
    it('says the load failed, not "no messages yet", when the first search fails', () => {
        failSearch();

        return openInbox('/en/tasks').then((wrapper) => {
            expect(wrapper.find('[data-test=tasks-load-failed]').exists()).toBe(true);
            expect(wrapper.text()).not.toContain('No messages yet');
        });
    });

    it('searches again when Retry is pressed, and lists what it gets', () => {
        failSearch();

        return openInbox('/en/tasks').then((wrapper) => {
            server.use(
                http.post('*/tasks/search', async ({ request }) => {
                    searchBodies.push((await request.json()) as Record<string, unknown>);
                    return HttpResponse.json({
                        items: [aTaskListItem()],
                        meta: { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 }
                    });
                })
            );
            return wrapper
                .get('[data-test=tasks-load-retry]')
                .trigger('click')
                .then(flushPromises)
                .then(() => {
                    // The failed first search, then the retry.
                    expect(searchBodies).toHaveLength(2);
                    expect(wrapper.find('[data-test=tasks-load-failed]').exists()).toBe(false);
                    expect(wrapper.findAll('[data-test=task-item]')).toHaveLength(1);
                });
        });
    });

    it('keeps the old rows when a later search fails: the toast says it, not a panel', () =>
        openInbox('/en/tasks').then((wrapper) => {
            failSearch();
            searchBodies = [];
            // Reset searches again whatever the filters, where a plain submit skips an unchanged query.
            return wrapper
                .get('[data-test=search-reset]')
                .trigger('click')
                .then(flushPromises)
                .then(() => {
                    expect(searchBodies).toHaveLength(1);
                    expect(wrapper.find('[data-test=tasks-load-failed]').exists()).toBe(false);
                    expect(wrapper.findAll('[data-test=task-item]')).toHaveLength(1);
                });
        }));
});
