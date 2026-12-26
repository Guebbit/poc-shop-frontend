<script setup lang="ts">
/**
 * @module
 * The warning above a refund once the goodwill-VAT window of its payment has passed: after the
 * payment's `goodwillVatUntil` (the day the money arrived plus the country's window) a goodwill
 * refund may no longer carry its VAT back. A warning, never a block. Shown on both refund screens
 * (the order page and the payment drawer) and in the staff dialogs that issue or reverse a credit
 * note; the words are the user's legal text, a placeholder until given.
 */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { shopTimeZone, shopToday } from '@/modules/shop';

const { until } = defineProps<{
    /** The payment's `goodwillVatUntil` day, `YYYY-MM-DD`; absent when no window applies. */
    until?: string | undefined;
}>();

const { t } = useI18n();

/**
 * Whether today, in the shop's zone, is past the last day.
 */
const past = computed(
    () => until !== undefined && shopToday(new Date(), shopTimeZone.value) > until
);
</script>

<template>
    <v-alert
        v-if="past"
        type="warning"
        variant="tonal"
        class="mb-3"
        data-test="goodwill-vat-warning"
    >
        {{ t('goodwill-vat-warning.text', { day: until }) }}
        <span class="mt-1 block text-sm" data-test="goodwill-vat-guide">
            {{ t('goodwill-vat-warning.guide') }}
        </span>
    </v-alert>
</template>
