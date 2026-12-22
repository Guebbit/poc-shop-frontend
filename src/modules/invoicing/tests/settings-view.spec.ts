/**
 * @module
 * The invoicing settings page: the entries are listed read-only, the add form appears only for an
 * account that may create one, and a submit sends what the contract expects (the PDF texts only
 * when typed).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createInvoicingSetting, listInvoicingSettings } from '@api';
import type { InvoicingSetting } from '@types';
import InvoicingSettings from '../views/InvoicingSettings.vue';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { useSessionStore } from '@/infrastructure/session.ts';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { signInForTest } from '../../../../tests/support/unit/fake-session.ts';

wireModulesIntoCore();

vi.mock('@api', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    listInvoicingSettings: vi.fn(),
    createInvoicingSetting: vi.fn()
}));

/**
 * Stands in for Vuetify's `v-select`: a real teleported overlay is unrelated to what this proves,
 * a plain `<select>` carries the same model and `items`.
 */
const V_SELECT_STUB = {
    props: ['modelValue', 'items'],
    emits: ['update:modelValue'],
    template:
        '<select :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)">' +
        '<option value="" />' +
        '<option v-for="item in items" :key="item.value" :value="item.value">{{ item.title }}</option>' +
        '</select>'
};

/** The page's one entry. */
const SETTING: InvoicingSetting = {
    id: 's1',
    consumerInvoicePolicy: 'on_request',
    askedIds: ['tax_code', 'vat_number'],
    stopMark: '9000',
    createdAt: '2026-01-01T00:00:00.000Z',
    createdBy: 'system'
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

/** Mounts the page and lets its read settle. */
const mountPage = () => {
    const wrapper = mount(InvoicingSettings, {
        global: { plugins: [vuetify, i18n], stubs: { VSelect: V_SELECT_STUB } }
    });
    return flushPromises().then(() => wrapper);
};

beforeEach(() => {
    vi.clearAllMocks();
    setActivePinia(createPinia());
    vi.mocked(listInvoicingSettings).mockResolvedValue({ items: [SETTING] });
    vi.mocked(createInvoicingSetting).mockResolvedValue(SETTING);
    return loadLocale('en');
});

describe('InvoicingSettings', () => {
    it('lists the entry with its policy and the IDs asked', () => {
        signIn([['display', 'InvoicingSetting']]);

        return mountPage().then((wrapper) => {
            const row = wrapper.get('[data-test=setting-row]').text();
            expect(row).toContain('Only when the buyer asks');
            expect(row).toContain('Tax code (codice fiscale), VAT number');
            expect(row).toContain('9000');
        });
    });

    it('shows no add form to an account that may only look', () => {
        signIn([['display', 'InvoicingSetting']]);

        return mountPage().then((wrapper) => {
            expect(wrapper.find('[data-test=setting-form]').exists()).toBe(false);
        });
    });

    it('adds an entry, leaving the PDF texts out when they are empty', () => {
        signIn([
            ['display', 'InvoicingSetting'],
            ['create', 'InvoicingSetting']
        ]);

        return mountPage()
            .then((wrapper) =>
                wrapper
                    .get('[data-test=setting-id-vat_number] input')
                    .setValue(true)
                    .then(() => wrapper.get('[data-test=setting-stop-mark] input').setValue('9000'))
                    .then(() => wrapper.get('[data-test=setting-policy]').setValue('always'))
                    .then(() => wrapper.get('[data-test=setting-form] form').trigger('submit'))
            )
            .then(flushPromises)
            .then(() => {
                expect(createInvoicingSetting).toHaveBeenCalledWith({
                    consumerInvoicePolicy: 'always',
                    askedIds: ['vat_number'],
                    stopMark: '9000'
                });
            });
    });
});
