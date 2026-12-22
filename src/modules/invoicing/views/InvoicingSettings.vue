<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'InvoicingSettingsPage'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The shop's invoicing settings. Every entry the server holds is listed, newest first, read-only:
 * an entry is replaced by adding a newer one, never edited, so the list is also the history an
 * accountant reads. The add form is shown to whoever may create an entry.
 */
import { computed, onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import { useSessionStore } from '@/infrastructure/session.ts';
import { notifyErrorMessages } from '@/infrastructure/utils/errors.ts';
import { formatDate, EMPTY_VALUE } from '@/infrastructure/utils/formatters.ts';
import type { InvoicingSetting } from '@types';
import { useInvoicingStore } from '../store.ts';
import InvoicingSettingForm from '../components/InvoicingSettingForm.vue';
import DataTable from '@/ui/organisms/DataTable.vue';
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
 * The session, asked whether the add form is this account's to use (`create:InvoicingSetting`).
 */
const session = useSessionStore();

/**
 * The entries and the store's loading flag.
 */
const { settings, loading } = storeToRefs(useInvoicingStore());

/**
 * Store action that reads the entries.
 */
const { fetchSettings } = useInvoicingStore();

/**
 * Whether the last read failed, for the empty table's text.
 */
const failed = ref(false);

onMounted(() =>
    fetchSettings().then(
        () => {
            failed.value = false;
        },
        (error: unknown) => {
            failed.value = true;
            notifyErrorMessages(addMessage, error);
        }
    )
);

/**
 * Columns of the table.
 */
const tableHeaders = computed<CoreDataTableHeader<InvoicingSetting>[]>(() => [
    { title: t('invoicing-settings-page.column-added-at'), key: 'createdAt' },
    { title: t('invoicing-settings-page.column-policy'), key: 'consumerInvoicePolicy' },
    { title: t('invoicing-settings-page.column-asked-ids'), key: 'askedIds' },
    { title: t('invoicing-settings-page.column-stop-mark'), key: 'stopMark' },
    { title: t('invoicing-settings-page.column-added-by'), key: 'createdBy' }
]);
</script>

<template>
    <div id="invoicing-settings-page">
        <InvoicingSettingForm v-if="session.can('create', 'InvoicingSetting')" />

        <DataTable
            :headers="tableHeaders"
            :items="settings"
            :caption="t('invoicing-settings-page.table-caption')"
            :loading="loading"
            :loading-text="t('generic.loading-state')"
            :no-data-text="failed ? t('generic.load-failed') : t('generic.no-data')"
            row-test="setting-row"
        >
            <template #[`item.createdAt`]="{ item }">{{ formatDate(item.createdAt) }}</template>
            <template #[`item.consumerInvoicePolicy`]="{ item }">
                {{ t(`invoicing-policies.${item.consumerInvoicePolicy}`) }}
            </template>
            <template #[`item.askedIds`]="{ item }">
                {{
                    item.askedIds.length > 0
                        ? item.askedIds.map((kind) => t(`invoicing-id-kinds.${kind}`)).join(', ')
                        : EMPTY_VALUE
                }}
            </template>
        </DataTable>
    </div>
</template>
