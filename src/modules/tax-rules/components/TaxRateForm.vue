<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'TaxRateForm'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The form that adds a rate: a class, a rate typed in percent, and the first day it applies. An
 * entry is never edited afterwards, so the card says so before the staff member presses Add.
 */
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useNotificationsStore, useStructureFormValidation } from '@guebbit/vue-toolkit';
import { useTaxRulesStore } from '../store.ts';
import { RatedTaxClass } from '../enums.ts';
import { percentOf, taxRateFormSchema, todayInput } from '../schemas.ts';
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
 * The `<form>` element, handed to the validation for its native-validity wiring.
 */
const formElement = ref<HTMLFormElement>();

/**
 * The classes a rate can be set for, as select options.
 */
const classOptions = Object.values(RatedTaxClass).map((value) => ({
    title: t(`tax-rules-classes.${value}`),
    value
}));

/**
 * Field state, errors and submit gating.
 */
const { form, formErrors, showFormErrors, handleSubmit, applyServerErrors } =
    useStructureFormValidation(
        { taxClass: '', ratePercent: '', validFrom: todayInput() },
        taxRateFormSchema,
        {
            formElement,
            revalidateOn: locale,
            onInvalid: () => addMessage(t('generic.fix-errors'))
        }
    );

/**
 * A refusal that names no field (a lost session, a fault) blocks the form in place.
 */
const {
    message: submitError,
    report: reportSubmitError,
    clear: clearSubmitError
} = useBlockingError();

/**
 * Validates and sends the entry; the rate goes out as a fraction (`22` becomes `0.22`).
 */
const submitForm = () =>
    handleSubmit(({ taxClass, ratePercent, validFrom }) => {
        clearSubmitError();
        return taxRulesStore
            .addRate({
                // `as`: the select only offers the contract's rated classes, and the schema above
                // has already refused an empty one.
                taxClass: taxClass as RatedTaxClass,
                rate: percentOf(ratePercent) / 100,
                validFrom
            })
            .then(() => {
                addMessage(t('tax-rates-page.success-add'));
            })
            .catch((error: unknown) => {
                applyServerErrors(error, { onUnmapped: () => reportSubmitError(error) });
            });
    });
</script>

<template>
    <v-card class="mb-6 p-4" data-test="rate-form">
        <h2 class="mb-1 text-base font-semibold">{{ t('tax-rates-page.form-title') }}</h2>
        <p class="mb-3 text-sm">{{ t('tax-rates-page.form-note') }}</p>
        <form
            ref="formElement"
            novalidate
            class="flex flex-wrap items-start gap-3"
            @submit.prevent="submitForm"
        >
            <v-select
                v-model="form.taxClass"
                :items="classOptions"
                :label="t('tax-rates-page.label-class')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.taxClass ?? []) : [])"
                data-test="rate-class"
                class="min-w-48"
                hide-details="auto"
            />
            <v-text-field
                v-model="form.ratePercent"
                type="text"
                inputmode="decimal"
                suffix="%"
                :label="t('tax-rates-page.label-rate')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.ratePercent ?? []) : [])"
                data-test="rate-percent"
                class="max-w-36"
                hide-details="auto"
            />
            <v-text-field
                v-model="form.validFrom"
                type="date"
                :min="todayInput()"
                :label="t('tax-rates-page.label-valid-from')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.validFrom ?? []) : [])"
                data-test="rate-valid-from"
                class="max-w-48"
                hide-details="auto"
            />
            <v-btn
                type="submit"
                color="primary"
                data-test="rate-submit"
                :disabled="taxRulesStore.loading"
            >
                {{ t('tax-rates-page.button-add') }}
            </v-btn>
            <InlineErrorAlert :message="submitError" class="w-full" data-test="rate-error" />
        </form>
    </v-card>
</template>
