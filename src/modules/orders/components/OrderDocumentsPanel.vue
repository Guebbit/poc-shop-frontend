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
 * Staff's view of an order's tax documents with their e-invoice status, "Send again" for an invoice
 * the network never issued, "Reverse" where the server allows it, and the two staff actions: issue a
 * credit note by hand, fix a line's VAT category. The list is read again when the order's documents
 * change (a correction reissues the invoice a moment after its answer). After a reversal that leaves
 * something to issue again, a notice says what, until "Done"; leaving the page loses it.
 * @see docs/modules/orders.md#reverse
 */
import { computed, nextTick, ref, useId, watch } from 'vue';
import type { ComponentPublicInstance } from 'vue';
import { useI18n } from 'vue-i18n';
import { storeToRefs } from 'pinia';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import { useSessionStore } from '@/infrastructure/session.ts';
import { formatCurrency, formatDate } from '@/infrastructure/utils/formatters.ts';
import { useBlockingError } from '@/infrastructure/utils/use-blocking-error.ts';
import { refocusIfLost } from '@/ui/composables/use-refocus.ts';
import InlineErrorAlert from '@/ui/molecules/InlineErrorAlert.vue';
import { useOrderRefund } from '@/modules/payments';
import type { OrderDocument } from '@types';
import { useOrdersStore } from '../store.ts';
import { issueAgainSentences } from '../issue-again.ts';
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

/**
 * The reversed note that still leaves something to issue again by hand, with the figures of its
 * press.
 */
const toIssueAgain = ref<OrderDocument>();

const issueAgain = computed(() =>
    toIssueAgain.value ? issueAgainSentences(toIssueAgain.value, t) : []
);

/**
 * The notice, which takes the focus once the reload has removed the pressed Reverse button.
 */
const notice = ref<ComponentPublicInstance>();

const noticeTitleId = useId();

/**
 * Where the focus goes once "Done" has removed the notice.
 */
const creditNoteButton = ref<ComponentPublicInstance>();

/**
 * Set by a reversal for the read it causes.
 */
let focusNotice = false;

watch(
    () => orderId,
    () => {
        toIssueAgain.value = undefined;
    }
);

watch(
    () => [orderId, documentsRevision.value],
    () => {
        const focus = focusNotice;
        focusNotice = false;
        return load().then(() =>
            nextTick(() => {
                // Narrowing cast: a Vuetify alert's root element is a native element.
                if (focus) refocusIfLost(notice.value?.$el as HTMLElement | undefined);
            })
        );
    },
    { immediate: true }
);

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
 * A credit note was issued or reversed, or a line's VAT category fixed: each changes the documents,
 * the page's note lists and its history, so all of them read again.
 */
const rereadPage = () => {
    ordersStore.documentsRevision += 1;
};

/**
 * A note was reversed: the notice says what is left to issue, and the page reads again. An answer
 * for an order the page has left says nothing here.
 *
 * @param reversedOrderId - The order the note belongs to.
 * @param note - The reversed note, with the figures of its press.
 */
const onReversed = (reversedOrderId: string, note: OrderDocument) => {
    if (reversedOrderId === orderId) {
        focusNotice = issueAgainSentences(note, t).length > 0;
        toIssueAgain.value = focusNotice ? note : undefined;
    }
    rereadPage();
};

/**
 * "Done": the notice goes, and the focus its button held moves to "Issue credit note".
 *
 * @returns A promise resolving once the focus is placed.
 */
const dismissNotice = () => {
    toIssueAgain.value = undefined;
    return nextTick(() => {
        // Narrowing cast: a Vuetify button's root element is the native `<button>`.
        refocusIfLost(creditNoteButton.value?.$el as HTMLElement | undefined);
    });
};

/**
 * A credit note was issued by hand: a notice that asked for one thing has had it.
 */
const onIssued = () => {
    if (issueAgain.value.length === 1) toIssueAgain.value = undefined;
    rereadPage();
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
        <v-alert
            v-if="issueAgain.length > 0"
            ref="notice"
            type="info"
            density="compact"
            class="mt-3"
            role="group"
            tabindex="-1"
            :aria-labelledby="noticeTitleId"
            data-test="order-issue-again"
        >
            <p :id="noticeTitleId" class="font-semibold">
                {{
                    t('reverse-credit-note-dialog.issue-again-title', {
                        number: toIssueAgain?.number ?? ''
                    })
                }}
            </p>
            <p v-for="sentence in issueAgain" :key="sentence">{{ sentence }}</p>
            <v-btn variant="outlined" class="mt-2" @click="dismissNotice">
                {{ t('order-documents.button-done') }}
            </v-btn>
        </v-alert>
        <div v-if="canCredit && documents.length > 0" class="mt-3 flex flex-wrap gap-2">
            <v-btn
                ref="creditNoteButton"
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
            :documents="documents"
            :goodwill-vat-until="goodwillVatUntil"
            @issued="onIssued"
        />
        <ReverseCreditNoteDialog
            v-if="canCredit"
            v-model="reverseOpen"
            :order-id="orderId"
            :note="reversing"
            :documents="documents"
            :goodwill-vat-until="goodwillVatUntil"
            @reversed="onReversed"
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
