<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'CreditNoteDialog'
};
</script>

<script setup lang="ts">
/**
 * @module
 * Staff issuing a credit note by hand: the returned goods (a quantity per line) or a goodwill
 * amount, plus the reason. No money moves here, and a refund issues its own note, so the dialog
 * says to stop while one is still to be made and lists the notes refunds already issued. A
 * goodwill note past the payment's VAT window shows the same warning as the refund screens (never
 * a block). The server answers when the invoice has less left than asked.
 */
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { DIALOG_MAX_WIDTH } from '@/ui/organisms/dialog-width.ts';
import { computed, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useNotificationsStore, useStructureFormValidation } from '@guebbit/vue-toolkit';
import DialogShell from '@/ui/organisms/DialogShell.vue';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import { formatCurrency, formatDate } from '@/infrastructure/utils/formatters.ts';
import { GoodwillVatWarning } from '@/modules/payments';
import { useOrdersStore } from '../store.ts';
import { creditNoteFormSchema } from '../schemas.ts';
import type { OrderDocument } from '@types';

/**
 * Whether the dialog is open.
 */
const open = defineModel<boolean>({ default: false });

/**
 * The order, its lines (what can come back), the credit notes or records refunds issued, and the
 * payment's last day for a goodwill note to carry its VAT back.
 */
const { orderId, lines, refundNotes, goodwillVatUntil } = defineProps<{
    orderId: string;
    lines: { productId: string; title: string; quantity: number }[];
    refundNotes: OrderDocument[];
    goodwillVatUntil?: string | undefined;
}>();

/**
 * Emitted once the note was issued, so the page reads the documents again.
 */
const emit = defineEmits<
    /**
     * A credit note was issued.
     */
    (event: 'issued') => void
>();

const { t, locale } = useI18n();

const { addMessage } = useNotificationsStore();

const ordersStore = useOrdersStore();

/**
 * Field state, errors and submit gating; the quantities are keyed by product.
 */
const { form, formErrors, showFormErrors, handleSubmit, setForm, applyServerErrors } =
    useStructureFormValidation(
        {
            mode: 'goods' as 'goods' | 'goodwill',
            reason: '',
            goodwillAmount: '',
            quantities: {}
        },
        creditNoteFormSchema,
        { revalidateOn: locale, onInvalid: () => addMessage(t('generic.fix-errors')) }
    );

/**
 * A refusal that names no field (the invoice has less left) blocks the dialog in place.
 */
const {
    message: submitError,
    report: reportSubmitError,
    clear: clearSubmitError
} = useBlockingError();

/**
 * Starts blank each time the dialog opens.
 */
watch(open, (isOpen) => {
    if (!isOpen) return;
    setForm({ mode: 'goods', reason: '', goodwillAmount: '', quantities: {} });
    clearSubmitError();
});

/**
 * The two ways to credit, as radio items.
 */
const modeItems = computed(() => [
    { value: 'goods', title: t('credit-note-dialog.mode-goods') },
    { value: 'goodwill', title: t('credit-note-dialog.mode-goodwill') }
]);

/**
 * The refunds' notes in one line, each by its kind: a sale record's documents are records.
 */
const refundNoteList = computed(() =>
    refundNotes
        .map((note) =>
            t('credit-note-dialog.refund-note', {
                kind: t(`order-documents.kind-${note.kind}`),
                number: note.number,
                amount: formatCurrency(note.grandTotal, note.currency),
                date: formatDate(note.issuedAt)
            })
        )
        .join('; ')
);

/**
 * Sends the note: the goods with a quantity, or the goodwill amount.
 */
const submitForm = () =>
    handleSubmit((values) => {
        clearSubmitError();
        const body =
            values.mode === 'goods'
                ? {
                      reason: values.reason,
                      goods: Object.entries(values.quantities)
                          .filter(([, quantity]) => Number(quantity) > 0)
                          .map(([productId, quantity]) => ({
                              productId,
                              quantity: Number(quantity)
                          }))
                  }
                : {
                      reason: values.reason,
                      goodwillAmount: values.goodwillAmount.replace(',', '.')
                  };
        return ordersStore
            .issueCreditNote(orderId, body)
            .then(() => {
                addMessage(t('credit-note-dialog.success'));
                open.value = false;
                emit('issued');
            })
            .catch((error: unknown) => {
                applyServerErrors(error, { onUnmapped: () => reportSubmitError(error) });
            });
    });
</script>

<template>
    <DialogShell v-slot="{ titleId }" v-model="open" :max-width="DIALOG_MAX_WIDTH.form">
        <v-card class="p-6" data-test="credit-note-dialog">
            <h2 :id="titleId" class="mb-1 text-lg font-semibold">
                {{ t('credit-note-dialog.title') }}
            </h2>
            <p class="mb-3 text-sm">{{ t('credit-note-dialog.note') }}</p>
            <p class="mb-3 text-sm" data-test="credit-note-stop">
                {{ t('credit-note-dialog.stop') }}
            </p>
            <p
                v-if="refundNotes.length > 0"
                class="mb-3 text-sm"
                data-test="credit-note-refund-notes"
            >
                {{ t('credit-note-dialog.refund-notes', { notes: refundNoteList }) }}
            </p>
            <form novalidate @submit.prevent="submitForm">
                <v-radio-group
                    v-model="form.mode"
                    :items="modeItems"
                    :label="t('credit-note-dialog.label-mode')"
                    hide-details
                    inline
                >
                    <v-radio
                        v-for="item in modeItems"
                        :key="item.value"
                        :value="item.value"
                        :label="item.title"
                        :data-test="`credit-note-mode-${item.value}`"
                    />
                </v-radio-group>
                <div v-if="form.mode === 'goods'" class="mt-2 flex flex-col gap-2">
                    <v-text-field
                        v-for="line in lines"
                        :key="line.productId"
                        v-model="form.quantities[line.productId]"
                        type="text"
                        inputmode="numeric"
                        autocomplete="off"
                        :name="`quantity-${line.productId}`"
                        :label="
                            t('credit-note-dialog.label-quantity', {
                                title: line.title,
                                max: line.quantity
                            })
                        "
                        :data-test="`credit-note-quantity-${line.productId}`"
                        hide-details="auto"
                    />
                    <p
                        v-if="showFormErrors && formErrors.quantities?.length"
                        class="text-sm text-error"
                        role="alert"
                    >
                        {{ formErrors.quantities[0] }}
                    </p>
                </div>
                <div v-else class="mt-2">
                    <GoodwillVatWarning :until="goodwillVatUntil" />
                    <v-text-field
                        v-model="form.goodwillAmount"
                        inputmode="decimal"
                        :label="t('credit-note-dialog.label-goodwill-amount')"
                        v-bind="
                            fieldErrorProps(showFormErrors ? (formErrors.goodwillAmount ?? []) : [])
                        "
                        data-test="credit-note-goodwill-amount"
                        hide-details="auto"
                    />
                </div>
                <v-textarea
                    v-model="form.reason"
                    rows="2"
                    auto-grow
                    :label="t('credit-note-dialog.label-reason')"
                    v-bind="fieldErrorProps(showFormErrors ? (formErrors.reason ?? []) : [])"
                    data-test="credit-note-reason"
                    class="mt-3"
                    hide-details="auto"
                />
                <InlineErrorAlert
                    :message="submitError"
                    class="mt-2"
                    data-test="credit-note-error"
                />
                <div class="mt-4 flex justify-end gap-2">
                    <v-btn variant="text" @click="open = false">{{ t('generic.cancel') }}</v-btn>
                    <v-btn
                        type="submit"
                        color="primary"
                        data-test="credit-note-submit"
                        :disabled="ordersStore.loading"
                    >
                        {{ t('credit-note-dialog.button-submit') }}
                    </v-btn>
                </div>
            </form>
        </v-card>
    </DialogShell>
</template>
