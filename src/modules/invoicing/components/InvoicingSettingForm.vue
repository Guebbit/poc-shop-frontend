<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'InvoicingSettingForm'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The form that adds an invoicing setting: whether consumers get a numbered invoice, which buyer
 * IDs checkout asks for, the stop mark for cross-border digital sales and the PDF's title and
 * notice. An entry is never edited; a new one replaces the older from now on.
 */
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { useNotificationsStore, useStructureFormValidation } from '@guebbit/vue-toolkit';
import { useInvoicingStore } from '../store.ts';
import { BuyerIdKind, InvoicingPolicy } from '../enums.ts';
import { invoicingSettingFormSchema } from '../schemas.ts';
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
const invoicingStore = useInvoicingStore();

/**
 * The `<form>` element, handed to the validation for its native-validity wiring.
 */
const formElement = ref<HTMLFormElement>();

/**
 * The policies, as select options.
 */
const policyOptions = Object.values(InvoicingPolicy).map((value) => ({
    title: t(`invoicing-policies.${value}`),
    value
}));

/**
 * The IDs checkout can ask for, as checkbox options.
 */
const idOptions = Object.values(BuyerIdKind);

/**
 * Field state, errors and submit gating.
 */
const { form, formErrors, showFormErrors, handleSubmit, applyServerErrors } =
    useStructureFormValidation(
        {
            pdfTitle: '',
            pdfNotice: '',
            consumerInvoicePolicy: '',
            askedIds: [] as string[],
            stopMark: ''
        },
        invoicingSettingFormSchema,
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
 * Validates and sends the entry; the PDF texts go only when typed.
 */
const submitForm = () =>
    handleSubmit((values) => {
        clearSubmitError();
        return invoicingStore
            .addSetting({
                // `as`: the select and the checkboxes only offer the contract's values, and the
                // schema above has already refused an empty policy.
                consumerInvoicePolicy: values.consumerInvoicePolicy as InvoicingPolicy,
                askedIds: values.askedIds as BuyerIdKind[],
                stopMark: values.stopMark,
                ...(values.pdfTitle && { pdfTitle: values.pdfTitle }),
                ...(values.pdfNotice && { pdfNotice: values.pdfNotice })
            })
            .then(() => {
                addMessage(t('invoicing-settings-page.success-add'));
            })
            .catch((error: unknown) => {
                applyServerErrors(error, { onUnmapped: () => reportSubmitError(error) });
            });
    });
</script>

<template>
    <v-card class="mb-6 p-4" data-test="setting-form">
        <h2 class="mb-1 text-base font-semibold">{{ t('invoicing-settings-page.form-title') }}</h2>
        <p class="mb-3 text-sm">{{ t('invoicing-settings-page.form-note') }}</p>
        <form ref="formElement" novalidate class="flex flex-col gap-2" @submit.prevent="submitForm">
            <div class="flex flex-wrap items-start gap-3">
                <v-select
                    v-model="form.consumerInvoicePolicy"
                    :items="policyOptions"
                    :label="t('invoicing-settings-page.label-policy')"
                    v-bind="
                        fieldErrorProps(
                            showFormErrors ? (formErrors.consumerInvoicePolicy ?? []) : []
                        )
                    "
                    data-test="setting-policy"
                    class="min-w-56"
                    hide-details="auto"
                />
                <v-text-field
                    v-model="form.stopMark"
                    inputmode="decimal"
                    :label="t('invoicing-settings-page.label-stop-mark')"
                    :hint="t('invoicing-settings-page.hint-stop-mark')"
                    persistent-hint
                    v-bind="fieldErrorProps(showFormErrors ? (formErrors.stopMark ?? []) : [])"
                    data-test="setting-stop-mark"
                    class="min-w-56 max-w-80"
                />
            </div>
            <fieldset class="flex flex-wrap items-center gap-3">
                <legend class="text-sm">{{ t('invoicing-settings-page.label-asked-ids') }}</legend>
                <v-checkbox
                    v-for="kind in idOptions"
                    :key="kind"
                    v-model="form.askedIds"
                    :value="kind"
                    :label="t(`invoicing-id-kinds.${kind}`)"
                    hide-details
                    :data-test="`setting-id-${kind}`"
                />
            </fieldset>
            <v-text-field
                v-model="form.pdfTitle"
                :label="t('invoicing-settings-page.label-pdf-title')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.pdfTitle ?? []) : [])"
                data-test="setting-pdf-title"
                hide-details="auto"
            />
            <v-textarea
                v-model="form.pdfNotice"
                rows="2"
                auto-grow
                :label="t('invoicing-settings-page.label-pdf-notice')"
                v-bind="fieldErrorProps(showFormErrors ? (formErrors.pdfNotice ?? []) : [])"
                data-test="setting-pdf-notice"
                hide-details="auto"
            />
            <div>
                <v-btn
                    type="submit"
                    color="primary"
                    data-test="setting-submit"
                    :disabled="invoicingStore.loading"
                >
                    {{ t('invoicing-settings-page.button-add') }}
                </v-btn>
            </div>
            <InlineErrorAlert :message="submitError" class="w-full" data-test="setting-error" />
        </form>
    </v-card>
</template>
