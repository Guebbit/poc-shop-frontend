/**
 * @module
 * The rates page: every entry the server lists is shown read-only with its rate as a percentage,
 * the add form appears only for an account that may create a rule, and a submit sends the rate as
 * a fraction on the day typed.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createTaxRate, listTaxRates } from '@api';
import type { TaxRate } from '@types';
import TaxRates from '../views/TaxRates.vue';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { useSessionStore } from '@/infrastructure/session.ts';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { signInForTest } from '../../../../tests/support/unit/fake-session.ts';

wireModulesIntoCore();

/** The replacement entry, starting far ahead. */
const NEWEST: TaxRate = {
    id: 'r2',
    taxClass: 'standard',
    rate: 0.24,
    validFrom: '2999-01-01',
    createdAt: '2026-12-01T10:00:00.000Z',
    createdBy: 'u1'
};

/** The two entries the server answers with: the replacement, then the starting rate. */
const ITEMS: TaxRate[] = [
    NEWEST,
    {
        id: 'r1',
        taxClass: 'standard',
        rate: 0.22,
        validFrom: '2020-01-01',
        createdAt: '2020-01-01T00:00:00.000Z',
        createdBy: 'system'
    }
];

vi.mock('@api', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    listTaxRates: vi.fn(),
    createTaxRate: vi.fn()
}));

/**
 * Stands in for Vuetify's `v-select`: a native `<select>` keeps the class field fillable through
 * `setValue` while the form's schema and request, the subject here, run for real.
 */
const V_SELECT_STUB = {
    props: ['modelValue', 'items'],
    emits: ['update:modelValue'],
    template:
        '<select :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)">' +
        '<option v-for="item in items" :key="item.value" :value="item.value">{{ item.title }}</option></select>'
};

/**
 * Signs in with the given abilities.
 *
 * @param abilities - The tenant abilities the account holds.
 */
const signIn = (abilities: [string, string][]) => {
    const session = useSessionStore();
    signInForTest();
    session.viewer = { id: 'operator1', email: 'operator@example.com', role: 'admin' };
    session.setAbilities({ tenant: abilities, platform: [] });
};

/** Mounts the page and lets its first read settle. */
const mountPage = () => {
    const wrapper = mount(TaxRates, {
        global: { plugins: [vuetify, i18n], stubs: { VSelect: V_SELECT_STUB } }
    });
    return flushPromises().then(() => wrapper);
};

beforeEach(() => {
    vi.clearAllMocks();
    setActivePinia(createPinia());
    vi.mocked(listTaxRates).mockResolvedValue({
        items: ITEMS,
        meta: { page: 1, pageSize: 10, totalItems: 2, totalPages: 1 }
    });
    vi.mocked(createTaxRate).mockResolvedValue(NEWEST);
    return loadLocale('en');
});

describe('TaxRates', () => {
    it('lists every entry with its rate as a percentage, history included', () => {
        signIn([['read', 'TaxRule']]);

        return mountPage().then((wrapper) => {
            const rows = wrapper.findAll('[data-test=list-row]');
            expect(rows).toHaveLength(2);
            expect(rows[0]?.text()).toContain('24%');
            expect(rows[1]?.text()).toContain('22%');
            expect(rows[1]?.text()).toContain('system');
        });
    });

    it('shows no add form to an account that may only read', () => {
        signIn([['read', 'TaxRule']]);

        return mountPage().then((wrapper) => {
            expect(wrapper.find('[data-test=rate-form]').exists()).toBe(false);
        });
    });

    it('sends the rate as a fraction, for the class and the day typed', () => {
        signIn([
            ['read', 'TaxRule'],
            ['create', 'TaxRule']
        ]);

        return mountPage()
            .then((wrapper) =>
                wrapper
                    .get('[data-test=rate-class]')
                    .setValue('reduced')
                    .then(() => wrapper.get('[data-test=rate-percent] input').setValue('7.5'))
                    .then(() =>
                        wrapper.get('[data-test=rate-valid-from] input').setValue('2999-02-01')
                    )
                    .then(() => wrapper.get('form').trigger('submit'))
            )
            .then(flushPromises)
            .then(() => {
                expect(createTaxRate).toHaveBeenCalledWith({
                    taxClass: 'reduced',
                    rate: 0.075,
                    validFrom: '2999-02-01'
                });
                // The list is read again, so the new entry is the server's row.
                expect(listTaxRates).toHaveBeenCalledTimes(2);
            });
    });

    it('does not send an entry that starts before today', () => {
        signIn([
            ['read', 'TaxRule'],
            ['create', 'TaxRule']
        ]);

        return mountPage()
            .then((wrapper) =>
                wrapper
                    .get('[data-test=rate-class]')
                    .setValue('reduced')
                    .then(() =>
                        wrapper.get('[data-test=rate-valid-from] input').setValue('2000-01-01')
                    )
                    .then(() => wrapper.get('form').trigger('submit'))
            )
            .then(flushPromises)
            .then(() => {
                expect(createTaxRate).not.toHaveBeenCalled();
            });
    });
});
