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
 * Staff reversing one credit note: a numbered debit note cancels it and the invoice has again what
 * the note took off it. It serves a goodwill note and a credit record alike, so it is not named
 * after goodwill; on a sale record it words the documents as records. It gives no repair steps,
 * having only the note's row: it points at the to-do of a refused VAT category fix. Past the
 * payment's goodwill VAT window the same warning as the credit-note dialog shows, never a block.
 */
import { DIALOG_MAX_WIDTH } from '@/ui/organisms/dialog-width.ts';
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import DialogShell from '@/ui/organisms/DialogShell.vue';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import { GoodwillVatWarning } from '@/modules/payments';
import type { OrderDocument } from '@types';
import { useOrdersStore } from '../store.ts';

/**
 * Whether the dialog is open.
 */
const open = defineModel<boolean>({ default: false });

/**
 * The order, the credit note's row, and the payment's last day for a goodwill note to carry its VAT back.
 */
const { orderId, note, goodwillVatUntil } = defineProps<{
    orderId: string;
    note: OrderDocument | undefined;
    goodwillVatUntil?: string | undefined;
}>();

/**
 * Emitted once the note was reversed, so the page reads the documents again.
 */
const emit = defineEmits<
    /**
     * A credit note was reversed.
     */
    (event: 'reversed') => void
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
 * A refusal (the note cannot be reversed, or already was) blocks the dialog in place.
 */
const {
    message: submitError,
    report: reportSubmitError,
    clear: clearSubmitError
} = useBlockingError();

/**
 * Whether the reversal is on its way, so the button spins and cannot be pressed twice.
 */
const submitting = ref(false);

/**
 * Starts without a stale refusal each time the dialog opens.
 */
watch(open, (isOpen) => {
    if (isOpen) clearSubmitError();
});

/**
 * Reverses the note.
 *
 * @returns A promise resolving once the dialog is closed or the refusal shown.
 */
const submit = () => {
    if (!note) return;
    clearSubmitError();
    submitting.value = true;
    return ordersStore
        .reverseCreditNote(orderId, note.id)
        .then(() => {
            addMessage(t(`${words.value}.success`));
            open.value = false;
            emit('reversed');
        })
        .catch((error: unknown) => reportSubmitError(error))
        .finally(() => {
            submitting.value = false;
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
            <p class="mb-3 text-sm" data-test="reverse-credit-note-read-first">
                {{ t('reverse-credit-note-dialog.read-first') }}
            </p>
            <GoodwillVatWarning :until="goodwillVatUntil" />
            <InlineErrorAlert
                :message="submitError"
                class="mt-2"
                data-test="reverse-credit-note-error"
            />
            <div class="mt-4 flex justify-end gap-2">
                <v-btn variant="text" @click="open = false">{{ t('generic.cancel') }}</v-btn>
                <v-btn
                    color="primary"
                    data-test="reverse-credit-note-submit"
                    :disabled="submitting"
                    :loading="submitting"
                    @click="submit"
                >
                    {{ t(`${words}.button-submit`) }}
                </v-btn>
            </div>
        </v-card>
    </DialogShell>
</template>
