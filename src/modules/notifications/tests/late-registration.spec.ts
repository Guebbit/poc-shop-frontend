/**
 * @module
 * A module may register its notices after the bell has rendered: `shop-tasks` does, through a lazy
 * import. A row for its code reads as the generic notification until then, and is worded the moment
 * the registration lands, with no reload.
 */
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import type { VueWrapper } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createMemoryHistory, createRouter } from 'vue-router';
import NotificationsBell from '../components/NotificationsBell.vue';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { useSessionStore } from '@/infrastructure/session.ts';
import { enabledModules } from '@/modules';
import type { Notification } from '@types';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { parseOrvalFixture } from '../../../../tests/support/unit/orval-fixture-schema.ts';
import { signInForTest } from '../../../../tests/support/unit/fake-session.ts';

wireModulesIntoCore();

// The bell starts the inbox lifecycle; its stream is not what is under test here.
vi.mock('@/infrastructure/create-sse-client', () => ({
    createSseClient: vi.fn(() => ({ close: vi.fn() }))
}));

/**
 * The shop's notice: a code only `shop-tasks` registers, whose row the contract lists.
 */
const row: Notification = {
    id: 'n1',
    code: 'shop-tasks.stock-alert',
    params: { productId: 'p1', titles: { en: 'Collar' } },
    audience: 'own',
    severity: 'info',
    createdAt: '2026-10-04T10:00:00.000Z'
};

vi.mock('@/infrastructure/http', () => ({
    orvalMutator: vi.fn((config: { url: string; method: string }) =>
        Promise.resolve(
            parseOrvalFixture(
                config.method,
                config.url,
                config.method === 'GET' ? { items: [row] } : undefined
            )
        )
    )
}));

/**
 * A router with no routes: the row's link is not what is under test.
 */
const router = createRouter({ history: createMemoryHistory(), routes: [] });

/**
 * The mounted bell, unmounted after each case.
 */
let wrapper: VueWrapper | undefined;

beforeAll(() => {
    // Only the owner has set up: the shop's codes are not registered yet.
    for (const appModule of enabledModules)
        if (appModule.name === 'notifications') appModule.setup?.();
});

beforeEach(() => {
    setActivePinia(createPinia());
    vi.clearAllMocks();
    signInForTest();
    useSessionStore().viewer = { id: 'u1', email: 'shopper@example.com', role: 'customer' };
    return loadLocale('en');
});

afterEach(() => {
    wrapper?.unmount();
    wrapper = undefined;
    document.body.replaceChildren();
});

describe('a module registering its notices after the bell rendered', () => {
    it('words a row that read as the generic notification until then', async () => {
        wrapper = mount(NotificationsBell, {
            global: { plugins: [vuetify, i18n, router] },
            attachTo: document.body
        });
        await flushPromises();
        await wrapper.get('[data-test=notifications-bell]').trigger('click');
        await flushPromises();
        const titles = () =>
            [
                ...document.body.querySelectorAll(
                    '[data-test=notifications-panel] .v-list-item-title'
                )
            ].map((element) => element.textContent);

        expect(titles()).toEqual(['You have a new notification.']);

        // The shop's own `setup`, which registers through the lazy import.
        for (const appModule of enabledModules)
            if (appModule.name === 'shop-tasks') appModule.setup?.();
        await vi.waitFor(() => {
            expect(titles()).toEqual(['Good news: Collar can be ordered again.']);
        });
    });
});
