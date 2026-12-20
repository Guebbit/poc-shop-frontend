<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'ExemptionReasonForm'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The form that adds an exemption reason: the key a product points at, the wording printed on the
 * document, the e-invoice codes, the legal reference and the first day it applies. A reason with
 * the same key replaces the older one from that day; the older one stays in the list.
 */
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useNotificationsStore, useStructureFormValidation } from '@guebbit/vue-toolkit';
import { useTaxRulesStore } from '../store.ts';
import { exemptionReasonFormSchema, todayInput } from '../schemas.ts';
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
 * Field state, errors and submit gating.
 */
const { form, formErrors, showFormErrors, handleSubmit, applyServerErrors } =
    useStructureFormValidation(
        {
            key: '',
            vatex: '',
            text: '',
            naturaCode: '',
            legalReference: '',
            validFrom: todayInput()
        },
        exemptionReasonFormSchema,
        {
            formElement,
            revalidateOn: locale,
            onInvalid: () => addMessage(t('generic.fix-errors'))
        }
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
 * Validates and sends the entry; an empty VATEX code is left out.
 */
const submitForm = () =>
    handleSubmit(({ vatex, ...values }) => {
        clearSubmitError();
        return taxRulesStore
            .addExemptionReason({ ...values, ...(vatex && { vatex }) })
            .then(() => {
                addMessage(t('tax-country-page.success-add-reason'));
            })
            .catch((error: unknown) => {
                applyServerErrors(error, { onUnmapped: () => reportSubmitError(error) });
            });
    });
</script>

<template>
    <v-card class="mb-6 p-4" data-test="reason-form">
        <h2 class="mb-1 text-base font-semibold">{{ t('tax-country-page.reason-form-title') }}</h2>
        <p class="mb-3 text-sm">{{ t('tax-country-page.reason-form-note') }}</p>
        <form
            ref="formElement"
            novalidate
            class="flex flex-wrap items-start gap-3"
            @submit.prevent="submitForm"
        >
            <v-text-field
                v-model="form.key"
                :label="t('tax-country-page.label-key')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.key ?? []) : [])"
                data-test="reason-key"
                class="min-w-48"
                hide-details="auto"
            />
            <v-text-field
                v-model="form.vatex"
                :label="t('tax-country-page.label-vatex')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.vatex ?? []) : [])"
                data-test="reason-vatex"
                class="min-w-40"
                hide-details="auto"
            />
            <v-text-field
                v-model="form.naturaCode"
                :label="t('tax-country-page.label-natura')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.naturaCode ?? []) : [])"
                data-test="reason-natura"
                class="max-w-36"
                hide-details="auto"
            />
            <v-text-field
                v-model="form.text"
                :label="t('tax-country-page.label-text')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.text ?? []) : [])"
                data-test="reason-text"
                class="w-full grow sm:w-auto sm:min-w-72"
                hide-details="auto"
            />
            <v-text-field
                v-model="form.legalReference"
                :label="t('tax-country-page.label-legal')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.legalReference ?? []) : [])"
                data-test="reason-legal"
                class="w-full grow sm:w-auto sm:min-w-72"
                hide-details="auto"
            />
            <v-text-field
                v-model="form.validFrom"
                type="date"
                :min="todayInput()"
                :label="t('tax-country-page.label-valid-from')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.validFrom ?? []) : [])"
                data-test="reason-valid-from"
                class="max-w-48"
                hide-details="auto"
            />
            <v-btn
                type="submit"
                color="primary"
                data-test="reason-submit"
                :disabled="taxRulesStore.loading"
            >
                {{ t('tax-country-page.button-add') }}
            </v-btn>
            <InlineErrorAlert :message="submitError" class="w-full" data-test="reason-error" />
        </form>
    </v-card>
</template>
