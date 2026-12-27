<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'ReverseCreditNoteDialog'
};
</script>

<script setup lang="ts">
/**
 * @module
 * Staff reversing one credit note with a numbered debit note, so the invoice has again what the note
 * took off it. It words a sale record's documents as records.
 *
 * It reads the documents again on opening and at the press: why to ask the accountant, the units
 * credited twice, what to issue again. Changed figures stop the press while the note is reversible.
 * Past the goodwill VAT window it warns, never blocks, and not on a duplicate.
 * @see docs/modules/orders.md#reverse
 */
import { DIALOG_MAX_WIDTH } from '@/ui/organisms/dialog-width.ts';
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import DialogShell from '@/ui/organisms/DialogShell.vue';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import { useObservabilityStore } from '@/infrastructure/observability/store.ts';
import { GoodwillVatWarning } from '@/modules/payments';
import type { OrderDocument } from '@types';
import { useOrdersStore } from '../store.ts';
import { useDocumentWindow } from '../composables/use-document-window.ts';
import { earlierNotesOf, earlierNoteText } from '../earlier-notes.ts';
import { issueAgainSentences } from '../issue-again.ts';

/**
 * Whether the dialog is open.
 */
const open = defineModel<boolean>({ default: false });

/**
 * The order, the credit note's row, the documents as the page holds them (where the window starts
 * from) and the payment's last day for a goodwill note to carry its VAT back.
 */
const { orderId, note, documents, goodwillVatUntil } = defineProps<{
    orderId: string;
    note: OrderDocument | undefined;
    documents: OrderDocument[];
    goodwillVatUntil?: string | undefined;
}>();

/**
 * Emitted once the note was reversed, so the page reads the documents again. It carries the order
 * and the note with the figures of the press, so the page can say what to issue again.
 */
const emit = defineEmits<
    /**
     * A credit note was reversed.
     */
    (event: 'reversed', orderId: string, note: OrderDocument) => void
>();

const { t } = useI18n();

const { addMessage } = useNotificationsStore();

const ordersStore = useOrdersStore();

/**
 * The words by the row's kind: a sale record's documents are records, not notes.
 */
const words = computed(
    () =>
        `reverse-credit-note-dialog.${note?.kind === 'credit_record' ? 'credit_record' : 'credit_note'}`
);

/**
 * A refusal (the note cannot be reversed, or already was), or figures that changed since they were
 * shown, block the dialog in place.
 */
const {
    message: submitError,
    type: submitErrorType,
    report: reportSubmitError,
    warn: warnSubmit,
    clear: clearSubmitError
} = useBlockingError();

/**
 * Whether the reversal is on its way, so the button spins and cannot be pressed twice.
 */
const submitting = ref(false);

const { readError, pendingReads, submitButton, readDocuments, startPress, isLive, refocusAfter } =
    useDocumentWindow(open, 'reverse-credit-note-dialog.read-failed');

/**
 * The documents on screen. They start from the page's; from then on only this window's reads change
 * them.
 */
const rows = ref<OrderDocument[]>([]);

/**
 * @param list - A read of the order's documents.
 * @returns The row of the note this window is for.
 */
const rowIn = (list: OrderDocument[]) => list.find(({ id }) => id === note?.id);

/**
 * @param list - A read of the order's documents.
 * @returns The notes crediting a product that the window's note credits twice, oldest first.
 */
const creditingNotesIn = (list: OrderDocument[]) => {
    const duplicated = new Set(rowIn(list)?.duplicate?.units.map(({ productId }) => productId));
    return earlierNotesOf(list).filter(({ goods }) =>
        goods?.some(({ productId }) => duplicated.has(productId))
    );
};

/**
 * Everything the window says from a read, to tell whether a later one says the same.
 *
 * @param list - A read of the order's documents.
 * @returns The figures as one string.
 */
const figuresIn = (list: OrderDocument[]) => {
    const row = rowIn(list);
    return JSON.stringify([
        row?.duplicate,
        row?.issueAgain,
        row?.issueAgainAmount,
        row?.accountantFirst,
        creditingNotesIn(list).map(({ id }) => id)
    ]);
};

/**
 * The window's note as last seen still reversible: the figures the page keeps after the reversal.
 */
let lastReversible: OrderDocument | undefined;

/**
 * A new row (another note, or the page read the documents again) starts it over. Opening the same
 * row again does not: the window's last read is newer than what the page holds.
 */
watch(
    () => note,
    (picked) => {
        lastReversible = picked;
    }
);

const row = computed(() => rowIn(rows.value));

const creditingNotes = computed(() => creditingNotesIn(rows.value));

const issueAgain = computed(() => (row.value ? issueAgainSentences(row.value, t) : []));

/**
 * @param fresh - What a read answered.
 */
const show = (fresh: OrderDocument[]) => {
    rows.value = fresh;
    const seen = rowIn(fresh);
    if (seen?.reversible) lastReversible = seen;
};

/**
 * Starts without a stale refusal each time the dialog opens, and reads the documents again.
 */
watch(open, (isOpen) => {
    if (!isOpen) return;
    clearSubmitError();
    rows.value = documents;
    return readDocuments(orderId, show);
});

/**
 * Reads the documents once more, then reverses the note. Figures that are not those on screen stop
 * the press. A note no longer reversible is sent as it is: after a lost answer the server replays
 * its success, otherwise it refuses with the reason.
 *
 * @returns A promise resolving once the dialog is closed, or what stopped it is shown.
 */
const submit = () => {
    if (!note) return;
    clearSubmitError();
    readError.value = undefined;
    submitting.value = true;
    const press = startPress();
    // Taken now: the window can be closed and opened on another note before the answers arrive.
    const picked = note;
    const target = orderId;
    const kindWords = words.value;
    const shown = figuresIn(rows.value);
    return readDocuments(target, show)
        .then((fresh) => {
            if (!fresh || !isLive(press)) return;
            if (rowIn(fresh)?.reversible && figuresIn(fresh) !== shown) {
                warnSubmit(t('reverse-credit-note-dialog.figures-changed'));
                return;
            }
            const reversedRow = lastReversible ?? picked;
            return ordersStore
                .reverseCreditNote(target, picked.id)
                .then(() => {
                    addMessage(t(`${kindWords}.success`));
                    if (isLive(press)) open.value = false;
                    emit('reversed', target, reversedRow);
                })
                .catch((error: unknown) => {
                    // A window closed meanwhile shows nothing, but the failure is still reported.
                    if (isLive(press)) reportSubmitError(error);
                    else useObservabilityStore().captureException(error);
                });
        })
        .finally(() => {
            submitting.value = false;
            return refocusAfter(press);
        });
};
</script>

<template>
    <DialogShell v-slot="{ titleId }" v-model="open" :max-width="DIALOG_MAX_WIDTH.form">
        <v-card class="p-6" data-test="reverse-credit-note-dialog">
            <h2 :id="titleId" class="mb-1 text-lg font-semibold">
                {{ t(`${words}.title`, { number: note?.number ?? '' }) }}
            </h2>
            <p class="mb-3 text-sm">{{ t(`${words}.note`) }}</p>
            <div
                v-if="row?.accountantFirst?.length"
                class="mb-3 text-sm"
                data-test="reverse-credit-note-accountant"
            >
                <p class="font-semibold">
                    {{ t('reverse-credit-note-dialog.accountant-first.lead') }}
                </p>
                <ul class="list-disc pl-5">
                    <li v-for="reason in row.accountantFirst" :key="reason">
                        {{ t(`reverse-credit-note-dialog.accountant-first.${reason}`) }}
                    </li>
                </ul>
            </div>
            <template v-if="row?.duplicate">
                <div class="mb-3 text-sm" data-test="reverse-credit-note-counts">
                    <p v-for="unit in row.duplicate.units" :key="unit.productId">
                        {{ t('reverse-credit-note-dialog.duplicate.units', unit) }}
                    </p>
                </div>
                <div class="mb-3 text-sm" data-test="reverse-credit-note-notes">
                    <h3 class="font-semibold">{{ t('credit-note-dialog.earlier-notes') }}</h3>
                    <ul class="list-disc pl-5">
                        <li v-for="credit in creditingNotes" :key="credit.id">
                            {{ earlierNoteText(credit, t) }}
                        </li>
                    </ul>
                </div>
                <div class="mb-3 text-sm" data-test="reverse-credit-note-stop">
                    <p v-for="unit in row.duplicate.units" :key="unit.productId">
                        {{ t('reverse-credit-note-dialog.duplicate.stop', unit) }}
                    </p>
                </div>
            </template>
            <div
                v-if="issueAgain.length > 0"
                class="mb-3 text-sm"
                data-test="reverse-credit-note-issue-again"
            >
                <p class="font-semibold">
                    {{
                        t('reverse-credit-note-dialog.issue-again-title', {
                            number: note?.number ?? ''
                        })
                    }}
                </p>
                <p v-for="sentence in issueAgain" :key="sentence">{{ sentence }}</p>
            </div>
            <p class="mb-3 text-sm" data-test="reverse-credit-note-read-first">
                {{ t('reverse-credit-note-dialog.read-first') }}
            </p>
            <GoodwillVatWarning v-if="!row?.duplicate" :until="goodwillVatUntil" />
            <InlineErrorAlert
                :message="submitError"
                :type="submitErrorType"
                class="mt-2"
                data-test="reverse-credit-note-error"
            />
            <InlineErrorAlert
                :message="readError"
                class="mt-2"
                data-test="reverse-credit-note-read-error"
            />
            <div class="mt-4 flex flex-wrap justify-end gap-2">
                <v-btn variant="text" @click="open = false">{{ t('generic.cancel') }}</v-btn>
                <v-btn
                    ref="submitButton"
                    color="primary"
                    data-test="reverse-credit-note-submit"
                    :disabled="submitting || pendingReads > 0"
                    :loading="submitting"
                    @click="submit"
                >
                    {{ t(`${words}.button-submit`) }}
                </v-btn>
            </div>
        </v-card>
    </DialogShell>
</template>
