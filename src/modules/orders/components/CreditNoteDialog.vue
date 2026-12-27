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
 * says to stop while one is still to be made. It lists what was already credited and reads that
 * again on opening and before sending: a warning, not a lock. A goodwill note past the payment's
 * VAT window warns too. The server answers when the invoice has less left than asked.
 * @see docs/modules/orders.md#already-credited
 */
import { fieldErrorProps } from '@/ui/vuetify/field-error.ts';
import { DIALOG_MAX_WIDTH } from '@/ui/organisms/dialog-width.ts';
import { computed, nextTick, onBeforeUnmount, ref, watch } from 'vue';
import type { ComponentPublicInstance } from 'vue';
import { useI18n } from 'vue-i18n';
import { useNotificationsStore, useStructureFormValidation } from '@guebbit/vue-toolkit';
import DialogShell from '@/ui/organisms/DialogShell.vue';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import { refocusIfLost } from '@/ui/composables/use-refocus.ts';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import { formatCurrency, formatDate } from '@/infrastructure/utils/formatters.ts';
import { useObservabilityStore } from '@/infrastructure/observability/store.ts';
import { GoodwillVatWarning } from '@/modules/payments';
import { useOrdersStore } from '../store.ts';
import { creditNoteFormSchema } from '../schemas.ts';
import type { OrderDocument } from '@types';

/**
 * Whether the dialog is open.
 */
const open = defineModel<boolean>({ default: false });

/**
 * The order, its lines (what can come back), its documents as the page holds them (where the window
 * starts from) and the payment's last day for a goodwill note to carry its VAT back.
 */
const { orderId, lines, documents, goodwillVatUntil } = defineProps<{
    orderId: string;
    lines: { productId: string; title: string; quantity: number }[];
    documents: OrderDocument[];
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
const { form, formErrors, showFormErrors, isSubmitting, handleSubmit, setForm, applyServerErrors } =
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
 * What blocks the send, in place: a refusal that names no field (the invoice has less left), or a
 * note that was not on the list until this press.
 */
const {
    message: submitError,
    type: submitErrorType,
    report: reportSubmitError,
    warn: warnSubmit,
    clear: clearSubmitError
} = useBlockingError();

/**
 * Says the earlier notes could not be read.
 */
const readError = ref<string>();

/**
 * The notes that count as already credited: not reversed, and not an invoice correction.
 *
 * @param rows - The order's documents, oldest first.
 * @returns The credit notes and records among them.
 */
const earlierNotesOf = (rows: OrderDocument[]) =>
    rows.filter(
        ({ kind, reversed, reason }) =>
            (kind === 'credit_note' || kind === 'credit_record') &&
            !reversed &&
            reason !== 'correction'
    );

/**
 * The list on screen. It starts from the page's documents; from then on only this window's reads
 * change it.
 */
const earlierNotes = ref<OrderDocument[]>([]);

/**
 * How many reads are on their way: the button waits for every one.
 */
const pendingReads = ref(0);

/**
 * The number of the latest read started: an older one answering late writes nothing.
 */
let latestRead = 0;

/**
 * The press still wanted. Dropped when the window closes, so what that press started stops.
 */
let livePress: symbol | undefined;

/**
 * The window's button, where focus goes back after a press that left the window open.
 */
const submitButton = ref<ComponentPublicInstance>();

/**
 * Reads the order's earlier notes again. A failure leaves the list as it was and says so.
 *
 * @returns The notes just read, or `undefined` when the read failed.
 */
const readEarlierNotes = (): Promise<OrderDocument[] | undefined> => {
    const read = ++latestRead;
    pendingReads.value += 1;
    return ordersStore
        .fetchDocuments(orderId)
        .then((rows) => {
            const fresh = earlierNotesOf(rows);
            if (read === latestRead) earlierNotes.value = fresh;
            return fresh;
        })
        .catch((error: unknown) => {
            useObservabilityStore().captureException(error);
            if (read === latestRead) readError.value = t('credit-note-dialog.read-failed');
            return undefined;
        })
        .finally(() => {
            pendingReads.value -= 1;
        });
};

/**
 * Starts blank each time the dialog opens, and reads the earlier notes again. Closing it drops the
 * press.
 */
watch(open, (isOpen) => {
    if (!isOpen) {
        livePress = undefined;
        return;
    }
    setForm({ mode: 'goods', reason: '', goodwillAmount: '', quantities: {} });
    clearSubmitError();
    readError.value = undefined;
    earlierNotes.value = earlierNotesOf(documents);
    return readEarlierNotes();
});

onBeforeUnmount(() => {
    livePress = undefined;
});

/**
 * The two ways to credit, as radio items.
 */
const modeItems = computed(() => [
    { value: 'goods', title: t('credit-note-dialog.mode-goods') },
    { value: 'goodwill', title: t('credit-note-dialog.mode-goodwill') }
]);

/**
 * The listed notes, one sentence each.
 */
const earlierNoteRows = computed(() =>
    earlierNotes.value.map((note) => ({
        id: note.id,
        text: t('credit-note-dialog.earlier-note', {
            kind: t(`order-documents.kind-${note.kind}`),
            number: note.number,
            date: formatDate(note.issuedAt),
            amount: formatCurrency(note.grandTotal, note.currency),
            source: t(`credit-note-dialog.source-${note.reason}`),
            goods:
                (note.goods ?? [])
                    .map(({ units, title }) =>
                        t('credit-note-dialog.earlier-note-goods', { units, title })
                    )
                    .join(', ') || t('credit-note-dialog.earlier-note-no-goods')
        })
    }))
);

/**
 * How many of a line were bought and, when any, how many of them the listed notes already credit.
 *
 * @param line - One order line.
 * @returns The hint under its quantity field.
 */
const quantityHint = (line: { productId: string; quantity: number }) => {
    const credited = earlierNotes.value
        .flatMap(({ goods }) => goods ?? [])
        .filter(({ productId }) => productId === line.productId)
        .reduce((sum, { units }) => sum + units, 0);
    return credited > 0
        ? t('credit-note-dialog.hint-quantity-credited', { bought: line.quantity, credited })
        : t('credit-note-dialog.hint-quantity', { bought: line.quantity });
};

/**
 * Reads the earlier notes once more, then sends the note: the goods with a quantity, or the
 * goodwill amount. A note that is new since the list on screen stops the press.
 */
const submitForm = () => {
    const press = Symbol('press');
    return handleSubmit((values) => {
        clearSubmitError();
        readError.value = undefined;
        // Built before the read: `values` is the live form, and an edit made meanwhile was never validated.
        const target = orderId;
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
        livePress = press;
        const shown = new Set(earlierNotes.value.map(({ id }) => id));
        return readEarlierNotes().then((fresh) => {
            if (!fresh || livePress !== press) return;
            const added = fresh.filter(({ id }) => !shown.has(id));
            if (added.length > 0) {
                const notes = added
                    .map(({ kind, number }) =>
                        t('credit-note-dialog.note-name', {
                            kind: t(`order-documents.kind-${kind}`),
                            number
                        })
                    )
                    .join(', ');
                warnSubmit(t('credit-note-dialog.new-notes', { notes }));
                return;
            }
            return ordersStore
                .issueCreditNote(target, body)
                .then(() => {
                    addMessage(t('credit-note-dialog.success'));
                    if (livePress === press) open.value = false;
                    emit('issued');
                })
                .catch((error: unknown) => {
                    // A window closed meanwhile shows nothing, but the failure is still reported.
                    if (livePress !== press) {
                        useObservabilityStore().captureException(error);
                        return;
                    }
                    applyServerErrors(error, { onUnmapped: () => reportSubmitError(error) });
                });
        });
    }).finally(() =>
        // After the update, so the button is live again. A window closed meanwhile takes no focus.
        nextTick(() => {
            if (livePress !== press) return;
            // Narrowing cast: a Vuetify button's root element is the native `<button>`.
            refocusIfLost(submitButton.value?.$el as HTMLElement | undefined);
        })
    );
};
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
            <div
                v-if="earlierNoteRows.length > 0"
                class="mb-3 text-sm"
                data-test="credit-note-earlier-notes"
            >
                <h3 class="font-semibold">{{ t('credit-note-dialog.earlier-notes') }}</h3>
                <ul class="list-disc pl-5">
                    <li
                        v-for="row in earlierNoteRows"
                        :key="row.id"
                        data-test="credit-note-earlier-note"
                    >
                        {{ row.text }}
                    </li>
                </ul>
            </div>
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
                        :label="line.title"
                        :hint="quantityHint(line)"
                        persistent-hint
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
                    :type="submitErrorType"
                    class="mt-2"
                    data-test="credit-note-error"
                />
                <InlineErrorAlert
                    :message="readError"
                    class="mt-2"
                    data-test="credit-note-read-error"
                />
                <div class="mt-4 flex justify-end gap-2">
                    <v-btn variant="text" @click="open = false">{{ t('generic.cancel') }}</v-btn>
                    <v-btn
                        ref="submitButton"
                        type="submit"
                        color="primary"
                        data-test="credit-note-submit"
                        :disabled="isSubmitting || pendingReads > 0 || ordersStore.loading"
                    >
                        {{ t('credit-note-dialog.button-submit') }}
                    </v-btn>
                </div>
            </form>
        </v-card>
    </DialogShell>
</template>
