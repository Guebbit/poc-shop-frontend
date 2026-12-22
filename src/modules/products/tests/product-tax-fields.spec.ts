/**
 * @module
 * The VAT fields shared by the product create and edit forms: every choice comes from
 * `GET /products/tax-options` through the products store (never the admin-only tax rules), the
 * "why no VAT" block shows only while the class gives 0 %, and a reason belongs to `E` alone.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import ProductTaxFields from '../components/ProductTaxFields.vue';
import { useProductsStore } from '../store.ts';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import type { ProductTaxOptions, ProductVatCategory, TaxClass } from '@types';

wireModulesIntoCore();

/**
 * Stands in for Vuetify's `v-select`: a real teleported overlay is unrelated to what this proves,
 * a plain `<select>` carries the same model and `items`.
 */
const V_SELECT_STUB = {
    props: ['modelValue', 'items'],
    emits: ['update:modelValue'],
    template:
        '<select :value="modelValue ?? \'\'" @change="$emit(\'update:modelValue\', $event.target.value || null)">' +
        '<option v-for="item in items" :key="item.value ?? \'none\'" :value="item.value ?? \'\'">{{ item.title }}</option>' +
        '</select>'
};

/** What the server offers today: a zero class and two categories, one reason. */
const OPTIONS: ProductTaxOptions = {
    taxClasses: [
        { taxClass: 'standard', rate: 0.22 },
        { taxClass: 'reduced', rate: 0.1 },
        { taxClass: 'zero', rate: 0 }
    ],
    categories: ['Z', 'E'],
    exemptionReasons: [
        {
            key: 'medical',
            text: 'Medical care',
            naturaCode: 'N4',
            legalReference: 'Art. 10'
        }
    ]
};

beforeEach(() => {
    setActivePinia(createPinia());
    return loadLocale('en');
});

/**
 * Mounts the fields with the given models.
 *
 * @param props - The class, the category and the reason as the form holds them.
 * @returns The wrapper.
 */
const mountFields = (
    props: {
        taxClass?: TaxClass | null;
        vatCategory?: ProductVatCategory | null;
        vatExemptionReason?: string | null;
    } = {}
) =>
    mount(ProductTaxFields, {
        props: { taxClass: null, vatCategory: null, vatExemptionReason: null, ...props },
        global: { plugins: [vuetify, i18n], stubs: { VSelect: V_SELECT_STUB } }
    });

describe('ProductTaxFields', () => {
    it('reads the options once, and not at all when they are already held', () => {
        const store = useProductsStore();
        const read = vi.spyOn(store, 'fetchTaxOptions').mockResolvedValue(OPTIONS);
        mountFields();
        expect(read).toHaveBeenCalledTimes(1);

        store.taxOptions = OPTIONS;
        mountFields();
        expect(read).toHaveBeenCalledTimes(1);
    });

    it('shows no "why no VAT" block while the class is taxed', () => {
        useProductsStore().taxOptions = OPTIONS;

        return flushPromises().then(() => {
            expect(
                mountFields({ taxClass: 'reduced' })
                    .find('[data-test=product-no-vat-block]')
                    .exists()
            ).toBe(false);
            expect(mountFields().find('[data-test=product-no-vat-block]').exists()).toBe(false);
        });
    });

    it('shows the block with the categories the country allows once the class gives 0 %', () => {
        useProductsStore().taxOptions = OPTIONS;
        const wrapper = mountFields({ taxClass: 'zero' });

        expect(wrapper.find('[data-test=product-no-vat-block]').exists()).toBe(true);
        expect(wrapper.text()).toContain('Exempt by law');
        expect(wrapper.text()).toContain('Zero-rated: taxed at 0%');
    });

    it('offers the reasons in force, by their wording, only for the exempt category', () => {
        useProductsStore().taxOptions = OPTIONS;

        expect(
            mountFields({ taxClass: 'zero', vatCategory: 'Z' })
                .find('[data-test=product-vat-reason-field]')
                .exists()
        ).toBe(false);
        const wrapper = mountFields({ taxClass: 'zero', vatCategory: 'E' });
        expect(wrapper.get('[data-test=product-vat-reason-field]').text()).toContain(
            'Medical care'
        );
    });

    it('picks the only allowed category for the editor', () => {
        const store = useProductsStore();
        const wrapper = mountFields({ taxClass: 'zero' });
        // The options arrive after the form is on screen, as they do from the network.
        store.taxOptions = { ...OPTIONS, categories: ['E'] };

        return flushPromises().then(() => {
            expect(wrapper.emitted('update:vatCategory')?.at(-1)).toEqual(['E']);
        });
    });

    it('clears the category and the reason when the class goes above 0 %', () => {
        useProductsStore().taxOptions = OPTIONS;
        const wrapper = mountFields({
            taxClass: 'zero',
            vatCategory: 'E',
            vatExemptionReason: 'medical'
        });

        return wrapper
            .setProps({ taxClass: 'reduced' })
            .then(flushPromises)
            .then(() => {
                expect(wrapper.emitted('update:vatCategory')?.at(-1)).toEqual([null]);
                expect(wrapper.emitted('update:vatExemptionReason')?.at(-1)).toEqual([null]);
            });
    });
});
