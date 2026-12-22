<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'StatsStampDutyPage'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The year's stamp duty by quarter, two columns each: "via SdI", what the e-invoice network accepted
 * and the tax agency asks the shop to pay, and "frozen, not sent", every other stamp the shop froze
 * on a document. The notice above the table is the user's legal text (a placeholder until it is
 * given); the figures are the server's, summed nowhere here.
 */
import { onMounted, ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { routerLinkI18n } from '@/i18n/router-link.ts';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import { formatCurrency } from '@/infrastructure/utils/formatters.ts';
import { loadShop, shopTimeZone, shopToday } from '@/modules/shop';
import { vFocusableScroll } from '@/ui/directives/focusable-scroll';
import { useStatsStore } from '../store.ts';

const { t } = useI18n();

const stats = useStatsStore();

const { stampDuty } = storeToRefs(stats);

/**
 * The year asked about, in the shop's calendar; unset until the shop has said which day it is.
 */
const year = ref<number>();

const { message: loadError, report: reportLoadError, clear: clearLoadError } = useBlockingError();

/**
 * Loads one year.
 *
 * @param next - The calendar year.
 * @returns A promise settling once the figures answered or the failure is shown.
 */
const load = (next: number) => {
    year.value = next;
    clearLoadError();
    return stats.loadStampDuty(next).catch((error: unknown) => reportLoadError(error));
};

onMounted(() => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises -- loadShop never rejects and load records or toasts its own failure
    void loadShop().then(() => load(Number(shopToday(new Date(), shopTimeZone.value).slice(0, 4))));
});
</script>

<template>
    <div id="stats-stamp-duty-page">
        <div class="mb-4 flex flex-wrap items-center gap-3">
            <router-link
                :to="routerLinkI18n({ name: 'StatsDashboard' })"
                class="underline"
                data-test="back-to-dashboard"
            >
                {{ t('stats-page.back-to-dashboard') }}
            </router-link>
            <h2 class="text-xl font-semibold">{{ t('stats-page.stamp-duty-title') }}</h2>
            <v-spacer />
            <v-btn
                v-if="year"
                variant="tonal"
                data-test="stamp-year-previous"
                :aria-label="t('stats-page.stamp-year-previous', { year: year - 1 })"
                @click="load(year - 1)"
            >
                {{ year - 1 }}
            </v-btn>
            <strong data-test="stamp-year">{{ year }}</strong>
            <v-btn
                v-if="year"
                variant="tonal"
                data-test="stamp-year-next"
                :aria-label="t('stats-page.stamp-year-next', { year: year + 1 })"
                @click="load(year + 1)"
            >
                {{ year + 1 }}
            </v-btn>
        </div>

        <v-progress-linear v-if="!year" indeterminate class="mb-4" />

        <InlineErrorAlert :message="loadError" class="mb-4" data-test="stats-load-error" />

        <p class="mb-4" data-test="stamp-duty-notice">{{ t('stats-page.stamp-duty-notice') }}</p>

        <v-table
            v-if="stampDuty"
            v-focusable-scroll="t('stats-page.stamp-table-label')"
            data-test="stamp-duty-table"
        >
            <thead>
                <tr>
                    <th>{{ t('stats-page.stamp-column-quarter') }}</th>
                    <th class="text-right">{{ t('stats-page.stamp-column-via-sdi') }}</th>
                    <th class="text-right">{{ t('stats-page.stamp-column-frozen-not-sent') }}</th>
                </tr>
            </thead>
            <tbody>
                <tr v-for="row in stampDuty.quarters" :key="row.quarter" data-test="stamp-row">
                    <td>{{ t('stats-page.stamp-quarter', { quarter: row.quarter }) }}</td>
                    <td class="text-right" data-test="stamp-via-sdi">
                        {{ formatCurrency(row.viaSdi, stampDuty.currency) }}
                    </td>
                    <td class="text-right" data-test="stamp-frozen-not-sent">
                        {{ formatCurrency(row.frozenNotSent, stampDuty.currency) }}
                    </td>
                </tr>
            </tbody>
        </v-table>
    </div>
</template>
