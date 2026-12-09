<script setup lang="ts">
/**
 * @module
 * What this module adds to the red box on the terms page: the pause on new orders after repeated cancellations. Contributed to the
 * `terms-sections` slot as list items, so a build without `orders` lists none of it. A description of
 * the text to write, never the text.
 */
import LegalChecklistItem, { type LegalChecklistText } from '@/ui/molecules/LegalChecklistItem.vue';

/**
 * The description of the text the operator must write.
 */
const TEXT: LegalChecklistText = {
    en: '[Legal text needed] Describe pausing new orders after repeated cancellations: what triggers it, how long it lasts, that it never blocks a withdrawal or the orders you already have, and how to contest it.',
    it: '[Testo legale necessario] Descrivere la pausa dei nuovi ordini dopo annullamenti ripetuti: cosa la fa scattare, quanto dura, che non blocca mai un recesso né gli ordini già esistenti, e come contestarla.'
};
</script>

<template>
    <LegalChecklistItem :text="TEXT" />
</template>
