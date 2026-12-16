<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'TaxRatesPage'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The shop's VAT rates. Every entry the server holds is listed, newest first, read-only: an entry
 * is replaced by adding a newer one for the same class, never edited, so the list is also the
 * history an accountant reads. The add form is shown to whoever may create a rule.
 */
import { computed, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import { useSessionStore } from '@/infrastructure/session.ts';
import { notifyErrorMessages } from '@/infrastructure/utils/errors.ts';
import { formatDate, formatDay, formatPercent } from '@/infrastructure/utils/formatters.ts';
import type { TaxRate } from '@types';
import { useTaxRulesStore } from '../store.ts';
import TaxRateForm from '../components/TaxRateForm.vue';
import DataTable from '@/ui/organisms/DataTable.vue';
import ListPagination from '@/ui/molecules/ListPagination.vue';
import type { CoreDataTableHeader } from '@/ui/organisms/data-table-headers.ts';

/**
 * Translation function.
 */
const { t } = useI18n();

/**
 * Toast dispatcher, for a failed read.
 */
const { addMessage } = useNotificationsStore();

/**
 * The session, asked whether the add form is this account's to use (`create:TaxRule`).
 */
const session = useSessionStore();

/**
 * The rates and the store's loading flag.
 */
const { rates, loading } = storeToRefs(useTaxRulesStore());

/**
 * Store action that reads a page of the rates.
 */
const { fetchRates } = useTaxRulesStore();

/**
 * The page being looked at, one-based.
 */
const page = ref(1);

/**
 * Whether the last read failed, for the empty table's text.
 */
const failed = ref(false);

/**
 * Reads the page, reporting a failure as a toast.
 *
 * @returns A promise settling once the read has.
 */
const load = () =>
    fetchRates(page.value).then(
        () => {
            failed.value = false;
        },
        (error: unknown) => {
            failed.value = true;
            notifyErrorMessages(addMessage, error);
        }
    );

onMounted(load);
watch(page, load);

/**
 * Columns of the rates table.
 */
const tableHeaders = computed<CoreDataTableHeader<TaxRate>[]>(() => [
    { title: t('tax-rates-page.column-class'), key: 'taxClass' },
    { title: t('tax-rates-page.column-rate'), key: 'rate' },
    { title: t('tax-rates-page.column-valid-from'), key: 'validFrom' },
    { title: t('tax-rates-page.column-added-by'), key: 'createdBy' },
    { title: t('tax-rates-page.column-added-at'), key: 'createdAt' }
]);
</script>

<template>
    <div id="tax-rates-page">
        <TaxRateForm v-if="session.can('create', 'TaxRule')" />

        <DataTable
            :headers="tableHeaders"
            :items="rates.items"
            :caption="t('tax-rates-page.table-caption')"
            :loading="loading"
            :loading-text="t('generic.loading-state')"
            :no-data-text="failed ? t('generic.load-failed') : t('generic.no-data')"
        >
            <template #[`item.taxClass`]="{ item }">
                {{ t(`tax-rules-classes.${item.taxClass}`) }}
            </template>
            <template #[`item.rate`]="{ item }">{{ formatPercent(item.rate) }}</template>
            <template #[`item.validFrom`]="{ item }">{{ formatDay(item.validFrom) }}</template>
            <template #[`item.createdAt`]="{ item }">{{ formatDate(item.createdAt) }}</template>
        </DataTable>

        <ListPagination v-model="page" :length="rates.totalPages" />
    </div>
</template>
