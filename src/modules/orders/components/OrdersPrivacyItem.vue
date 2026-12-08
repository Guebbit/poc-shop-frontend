<script setup lang="ts">
/**
 * @module
 * What this module adds to the red box on the privacy page: the purchase hold, the pause on a
 * buyer's checkout (automatic after repeated cancellations, or placed by staff). Contributed to the `privacy-sections`
 * slot as one list item, so a build without `orders` lists none of it. A description of the text
 * to write, never the text.
 */
import LegalChecklistItem, { type LegalChecklistText } from '@/ui/molecules/LegalChecklistItem.vue';

/**
 * The description of the text the operator must write.
 */
const TEXT: LegalChecklistText = {
    en: '[Legal text needed] Describe the purchase hold: when an order is held for review, and how the buyer asks a person to look at it.',
    it: '[Testo legale necessario] Descrivere il blocco degli acquisti: quando un ordine viene trattenuto per verifica e come l’acquirente chiede a una persona di riesaminarlo.'
};
</script>

<template>
    <LegalChecklistItem :text="TEXT" />
</template>
