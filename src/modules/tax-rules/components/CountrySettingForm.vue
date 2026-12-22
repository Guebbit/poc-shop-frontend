<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'CountrySettingForm'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The form that adds a country setting: which VAT categories a product may carry, an optional
 * stamp rule (a threshold, the duty and the Natura codes that count toward it), an optional
 * goodwill-refund window, and the first day it applies. The stamp is all or nothing; the schema says
 * which field is wrong. It starts from the entry in force today: an entry replaces the whole rule
 * from its day on, so a field left out would be dropped.
 */
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { ref, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useI18n } from 'vue-i18n';
import { useNotificationsStore, useStructureFormValidation } from '@guebbit/vue-toolkit';
import { useTaxRulesStore } from '../store.ts';
import { VatCategory } from '../enums.ts';
import { countrySettingFormSchema, naturaCodesOf, todayInput } from '../schemas.ts';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';

/**
 * Translation function and the active locale.
 */
const { t, locale } = useI18n();

/**
 * Toast dispatcher used to report the write's outcome.
 */
const { addMessage } = useNotificationsStore();

/**
 * Owns the write and its loading flag.
 */
const taxRulesStore = useTaxRulesStore();

/**
 * The settings on the page the staff member is looking at, newest first.
 */
const { countrySettings } = storeToRefs(taxRulesStore);

/**
 * The `<form>` element, handed to the validation for its native-validity wiring.
 */
const formElement = ref<HTMLFormElement>();

/**
 * The categories, as checkbox options.
 */
const categoryOptions = Object.values(VatCategory);

/**
 * Field state, errors and submit gating.
 */
const { form, formErrors, showFormErrors, handleSubmit, applyServerErrors } =
    useStructureFormValidation(
        {
            allowedCategories: [] as string[],
            stampThreshold: '',
            stampAmount: '',
            stampNaturaCodes: '',
            goodwillMonths: '',
            validFrom: todayInput()
        },
        countrySettingFormSchema,
        {
            formElement,
            revalidateOn: locale,
            onInvalid: () => addMessage(t('generic.fix-errors'))
        }
    );

/**
 * Fills the fields once from the newest entry already in force today (the list is newest first and
 * may hold later ones); the form is shown before the list is read, so it waits for it.
 */
const stopSeeding = watch(
    () => countrySettings.value.items.find(({ validFrom }) => validFrom <= todayInput()),
    (inForce) => {
        if (!inForce) return;
        form.value.allowedCategories = [...inForce.allowedCategories];
        form.value.stampThreshold = inForce.stamp?.threshold ?? '';
        form.value.stampAmount = inForce.stamp?.amount ?? '';
        form.value.stampNaturaCodes = inForce.stamp?.naturaCodes.join(', ') ?? '';
        form.value.goodwillMonths = inForce.goodwillVatWindow
            ? String(inForce.goodwillVatWindow.months)
            : '';
        stopSeeding();
    },
    { immediate: true }
);

/**
 * A refusal that names no field blocks the form in place.
 */
const {
    message: submitError,
    report: reportSubmitError,
    clear: clearSubmitError
} = useBlockingError();

/**
 * Validates and sends the entry; the stamp goes only when its fields are filled.
 */
const submitForm = () =>
    handleSubmit((values) => {
        clearSubmitError();
        const hasStamp = Boolean(values.stampThreshold);
        return taxRulesStore
            .addCountrySetting({
                // `as`: the checkboxes only hold the contract's categories.
                allowedCategories: values.allowedCategories as VatCategory[],
                ...(hasStamp && {
                    stamp: {
                        threshold: values.stampThreshold,
                        amount: values.stampAmount,
                        naturaCodes: naturaCodesOf(values.stampNaturaCodes)
                    }
                }),
                ...(values.goodwillMonths && {
                    goodwillVatWindow: { months: Number(values.goodwillMonths) }
                }),
                validFrom: values.validFrom
            })
            .then(() => {
                addMessage(t('tax-country-page.success-add-setting'));
            })
            .catch((error: unknown) => {
                applyServerErrors(error, { onUnmapped: () => reportSubmitError(error) });
            });
    });
</script>

<template>
    <v-card class="mb-6 p-4" data-test="setting-form">
        <h2 class="mb-1 text-base font-semibold">{{ t('tax-country-page.setting-form-title') }}</h2>
        <p class="mb-3 text-sm">{{ t('tax-country-page.setting-form-note') }}</p>
        <form ref="formElement" novalidate class="flex flex-col gap-2" @submit.prevent="submitForm">
            <fieldset class="flex flex-wrap items-center gap-3">
                <legend class="text-sm">{{ t('tax-country-page.label-categories') }}</legend>
                <v-checkbox
                    v-for="category in categoryOptions"
                    :key="category"
                    v-model="form.allowedCategories"
                    :value="category"
                    :label="t(`tax-rules-categories.${category}`)"
                    hide-details
                    :data-test="`setting-category-${category}`"
                />
            </fieldset>
            <p
                v-if="showFormErrors && formErrors.allowedCategories?.length"
                class="text-sm text-error"
                role="alert"
            >
                {{ formErrors.allowedCategories[0] }}
            </p>
            <div class="flex flex-wrap items-start gap-3">
                <v-text-field
                    v-model="form.stampThreshold"
                    :label="t('tax-country-page.label-stamp-threshold')"
                    v-bind="
                        fieldErrorProps(showFormErrors ? (formErrors.stampThreshold ?? []) : [])
                    "
                    data-test="setting-stamp-threshold"
                    class="max-w-48"
                    hide-details="auto"
                />
                <v-text-field
                    v-model="form.stampAmount"
                    :label="t('tax-country-page.label-stamp-amount')"
                    v-bind="fieldErrorProps(showFormErrors ? (formErrors.stampAmount ?? []) : [])"
                    data-test="setting-stamp-amount"
                    class="max-w-48"
                    hide-details="auto"
                />
                <v-text-field
                    v-model="form.stampNaturaCodes"
                    :label="t('tax-country-page.label-stamp-codes')"
                    :hint="t('tax-country-page.hint-stamp-codes')"
                    persistent-hint
                    v-bind="
                        fieldErrorProps(showFormErrors ? (formErrors.stampNaturaCodes ?? []) : [])
                    "
                    data-test="setting-stamp-codes"
                    class="min-w-56 grow"
                />
            </div>
            <div class="flex flex-wrap items-start gap-3">
                <v-text-field
                    v-model="form.goodwillMonths"
                    :label="t('tax-country-page.label-goodwill-months')"
                    :hint="t('tax-country-page.hint-goodwill-months')"
                    persistent-hint
                    v-bind="
                        fieldErrorProps(showFormErrors ? (formErrors.goodwillMonths ?? []) : [])
                    "
                    data-test="setting-goodwill-months"
                    class="min-w-56 grow"
                />
                <v-text-field
                    v-model="form.validFrom"
                    type="date"
                    :min="todayInput()"
                    :label="t('tax-country-page.label-valid-from')"
                    v-bind="fieldErrorProps(showFormErrors ? (formErrors.validFrom ?? []) : [])"
                    data-test="setting-valid-from"
                    class="max-w-48"
                    hide-details="auto"
                />
                <v-btn
                    type="submit"
                    color="primary"
                    data-test="setting-submit"
                    :disabled="taxRulesStore.loading"
                >
                    {{ t('tax-country-page.button-add') }}
                </v-btn>
            </div>
            <InlineErrorAlert :message="submitError" class="w-full" data-test="setting-error" />
        </form>
    </v-card>
</template>
