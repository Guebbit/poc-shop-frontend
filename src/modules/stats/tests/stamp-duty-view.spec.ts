/**
 * @module
 * The stamp-duty page: the year's four quarters, each with its two columns ("via SdI" and "frozen,
 * not sent"), the year read in the shop's calendar and moved with the two year buttons, and a failed
 * read shown in place. The figures are the server's; the page sums nothing.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { getShop } from '@api';
import { createMemoryHistory, createRouter, RouterView } from 'vue-router';
import StatsStampDuty from '../views/StatsStampDuty.vue';
import { useStatsStore } from '../store.ts';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { collectModuleRoutes } from '@/kernel/registry';
import { enabledModules } from '@/modules';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { aProblem } from '../../../../tests/support/unit/fixtures.ts';
import { resetShop } from '@/modules/shop/tests/reset-shop.ts';
import { aShop } from '@/modules/shop/tests/shop-fixtures.ts';
import type { StampDutyStats } from '@types';

vi.mock('@api', async (importOriginal) => ({
    ...(await importOriginal<object>()),
    getShop: vi.fn()
}));

wireModulesIntoCore();

/** The real route tree, so the link back to the dashboard resolves. */
const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/:locale', component: RouterView, children: collectModuleRoutes(enabledModules) }
    ]
});

/** A year with stamps frozen in two quarters, one of them not sent through SdI. */
const STAMPS: StampDutyStats = {
    year: 2026,
    currency: 'EUR',
    quarters: [
        { quarter: 1, viaSdi: '4.00', frozenNotSent: '0.00' },
        { quarter: 2, viaSdi: '2.00', frozenNotSent: '2.00' },
        { quarter: 3, viaSdi: '0.00', frozenNotSent: '0.00' },
        { quarter: 4, viaSdi: '0.00', frozenNotSent: '0.00' }
    ]
};

beforeEach(() => {
    setActivePinia(createPinia());
    resetShop();
    vi.mocked(getShop).mockResolvedValue(aShop({ timeZone: 'Europe/Rome' }));
    return loadLocale('en').then(() => router.push('/en/sales/stats/stamp-duty'));
});

/**
 * Mounts the page with the read stubbed to answer `STAMPS`.
 *
 * @returns The wrapper, once the first load has settled, and the read's spy.
 */
const mountPage = () => {
    const store = useStatsStore();
    const load = vi.spyOn(store, 'loadStampDuty').mockImplementation((year) => {
        store.stampDuty = { ...STAMPS, year };
        return Promise.resolve(store.stampDuty);
    });
    const wrapper = mount(StatsStampDuty, { global: { plugins: [router, vuetify, i18n] } });
    return flushPromises().then(() => ({ wrapper, load }));
};

describe('StatsStampDuty', () => {
    it('reads the current year of the shop calendar and shows both columns of every quarter', () =>
        mountPage().then(({ wrapper, load }) => {
            expect(load).toHaveBeenCalledWith(new Date().getFullYear());
            const rows = wrapper.findAll('[data-test=stamp-row]');
            expect(rows).toHaveLength(4);
            expect(rows[0]?.get('[data-test=stamp-via-sdi]').text()).toContain('4.00');
            expect(rows[0]?.get('[data-test=stamp-frozen-not-sent]').text()).toContain('0.00');
            expect(rows[1]?.get('[data-test=stamp-via-sdi]').text()).toContain('2.00');
            expect(rows[1]?.get('[data-test=stamp-frozen-not-sent]').text()).toContain('2.00');
            expect(wrapper.get('thead').text()).toContain('Via SdI');
            expect(wrapper.get('thead').text()).toContain('Frozen, not sent');
        }));

    it('names each year button by what it does, not by the bare year', () =>
        mountPage().then(({ wrapper }) => {
            const year = new Date().getFullYear();
            expect(wrapper.get('[data-test=stamp-year-previous]').attributes('aria-label')).toBe(
                `Show stamp duty for ${String(year - 1)}`
            );
            expect(wrapper.get('[data-test=stamp-year-next]').attributes('aria-label')).toBe(
                `Show stamp duty for ${String(year + 1)}`
            );
        }));

    it('reads the neighbouring year when a year button is pressed', () =>
        mountPage().then(({ wrapper, load }) =>
            wrapper
                .get('[data-test=stamp-year-previous]')
                .trigger('click')
                .then(flushPromises)
                .then(() => {
                    expect(load).toHaveBeenLastCalledWith(new Date().getFullYear() - 1);
                })
        ));

    it('shows a failed read in place', () => {
        const store = useStatsStore();
        vi.spyOn(store, 'loadStampDuty').mockRejectedValue(
            aProblem(500, [{ code: 'INTERNAL_SERVER_ERROR', message: 'Could not sum the stamps.' }])
        );
        const wrapper = mount(StatsStampDuty, { global: { plugins: [router, vuetify, i18n] } });

        return flushPromises().then(() => {
            expect(wrapper.get('[data-test=stats-load-error]').text()).toContain(
                'Could not sum the stamps.'
            );
        });
    });
});
