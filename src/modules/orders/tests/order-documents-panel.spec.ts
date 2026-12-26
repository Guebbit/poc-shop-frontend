/**
 * @module
 * Staff's tax-document panel on the order page: the list with each e-invoice status, "Send again"
 * only where the server says it would work, and the three actions that write (a credit note by
 * hand, its reversal, a line's VAT category). The store's own calls are spied: what is proven is
 * what the panel and its dialogs send and show.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { ref } from 'vue';
import OrderDocumentsPanel from '../components/OrderDocumentsPanel.vue';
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
    grandTotal: '5.00'
};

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

    it('lists what refunds already credited, each by its own kind, and nothing else', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel([INVOICE, GOODWILL, REFUND_NOTE, REFUND_RECORD]).then(({ wrapper }) => {
            expect(wrapper.get('[data-test=credit-note-refund-notes]').text()).toBe(
                'Already credited by refunds on this order: Credit note CN-2 (€15.00, 3/5/2026); Credit record SR-1-2 (€5.00, 3/6/2026).'
            );
        });
    });

    it('writes no refund line when no refund issued a note', () => {
        signIn([['create', 'CreditNote']]);

        return mountPanel([INVOICE, GOODWILL]).then(({ wrapper }) => {
            expect(wrapper.find('[data-test=credit-note-refund-notes]').exists()).toBe(false);
        });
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
                    expect(store.fetchDocuments).toHaveBeenCalledTimes(2);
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
            return wrapper
                .get('[data-test=order-document-reverse]')
                .trigger('click')
                .then(flushPromises)
                .then(() => wrapper.get('[data-test=reverse-credit-note-submit]').trigger('click'))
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
                });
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
                    expect(store.fetchDocuments).toHaveBeenCalledTimes(2);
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
                    expect(store.fetchDocuments).toHaveBeenCalledTimes(2);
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
