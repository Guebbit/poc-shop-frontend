<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'BuyerIdFields'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The buyer-ID fields of a form: the tax code, the VAT number and the e-invoice address, each only
 * when the shop's current invoicing setting asks for it (or the form already holds one, so a staff
 * correction never hides what is stored; staff can ask for all of them). Each field is its own model, so the owning form keeps its
 * own state and validation.
 */
import { computed, onMounted } from 'vue';
import { useI18n } from 'vue-i18n';
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { BuyerIdKind } from '../enums.ts';
import { networkAddressKinds } from '../buyer-ids.ts';
import { useInvoicingStore } from '../store.ts';

/**
 * Each ID's own text; the owning form binds them with `v-model:tax-code` and the like.
 */
const taxCode = defineModel<string>('taxCode', { default: '' });

const vatNumber = defineModel<string>('vatNumber', { default: '' });

const networkKind = defineModel<string>('networkKind', { default: '' });

const networkValue = defineModel<string>('networkValue', { default: '' });

/**
 * The form's errors by field name, and whether to show them yet.
 */
const {
    errors = {},
    showErrors,
    showAll
} = defineProps<{
    errors?: Partial<Record<'taxCode' | 'vatNumber' | 'networkValue', string[]>>;
    showErrors?: boolean;
    /** Every field, whatever the shop asks: the staff correction, where the buyer's own words decide. */
    showAll?: boolean;
}>();

const { t } = useI18n();

const store = useInvoicingStore();

/**
 * A failed read of the setting asks for nothing: the buyer is never held back by it, the shop's
 * invoice then simply lacks what was not typed.
 */
onMounted(() => store.fetchCurrent().catch(() => undefined));

/**
 * Whether the field of a kind is shown: asked by the shop, or already holding a value.
 */
const shows = computed(() => {
    const asked = showAll ? Object.values(BuyerIdKind) : (store.current?.askedIds ?? []);
    return {
        [BuyerIdKind.tax_code]: asked.includes(BuyerIdKind.tax_code) || taxCode.value !== '',
        [BuyerIdKind.vat_number]: asked.includes(BuyerIdKind.vat_number) || vatNumber.value !== '',
        [BuyerIdKind.network_address]:
            asked.includes(BuyerIdKind.network_address) || networkValue.value !== ''
    };
});

/**
 * The e-invoice address kinds, as select options.
 */
const kindOptions = computed(() =>
    networkAddressKinds.map((value) => ({ value, title: t(`buyer-ids.network-kind-${value}`) }))
);
</script>

<template>
    <div class="flex flex-wrap items-start gap-3" data-test="buyer-id-fields">
        <v-text-field
            v-if="shows.tax_code"
            v-model="taxCode"
            :label="t('buyer-ids.label-tax-code')"
            v-bind="fieldErrorProps(showErrors ? (errors.taxCode ?? []) : [])"
            data-test="buyer-id-tax-code"
            class="min-w-48 grow"
            hide-details="auto"
        />
        <v-text-field
            v-if="shows.vat_number"
            v-model="vatNumber"
            :label="t('buyer-ids.label-vat-number')"
            v-bind="fieldErrorProps(showErrors ? (errors.vatNumber ?? []) : [])"
            data-test="buyer-id-vat-number"
            class="min-w-48 grow"
            hide-details="auto"
        />
        <template v-if="shows.network_address">
            <v-select
                v-model="networkKind"
                :items="kindOptions"
                :label="t('buyer-ids.label-network-kind')"
                data-test="buyer-id-network-kind"
                class="min-w-40"
                hide-details="auto"
            />
            <v-text-field
                v-model="networkValue"
                :label="t('buyer-ids.label-network-value')"
                v-bind="fieldErrorProps(showErrors ? (errors.networkValue ?? []) : [])"
                data-test="buyer-id-network-value"
                class="min-w-48 grow"
                hide-details="auto"
            />
        </template>
    </div>
</template>
