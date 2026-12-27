/**
 * @module
 * What the credit-note and reverse windows share around a press: the documents are read again on
 * opening and before sending, a press whose window was closed is dropped, and the focus goes back
 * to the button after a press that left the window open.
 */
import { nextTick, onBeforeUnmount, ref, watch } from 'vue';
import type { ComponentPublicInstance, Ref } from 'vue';
import { useI18n } from 'vue-i18n';
import { refocusIfLost } from '@/ui/composables/use-refocus.ts';
import { useObservabilityStore } from '@/infrastructure/observability/store.ts';
import type { OrderDocument } from '@types';
import { useOrdersStore } from '../store.ts';

/**
 * One window's reads and presses.
 *
 * @param open - The window's model: closing it drops the press.
 * @param readFailedKey - The message shown when a read fails.
 * @returns The read, the press's bookkeeping, and what the template binds.
 */
export const useDocumentWindow = (open: Ref<boolean>, readFailedKey: string) => {
    const { t } = useI18n();

    const ordersStore = useOrdersStore();

    /**
     * Says the documents could not be read.
     */
    const readError = ref<string>();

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
     * Reads the order's documents again. A failure leaves the window as it was and says so.
     *
     * @param orderId - Whose documents to read.
     * @param show - Puts the rows on screen; not called when a later read has started.
     * @returns The rows just read, or `undefined` when the read failed.
     */
    const readDocuments = (
        orderId: string,
        show: (rows: OrderDocument[]) => void
    ): Promise<OrderDocument[] | undefined> => {
        const read = ++latestRead;
        pendingReads.value += 1;
        return ordersStore
            .fetchDocuments(orderId)
            .then((rows) => {
                if (read === latestRead) show(rows);
                return rows;
            })
            .catch((error: unknown) => {
                useObservabilityStore().captureException(error);
                if (read === latestRead) readError.value = t(readFailedKey);
                return undefined;
            })
            .finally(() => {
                pendingReads.value -= 1;
            });
    };

    /**
     * Makes a new press the wanted one.
     *
     * @returns The press, for {@link isLive} and {@link refocusAfter}.
     */
    const startPress = (): symbol => {
        const press = Symbol('press');
        livePress = press;
        return press;
    };

    /**
     * Whether the window that made this press is still the one on screen.
     *
     * @param press - From {@link startPress}; `undefined` when the press sent nothing.
     * @returns `true` until the window closes or another press starts.
     */
    const isLive = (press: symbol | undefined): boolean =>
        press !== undefined && livePress === press;

    /**
     * Hands the focus back to the button, after the update so the button is live again. A window
     * closed meanwhile takes no focus.
     *
     * @param press - The press that finished.
     * @returns A promise resolving once done.
     */
    const refocusAfter = (press: symbol | undefined) =>
        nextTick(() => {
            if (!isLive(press)) return;
            // Narrowing cast: a Vuetify button's root element is the native `<button>`.
            refocusIfLost(submitButton.value?.$el as HTMLElement | undefined);
        });

    watch(open, (isOpen) => {
        if (isOpen) readError.value = undefined;
        else livePress = undefined;
    });

    onBeforeUnmount(() => {
        livePress = undefined;
    });

    return {
        readError,
        pendingReads,
        submitButton,
        readDocuments,
        startPress,
        isLive,
        refocusAfter
    };
};
