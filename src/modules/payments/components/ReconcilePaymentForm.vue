<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'ReconcilePaymentForm'
};
</script>

<script setup lang="ts">
/**
 * @module
 * The reason a staff member writes to mark an over-refunded payment reconciled. The reason is
 * required because the audit says why; the form validates it and hands it up, and owns neither the
 * request nor its failure: the list that hosts it does both.
 */
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { z } from 'zod';
import { useNotificationsStore, useStructureFormValidation } from '@guebbit/vue-toolkit';
import { reconcileReasonMax, reconcileReasonSchema } from '../schemas.ts';

/**
 * Whether the host's request is out, to block a second submit.
 */
defineProps<{
    busy: boolean;
}>();

/**
 * What the form reports: a valid reason to send, or that the staff member changed their mind.
 */
const emit = defineEmits<{
    /**
     * A valid reason was submitted.
     */
    (event: 'submit', reason: string): void;
    /**
     * The staff member closed the form without marking the payment.
     */
    (event: 'dismiss'): void;
}>();

/**
 * Translation function and the reactive locale, which re-validates the messages.
 */
const { t, locale } = useI18n();

/**
 * Toast dispatcher for an invalid submit.
 */
const { addMessage } = useNotificationsStore();

/**
 * The `<form>` element, handed to the validation for its native-validity wiring.
 */
const formElement = ref<HTMLFormElement>();

/**
 * The form's only field.
 */
const schema = z.object({ reason: reconcileReasonSchema });

/**
 * Field state, errors and submit gating.
 */
const { form, formErrors, showFormErrors, handleSubmit } = useStructureFormValidation(
    { reason: '' },
    schema,
    {
        formElement,
        revalidateOn: locale,
        onInvalid: () => addMessage(t('generic.fix-errors'))
    }
);

/**
 * Validates, then hands the trimmed reason up.
 *
 * @returns A promise settling once the validation answered.
 */
const submitForm = () => handleSubmit(({ reason }) => emit('submit', reason));
</script>

<template>
    <form
        ref="formElement"
        novalidate
        class="mt-2 flex flex-col gap-2"
        data-test="reconcile-form"
        @submit.prevent="submitForm"
    >
        <v-text-field
            v-model="form.reason"
            :label="t('reconcile-payment-form.label-reason')"
            :hint="t('reconcile-payment-form.hint-reason')"
            persistent-hint
            v-bind="fieldErrorProps(showFormErrors ? (formErrors.reason ?? []) : [])"
            :maxlength="reconcileReasonMax"
            density="compact"
            data-test="reconcile-reason"
        />
        <div class="flex gap-2">
            <v-btn
                type="submit"
                size="small"
                color="primary"
                variant="tonal"
                :disabled="busy"
                data-test="reconcile-submit"
            >
                {{ t('reconcile-payment-form.button-submit') }}
            </v-btn>
            <v-btn
                size="small"
                variant="text"
                :disabled="busy"
                data-test="reconcile-dismiss"
                @click="emit('dismiss')"
            >
                {{ t('reconcile-payment-form.button-dismiss') }}
            </v-btn>
        </div>
    </form>
</template>
