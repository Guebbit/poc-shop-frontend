<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'StatsDashboardPage'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The sales dashboard: one period form over four blocks. The page owns the period and the single
 * `loadDashboard` call; the blocks only render what the store holds. The stats route is the only
 * place Mermaid is imported, and only when a chart mounts.
 */
import { onMounted, ref } from 'vue';
import { useRoute } from 'vue-router';
import { useI18n } from 'vue-i18n';
import { routerLinkI18n } from '@/i18n/router-link.ts';
import { storeToRefs } from 'pinia';
import { useStatsStore } from '../store.ts';
import { loadShop, shopTimeZone, shopToday } from '@/modules/shop';
import { periodFromQuery } from '../domain';
import type { StatsPeriodChoice } from '../domain';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import StatsPeriodForm from '../components/StatsPeriodForm.vue';
import SalesSection from '../components/SalesSection.vue';
import ProductsSection from '../components/ProductsSection.vue';
import OperationsSection from '../components/OperationsSection.vue';

/**
 * Translation function.
 */
const { t } = useI18n();

/**
 * The store and its last answers.
 */
const stats = useStatsStore();

/**
 * Every block's data, as refs.
 */
const { sales, products, categories, paymentMix, operations, customers, pipeline, loading } =
    storeToRefs(stats);

/**
 * The route, whose query may carry the period.
 */
const route = useRoute();

/**
 * The period the blocks currently show; unset until the shop has said which day "today" is.
 */
const period = ref<StatsPeriodChoice>();

/**
 * The load's own blocked state: the page is unusable without its numbers, so a failure is one
 * alert above the blocks rather than a toast that fades.
 */
const { message: loadError, report: reportLoadError, clear: clearLoadError } = useBlockingError();

/**
 * Shows a period and loads every block for it.
 *
 * @param next - The period to show.
 * @returns A promise settling once the blocks have answered or the failure is shown.
 */
const load = (next: StatsPeriodChoice) => {
    period.value = next;
    clearLoadError();
    return stats.loadDashboard(next).catch((error: unknown) => reportLoadError(error));
};

onMounted(() => {
    // eslint-disable-next-line @typescript-eslint/no-floating-promises -- loadShop never rejects and load records or toasts its own failure
    void loadShop().then(() =>
        load(periodFromQuery(route.query, shopToday(new Date(), shopTimeZone.value)))
    );
});
</script>

<template>
    <div id="stats-dashboard-page">
        <div class="mb-4 flex justify-end">
            <v-btn
                :to="routerLinkI18n({ name: 'StatsStampDuty' })"
                variant="tonal"
                data-test="stamp-duty-link"
            >
                {{ t('stats-page.link-stamp-duty') }}
            </v-btn>
        </div>
        <v-progress-linear v-if="!period" indeterminate class="mb-4" />

        <template v-if="period">
            <StatsPeriodForm :model-value="period" :limits="stats.limits" @apply="load" />

            <InlineErrorAlert :message="loadError" class="mb-4" data-test="stats-load-error" />

            <p v-if="sales" class="mb-4 text-sm opacity-75" data-test="stats-time-zone">
                {{ t('stats-page.label-time-zone', { timeZone: sales.period.timeZone }) }}
            </p>
            <v-progress-linear v-if="loading" indeterminate class="mb-4" />

            <SalesSection :sales="sales" />
            <ProductsSection :products="products" :categories="categories" :period="period" />
            <OperationsSection
                :payment-mix="paymentMix"
                :operations="operations"
                :customers="customers"
                :pipeline="pipeline"
            />
            <p class="mb-8 text-sm opacity-75" data-test="stats-limits">
                {{ t('stats-page.note-limits') }}
            </p>
        </template>
    </div>
</template>
