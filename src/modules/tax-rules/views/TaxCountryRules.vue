<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'TaxCountryRulesPage'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The country's VAT rules: the categories a product may carry with the stamp rule, and the
 * exemption reasons. Both lists show every entry, newest first and read-only (a newer entry
 * replaces an older one from its day; nothing is edited), and each has its add form for whoever
 * may create a rule.
 */
import { computed, onMounted, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import { useSessionStore } from '@/infrastructure/session.ts';
import { notifyErrorMessages } from '@/infrastructure/utils/errors.ts';
import { EMPTY_VALUE, formatDay } from '@/infrastructure/utils/formatters.ts';
import type { CountrySetting, ExemptionReason } from '@types';
import { useTaxRulesStore } from '../store.ts';
import CountrySettingForm from '../components/CountrySettingForm.vue';
import ExemptionReasonForm from '../components/ExemptionReasonForm.vue';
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
 * The session, asked whether the add forms are this account's to use (`create:TaxRule`).
 */
const session = useSessionStore();

/**
 * The two lists and the store's loading flag.
 */
const { countrySettings, exemptionReasons, loading } = storeToRefs(useTaxRulesStore());

/**
 * Store actions that read a page of each list.
 */
const { fetchCountrySettings, fetchExemptionReasons } = useTaxRulesStore();

/**
 * The page of the settings being looked at, one-based.
 */
const settingsPage = ref(1);

/**
 * The page of the reasons being looked at, one-based.
 */
const reasonsPage = ref(1);

/**
 * Whether the last read of either list failed, for the empty tables' text.
 */
const failed = ref(false);

/**
 * Reports a failed read as a toast and remembers it.
 *
 * @param error - What the read rejected with.
 */
const onFailed = (error: unknown) => {
    failed.value = true;
    notifyErrorMessages(addMessage, error);
};

/**
 * Reads a page of the settings.
 *
 * @returns A promise settling once the read has.
 */
const loadSettings = () => fetchCountrySettings(settingsPage.value).then(() => undefined, onFailed);

/**
 * Reads a page of the reasons.
 *
 * @returns A promise settling once the read has.
 */
const loadReasons = () => fetchExemptionReasons(reasonsPage.value).then(() => undefined, onFailed);

onMounted(() => Promise.all([loadSettings(), loadReasons()]));
watch(settingsPage, loadSettings);
watch(reasonsPage, loadReasons);

/**
 * Columns of the settings table. The stamp is one column, since it is one rule.
 */
const settingHeaders = computed<CoreDataTableHeader<CountrySetting>[]>(() => [
    { title: t('tax-country-page.column-valid-from'), key: 'validFrom' },
    { title: t('tax-country-page.column-categories'), key: 'allowedCategories' },
    { title: t('tax-country-page.column-stamp'), key: 'stamp' },
    { title: t('tax-country-page.column-added-by'), key: 'createdBy' }
]);

/**
 * Columns of the reasons table.
 */
const reasonHeaders = computed<CoreDataTableHeader<ExemptionReason>[]>(() => [
    { title: t('tax-country-page.column-key'), key: 'key' },
    { title: t('tax-country-page.column-valid-from'), key: 'validFrom' },
    { title: t('tax-country-page.column-vatex'), key: 'vatex' },
    { title: t('tax-country-page.column-natura'), key: 'naturaCode' },
    { title: t('tax-country-page.column-text'), key: 'text' },
    { title: t('tax-country-page.column-legal'), key: 'legalReference' },
    { title: t('tax-country-page.column-added-by'), key: 'createdBy' }
]);
</script>

<template>
    <div id="tax-country-rules-page">
        <section class="mb-8" data-test="settings-section">
            <h2 class="mb-2 text-lg font-semibold">{{ t('tax-country-page.settings-title') }}</h2>
            <CountrySettingForm v-if="session.can('create', 'TaxRule')" />
            <DataTable
                :headers="settingHeaders"
                :items="countrySettings.items"
                :caption="t('tax-country-page.settings-caption')"
                row-test="setting-row"
                :loading="loading"
                :loading-text="t('generic.loading-state')"
                :no-data-text="failed ? t('generic.load-failed') : t('generic.no-data')"
            >
                <template #[`item.validFrom`]="{ item }">{{ formatDay(item.validFrom) }}</template>
                <template #[`item.allowedCategories`]="{ item }">
                    {{
                        item.allowedCategories
                            .map((category) => t(`tax-rules-categories.${category}`))
                            .join(', ')
                    }}
                </template>
                <template #[`item.stamp`]="{ item }">
                    <span v-if="item.stamp">
                        {{
                            t('tax-country-page.stamp-summary', {
                                amount: item.stamp.amount,
                                threshold: item.stamp.threshold,
                                codes: item.stamp.naturaCodes.join(', ')
                            })
                        }}
                    </span>
                    <span v-else>{{ EMPTY_VALUE }}</span>
                </template>
            </DataTable>
            <ListPagination
                v-model="settingsPage"
                :length="countrySettings.totalPages"
                :aria-label="t('tax-country-page.settings-pages')"
                test-id="settings-pagination"
            />
        </section>

        <section data-test="reasons-section">
            <h2 class="mb-2 text-lg font-semibold">{{ t('tax-country-page.reasons-title') }}</h2>
            <ExemptionReasonForm v-if="session.can('create', 'TaxRule')" />
            <DataTable
                :headers="reasonHeaders"
                :items="exemptionReasons.items"
                :caption="t('tax-country-page.reasons-caption')"
                row-test="reason-row"
                :loading="loading"
                :loading-text="t('generic.loading-state')"
                :no-data-text="failed ? t('generic.load-failed') : t('generic.no-data')"
            >
                <template #[`item.validFrom`]="{ item }">{{ formatDay(item.validFrom) }}</template>
                <template #[`item.vatex`]="{ item }">{{ item.vatex ?? EMPTY_VALUE }}</template>
            </DataTable>
            <ListPagination
                v-model="reasonsPage"
                :length="exemptionReasons.totalPages"
                :aria-label="t('tax-country-page.reasons-pages')"
                test-id="reasons-pagination"
            />
        </section>
    </div>
</template>
