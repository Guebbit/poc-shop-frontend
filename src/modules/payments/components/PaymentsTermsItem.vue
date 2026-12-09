<script setup lang="ts">
/**
 * @module
 * What this module adds to the red box on the terms page: the prices and the payment. Contributed to the
 * `terms-sections` slot as list items, so a build without `payments` lists none of it. A description of
 * the text to write, never the text.
 */
import LegalChecklistItem, { type LegalChecklistText } from '@/ui/molecules/LegalChecklistItem.vue';

/**
 * The description of the text the operator must write.
 */
const TEXT: LegalChecklistText = {
    en: '[Legal text needed] Describe the prices and payment.',
    it: '[Testo legale necessario] Descrivere i prezzi e il pagamento.'
};
</script>

<template>
    <LegalChecklistItem :text="TEXT" />
</template>
