<script lang="ts">
/**
 * Named component block: gives the SFC a stable `name` for devtools/`<KeepAlive>`,
 * required alongside `<script setup>` since the latter cannot declare one itself.
 */
export default {
    name: 'OrderDocumentsPanel'
};
</script>

<script setup lang="ts">
/**
 * @module
 * Staff's view of an order's tax documents (invoice, credit and debit notes, sale, credit and debit
 * records) with their e-invoice status, "Send again" for an invoice the network never issued, "Reverse"
 * on a credit note the server says can be reversed, and the two staff actions on the order: issue a
 * credit note by hand, fix a line's VAT category. The list is read again
 * when the order's documents change (a correction reissues the invoice a moment after its answer).
 */
import { computed, ref, watch } from 'vue';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import { useSessionStore } from '@/infrastructure/session.ts';
import { formatCurrency, formatDate } from '@/infrastructure/utils/formatters.ts';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import { useOrderRefund } from '@/modules/payments';
import type { OrderDocument } from '@types';
import { useOrdersStore } from '../store.ts';
import CreditNoteDialog from './CreditNoteDialog.vue';
import LineCategoryDialog from './LineCategoryDialog.vue';
import ReverseCreditNoteDialog from './ReverseCreditNoteDialog.vue';

/**
 * The order and its lines, by product.
 */
const { orderId, lines } = defineProps<{
    orderId: string;
    lines: { productId: string; title: string; quantity: number }[];
}>();

const { t } = useI18n();

const { addMessage } = useNotificationsStore();

const session = useSessionStore();

const ordersStore = useOrdersStore();

const { documentsRevision } = storeToRefs(ordersStore);

/**
 * The payment's last day for a goodwill note to carry its VAT back.
 */
const { goodwillVatUntil } = useOrderRefund(computed(() => orderId));

/**
 * The documents, oldest first.
 */
const documents = ref<OrderDocument[]>([]);

/**
 * Which document is being sent again, so only that row's button spins.
 */
const sendingId = ref<string>();

const { message: sendError, report: reportSendError, clear: clearSendError } = useBlockingError();

const { message: loadError, report: reportLoadError, clear: clearLoadError } = useBlockingError();

/**
 * Reads the documents. A failed read says so, and does not read as "no documents".
 *
 * @returns A promise resolving once the list is replaced.
 */
const load = () => {
    clearLoadError();
    return ordersStore
        .fetchDocuments(orderId)
        .then((items) => {
            documents.value = items;
        })
        .catch((error: unknown) => {
            documents.value = [];
            reportLoadError(error);
        });
};

watch(() => [orderId, documentsRevision.value], load, { immediate: true });

/**
 * Sends one document to the e-invoice network again, with the same number and date.
 *
 * @param document - The row the staff member picked.
 * @returns A promise resolving once the list shows the new status.
 */
const sendAgain = (document: OrderDocument) => {
    sendingId.value = document.id;
    clearSendError();
    return ordersStore
        .sendDocument(orderId, document.id)
        .then(() => {
            addMessage(t('order-documents.sent-again'));
            return load();
        })
        .catch((error: unknown) => reportSendError(error))
        .finally(() => {
            sendingId.value = undefined;
        });
};

/**
 * The status text of a document's e-invoice transmission, absent for a document that is not sent.
 *
 * @param document - The row.
 * @returns The status in words, with the network's reason when it was rejected.
 */
const transmissionText = (document: OrderDocument): string | undefined => {
    const { transmission } = document;
    if (!transmission) return undefined;
    return transmission.status === 'rejected' && transmission.rejectionReason
        ? t('order-documents.status-rejected-with-reason', { reason: transmission.rejectionReason })
        : t(`order-documents.status-${transmission.status}`);
};

const creditNoteOpen = ref(false);

const lineCategoryOpen = ref(false);

/**
 * The credit note the Reverse dialog is for. Kept after a close: an answer still on its way is
 * worded by it, and the closing dialog keeps its title.
 */
const reversing = ref<OrderDocument>();

const reverseOpen = ref(false);

/**
 * Opens the Reverse dialog on one row.
 *
 * @param note - The credit note or record to reverse.
 */
const startReversal = (note: OrderDocument) => {
    reversing.value = note;
    reverseOpen.value = true;
};

/**
 * The notes refunds issued by themselves: the credit note dialog shows them, so staff do not
 * credit the same money twice.
 */
const refundNotes = computed(() => documents.value.filter(({ reason }) => reason === 'refund'));

/**
 * A credit note was issued or reversed, or a line's VAT category fixed: each changes the documents,
 * the page's note lists and its history, so all of them read again.
 */
const rereadPage = () => {
    ordersStore.documentsRevision += 1;
};

const canCredit = computed(() => session.can('create', 'CreditNote'));

const canSend = computed(() => session.can('updateAll', 'Order'));
</script>

<template>
    <section class="w-full" data-test="order-documents">
        <h3 class="mb-2 text-base font-semibold">{{ t('order-documents.title') }}</h3>
        <ul v-if="documents.length > 0" class="flex flex-col gap-2">
            <li
                v-for="document in documents"
                :key="document.id"
                class="flex flex-wrap items-center gap-2"
                data-test="order-document-row"
            >
                <span class="text-sm">
                    {{
                        t('order-documents.row', {
                            kind: t(`order-documents.kind-${document.kind}`),
                            number: document.number,
                            date: formatDate(document.issuedAt),
                            amount: formatCurrency(document.grandTotal, document.currency)
                        })
                    }}
                </span>
                <span
                    v-if="transmissionText(document)"
                    class="text-sm opacity-muted"
                    data-test="order-document-status"
                >
                    {{ transmissionText(document) }}
                </span>
                <v-btn
                    v-if="document.reversible && canCredit"
                    variant="tonal"
                    color="tertiary"
                    data-test="order-document-reverse"
                    @click="startReversal(document)"
                >
                    {{ t('order-documents.button-reverse') }}
                </v-btn>
                <v-btn
                    v-if="document.sendable && canSend"
                    variant="tonal"
                    color="tertiary"
                    data-test="order-document-send"
                    :disabled="sendingId !== undefined"
                    :loading="sendingId === document.id"
                    @click="sendAgain(document)"
                >
                    {{ t('order-documents.button-send-again') }}
                </v-btn>
            </li>
        </ul>
        <p v-else-if="!loadError" class="text-sm opacity-muted" data-test="order-documents-empty">
            {{ t('order-documents.empty') }}
        </p>
        <InlineErrorAlert
            :message="loadError"
            class="mt-2"
            data-test="order-documents-load-error"
        />
        <InlineErrorAlert :message="sendError" class="mt-2" data-test="order-document-send-error" />
        <div v-if="canCredit && documents.length > 0" class="mt-3 flex flex-wrap gap-2">
            <v-btn
                variant="tonal"
                color="tertiary"
                data-test="order-issue-credit-note"
                @click="creditNoteOpen = true"
            >
                {{ t('order-documents.button-credit-note') }}
            </v-btn>
            <v-btn
                variant="tonal"
                color="tertiary"
                data-test="order-fix-line-category"
                @click="lineCategoryOpen = true"
            >
                {{ t('order-documents.button-line-category') }}
            </v-btn>
        </div>
        <CreditNoteDialog
            v-if="canCredit"
            v-model="creditNoteOpen"
            :order-id="orderId"
            :lines="lines"
            :refund-notes="refundNotes"
            :goodwill-vat-until="goodwillVatUntil"
            @issued="rereadPage"
        />
        <ReverseCreditNoteDialog
            v-if="canCredit"
            v-model="reverseOpen"
            :order-id="orderId"
            :note="reversing"
            :goodwill-vat-until="goodwillVatUntil"
            @reversed="rereadPage"
        />
        <LineCategoryDialog
            v-if="canCredit"
            v-model="lineCategoryOpen"
            :order-id="orderId"
            :lines="lines"
            @fixed="rereadPage"
        />
    </section>
</template>
