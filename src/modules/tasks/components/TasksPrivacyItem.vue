<script setup lang="ts">
/**
 * @module
 * What this module adds to the red box on the privacy page: the copies kept of contact-form
 * messages. Contributed to the `privacy-sections` slot as one list item, so a build without `tasks`
 * lists none of it. A description of the text to write, never the text.
 */
import LegalChecklistItem, { type LegalChecklistText } from '@/ui/molecules/LegalChecklistItem.vue';

/**
 * The description of the text the operator must write.
 */
const TEXT: LegalChecklistText = {
    en: '[Legal text needed] Describe the copies kept of contact-form messages.',
    it: '[Testo legale necessario] Descrivere le copie conservate dei messaggi del modulo di contatto.'
};
</script>

<template>
    <LegalChecklistItem :text="TEXT" />
</template>
