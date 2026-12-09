<script setup lang="ts">
/**
 * @module
 * What this module adds to the red box on the terms page: the right of withdrawal and the legal guarantee. Contributed to the
 * `terms-sections` slot as list items, so a build without `returns` lists none of it. A description of
 * the text to write, never the text.
 */
import LegalChecklistItem, { type LegalChecklistText } from '@/ui/molecules/LegalChecklistItem.vue';

/**
 * The description of the text the operator must write.
 */
const TEXT_1: LegalChecklistText = {
    en: '[Legal text needed] Describe the right of withdrawal, with its model form.',
    it: '[Testo legale necessario] Descrivere il diritto di recesso, con il relativo modulo tipo.'
};

/**
 * The description of the text the operator must write.
 */
const TEXT_2: LegalChecklistText = {
    en: '[Legal text needed] Describe the 2-year legal guarantee.',
    it: '[Testo legale necessario] Descrivere la garanzia legale di 2 anni.'
};
</script>

<template>
    <LegalChecklistItem id="terms-withdrawal" :text="TEXT_1" />
    <LegalChecklistItem :text="TEXT_2" />
</template>
