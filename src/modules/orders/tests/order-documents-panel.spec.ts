/**
 * @module
 * Staff's tax-document panel on the order page: the list with each e-invoice status, "Send again"
 * only where the server says it would work, and the three actions that write (a credit note by
 * hand, its reversal, a line's VAT category). The store's own calls are spied: what is proven is
 * what the panel and its dialogs send and show.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { ref } from 'vue';
import CreditNoteDialog from '../components/CreditNoteDialog.vue';
import OrderDocumentsPanel from '../components/OrderDocumentsPanel.vue';
import ReverseCreditNoteDialog from '../components/ReverseCreditNoteDialog.vue';
import { useOrdersStore } from '../store.ts';
import { useProductsStore } from '@/modules/products';
import { useSessionStore } from '@/infrastructure/session.ts';
import { useObservabilityStore } from '@/infrastructure/observability/store.ts';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { signInForTest } from '../../../../tests/support/unit/fake-session.ts';
import { aProblem } from '../../../../tests/support/unit/fixtures.ts';
import type { CreditNoteSummary, OrderDocument, ProductTaxOptions } from '@types';

wireModulesIntoCore();

/** The payment's last day for a goodwill note to carry its VAT back, set by each case. */
const mockGoodwillVatUntil = ref<string | undefined>();

vi.mock('@/modules/payments', async () => ({
    // The real warning: what it shows past the day is part of the dialog under test.
    GoodwillVatWarning: await vi
        .importActual<{ default: object }>('@/modules/payments/components/GoodwillVatWarning.vue')
        .then((module) => module.default),
    useOrderRefund: () => ({ goodwillVatUntil: mockGoodwillVatUntil })
}));

/** What `issueCreditNote` answers. */
const CREDIT_NOTE: CreditNoteSummary = {
    id: 'cn1',
    kind: 'credit_note',
    number: 'CN-1',
    issuedAt: '2026-03-03T10:00:00.000Z',
    currency: 'EUR',
    grandTotal: '10.00',
    reason: 'return'
};

/**
 * Stands in for Vuetify's `v-select`: a real teleported overlay is unrelated to what this suite
 * proves, a plain `<select>` carries the same model and `items`.
 */
const V_SELECT_STUB = {
    props: ['modelValue', 'items'],
    emits: ['update:modelValue'],
    template:
        '<select :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)">' +
        '<option value="" />' +
        '<option v-for="item in items" :key="item.value" :value="item.value">{{ item.title }}</option>' +
        '</select>'
};

/** Two lines of the order. */
const LINES = [
    { productId: 'p1', title: 'Widget', quantity: 3 },
    { productId: 'p2', title: 'Gadget', quantity: 1 }
];

/** An accepted invoice and a rejected one the network never issued. */
const INVOICE: OrderDocument = {
    id: 'd1',
    kind: 'invoice',
    number: 'INV-1',
    issuedAt: '2026-03-01T10:00:00.000Z',
    currency: 'EUR',
    grandTotal: '122.00',
    transmission: { status: 'accepted', attempts: 1 },
    sendable: false,
    reversible: false
};

/** A goodwill credit note the server says staff may reverse, and the debit note that reverses it. */
const GOODWILL: OrderDocument = {
    id: 'cn1',
    kind: 'credit_note',
    number: 'CN-1',
    issuedAt: '2026-03-03T10:00:00.000Z',
    currency: 'EUR',
    grandTotal: '20.00',
    reason: 'goodwill',
    goods: [],
    reversed: false,
    sendable: false,
    reversible: true
};

const DEBIT: OrderDocument = {
    id: 'dn1',
    kind: 'debit_note',
    number: 'INV-3',
    issuedAt: '2026-03-04T10:00:00.000Z',
    currency: 'EUR',
    grandTotal: '20.00',
    sendable: false,
    reversible: false
};

/** The credit note a refund issued by itself, and one on a sale record order. */
const REFUND_NOTE: OrderDocument = {
    ...GOODWILL,
    id: 'cn2',
    number: 'CN-2',
    issuedAt: '2026-03-05T10:00:00.000Z',
    grandTotal: '15.00',
    reason: 'refund',
    reversible: false
};

const REFUND_RECORD: OrderDocument = {
    ...REFUND_NOTE,
    id: 'cr1',
    kind: 'credit_record',
    number: 'SR-1-2',
    issuedAt: '2026-03-06T10:00:00.000Z',
    grandTotal: '5.00',
    goods: [
        { productId: 'p1', title: 'Widget', units: 2 },
        { productId: 'p2', title: 'Gadget', units: 1 }
    ]
};

/** A note staff issued by hand for one returned Widget. */
const HAND_RETURN: OrderDocument = {
    ...GOODWILL,
    id: 'cn3',
    number: 'CN-3',
    issuedAt: '2026-03-07T10:00:00.000Z',
    grandTotal: '30.00',
    reason: 'return',
    goods: [{ productId: 'p1', title: 'Widget', units: 1 }],
    reversible: false
};

/** A second note by hand for one more Widget. */
const HAND_RETURN_AGAIN: OrderDocument = { ...HAND_RETURN, id: 'cn6', number: 'CN-6' };

/** An invoice correction and a reversed note, both naming a Widget: neither counts as credited. */
const CORRECTION: OrderDocument = {
    ...HAND_RETURN,
    id: 'cn4',
    number: 'CN-4',
    reason: 'correction'
};

const REVERSED: OrderDocument = { ...HAND_RETURN, id: 'cn5', number: 'CN-5', reversed: true };

const REJECTED: OrderDocument = {
    id: 'd2',
    kind: 'invoice',
    number: 'INV-2',
    issuedAt: '2026-03-02T10:00:00.000Z',
    currency: 'EUR',
    grandTotal: '10.00',
    transmission: {
        status: 'rejected',
        rejectionKind: 'never_issued',
        rejectionReason: 'Wrong address',
        attempts: 2
    },
    sendable: true,
    reversible: false
};

/**
 * Signs in with the given abilities.
 *
 * @param abilities - The tenant abilities the account holds.
 */
const signIn = (abilities: [string, string][]) => {
    signInForTest();
    useSessionStore().viewer = { id: 'op', email: 'op@example.com', role: 'admin' };
    useSessionStore().setAbilities({ tenant: abilities, platform: [] });
};

/**
 * Mounts the panel with the documents the store will answer, the dialogs' `v-dialog` stubbed to
 * always render their content.
 *
 * @param documents - What `fetchDocuments` answers.
 * @param failure - When given, `fetchDocuments` fails with it instead.
 * @returns The wrapper and the store.
 */
const mountPanel = (documents: OrderDocument[] = [INVOICE, REJECTED], failure?: Error) => {
    const store = useOrdersStore();
    const read = vi.spyOn(store, 'fetchDocuments');
    if (failure) read.mockRejectedValue(failure);
    else read.mockResolvedValue(documents);
    const wrapper = mount(OrderDocumentsPanel, {
        props: { orderId: 'o1', lines: LINES },
        global: {
            plugins: [vuetify, i18n],
            stubs: { VDialog: { template: '<div><slot /></div>' }, VSelect: V_SELECT_STUB }
        }
    });
    return flushPromises().then(() => ({ wrapper, store }));
};

beforeEach(() => {
    setActivePinia(createPinia());
    mockGoodwillVatUntil.value = undefined;
    return loadLocale('en');
});

describe('the documents list', () => {
    it('shows each document with its number and e-invoice status', () => {
        signIn([['readAll', 'Payment']]);

        return mountPanel().then(({ wrapper }) => {
            const rows = wrapper.findAll('[data-test=order-document-row]');
            expect(rows).toHaveLength(2);
            expect(rows[0]?.text()).toContain('Invoice INV-1');
            expect(rows[0]?.text()).toContain('Accepted by the e-invoice network');
            expect(rows[1]?.text()).toContain('Rejected by the e-invoice network: Wrong address');
        });
    });

    it('says the read failed, and not that there are no documents', () => {
        signIn([['readAll', 'Payment']]);

        return mountPanel([], new Error('boom')).then(({ wrapper }) => {
            expect(wrapper.find('[data-test=order-documents-load-error]').exists()).toBe(true);
            expect(wrapper.find('[data-test=order-documents-empty]').exists()).toBe(false);
        });
    });

    it('offers "Send again" on the sendable row only, and sends that document', () => {
        signIn([['updateAll', 'Order']]);

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'sendDocument').mockResolvedValue(INVOICE);
            const buttons = wrapper.findAll('[data-test=order-document-send]');
            expect(buttons).toHaveLength(1);
            return buttons[0]
                ?.trigger('click')
                .then(flushPromises)
                .then(() => {
                    expect(store.sendDocument).toHaveBeenCalledWith('o1', 'd2');
                    // Read again to show the new status.
                    expect(store.fetchDocuments).toHaveBeenCalledTimes(2);
                });
        });
    });

    it('says so when no document was issued, and offers no staff action', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel([]).then(({ wrapper }) => {
            expect(wrapper.find('[data-test=order-documents-empty]').exists()).toBe(true);
            expect(wrapper.find('[data-test=order-issue-credit-note]').exists()).toBe(false);
        });
    });
});

describe('issuing a credit note by hand', () => {
    it('offers the actions only to whoever may create a credit note', () => {
        signIn([['readAll', 'Payment']]);

        return mountPanel().then(({ wrapper }) => {
            expect(wrapper.find('[data-test=order-issue-credit-note]').exists()).toBe(false);
            expect(wrapper.find('[data-test=order-fix-line-category]').exists()).toBe(false);
        });
    });

    it('sends the returned goods with their quantities and the reason', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
            return wrapper
                .get('[data-test=credit-note-quantity-p1] input')
                .setValue('2')
                .then(() =>
                    wrapper.get('[data-test=credit-note-reason] textarea').setValue('Broken')
                )
                .then(() => wrapper.get('[data-test=credit-note-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    expect(store.issueCreditNote).toHaveBeenCalledWith('o1', {
                        reason: 'Broken',
                        goods: [{ productId: 'p1', quantity: 2 }]
                    });
                });
        });
    });

    it('refuses a note with no quantity and calls nothing', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'issueCreditNote');
            return wrapper
                .get('[data-test=credit-note-reason] textarea')
                .setValue('Broken')
                .then(() => wrapper.get('[data-test=credit-note-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    expect(store.issueCreditNote).not.toHaveBeenCalled();
                });
        });
    });

    it('sends a goodwill amount with a point as the decimal mark', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
            return wrapper
                .get('[data-test=credit-note-mode-goodwill] input')
                .setValue(true)
                .then(() =>
                    wrapper.get('[data-test=credit-note-goodwill-amount] input').setValue('12,50')
                )
                .then(() => wrapper.get('[data-test=credit-note-reason] textarea').setValue('Late'))
                .then(() => wrapper.get('[data-test=credit-note-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    expect(store.issueCreditNote).toHaveBeenCalledWith('o1', {
                        reason: 'Late',
                        goodwillAmount: '12.50'
                    });
                });
        });
    });

    it.each([
        ['past the payment’s VAT window', '2020-01-31', true],
        ['before the window ends', '2999-01-31', false],
        ['with no window', undefined, false]
    ])('shows the goodwill warning in the dialog only %s', (_name, until, shown) => {
        signIn([['create', 'CreditNote']]);
        mockGoodwillVatUntil.value = until;

        return mountPanel().then(({ wrapper }) =>
            wrapper
                .get('[data-test=credit-note-mode-goodwill] input')
                .setValue(true)
                .then(() => {
                    expect(wrapper.find('[data-test=goodwill-vat-warning]').exists()).toBe(shown);
                })
        );
    });

    it('blocks the dialog in place when the invoice had less left', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'issueCreditNote').mockRejectedValue(
                aProblem(422, [
                    { code: 'CREDIT_EXCEEDS_INVOICE', message: 'The invoice has less left.' }
                ])
            );
            return wrapper
                .get('[data-test=credit-note-quantity-p1] input')
                .setValue('3')
                .then(() =>
                    wrapper.get('[data-test=credit-note-reason] textarea').setValue('Broken')
                )
                .then(() => wrapper.get('[data-test=credit-note-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    expect(wrapper.get('[data-test=credit-note-error]').text()).toContain(
                        'The invoice has less left.'
                    );
                });
        });
    });
});

describe('what the credit-note dialog says about refunds', () => {
    it('tells staff to stop while a refund is still to be made', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel().then(({ wrapper }) => {
            expect(wrapper.get('[data-test=credit-note-stop]').text()).toBe(
                'If you still have to refund, stop: refund or receive the return, and the credit note is issued by itself. Use this only when no refund will follow.'
            );
            expect(wrapper.get('[data-test=credit-note-dialog]').text()).not.toContain(
                'refund on the payment'
            );
        });
    });
});

/** The wrapper of a mounted panel. */
type Panel = Awaited<ReturnType<typeof mountPanel>>['wrapper'];

/**
 * Opens the credit-note window, which reads the documents again.
 *
 * @param wrapper - The mounted panel.
 * @returns A promise resolving once the read settled or is held.
 */
const openWindow = (wrapper: Panel) =>
    wrapper.get('[data-test=order-issue-credit-note]').trigger('click').then(flushPromises);

/**
 * Closes the credit-note window by its Cancel button.
 *
 * @param wrapper - The mounted panel.
 * @returns A promise resolving once the window saw the close.
 */
const cancelWindow = (wrapper: Panel) =>
    wrapper
        .get('[data-test=credit-note-dialog]')
        .findAll('button')
        .find((button) => button.text() === 'Cancel')
        ?.trigger('click')
        .then(flushPromises);

/**
 * Presses the window's button.
 *
 * @param wrapper - The mounted panel.
 * @returns A promise resolving once everything that could settle has.
 */
const press = (wrapper: Panel) =>
    wrapper.get('[data-test=credit-note-dialog] form').trigger('submit').then(flushPromises);

/**
 * Fills the window for one returned Widget.
 *
 * @param wrapper - The mounted panel.
 * @returns A promise resolving once both fields hold their text.
 */
const fillGoods = (wrapper: Panel) =>
    wrapper
        .get('[data-test=credit-note-quantity-p1] input')
        .setValue('1')
        .then(() => wrapper.get('[data-test=credit-note-reason] textarea').setValue('Broken'));

/**
 * The listed notes, as text.
 *
 * @param wrapper - The mounted panel.
 * @returns One string per row.
 */
const listed = (wrapper: Panel) =>
    wrapper.findAll('[data-test=credit-note-earlier-note]').map((row) => row.text());

/**
 * The hint under a product's quantity field.
 *
 * @param wrapper - The mounted panel.
 * @param productId - The line's product.
 * @returns The hint's text.
 */
const hint = (wrapper: Panel, productId: string) =>
    wrapper.get(`[data-test=credit-note-quantity-${productId}] .v-messages`).text();

/**
 * Whether the window's button is disabled.
 *
 * @param wrapper - The mounted panel.
 * @returns `true` while it cannot be pressed.
 */
const isHeld = (wrapper: Panel) =>
    wrapper.get('[data-test=credit-note-submit]').attributes('disabled') !== undefined;

describe('the earlier notes in the credit-note window', () => {
    it('lists each note that still counts, with its source and products, oldest first', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper } = await mountPanel([
            INVOICE,
            GOODWILL,
            REVERSED,
            REFUND_NOTE,
            CORRECTION,
            REFUND_RECORD,
            HAND_RETURN
        ]);

        await openWindow(wrapper);

        expect(wrapper.get('[data-test=credit-note-earlier-notes] h3').text()).toBe(
            'Already credited on this order'
        );
        expect(listed(wrapper)).toEqual([
            'Credit note CN-1, 3/3/2026, €20.00, goodwill, by hand: no product named',
            'Credit note CN-2, 3/5/2026, €15.00, by a refund: no product named',
            'Credit record SR-1-2, 3/6/2026, €5.00, by a refund: 2 × Widget, 1 × Gadget',
            'Credit note CN-3, 3/7/2026, €30.00, returned goods, by hand: 1 × Widget'
        ]);
    });

    it('writes no list when no earlier note counts', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper } = await mountPanel([INVOICE, REVERSED, CORRECTION, DEBIT]);

        await openWindow(wrapper);

        expect(wrapper.find('[data-test=credit-note-earlier-notes]').exists()).toBe(false);
    });

    it.each([
        ['nothing credited', [REVERSED, CORRECTION], '3 bought'],
        ['one note', [HAND_RETURN, REVERSED], '3 bought, 1 already credited'],
        ['two notes', [HAND_RETURN, HAND_RETURN_AGAIN], '3 bought, 2 already credited']
    ])(
        'says beside a product how many were bought and credited: %s',
        async (_name, notes, text) => {
            signIn([['create', 'CreditNote']]);
            const { wrapper } = await mountPanel([INVOICE, ...notes]);

            await openWindow(wrapper);

            expect(hint(wrapper, 'p1')).toBe(text);
            expect(hint(wrapper, 'p2')).toBe('1 bought');
        }
    );

    it('reads again on opening, so a note issued since the page loaded is listed', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE]);
        vi.mocked(store.fetchDocuments).mockResolvedValue([INVOICE, HAND_RETURN]);

        await openWindow(wrapper);

        expect(listed(wrapper)).toHaveLength(1);
        expect(hint(wrapper, 'p1')).toBe('3 bought, 1 already credited');
    });
});

describe('pressing the credit-note button', () => {
    it('sends nothing when a note is new, shows it, keeps the text, and sends on the next press', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE]);
        const issue = vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
        await openWindow(wrapper);
        await fillGoods(wrapper);
        vi.mocked(store.fetchDocuments).mockResolvedValue([INVOICE, HAND_RETURN]);

        await press(wrapper);

        expect(issue).not.toHaveBeenCalled();
        expect(wrapper.get('[data-test=credit-note-error]').text()).toBe(
            'Not on this list until now: Credit note CN-3. Nothing was sent. Check the list, then press again if you still want to issue this credit note.'
        );
        expect(listed(wrapper)).toHaveLength(1);
        expect(wrapper.get('[data-test=credit-note-reason] textarea').element).toHaveProperty(
            'value',
            'Broken'
        );

        vi.mocked(store.fetchDocuments).mockResolvedValue([
            INVOICE,
            HAND_RETURN,
            HAND_RETURN_AGAIN
        ]);
        await press(wrapper);

        expect(issue).not.toHaveBeenCalled();
        expect(wrapper.get('[data-test=credit-note-error]').text()).toContain('CN-6');

        await press(wrapper);

        expect(issue).toHaveBeenCalledExactlyOnceWith('o1', {
            reason: 'Broken',
            goods: [{ productId: 'p1', quantity: 1 }]
        });
    });

    it('stops a goodwill note the same way', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE]);
        const issue = vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
        await openWindow(wrapper);
        await wrapper.get('[data-test=credit-note-mode-goodwill] input').setValue(true);
        await wrapper.get('[data-test=credit-note-goodwill-amount] input').setValue('12,50');
        await wrapper.get('[data-test=credit-note-reason] textarea').setValue('Late');
        vi.mocked(store.fetchDocuments).mockResolvedValue([INVOICE, GOODWILL]);

        await press(wrapper);

        expect(issue).not.toHaveBeenCalled();
        expect(listed(wrapper)).toHaveLength(1);

        await press(wrapper);

        expect(issue).toHaveBeenCalledExactlyOnceWith('o1', {
            reason: 'Late',
            goodwillAmount: '12.50'
        });
    });

    it('sends when a note only left the list', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, HAND_RETURN]);
        const issue = vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
        await openWindow(wrapper);
        await fillGoods(wrapper);
        vi.mocked(store.fetchDocuments).mockResolvedValue([INVOICE]);

        await press(wrapper);

        expect(issue).toHaveBeenCalledTimes(1);
    });

    it('sends what was on the form at the press, not an edit made while it read', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE]);
        const issue = vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
        await openWindow(wrapper);
        await fillGoods(wrapper);
        const read = Promise.withResolvers<OrderDocument[]>();
        vi.mocked(store.fetchDocuments).mockReturnValueOnce(read.promise);

        await press(wrapper);
        await wrapper.get('[data-test=credit-note-quantity-p1] input').setValue('3');
        read.resolve([INVOICE]);
        await flushPromises();

        expect(issue).toHaveBeenCalledExactlyOnceWith('o1', {
            reason: 'Broken',
            goods: [{ productId: 'p1', quantity: 1 }]
        });
    });

    it('sends nothing when the window is closed during the read, and works when opened again', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE]);
        const issue = vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
        await openWindow(wrapper);
        await fillGoods(wrapper);
        const read = Promise.withResolvers<OrderDocument[]>();
        vi.mocked(store.fetchDocuments).mockReturnValueOnce(read.promise);

        await press(wrapper);
        await cancelWindow(wrapper);
        await openWindow(wrapper);

        // The cancelled press still counts until its read answers.
        expect(isHeld(wrapper)).toBe(true);

        read.resolve([INVOICE]);
        await flushPromises();

        expect(issue).not.toHaveBeenCalled();
        expect(isHeld(wrapper)).toBe(false);

        await fillGoods(wrapper);
        await press(wrapper);

        expect(issue).toHaveBeenCalledTimes(1);
    });

    it('sends nothing when the panel is left during the read', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE]);
        const issue = vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
        await openWindow(wrapper);
        await fillGoods(wrapper);
        const read = Promise.withResolvers<OrderDocument[]>();
        vi.mocked(store.fetchDocuments).mockReturnValueOnce(read.promise);

        await press(wrapper);
        wrapper.unmount();
        read.resolve([INVOICE]);
        await flushPromises();

        expect(issue).not.toHaveBeenCalled();
    });

    it('still says a note was issued, and closes nothing, when the window was closed during the send', async () => {
        signIn([['create', 'CreditNote']]);
        const addMessage = vi.spyOn(useNotificationsStore(), 'addMessage');
        const { wrapper, store } = await mountPanel([INVOICE]);
        const send = Promise.withResolvers<CreditNoteSummary>();
        vi.spyOn(store, 'issueCreditNote').mockReturnValue(send.promise);
        await openWindow(wrapper);
        await fillGoods(wrapper);

        await press(wrapper);
        await cancelWindow(wrapper);
        await openWindow(wrapper);
        send.resolve(CREDIT_NOTE);
        await flushPromises();

        expect(addMessage).toHaveBeenCalledExactlyOnceWith('Credit note issued.');
        expect(store.documentsRevision).toBe(1);
        expect(wrapper.findComponent(CreditNoteDialog).props('modelValue')).toBe(true);
    });

    it('does not show a refusal in a window opened after the one that sent', async () => {
        signIn([['create', 'CreditNote']]);
        const captureException = vi.spyOn(useObservabilityStore(), 'captureException');
        const { wrapper, store } = await mountPanel([INVOICE]);
        const send = Promise.withResolvers<CreditNoteSummary>();
        vi.spyOn(store, 'issueCreditNote').mockReturnValue(send.promise);
        await openWindow(wrapper);
        await fillGoods(wrapper);

        await press(wrapper);
        await cancelWindow(wrapper);
        await openWindow(wrapper);
        const refusal = aProblem(422, [
            { code: 'CREDIT_EXCEEDS_INVOICE', message: 'The invoice has less left.' }
        ]);
        send.reject(refusal);
        await flushPromises();

        expect(wrapper.find('[data-test=credit-note-error]').exists()).toBe(false);
        expect(captureException).toHaveBeenCalledExactlyOnceWith(refusal);
    });

    it('holds the button during the opening read, the press’s read and the send', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE]);
        const send = Promise.withResolvers<CreditNoteSummary>();
        vi.spyOn(store, 'issueCreditNote').mockReturnValue(send.promise);
        const opening = Promise.withResolvers<OrderDocument[]>();
        vi.mocked(store.fetchDocuments).mockReturnValueOnce(opening.promise);

        await openWindow(wrapper);
        expect(isHeld(wrapper)).toBe(true);
        opening.resolve([INVOICE]);
        await flushPromises();
        expect(isHeld(wrapper)).toBe(false);

        await fillGoods(wrapper);
        const read = Promise.withResolvers<OrderDocument[]>();
        vi.mocked(store.fetchDocuments).mockReturnValueOnce(read.promise);
        await press(wrapper);
        expect(isHeld(wrapper)).toBe(true);
        read.resolve([INVOICE]);
        await flushPromises();
        expect(isHeld(wrapper)).toBe(true);
        send.resolve(CREDIT_NOTE);
        await flushPromises();
        expect(isHeld(wrapper)).toBe(false);
    });

    it.each(['answers', 'fails'])(
        'ignores an older opening read that %s after a later one',
        async (outcome) => {
            signIn([['create', 'CreditNote']]);
            const { wrapper, store } = await mountPanel([INVOICE]);
            const older = Promise.withResolvers<OrderDocument[]>();
            vi.mocked(store.fetchDocuments)
                .mockReturnValueOnce(older.promise)
                .mockResolvedValueOnce([INVOICE, HAND_RETURN]);

            await openWindow(wrapper);
            await cancelWindow(wrapper);
            await openWindow(wrapper);
            if (outcome === 'answers') older.resolve([INVOICE]);
            else older.reject(new Error('boom'));
            await flushPromises();

            expect(listed(wrapper)).toHaveLength(1);
            expect(wrapper.find('[data-test=credit-note-read-error]').exists()).toBe(false);
        }
    );

    it.each(['opening', 'the press'])(
        'says a read that failed at %s, keeps the list, sends nothing and reads again',
        async (moment) => {
            signIn([['create', 'CreditNote']]);
            const captureException = vi.spyOn(useObservabilityStore(), 'captureException');
            const { wrapper, store } = await mountPanel([INVOICE, HAND_RETURN]);
            const issue = vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
            const boom = new Error('boom');
            const read = vi.mocked(store.fetchDocuments);
            if (moment === 'opening') read.mockRejectedValueOnce(boom);
            await openWindow(wrapper);
            await fillGoods(wrapper);
            if (moment === 'the press') {
                read.mockRejectedValueOnce(boom);
                await press(wrapper);
            }
            expect(issue).not.toHaveBeenCalled();

            const alert = wrapper.get('[data-test=credit-note-read-error]');
            expect(alert.attributes('role')).toBe('alert');
            expect(alert.text()).toBe(
                'We could not read the credit notes already issued. Nothing is sent until we do: press the button again.'
            );
            expect(listed(wrapper)).toHaveLength(1);
            expect(captureException).toHaveBeenCalledExactlyOnceWith(boom);

            await press(wrapper);

            expect(wrapper.find('[data-test=credit-note-read-error]').exists()).toBe(false);
            expect(issue).toHaveBeenCalledTimes(1);
        }
    );
});

/**
 * Presses with the read held, over a panel in the document. The button has the focus at the
 * press and loses it to the page body, as in a browser once it is disabled; jsdom does not do
 * that, so the test blurs.
 *
 * @returns The wrapper, the store, the held read and the button.
 */
const pressFocused = async () => {
    signIn([['create', 'CreditNote']]);
    const { wrapper, store } = await mountPanel([INVOICE]);
    document.body.append(wrapper.get('[data-test=order-documents]').element);
    await openWindow(wrapper);
    await fillGoods(wrapper);
    const read = Promise.withResolvers<OrderDocument[]>();
    vi.mocked(store.fetchDocuments).mockReturnValueOnce(read.promise);
    const submit = wrapper.get<HTMLElement>('[data-test=credit-note-submit]').element;
    submit.focus();
    await press(wrapper);
    submit.blur();
    expect(document.activeElement).toBe(document.body);
    return { wrapper, store, read, submit };
};

describe('focus after a press that left the window open', () => {
    afterEach(() => {
        document.body.replaceChildren();
    });

    it.each(['a new note', 'a failed read', 'a refusal'])(
        'goes back to the button after %s',
        async (stop) => {
            const { store, read, submit } = await pressFocused();
            vi.spyOn(store, 'issueCreditNote').mockRejectedValue(
                aProblem(422, [
                    { code: 'CREDIT_EXCEEDS_INVOICE', message: 'The invoice has less left.' }
                ])
            );

            if (stop === 'a failed read') read.reject(new Error('boom'));
            else read.resolve(stop === 'a new note' ? [INVOICE, HAND_RETURN] : [INVOICE]);
            await flushPromises();

            expect(document.activeElement).toBe(submit);
        }
    );

    it('stays on the field it was moved to during the read', async () => {
        const { wrapper, read } = await pressFocused();
        const reason = wrapper.get<HTMLElement>('[data-test=credit-note-reason] textarea').element;
        reason.focus();

        read.resolve([INVOICE, HAND_RETURN]);
        await flushPromises();

        expect(document.activeElement).toBe(reason);
    });

    it('is left alone when the window was closed during the read', async () => {
        const { wrapper, read } = await pressFocused();
        await cancelWindow(wrapper);

        read.resolve([INVOICE]);
        await flushPromises();

        expect(document.activeElement).toBe(document.body);
    });
});

describe('reversing a credit note', () => {
    it('offers Reverse on the reversible row only, and only to whoever may create a credit note', () => {
        signIn([['readAll', 'Payment']]);

        return mountPanel([INVOICE, GOODWILL, DEBIT])
            .then(({ wrapper }) => {
                expect(wrapper.findAll('[data-test=order-document-reverse]')).toHaveLength(0);
            })
            .then(() => {
                signIn([['create', 'CreditNote']]);
                return mountPanel([INVOICE, GOODWILL, DEBIT]);
            })
            .then(({ wrapper }) => {
                const buttons = wrapper.findAll('[data-test=order-document-reverse]');
                expect(buttons).toHaveLength(1);
                expect(wrapper.findAll('[data-test=order-document-row]')[2]?.text()).toContain(
                    'Debit note INV-3'
                );
            });
    });

    it('reverses the picked note, points at the to-do first and reads the documents again', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel([INVOICE, GOODWILL]).then(({ wrapper, store }) => {
            vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
            return wrapper
                .get('[data-test=order-document-reverse]')
                .trigger('click')
                .then(flushPromises)
                .then(() => {
                    expect(wrapper.get('[data-test=reverse-credit-note-read-first]').text()).toBe(
                        'If a VAT category fix was refused, read its to-do before you reverse: it gives the steps, or tells you to ask your accountant first.'
                    );
                    return wrapper.get('[data-test=reverse-credit-note-submit]').trigger('click');
                })
                .then(flushPromises)
                .then(() => {
                    expect(store.reverseCreditNote).toHaveBeenCalledExactlyOnceWith('o1', 'cn1');
                    // The page's read, the opening's, the press's, and the page's again.
                    expect(store.fetchDocuments).toHaveBeenCalledTimes(4);
                });
        });
    });

    it.each([
        {
            on: 'an invoice',
            document: GOODWILL,
            title: 'Reverse credit note CN-1',
            explains:
                'A debit note cancels this credit note: the invoice has again what the note took off it.',
            button: 'Reverse credit note',
            done: 'The credit note was reversed.'
        },
        {
            on: 'a sale record',
            document: { ...GOODWILL, kind: 'credit_record' as const, number: 'SR-1-1' },
            title: 'Reverse credit record SR-1-1',
            explains:
                'A debit record cancels this credit record: the sale record has again what the credit record took off it.',
            button: 'Reverse credit record',
            done: 'The credit record was reversed.'
        }
    ])('names the documents of $on by their own kind', ({ document, ...words }) => {
        signIn([['create', 'CreditNote']]);
        const addMessage = vi.spyOn(useNotificationsStore(), 'addMessage');

        return mountPanel([INVOICE, document]).then(({ wrapper, store }) => {
            vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
            return wrapper
                .get('[data-test=order-document-reverse]')
                .trigger('click')
                .then(flushPromises)
                .then(() => {
                    const dialog = wrapper.get('[data-test=reverse-credit-note-dialog]');
                    expect(dialog.get('h2').text()).toBe(words.title);
                    expect(dialog.text()).toContain(words.explains);
                    const button = dialog.get('[data-test=reverse-credit-note-submit]');
                    expect(button.text()).toBe(words.button);
                    return button.trigger('click');
                })
                .then(flushPromises)
                .then(() => {
                    expect(addMessage).toHaveBeenCalledWith(words.done);
                });
        });
    });

    it('still words the toast by the reversed document when Cancel closes the dialog before the answer', () => {
        signIn([['create', 'CreditNote']]);
        const addMessage = vi.spyOn(useNotificationsStore(), 'addMessage');
        const record = { ...GOODWILL, kind: 'credit_record' as const, number: 'SR-1-1' };
        let answer: ((document: OrderDocument) => void) | undefined;

        return mountPanel([INVOICE, record]).then(({ wrapper, store }) => {
            vi.spyOn(store, 'reverseCreditNote').mockReturnValue(
                new Promise((resolve) => {
                    answer = resolve;
                })
            );
            return (
                wrapper
                    .get('[data-test=order-document-reverse]')
                    .trigger('click')
                    .then(flushPromises)
                    .then(() =>
                        wrapper.get('[data-test=reverse-credit-note-submit]').trigger('click')
                    )
                    // The read before sending answers; the send is still on its way.
                    .then(flushPromises)
                    .then(() =>
                        wrapper
                            .get('[data-test=reverse-credit-note-dialog]')
                            .findAll('button')
                            .find((button) => button.text() === 'Cancel')
                            ?.trigger('click')
                    )
                    .then(flushPromises)
                    .then(() => {
                        answer?.(DEBIT);
                        return flushPromises();
                    })
                    .then(() => {
                        expect(addMessage).toHaveBeenCalledExactlyOnceWith(
                            'The credit record was reversed.'
                        );
                    })
            );
        });
    });

    it('blocks the dialog in place when the reversal is refused', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel([INVOICE, GOODWILL]).then(({ wrapper, store }) => {
            vi.spyOn(store, 'reverseCreditNote').mockRejectedValue(
                aProblem(409, [
                    {
                        code: 'ORDER_CREDIT_NOTE_ALREADY_REVERSED',
                        message: 'This credit note was already reversed.'
                    }
                ])
            );
            return wrapper
                .get('[data-test=order-document-reverse]')
                .trigger('click')
                .then(flushPromises)
                .then(() => wrapper.get('[data-test=reverse-credit-note-submit]').trigger('click'))
                .then(flushPromises)
                .then(() => {
                    expect(wrapper.get('[data-test=reverse-credit-note-error]').text()).toContain(
                        'already reversed'
                    );
                });
        });
    });

    it('warns in the dialog only past the payment’s goodwill VAT window', () => {
        signIn([['create', 'CreditNote']]);
        mockGoodwillVatUntil.value = '2020-01-31';

        return mountPanel([INVOICE, GOODWILL]).then(({ wrapper }) =>
            wrapper
                .get('[data-test=order-document-reverse]')
                .trigger('click')
                .then(flushPromises)
                .then(() => {
                    expect(wrapper.find('[data-test=goodwill-vat-warning]').exists()).toBe(true);
                })
        );
    });
});

/** A goods note by hand that a refund credited too: Widget twice, one unit back. */
const DUPLICATE: OrderDocument = {
    ...HAND_RETURN,
    reversible: true,
    duplicate: { units: [{ productId: 'p1', title: 'Widget', credited: 2, back: 1 }] },
    issueAgain: [{ title: 'Gadget', quantity: 1 }],
    issueAgainAmount: '40.00',
    accountantFirst: ['moved_rate', 'several_rates', 'bank_kept', 'other_notes']
};

/** The refund's own note for the same Widget. */
const REFUND_WIDGET: OrderDocument = {
    ...REFUND_NOTE,
    id: 'cn7',
    number: 'CN-7',
    goods: [{ productId: 'p1', title: 'Widget', units: 1 }]
};

/** A goodwill note with nothing to say: no reason to ask anyone, nothing to issue again. */
const PLAIN_GOODWILL: OrderDocument = {
    ...GOODWILL,
    issueAgain: [],
    issueAgainAmount: '0.00',
    accountantFirst: []
};

/**
 * Opens the reverse window of the only reversible row.
 *
 * @param wrapper - The mounted panel.
 * @returns A promise resolving once the window's read settled or is held.
 */
const openReverse = (wrapper: Panel) =>
    wrapper.get('[data-test=order-document-reverse]').trigger('click').then(flushPromises);

/**
 * The window's words, each block on its own line, so an absent block is absent from the list.
 *
 * @param wrapper - The mounted panel.
 * @returns One string per paragraph, heading and list item of the window.
 */
const windowLines = (wrapper: Panel) =>
    wrapper
        .get('[data-test=reverse-credit-note-dialog]')
        .findAll('h2, h3, p, li')
        .map((element) => element.text());

/** What the window says about a duplicate with every reason, amount and goods, per language. */
const FIGURES_WORDS = [
    {
        locale: 'en',
        lines: [
            'Ask your accountant before you reverse:',
            "Part of a refund's note sits on another VAT rate, and reversing does not move it.",
            'This sale has more than one VAT rate: the total will be right, the VAT may not.',
            'You lost a card dispute on this order.',
            'Other notes issued by hand still stand on this order.',
            '"Widget": credited 2, came back or were cancelled before shipping 1.',
            'Already credited on this order',
            'Credit note CN-7, 3/5/2026, €15.00, by a refund: 1 × Widget',
            'Credit note CN-3, 3/7/2026, €30.00, returned goods, by hand: 1 × Widget',
            'If another "Widget" really came back, stop.',
            'After reversing CN-3, issue again by hand:',
            'As "Returned goods": 1 × Gadget.',
            'As "Goodwill amount": €40.00. Refunds took more than their notes show. If you also gave a separate goodwill on purpose, add its amount.'
        ]
    },
    {
        locale: 'it',
        lines: [
            'Chiedi al commercialista prima di stornare:',
            "Una parte della nota di un rimborso è su un'altra aliquota IVA, e lo storno non la sposta.",
            "Questa vendita ha più di un'aliquota IVA: il totale sarà giusto, l'IVA forse no.",
            'Su questo ordine hai perso una contestazione con la banca.',
            'Su questo ordine restano altre note emesse a mano.',
            '"Widget": accreditati 2, rientrati o annullati prima della spedizione 1.',
            'Già accreditato su questo ordine',
            'Nota di credito CN-7, 05/03/2026, 15,00\u00A0€, emessa da un rimborso: 1 × Widget',
            'Nota di credito CN-3, 07/03/2026, 30,00\u00A0€, merce resa, emessa a mano: 1 × Widget',
            'Se è tornato davvero un altro "Widget", fermati.',
            'Dopo lo storno di CN-3, emetti di nuovo a mano:',
            'Come "Merce resa": 1 × Gadget.',
            'Come "Importo di cortesia": 40,00\u00A0€. I rimborsi hanno preso più di quanto mostrano le loro note. Se avevi dato apposta anche un altro importo di cortesia, aggiungilo.'
        ]
    }
];

describe('what the reverse window says about the figures', () => {
    it.each(FIGURES_WORDS)(
        'lists the accountant, the counts, the notes, stop and what to issue again ($locale)',
        async ({ locale, lines }) => {
            signIn([['create', 'CreditNote']]);
            await loadLocale(locale);
            const { wrapper } = await mountPanel([
                INVOICE,
                REFUND_WIDGET,
                DUPLICATE,
                GOODWILL,
                // None of these is listed: reversed, a correction, and another product of the same title.
                REVERSED,
                CORRECTION,
                {
                    ...HAND_RETURN,
                    id: 'cn9',
                    number: 'CN-9',
                    goods: [{ productId: 'p3', title: 'Widget', units: 1 }]
                }
            ]);

            await openReverse(wrapper);

            const shown = windowLines(wrapper);
            const from = shown.indexOf(lines[0] ?? '');
            expect(from).toBeGreaterThan(-1);
            expect(shown.slice(from, from + lines.length)).toEqual(lines);
            // Then the note to read first, after what to issue again.
            expect(shown[from + lines.length]).toBe(
                i18n.global.t('reverse-credit-note-dialog.read-first')
            );
        }
    );

    it('says none of it for a goodwill note with no figures, and keeps the VAT warning', async () => {
        signIn([['create', 'CreditNote']]);
        mockGoodwillVatUntil.value = '2020-01-31';
        const { wrapper } = await mountPanel([INVOICE, PLAIN_GOODWILL, HAND_RETURN]);

        await openReverse(wrapper);

        expect(windowLines(wrapper)).toEqual([
            'Reverse credit note CN-1',
            'A debit note cancels this credit note: the invoice has again what the note took off it. Nothing is refunded or charged.',
            'If a VAT category fix was refused, read its to-do before you reverse: it gives the steps, or tells you to ask your accountant first.'
        ]);
        expect(wrapper.find('[data-test=goodwill-vat-warning]').exists()).toBe(true);
    });

    it('shows no goodwill VAT warning on a duplicate', async () => {
        signIn([['create', 'CreditNote']]);
        mockGoodwillVatUntil.value = '2020-01-31';
        const { wrapper } = await mountPanel([INVOICE, DUPLICATE]);

        await openReverse(wrapper);

        expect(wrapper.find('[data-test=goodwill-vat-warning]').exists()).toBe(false);
    });

    it.each([
        ['goods only', '0.00', ['As "Returned goods": 1 × Gadget.']],
        [
            'an amount only',
            '5.00',
            [
                'As "Goodwill amount": €5.00. Refunds took more than their notes show. If you also gave a separate goodwill on purpose, add its amount.'
            ]
        ]
    ])('says only what applies: %s', async (_name, amount, sentences) => {
        signIn([['create', 'CreditNote']]);
        const note: OrderDocument = {
            ...PLAIN_GOODWILL,
            issueAgain: amount === '0.00' ? [{ title: 'Gadget', quantity: 1 }] : [],
            issueAgainAmount: amount
        };
        const { wrapper } = await mountPanel([INVOICE, note]);

        await openReverse(wrapper);

        const shown = windowLines(wrapper);
        const from = shown.indexOf('After reversing CN-1, issue again by hand:');
        expect(shown.slice(from + 1, -1)).toEqual(sentences);
    });

    it('reads again on opening and shows the fresh row’s amount, not the page’s', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
        vi.mocked(store.fetchDocuments).mockResolvedValue([
            INVOICE,
            { ...PLAIN_GOODWILL, issueAgainAmount: '7.00' }
        ]);

        await openReverse(wrapper);

        expect(windowLines(wrapper).join('\n')).toContain('As "Goodwill amount": €7.00.');
    });
});

/**
 * @param wrapper - The mounted panel.
 * @returns A promise resolving once the press and everything that could settle has.
 */
const pressReverse = (wrapper: Panel) =>
    wrapper.get('[data-test=reverse-credit-note-submit]').trigger('click').then(flushPromises);

/**
 * @param wrapper - The mounted panel.
 * @returns A promise resolving once the window saw the close.
 */
const cancelReverse = (wrapper: Panel) =>
    wrapper
        .get('[data-test=reverse-credit-note-dialog]')
        .findAll('button')
        .find((button) => button.text() === 'Cancel')
        ?.trigger('click')
        .then(flushPromises);

/**
 * @param wrapper - The mounted panel.
 * @returns `true` while the window's button cannot be pressed.
 */
const isReverseHeld = (wrapper: Panel) =>
    wrapper.get('[data-test=reverse-credit-note-submit]').attributes('disabled') !== undefined;

/** A read that no longer offers Reverse on the goodwill note: the whole payment came back. */
const NO_LONGER_REVERSIBLE: OrderDocument = { ...GOODWILL, reversible: false };

describe('pressing the reverse button', () => {
    it.each([
        ['an amount that changed', { ...PLAIN_GOODWILL, issueAgainAmount: '9.00' }],
        [
            'goods that changed',
            { ...PLAIN_GOODWILL, issueAgain: [{ title: 'Gadget', quantity: 1 }] }
        ],
        [
            'a new reason to ask the accountant',
            { ...PLAIN_GOODWILL, accountantFirst: ['bank_kept' as const] }
        ]
    ])('sends nothing on %s, says so, and sends on the next press', async (_name, fresh) => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
        const reverse = vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
        await openReverse(wrapper);
        vi.mocked(store.fetchDocuments).mockResolvedValue([INVOICE, fresh]);

        await pressReverse(wrapper);

        expect(reverse).not.toHaveBeenCalled();
        expect(wrapper.get('[data-test=reverse-credit-note-error]').text()).toBe(
            'The figures changed since you opened this window. Nothing was reversed: check them, then press again.'
        );

        await pressReverse(wrapper);

        expect(reverse).toHaveBeenCalledExactlyOnceWith('o1', 'cn1');
    });

    it('sends nothing when a note that credited the product is new, and lists it', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, DUPLICATE]);
        const reverse = vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
        await openReverse(wrapper);
        vi.mocked(store.fetchDocuments).mockResolvedValue([INVOICE, REFUND_WIDGET, DUPLICATE]);

        await pressReverse(wrapper);

        expect(reverse).not.toHaveBeenCalled();
        expect(wrapper.get('[data-test=reverse-credit-note-notes]').text()).toContain('CN-7');
    });

    it('shows no figures for a note no longer reversible, and the server’s refusal in place', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, DUPLICATE]);
        vi.mocked(store.fetchDocuments).mockResolvedValue([
            INVOICE,
            { ...HAND_RETURN, reversible: false }
        ]);
        const reverse = vi.spyOn(store, 'reverseCreditNote').mockRejectedValue(
            aProblem(409, [
                {
                    code: 'ORDER_CREDIT_NOTE_NOT_REVERSIBLE',
                    message: 'This note cannot be reversed.'
                }
            ])
        );

        await openReverse(wrapper);
        expect(wrapper.find('[data-test=reverse-credit-note-counts]').exists()).toBe(false);
        expect(wrapper.find('[data-test=reverse-credit-note-issue-again]').exists()).toBe(false);
        expect(wrapper.find('[data-test=reverse-credit-note-accountant]').exists()).toBe(false);
        await pressReverse(wrapper);

        expect(reverse).toHaveBeenCalledTimes(1);
        expect(wrapper.get('[data-test=reverse-credit-note-error]').text()).toContain(
            'This note cannot be reversed.'
        );
    });

    it('sends a note that stopped being reversible, and shows the server’s refusal in place', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
        const reverse = vi.spyOn(store, 'reverseCreditNote').mockRejectedValue(
            aProblem(409, [
                {
                    code: 'ORDER_CREDIT_NOTE_NOT_REVERSIBLE',
                    message: 'This note cannot be reversed.'
                }
            ])
        );
        await openReverse(wrapper);
        vi.mocked(store.fetchDocuments).mockResolvedValue([INVOICE, NO_LONGER_REVERSIBLE]);

        await pressReverse(wrapper);

        expect(reverse).toHaveBeenCalledExactlyOnceWith('o1', 'cn1');
        expect(wrapper.get('[data-test=reverse-credit-note-error]').text()).toContain(
            'This note cannot be reversed.'
        );
        expect(wrapper.text()).not.toContain('The figures changed');
    });

    it.each(['opening', 'the press'])(
        'says a read that failed at %s, sends nothing and reads again',
        async (moment) => {
            signIn([['create', 'CreditNote']]);
            const captureException = vi.spyOn(useObservabilityStore(), 'captureException');
            const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
            const reverse = vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
            const boom = new Error('boom');
            const read = vi.mocked(store.fetchDocuments);
            if (moment === 'opening') read.mockRejectedValueOnce(boom);
            await openReverse(wrapper);
            if (moment === 'the press') {
                read.mockRejectedValueOnce(boom);
                await pressReverse(wrapper);
            }

            expect(reverse).not.toHaveBeenCalled();
            expect(wrapper.get('[data-test=reverse-credit-note-read-error]').text()).toBe(
                "We could not read this order's documents. Nothing is reversed until we do: press the button again."
            );
            expect(captureException).toHaveBeenCalledExactlyOnceWith(boom);

            await pressReverse(wrapper);

            expect(wrapper.find('[data-test=reverse-credit-note-read-error]').exists()).toBe(false);
            expect(reverse).toHaveBeenCalledTimes(1);
        }
    );

    it('holds the button during the opening read, the press’s read and the send', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
        const send = Promise.withResolvers<OrderDocument>();
        vi.spyOn(store, 'reverseCreditNote').mockReturnValue(send.promise);
        const opening = Promise.withResolvers<OrderDocument[]>();
        vi.mocked(store.fetchDocuments).mockReturnValueOnce(opening.promise);

        await openReverse(wrapper);
        expect(isReverseHeld(wrapper)).toBe(true);
        opening.resolve([INVOICE, PLAIN_GOODWILL]);
        await flushPromises();
        expect(isReverseHeld(wrapper)).toBe(false);

        const read = Promise.withResolvers<OrderDocument[]>();
        vi.mocked(store.fetchDocuments).mockReturnValueOnce(read.promise);
        await pressReverse(wrapper);
        expect(isReverseHeld(wrapper)).toBe(true);
        read.resolve([INVOICE, PLAIN_GOODWILL]);
        await flushPromises();
        expect(isReverseHeld(wrapper)).toBe(true);
        send.resolve(DEBIT);
        await flushPromises();
        expect(isReverseHeld(wrapper)).toBe(false);
    });

    it('sends nothing when the window is closed during the read', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
        const reverse = vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
        await openReverse(wrapper);
        const read = Promise.withResolvers<OrderDocument[]>();
        vi.mocked(store.fetchDocuments).mockReturnValueOnce(read.promise);

        await pressReverse(wrapper);
        await cancelReverse(wrapper);
        read.resolve([INVOICE, PLAIN_GOODWILL]);
        await flushPromises();

        expect(reverse).not.toHaveBeenCalled();
    });

    it.each(['succeeds', 'is refused'])(
        'leaves a window opened after the one that sent alone when the send %s',
        async (outcome) => {
            signIn([['create', 'CreditNote']]);
            const captureException = vi.spyOn(useObservabilityStore(), 'captureException');
            const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
            const send = Promise.withResolvers<OrderDocument>();
            vi.spyOn(store, 'reverseCreditNote').mockReturnValue(send.promise);
            await openReverse(wrapper);

            await pressReverse(wrapper);
            await cancelReverse(wrapper);
            await openReverse(wrapper);
            const refusal = aProblem(409, [
                { code: 'ORDER_CREDIT_NOTE_NOT_REVERSIBLE', message: 'Not reversible.' }
            ]);
            if (outcome === 'succeeds') send.resolve(DEBIT);
            else send.reject(refusal);
            await flushPromises();

            expect(wrapper.findComponent(ReverseCreditNoteDialog).props('modelValue')).toBe(true);
            expect(wrapper.find('[data-test=reverse-credit-note-error]').exists()).toBe(false);
            expect(captureException).toHaveBeenCalledTimes(outcome === 'succeeds' ? 0 : 1);
        }
    );
});

/**
 * Presses with the read held, over a panel in the document. The button has the focus at the press
 * and loses it to the page body, as in a browser once it is disabled.
 *
 * @returns The held read and the button.
 */
const pressReverseFocused = async () => {
    signIn([['create', 'CreditNote']]);
    const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
    document.body.append(wrapper.get('[data-test=order-documents]').element);
    await openReverse(wrapper);
    const read = Promise.withResolvers<OrderDocument[]>();
    vi.mocked(store.fetchDocuments).mockReturnValueOnce(read.promise);
    const submit = wrapper.get<HTMLElement>('[data-test=reverse-credit-note-submit]').element;
    submit.focus();
    await pressReverse(wrapper);
    submit.blur();
    expect(document.activeElement).toBe(document.body);
    return { read, submit };
};

describe('focus after a reverse press that left the window open', () => {
    afterEach(() => {
        document.body.replaceChildren();
    });

    it.each(['changed figures', 'a failed read'])(
        'goes back to the button after %s',
        async (stop) => {
            const { read, submit } = await pressReverseFocused();

            if (stop === 'a failed read') read.reject(new Error('boom'));
            else read.resolve([INVOICE, { ...PLAIN_GOODWILL, issueAgainAmount: '9.00' }]);
            await flushPromises();

            expect(document.activeElement).toBe(submit);
        }
    );
});

/** The goodwill note with both an amount and goods to issue again. */
const TWO_SENTENCES: OrderDocument = {
    ...PLAIN_GOODWILL,
    issueAgain: [{ title: 'Gadget', quantity: 1 }],
    issueAgainAmount: '40.00'
};

/** The same note with an amount only. */
const ONE_SENTENCE: OrderDocument = { ...PLAIN_GOODWILL, issueAgainAmount: '40.00' };

/** The order page after the reversal: the note is reversed, so no row offers Reverse. */
const AFTER_REVERSAL: OrderDocument[] = [INVOICE, { ...GOODWILL, reversible: false }, DEBIT];

/** The amount sentence of the notice, in English. */
const AMOUNT_SENTENCE =
    'As "Goodwill amount": €40.00. Refunds took more than their notes show. If you also gave a separate goodwill on purpose, add its amount.';

/**
 * Reverses the given note through the window: the page's read, the window's and the press's answer
 * with it, the page's read after the reversal without it.
 *
 * @param note - The reversible row.
 * @returns The wrapper and the store.
 */
const reverseNote = async (note: OrderDocument) => {
    signIn([['create', 'CreditNote']]);
    const { wrapper, store } = await mountPanel([INVOICE, note]);
    vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
    document.body.append(wrapper.get('[data-test=order-documents]').element);
    await openReverse(wrapper);
    vi.mocked(store.fetchDocuments)
        .mockResolvedValueOnce([INVOICE, note])
        .mockResolvedValue(AFTER_REVERSAL);
    await pressReverse(wrapper);
    return { wrapper, store };
};

/**
 * @param wrapper - The mounted panel.
 * @returns The notice's paragraphs, or `undefined` when there is no notice.
 */
const noticeLines = (wrapper: Panel) => {
    const notice = wrapper.find('[data-test=order-issue-again]');
    return notice.exists() ? notice.findAll('p').map((line) => line.text()) : undefined;
};

/**
 * Sends one Widget by hand from the credit-note window.
 *
 * @param wrapper - The mounted panel.
 * @param store - The orders store.
 * @returns A promise resolving once the note was issued.
 */
const issueByHand = async (wrapper: Panel, store: ReturnType<typeof useOrdersStore>) => {
    vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
    await openWindow(wrapper);
    await fillGoods(wrapper);
    await press(wrapper);
};

describe('the notice on the order page after a reversal', () => {
    afterEach(() => {
        document.body.replaceChildren();
    });

    it.each([
        {
            locale: 'en',
            done: 'Done',
            lines: [
                'After reversing CN-1, issue again by hand:',
                'As "Returned goods": 1 × Gadget.',
                AMOUNT_SENTENCE
            ]
        },
        {
            locale: 'it',
            done: 'Fatto',
            lines: [
                'Dopo lo storno di CN-1, emetti di nuovo a mano:',
                'Come "Merce resa": 1 × Gadget.',
                'Come "Importo di cortesia": 40,00\u00A0€. I rimborsi hanno preso più di quanto mostrano le loro note. Se avevi dato apposta anche un altro importo di cortesia, aggiungilo.'
            ]
        }
    ])(
        'says what to issue again, with no accountant text, above the buttons ($locale)',
        async ({ locale, done, lines }) => {
            await loadLocale(locale);
            const { wrapper } = await reverseNote({
                ...TWO_SENTENCES,
                accountantFirst: ['bank_kept']
            });

            expect(noticeLines(wrapper)).toEqual(lines);
            const notice = wrapper.get('[data-test=order-issue-again]');
            expect(notice.get('button').text()).toBe(done);
            expect(
                notice.element.compareDocumentPosition(
                    wrapper.get('[data-test=order-issue-credit-note]').element
                )
            ).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
        }
    );

    it('takes the focus after the reload, and is no live region', async () => {
        const { wrapper } = await reverseNote(TWO_SENTENCES);

        const notice = wrapper.get('[data-test=order-issue-again]');
        expect(wrapper.find('[data-test=order-document-reverse]').exists()).toBe(false);
        expect(notice.attributes('tabindex')).toBe('-1');
        expect(notice.attributes('role')).toBe('group');
        expect(notice.attributes('aria-live')).toBeUndefined();
        expect(document.activeElement).toBe(notice.element);
    });

    it('is not shown when nothing is to be issued again, and the window closes', async () => {
        const { wrapper } = await reverseNote(PLAIN_GOODWILL);

        expect(noticeLines(wrapper)).toBeUndefined();
        expect(wrapper.findComponent(ReverseCreditNoteDialog).props('modelValue')).toBe(false);
    });

    it('gets the success and keeps the amount when the first answer was lost', async () => {
        signIn([['create', 'CreditNote']]);
        const addMessage = vi.spyOn(useNotificationsStore(), 'addMessage');
        const { wrapper, store } = await mountPanel([INVOICE, ONE_SENTENCE]);
        const reverse = vi
            .spyOn(store, 'reverseCreditNote')
            .mockRejectedValueOnce(new Error('Network Error'))
            .mockResolvedValue(DEBIT);
        await openReverse(wrapper);
        await pressReverse(wrapper);
        // The server did reverse it: every read from here says so.
        vi.mocked(store.fetchDocuments).mockResolvedValue([
            INVOICE,
            { ...GOODWILL, reversible: false, reversed: true },
            DEBIT
        ]);

        await pressReverse(wrapper);

        expect(reverse).toHaveBeenCalledTimes(2);
        expect(addMessage).toHaveBeenCalledWith('The credit note was reversed.');
        expect(wrapper.findComponent(ReverseCreditNoteDialog).props('modelValue')).toBe(false);
        expect(noticeLines(wrapper)).toEqual([
            'After reversing CN-1, issue again by hand:',
            AMOUNT_SENTENCE
        ]);
    });

    it('keeps what the window last read when the lost answer is retried from a new opening', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, PLAIN_GOODWILL]);
        vi.mocked(store.fetchDocuments).mockResolvedValue([INVOICE, ONE_SENTENCE]);
        vi.spyOn(store, 'reverseCreditNote')
            .mockRejectedValueOnce(new Error('Network Error'))
            .mockResolvedValue(DEBIT);
        await openReverse(wrapper);
        await pressReverse(wrapper);
        vi.mocked(store.fetchDocuments).mockResolvedValue([
            INVOICE,
            { ...GOODWILL, reversible: false, reversed: true },
            DEBIT
        ]);

        await cancelReverse(wrapper);
        await openReverse(wrapper);
        await pressReverse(wrapper);

        expect(noticeLines(wrapper)).toEqual([
            'After reversing CN-1, issue again by hand:',
            AMOUNT_SENTENCE
        ]);
    });

    it('drops the figures of an earlier opening once the page reads the documents again', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, ONE_SENTENCE]);
        vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
        await openReverse(wrapper);
        await cancelReverse(wrapper);
        vi.mocked(store.fetchDocuments).mockResolvedValue([
            INVOICE,
            { ...ONE_SENTENCE, issueAgainAmount: '55.00' }
        ]);
        store.documentsRevision += 1;
        await flushPromises();
        vi.mocked(store.fetchDocuments).mockResolvedValue(AFTER_REVERSAL);

        await openReverse(wrapper);
        await pressReverse(wrapper);

        expect(noticeLines(wrapper)).toEqual([
            'After reversing CN-1, issue again by hand:',
            AMOUNT_SENTENCE.replace('€40.00', '€55.00')
        ]);
    });

    it('goes on Done', async () => {
        const { wrapper } = await reverseNote(TWO_SENTENCES);

        const done = wrapper.get<HTMLElement>('[data-test=order-issue-again] button');
        done.element.focus();

        await done.trigger('click');
        await flushPromises();

        expect(noticeLines(wrapper)).toBeUndefined();
        expect(document.activeElement).toBe(
            wrapper.get('[data-test=order-issue-credit-note]').element
        );
    });

    it('goes on another reversal that leaves nothing to issue', async () => {
        const second: OrderDocument = { ...PLAIN_GOODWILL, id: 'cn8', number: 'CN-8' };
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, TWO_SENTENCES]);
        vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
        await openReverse(wrapper);
        vi.mocked(store.fetchDocuments)
            .mockResolvedValueOnce([INVOICE, TWO_SENTENCES])
            .mockResolvedValue([INVOICE, second]);
        await pressReverse(wrapper);
        expect(noticeLines(wrapper)).toHaveLength(3);

        await openReverse(wrapper);
        await pressReverse(wrapper);

        expect(store.reverseCreditNote).toHaveBeenLastCalledWith('o1', 'cn8');
        expect(noticeLines(wrapper)).toBeUndefined();
    });

    it('goes when the page shows another order', async () => {
        const { wrapper } = await reverseNote(TWO_SENTENCES);

        expect(noticeLines(wrapper)).toHaveLength(3);
        await wrapper.setProps({ orderId: 'o2' });
        await flushPromises();

        expect(noticeLines(wrapper)).toBeUndefined();
    });

    it('is not shown for a reversal answered after the page moved to another order', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, TWO_SENTENCES]);
        const send = Promise.withResolvers<OrderDocument>();
        vi.spyOn(store, 'reverseCreditNote').mockReturnValue(send.promise);
        await openReverse(wrapper);
        await pressReverse(wrapper);

        await wrapper.setProps({ orderId: 'o2' });
        send.resolve(DEBIT);
        await flushPromises();

        expect(noticeLines(wrapper)).toBeUndefined();
    });

    it('goes once a note is issued, when it held one sentence', async () => {
        const { wrapper, store } = await reverseNote(ONE_SENTENCE);
        expect(noticeLines(wrapper)).toHaveLength(2);

        await issueByHand(wrapper, store);

        expect(noticeLines(wrapper)).toBeUndefined();
    });

    it('stays once a note is issued, when it held two sentences', async () => {
        const { wrapper, store } = await reverseNote(TWO_SENTENCES);

        await issueByHand(wrapper, store);

        expect(store.issueCreditNote).toHaveBeenCalledTimes(1);
        expect(noticeLines(wrapper)).toHaveLength(3);
    });

    it('is shown when the window was closed while the reversal was on its way', async () => {
        signIn([['create', 'CreditNote']]);
        const { wrapper, store } = await mountPanel([INVOICE, ONE_SENTENCE]);
        const send = Promise.withResolvers<OrderDocument>();
        vi.spyOn(store, 'reverseCreditNote').mockReturnValue(send.promise);
        await openReverse(wrapper);

        await pressReverse(wrapper);
        await cancelReverse(wrapper);
        send.resolve(DEBIT);
        await flushPromises();

        expect(noticeLines(wrapper)).toEqual([
            'After reversing CN-1, issue again by hand:',
            AMOUNT_SENTENCE
        ]);
    });
});

describe('reading the page again after a write', () => {
    it('asks for the notes and the history again once a note was issued by hand', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'issueCreditNote').mockResolvedValue(CREDIT_NOTE);
            return wrapper
                .get('[data-test=credit-note-quantity-p1] input')
                .setValue('1')
                .then(() =>
                    wrapper.get('[data-test=credit-note-reason] textarea').setValue('Broken')
                )
                .then(() => wrapper.get('[data-test=credit-note-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    // The revision is what the order page's note lists and history read again on.
                    expect(store.documentsRevision).toBe(1);
                    // The page's read, the press's, and the page's again.
                    expect(store.fetchDocuments).toHaveBeenCalledTimes(3);
                });
        });
    });

    it('asks for the notes and the history again once a note was reversed', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel([INVOICE, GOODWILL]).then(({ wrapper, store }) => {
            vi.spyOn(store, 'reverseCreditNote').mockResolvedValue(DEBIT);
            return wrapper
                .get('[data-test=order-document-reverse]')
                .trigger('click')
                .then(flushPromises)
                .then(() => wrapper.get('[data-test=reverse-credit-note-submit]').trigger('click'))
                .then(flushPromises)
                .then(() => {
                    expect(store.documentsRevision).toBe(1);
                    // The page's read, the opening's, the press's, and the page's again.
                    expect(store.fetchDocuments).toHaveBeenCalledTimes(4);
                });
        });
    });

    it('asks for the notes and the history again once a line’s VAT category was fixed', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'fixLineCategory').mockResolvedValue(INVOICE);
            const pick = (testId: string, value: string) =>
                wrapper.get(`[data-test=${testId}]`).setValue(value);
            return wrapper
                .get('[data-test=order-fix-line-category]')
                .trigger('click')
                .then(() => pick('line-category-line', 'p2'))
                .then(() => pick('line-category-category', 'Z'))
                .then(() => wrapper.get('[data-test=line-category-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    expect(store.documentsRevision).toBe(1);
                    expect(store.fetchDocuments).toHaveBeenCalledTimes(2);
                });
        });
    });
});

describe("fixing a line's VAT category", () => {
    /** Today's reasons, as `GET /products/tax-options` answers them: the dialog reads only these. */
    const OPTIONS: ProductTaxOptions = {
        taxClasses: [{ taxClass: 'standard', rate: 0.22 }],
        categories: [],
        exemptionReasons: [
            {
                key: 'export',
                text: 'Export outside the EU',
                naturaCode: 'N3.1',
                legalReference: 'Art. 8'
            }
        ]
    };

    it('offers only the zero-rated category, with no read of the tax options, to someone without read:TaxRule', () => {
        signIn([['create', 'CreditNote']]);
        const fetchTaxOptions = vi
            .spyOn(useProductsStore(), 'fetchTaxOptions')
            .mockResolvedValue(OPTIONS);

        return mountPanel().then(({ wrapper }) =>
            wrapper
                .get('[data-test=order-fix-line-category]')
                .trigger('click')
                .then(flushPromises)
                .then(() => {
                    const options = wrapper
                        .get('[data-test=line-category-category]')
                        .findAll('option');
                    expect(options.map((option) => option.text()).filter(Boolean)).toEqual([
                        'Zero-rated: taxed at 0%'
                    ]);
                    expect(fetchTaxOptions).not.toHaveBeenCalled();
                })
        );
    });

    it('reads the tax options once, when a holder of read:TaxRule opens the dialog', () => {
        signIn([
            ['create', 'CreditNote'],
            ['read', 'TaxRule']
        ]);
        const fetchTaxOptions = vi
            .spyOn(useProductsStore(), 'fetchTaxOptions')
            .mockResolvedValue(OPTIONS);

        return mountPanel().then(({ wrapper }) =>
            wrapper
                .get('[data-test=order-fix-line-category]')
                .trigger('click')
                .then(flushPromises)
                .then(() => {
                    expect(fetchTaxOptions).toHaveBeenCalledTimes(1);
                })
        );
    });

    it('offers the exempt category as well to a holder of read:TaxRule', () => {
        signIn([
            ['create', 'CreditNote'],
            ['read', 'TaxRule']
        ]);
        useProductsStore().taxOptions = OPTIONS;

        return mountPanel().then(({ wrapper }) => {
            const options = wrapper.get('[data-test=line-category-category]').findAll('option');
            expect(options.map((option) => option.text()).filter(Boolean)).toHaveLength(2);
        });
    });

    it('sends the line, the exempt category and its reason', () => {
        signIn([
            ['create', 'CreditNote'],
            ['read', 'TaxRule']
        ]);
        useProductsStore().taxOptions = OPTIONS;

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'fixLineCategory').mockResolvedValue(INVOICE);
            const pick = (testId: string, value: string) =>
                wrapper.get(`[data-test=${testId}]`).setValue(value);
            return pick('line-category-line', 'p2')
                .then(() => pick('line-category-category', 'E'))
                .then(flushPromises)
                .then(() => pick('line-category-reason', 'export'))
                .then(() => wrapper.get('[data-test=line-category-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    expect(store.fixLineCategory).toHaveBeenCalledWith('o1', {
                        productId: 'p2',
                        category: 'E',
                        reasonKey: 'export'
                    });
                });
        });
    });

    it('shows the server’s refusal as a warning, with no error report: an expected state, not a failure', () => {
        signIn([['create', 'CreditNote']]);
        const captureException = vi.spyOn(useObservabilityStore(), 'captureException');

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'fixLineCategory').mockRejectedValue(
                aProblem(409, [
                    {
                        code: 'ORDER_INVOICE_LINE_ALREADY_DISCOUNTED',
                        message: 'CN-1 put an amount with no product on this row. Reverse it first.'
                    }
                ])
            );
            const pick = (testId: string, value: string) =>
                wrapper.get(`[data-test=${testId}]`).setValue(value);
            return wrapper
                .get('[data-test=order-fix-line-category]')
                .trigger('click')
                .then(() => pick('line-category-line', 'p2'))
                .then(() => pick('line-category-category', 'Z'))
                .then(() => wrapper.get('[data-test=line-category-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    const alert = wrapper.get('[data-test=line-category-error]');
                    expect(alert.text()).toContain('Reverse it first.');
                    expect(alert.classes().join(' ')).toContain('warning');
                    expect(captureException).not.toHaveBeenCalled();
                });
        });
    });

    it('refuses the exempt category without a reason and calls nothing', () => {
        signIn([
            ['create', 'CreditNote'],
            ['read', 'TaxRule']
        ]);
        useProductsStore().taxOptions = OPTIONS;

        return mountPanel().then(({ wrapper, store }) => {
            vi.spyOn(store, 'fixLineCategory');
            const pick = (testId: string, value: string) =>
                wrapper.get(`[data-test=${testId}]`).setValue(value);
            return pick('line-category-line', 'p2')
                .then(() => pick('line-category-category', 'E'))
                .then(flushPromises)
                .then(() => wrapper.get('[data-test=line-category-dialog] form').trigger('submit'))
                .then(flushPromises)
                .then(() => {
                    expect(store.fixLineCategory).not.toHaveBeenCalled();
                });
        });
    });
});
