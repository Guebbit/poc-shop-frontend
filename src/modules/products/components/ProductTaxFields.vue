<script setup lang="ts">
/**
 * @module
 * The VAT fields of a product form, shared by create and edit: the tax class and, only while the
 * class gives 0 %, why (`E` exempt or `Z` zero-rated) and, for `E`, the legal reason. Every choice
 * comes from `GET /products/tax-options` through the products store, so an editor needs no read
 * of the tax rules (admin only); the 0 % test reads the class's rate from the same answer.
 */
import { computed, onMounted, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import type { ProductVatCategory, TaxClass } from '@types';
import { useAmbientError } from '@/infrastructure/utils/use-ambient-error.ts';
import { useProductsStore } from '../store';

/**
 * The class (`null` is the shop default), the category and the reason's key, each bound with its own `v-model`.
 */
const taxClass = defineModel<TaxClass | null>('taxClass', { default: null });

const vatCategory = defineModel<ProductVatCategory | null>('vatCategory', { default: null });

const vatExemptionReason = defineModel<string | null>('vatExemptionReason', { default: null });

const { t } = useI18n();

const store = useProductsStore();

const { taxOptions } = storeToRefs(store);

const onAmbientError = useAmbientError();

onMounted(() => {
    if (!taxOptions.value) store.fetchTaxOptions().catch(onAmbientError);
});

/**
 * The rate today of the chosen class; the shop default is the standard class.
 */
const rate = computed(
    () =>
        taxOptions.value?.taxClasses.find(
            (entry) => entry.taxClass === (taxClass.value ?? 'standard')
        )?.rate
);

/**
 * Whether the class gives 0 % today, which is when the product must say why.
 */
const isZeroRated = computed(() => rate.value === 0);

/**
 * The category choices the country allows, as radio items.
 */
const categoryItems = computed(() =>
    (taxOptions.value?.categories ?? []).map((category) => ({
        value: category,
        title: t(category === 'E' ? 'product-tax-fields.exempt' : 'product-tax-fields.zero-rated')
    }))
);

/**
 * The reasons in force, each titled with its wording.
 */
const reasonItems = computed(() =>
    (taxOptions.value?.exemptionReasons ?? []).map((reason) => ({
        value: reason.key,
        title: reason.text
    }))
);

// A class above 0 % carries no category and no reason; one allowed category is picked for the editor.
watch([isZeroRated, categoryItems], () => {
    if (!isZeroRated.value) {
        vatCategory.value = null;
        vatExemptionReason.value = null;
    } else if (vatCategory.value === null && categoryItems.value.length === 1)
        vatCategory.value = categoryItems.value[0].value;
});
watch(vatCategory, (category) => {
    if (category !== 'E') vatExemptionReason.value = null;
});
</script>

<template>
    <v-select
        v-model="taxClass"
        :label="t('product-tax-fields.label-tax-class')"
        :items="[
            { title: t('product-tax-fields.tax-class-standard'), value: null },
            { title: t('product-tax-fields.tax-class-reduced'), value: 'reduced' },
            { title: t('product-tax-fields.tax-class-second-reduced'), value: 'second_reduced' },
            { title: t('product-tax-fields.tax-class-super-reduced'), value: 'super_reduced' },
            { title: t('product-tax-fields.tax-class-zero'), value: 'zero' }
        ]"
        data-test="product-tax-class-field"
        class="mb-2"
    />
    <div v-if="isZeroRated" data-test="product-no-vat-block" class="mb-2">
        <v-radio-group
            v-model="vatCategory"
            :label="t('product-tax-fields.label-why-no-vat')"
            :hint="t('product-tax-fields.hint-why-no-vat')"
            persistent-hint
            data-test="product-vat-category-field"
        >
            <v-radio
                v-for="item in categoryItems"
                :key="item.value"
                :value="item.value"
                :label="item.title"
                :data-test="`product-vat-category-${item.value}`"
            />
        </v-radio-group>
        <v-select
            v-if="vatCategory === 'E'"
            v-model="vatExemptionReason"
            :label="t('product-tax-fields.label-reason')"
            :hint="t('product-tax-fields.hint-reason')"
            persistent-hint
            :items="reasonItems"
            data-test="product-vat-reason-field"
        />
    </div>
</template>
