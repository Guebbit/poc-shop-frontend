/**
 * @module
 * Cart line-quantity composable. Debounces per-product stepper clicks into one
 * trailing API call each, while a local `pending` map answers the visitor's own
 * last click so the UI never waits on the round trip. `isStepPending` says when a
 * step has not been answered yet, so checkout can wait for it.
 */
import { computed, ref, shallowRef } from 'vue';
import { debounce } from 'lodash-es';
import { steppedQuantity } from '../domain';

/**
 * Stepping a cart line's quantity without racing the API.
 *
 * ── The bug this exists to remove ────────────────────────────────────────────────────────────
 * Calling the store's `updateCartItem` on every click races itself: the store replaces the whole
 * local cart with each response, so three quick clicks on `+` put three requests in flight — for
 * 2, 3 and 4 — and the cart shows whichever the server answers LAST. Nothing orders those
 * responses, so the wrong number appears only under a slow connection, which is the one place it
 * matters and the one place nobody looks.
 *
 * Debouncing fixes it by removing the concurrency rather than trying to order it: the clicks
 * accumulate locally and exactly one request goes out, carrying the number the visitor stopped on.
 * Per product, because two lines stepped in the same breath are two independent changes and must
 * not cancel each other.
 *
 * ── Why the visitor cannot feel the delay ────────────────────────────────────────────────────
 * `quantityOf` answers the pending number while one is outstanding, so the figure on screen
 * follows the click and not the round trip. Without that half, debouncing would just be latency.
 *
 * @param update - Sends the new quantity. The store's `updateCartItem`.
 * @param onError - Reports a failed send. The view's toast.
 * @param delayMs - How long a line's clicks accumulate before the request goes out.
 * @returns The line-quantity API the view binds to.
 */
export const useLineQuantity = (
    update: (productId: string, quantity: number) => Promise<unknown>,
    onError: (error: unknown) => void,
    delayMs = 400
) => {
    /**
     * Quantities the visitor has stepped to and the API has not been told about yet. Each click
     * stores a new object, so a sender can tell its own click from a later one for the same number.
     * Shallow: a deep ref would wrap the objects and break that comparison.
     */
    const pending = shallowRef<Partial<Record<string, { quantity: number }>>>({});

    /**
     * The debounced senders, one per product, created on first use and kept for the page's life.
     *
     * A plain `Map` rather than a ref: nothing renders from it, and a reactive one would re-render
     * every line each time a timer was created.
     */
    const senders = new Map<string, ReturnType<typeof debounce<() => void>>>();

    /**
     * How many sends are on the wire. `pending` alone cannot say: with two requests out for one
     * line, the answer to the newer one clears its entry while the older is still unanswered.
     */
    const sending = ref(0);

    /**
     * Whether any step still waits for its debounce or for the server's answer. A failed send, an
     * offline one included, ends it too.
     */
    const isStepPending = computed(
        () => sending.value > 0 || Object.keys(pending.value).length > 0
    );

    /**
     * Drops a line's pending entry without touching its timer.
     */
    const forgetPending = (productId: string) => {
        const { [productId]: _sent, ...rest } = pending.value;
        pending.value = rest;
    };

    /**
     * @param productId - The line.
     * @param stored - The quantity the store currently holds for it.
     * @returns What the line should display: the visitor's own last click while one is
     *  outstanding, the server's number the rest of the time.
     */
    const quantityOf = (productId: string, stored: number) =>
        pending.value[productId]?.quantity ?? stored;

    /**
     * @param productId - The line to send.
     * @returns That line's debounced sender.
     */
    const senderFor = (productId: string) => {
        const existing = senders.get(productId);
        if (existing) return existing;

        const send = debounce(() => {
            const step = pending.value[productId];
            if (step === undefined) return;
            sending.value += 1;
            void update(productId, step.quantity)
                .catch(onError)
                .finally(() => {
                    sending.value -= 1;
                    /*
                     * Only if no click came after the one sent, whatever number it asked for. A
                     * click made WHILE the request was in flight left its own step here, and
                     * clearing it would drop it — the debounce losing the very data it was added
                     * to protect.
                     */
                    if (pending.value[productId] === step) forgetPending(productId);
                });
        }, delayMs);

        senders.set(productId, send);
        return send;
    };

    /**
     * Moves one line by one step: on screen now, at the API shortly.
     *
     * @param productId - The line.
     * @param stored - The quantity the store currently holds for it.
     * @param step - `1` or `-1`.
     * @param quantityAvailable - How many can be bought now, the ceiling a raise stops at; absent is no limit.
     */
    const stepQuantity = (
        productId: string,
        stored: number,
        step: number,
        quantityAvailable?: number
    ) => {
        const next = steppedQuantity(quantityOf(productId, stored), step, quantityAvailable);
        pending.value = { ...pending.value, [productId]: { quantity: next } };
        senderFor(productId)();
    };

    /**
     * Forgets a line entirely, pending step and all.
     *
     * Called before a removal: a queued quantity for a line that no longer exists would fire after
     * the removal and put the line back.
     *
     * @param productId - The line being removed.
     */
    const forget = (productId: string) => {
        senders.get(productId)?.cancel();
        forgetPending(productId);
    };

    /**
     * Sends every outstanding step immediately. For unmount — FLUSH, never cancel.
     *
     * A step the visitor made and then navigated away from is a change they asked for and expect
     * to find when they come back; dropping it because the timer had 200ms left would be the
     * debounce losing data, which is the one thing it must never do.
     */
    const flushPending = () => {
        for (const send of senders.values()) send.flush();
    };

    /**
     * Hands every outstanding step to `send` and drops it, timers included — for `pagehide`.
     *
     * The page is going away, so a normal request would be canceled with it and a timer would
     * never fire. The caller's `send` must be one that survives the page (a keepalive request).
     *
     * @param send - delivers one line's quantity to the server
     */
    const sendPendingKeepalive = (send: (productId: string, quantity: number) => void) => {
        for (const [productId, step] of Object.entries(pending.value)) {
            if (step === undefined) continue;
            senders.get(productId)?.cancel();
            send(productId, step.quantity);
        }
        pending.value = {};
    };

    /**
     * Forgets every line's pending step: cancels every timer and drops the whole map.
     *
     * For "Clear cart" — a queued step for a line the clear is about to wipe would otherwise fire
     * afterward and put that line back into a cart the visitor just emptied.
     */
    const forgetAll = () => {
        for (const send of senders.values()) send.cancel();
        pending.value = {};
    };

    return {
        quantityOf,
        isStepPending,
        stepQuantity,
        forget,
        forgetAll,
        flushPending,
        sendPendingKeepalive
    };
};
