<script setup lang="ts">
/**
 * @module
 * What this module adds to the red box on the terms page: the accessibility statement the operator
 * must write (EAA Annex V), with the lines it must cover and the microenterprise exemption.
 * Contributed to the `terms-sections` slot as one list item, so a build without `shop` lists none
 * of it. Its words are the module's own locale keys, as before: a description, never the statement.
 */
import { computed } from 'vue';
import { useI18n } from 'vue-i18n';
import { staticPageParagraphs } from '@/infrastructure/static-pages.ts';

/**
 * Translation helpers: `t` for the lines of prose, `tm`/`rt` for the list of what the operator must state.
 */
// eslint-disable-next-line @typescript-eslint/unbound-method -- vue-i18n's documented destructuring; the composer binds these itself
const { t, tm, rt } = useI18n();

/**
 * The lines the operator's accessibility statement must cover.
 */
const items = computed(() => staticPageParagraphs(tm, rt, 'terms-accessibility.items'));
</script>

<template>
    <li id="terms-accessibility" data-test="terms-accessibility">
        <h2 class="mb-2 text-xl font-bold">{{ t('terms-accessibility.title') }}</h2>
        <p class="mb-2">{{ t('terms-accessibility.intro') }}</p>
        <p class="mb-2 font-bold">{{ t('terms-accessibility.checklist-title') }}</p>
        <ul class="mb-2 list-disc pl-6">
            <li v-for="(item, index) in items" :key="index">{{ item }}</li>
        </ul>
        <p>{{ t('terms-accessibility.exemption') }}</p>
    </li>
</template>
