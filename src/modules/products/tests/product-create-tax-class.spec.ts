/**
 * @module
 * A create form has nothing to clear yet, so leaving `taxClass` untouched must OMIT the
 * key entirely (unlike the edit form's explicit `null`) — and the field itself must be on screen.
 * The create also travels under an `Idempotency-Key`, so a retry never makes a second product.
 */
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { VSelect } from 'vuetify/components';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createRouter, createMemoryHistory, RouterView } from 'vue-router';
import ProductCreate from '../views/ProductCreate.vue';
import { orvalMutator } from '@/infrastructure/http';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { collectModuleRoutes } from '@/kernel/registry';
import { enabledModules } from '@/modules';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { aLanguage } from '../../../../tests/support/unit/fixtures-locales.ts';
import { aProduct } from './product-fixtures.ts';
import { parseOrvalFixture } from '../../../../tests/support/unit/orval-fixture-schema.ts';

wireModulesIntoCore();

vi.mock('@/infrastructure/http', () => ({ orvalMutator: vi.fn() }));

/** Memory-history router carrying the real module routes. */
const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/:locale', component: RouterView, children: collectModuleRoutes(enabledModules) }
    ]
});

/** The `GET /locales` answer: one active language, `en`, also the fallback. */
const LOCALES_RESPONSE = {
    locales: [aLanguage()],
    default: 'en',
    fallback: 'en'
};

/**
 * The generated client sends every method uppercase (`method: 'POST'`).
 */
const lastPost = () => {
    const call = vi
        .mocked(orvalMutator)
        .mock.calls.findLast(([config]) => (config as { method?: string }).method === 'POST');
    if (!call) throw new Error('no POST was sent');
    return call[0] as { data: Record<string, unknown> };
};

beforeEach(() => {
    setActivePinia(createPinia());
    vi.mocked(orvalMutator).mockReset();
    vi.mocked(orvalMutator).mockImplementation((config: { url?: string; method?: string }) => {
        if (config.url === '/locales')
            return Promise.resolve(parseOrvalFixture('GET', '/locales', LOCALES_RESPONSE));
        if (config.method === 'POST')
            return Promise.resolve(
                parseOrvalFixture(
                    'POST',
                    '/products',
                    aProduct({ id: 'p2', title: 'New', price: '1.00' })
                )
            );
        return Promise.resolve(undefined);
    });
    return loadLocale('en').then(() =>
        router.push('/en/products/new').then(() => router.isReady())
    );
});

/** Mounts the create form with the real router, i18n and Vuetify. */
const mountCreate = () =>
    mount(ProductCreate, {
        global: {
            plugins: [router, vuetify, i18n]
        }
    });

describe('ProductCreate — taxClass', () => {
    it('shows the field and omits the key when left at shop default', () => {
        const wrapper = mountCreate();
        return flushPromises()
            .then(flushPromises)
            .then(flushPromises)
            .then(() => {
                expect(wrapper.find('[data-test=product-tax-class-field]').exists()).toBe(true);
                return wrapper
                    .get('[data-test=translation-title-field] input')
                    .setValue('New')
                    .then(() => wrapper.get('form').trigger('submit'));
            })
            .then(flushPromises)
            .then(flushPromises)
            .then(() => {
                /**
                 * Present-but-`undefined`, same as every other unset optional field here
                 * (`weight`, `categories`) — JSON serialization is what actually drops the key
                 * on the wire; this asserts the value that makes that happen.
                 */
                expect(lastPost().data.taxClass).toBeUndefined();
            });
    });
});

describe('ProductCreate — the tax class choices', () => {
    it('offers the shop default and every class the contract names but standard', () => {
        const wrapper = mountCreate();
        return flushPromises()
            .then(flushPromises)
            .then(() => {
                const select = wrapper
                    .findAllComponents(VSelect)
                    .find(
                        (candidate) =>
                            candidate.attributes('data-test') === 'product-tax-class-field'
                    );
                // `as`: the form passes `{ title, value }` options, as the template above spells out.
                const items = select?.props('items') as { value: string | null }[];
                // The shared tax fields hold the shop default as `null`, the PUT's explicit clear;
                // the create form turns it back into an omitted key.
                expect(items.map(({ value }) => value)).toEqual([
                    null,
                    'reduced',
                    'second_reduced',
                    'super_reduced',
                    'zero'
                ]);
            });
    });
});

describe('ProductCreate — idempotency key', () => {
    it('sends the create with an Idempotency-Key header', () => {
        const wrapper = mountCreate();
        return flushPromises()
            .then(flushPromises)
            .then(flushPromises)
            .then(() =>
                wrapper
                    .get('[data-test=translation-title-field] input')
                    .setValue('New')
                    .then(() => wrapper.get('form').trigger('submit'))
            )
            .then(flushPromises)
            .then(flushPromises)
            .then(() => {
                const post = vi
                    .mocked(orvalMutator)
                    .mock.calls.findLast(
                        ([config]) => (config as { method?: string }).method === 'POST'
                    );
                expect(post?.[1]?.headers).toHaveProperty('Idempotency-Key');
            });
    });
});
