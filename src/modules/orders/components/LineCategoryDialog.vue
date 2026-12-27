<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'LineCategoryDialog'
};
</script>

<script setup lang="ts">
/**
 * @module
 * Staff fixing the VAT category of one invoice line (the to-do `tax_category_review` asks for it):
 * the line, `Z` or `E` and, for `E`, the law's reason. The server cancels the invoice, issues a new
 * one and checks the reason against the invoice's day. `E` and its reasons are offered only to
 * whoever holds `read:TaxRule` (today the administrator). A refusal because money with no product
 * sits on the line's VAT row is an expected state: its message shows as a warning, not a failure.
 */
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { DIALOG_MAX_WIDTH } from '@/ui/organisms/dialog-width.ts';
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { useNotificationsStore, useStructureFormValidation } from '@guebbit/vue-toolkit';
import DialogShell from '@/ui/organisms/DialogShell.vue';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import { getErrorMessage } from '@/infrastructure/utils/errors.ts';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import { useSessionStore } from '@/infrastructure/session.ts';
import { useAmbientError } from '@/infrastructure/utils/use-ambient-error.ts';
import { useProductsStore } from '@/modules/products';
import type { FixLineCategoryRequestCategory } from '@types';
import { useOrdersStore } from '../store.ts';
import { lineCategoryFormSchema } from '../schemas.ts';
import { isLineCategoryBlocked } from '../line-category-blocked.ts';

/**
 * Whether the dialog is open.
 */
const open = defineModel<boolean>({ default: false });

/**
 * The order and its lines (the invoice names a line by its product).
 */
const { orderId, lines } = defineProps<{
    orderId: string;
    lines: { productId: string; title: string }[];
}>();

/**
 * Emitted once the invoice was reissued, so the page reads the documents again.
 */
const emit = defineEmits<
    /**
     * The line's category was fixed.
     */
    (event: 'fixed') => void
>();

const { t, locale } = useI18n();

const { addMessage } = useNotificationsStore();

const ordersStore = useOrdersStore();

const session = useSessionStore();

const productsStore = useProductsStore();

const onAmbientError = useAmbientError();

const { taxOptions } = storeToRefs(productsStore);

/**
 * Whether this account may see the exempt category and the reasons (`read:TaxRule`).
 */
const mayExempt = computed(() => session.can('read', 'TaxRule'));

const { form, formErrors, showFormErrors, handleSubmit, setForm, applyServerErrors } =
    useStructureFormValidation(
        { productId: '', category: '', reasonKey: '' },
        lineCategoryFormSchema,
        { revalidateOn: locale, onInvalid: () => addMessage(t('generic.fix-errors')) }
    );

const {
    message: submitError,
    type: submitErrorType,
    report: reportSubmitError,
    warn: warnSubmitError,
    clear: clearSubmitError
} = useBlockingError();

/**
 * Starts blank each time the dialog opens, and reads today's choices once.
 */
watch(open, (isOpen) => {
    if (!isOpen) return;
    setForm({ productId: '', category: '', reasonKey: '' });
    clearSubmitError();
    // Only the reason list is read, and only by whoever may pick `E`.
    if (mayExempt.value && !taxOptions.value) productsStore.fetchTaxOptions().catch(onAmbientError);
});

/**
 * Z always; E only for those who may read the rules, since it needs the reason list.
 */
const categoryItems = computed(() => [
    { value: 'Z', title: t('line-category-dialog.category-z') },
    ...(mayExempt.value ? [{ value: 'E', title: t('line-category-dialog.category-e') }] : [])
]);

/**
 * The reasons in force today, each titled with its wording.
 */
const reasonItems = computed(() =>
    (taxOptions.value?.exemptionReasons ?? []).map((reason) => ({
        value: reason.key,
        title: reason.text
    }))
);

const lineItems = computed(() =>
    lines.map((line) => ({ value: line.productId, title: line.title }))
);

// A reason belongs to `E` only.
watch(
    () => form.value.category,
    (category) => {
        if (category !== 'E') form.value.reasonKey = '';
    }
);

/**
 * Sends the fix.
 */
const submitForm = () =>
    handleSubmit((values) => {
        clearSubmitError();
        return ordersStore
            .fixLineCategory(orderId, {
                productId: values.productId,
                // `as`: the select only offers `Z` and `E`, and the schema refused an empty one.
                category: values.category as FixLineCategoryRequestCategory,
                ...(values.category === 'E' ? { reasonKey: values.reasonKey } : {})
            })
            .then(() => {
                addMessage(t('line-category-dialog.success'));
                open.value = false;
                emit('fixed');
            })
            .catch((error: unknown) => {
                if (isLineCategoryBlocked(error)) {
                    warnSubmitError(getErrorMessage(error));
                    return;
                }
                applyServerErrors(error, { onUnmapped: () => reportSubmitError(error) });
            });
    });
</script>

<template>
    <DialogShell v-slot="{ titleId }" v-model="open" :max-width="DIALOG_MAX_WIDTH.form">
        <v-card class="p-6" data-test="line-category-dialog">
            <h2 :id="titleId" class="mb-1 text-lg font-semibold">
                {{ t('line-category-dialog.title') }}
            </h2>
            <p class="mb-3 text-sm">{{ t('line-category-dialog.note') }}</p>
            <form novalidate class="flex flex-col gap-2" @submit.prevent="submitForm">
                <v-select
                    v-model="form.productId"
                    :items="lineItems"
                    :label="t('line-category-dialog.label-line')"
                    v-bind="fieldErrorProps(showFormErrors ? (formErrors.productId ?? []) : [])"
                    data-test="line-category-line"
                    hide-details="auto"
                />
                <v-select
                    v-model="form.category"
                    :items="categoryItems"
                    :label="t('line-category-dialog.label-category')"
                    v-bind="fieldErrorProps(showFormErrors ? (formErrors.category ?? []) : [])"
                    data-test="line-category-category"
                    hide-details="auto"
                />
                <v-select
                    v-if="form.category === 'E'"
                    v-model="form.reasonKey"
                    :items="reasonItems"
                    :label="t('line-category-dialog.label-reason')"
                    v-bind="fieldErrorProps(showFormErrors ? (formErrors.reasonKey ?? []) : [])"
                    data-test="line-category-reason"
                    hide-details="auto"
                />
                <InlineErrorAlert
                    :message="submitError"
                    :type="submitErrorType"
                    data-test="line-category-error"
                />
                <div class="mt-2 flex justify-end gap-2">
                    <v-btn variant="text" @click="open = false">{{ t('generic.cancel') }}</v-btn>
                    <v-btn
                        type="submit"
                        color="primary"
                        data-test="line-category-submit"
                        :disabled="ordersStore.loading"
                    >
                        {{ t('line-category-dialog.button-submit') }}
                    </v-btn>
                </div>
            </form>
        </v-card>
    </DialogShell>
</template>
