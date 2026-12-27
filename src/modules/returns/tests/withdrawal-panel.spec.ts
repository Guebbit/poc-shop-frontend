/**
 * @module
 * The withdrawal panel: the button shows only on the server's say-so, asks before it acts, and
 * reports the outcome. The store's own calls are spied, as the sibling component specs do — the
 * transport is `store.spec.ts`'s job.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { createRouter, createMemoryHistory } from 'vue-router';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import WithdrawalPanel from '../components/WithdrawalPanel.vue';
import ReturnRequestForm from '../components/ReturnRequestForm.vue';
import { useReturnsStore } from '../store.ts';
import { useDialogStore } from '@/ui/dialog.ts';
import { useSessionStore } from '@/infrastructure/session.ts';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { aReturn } from './return-fixtures.ts';
import { emitOn } from '../../../../tests/support/unit/mounted-vm.ts';
import type { ReturnListItem, ReturnOptions, WithdrawBlockedReason } from '@types';
import { signInForTest } from '../../../../tests/support/unit/fake-session.ts';
import { getReturnOptions } from '@api';

/**
 * Wrapped, real implementation and all, so one case can hold the options read open: the others
 * spy the store's own action and never reach it.
 */
vi.mock('@api', async (importOriginal) => {
    const actual = await importOriginal<typeof import('@api')>();
    return { ...actual, getReturnOptions: vi.fn(actual.getReturnOptions) };
});

wireModulesIntoCore();

/**
 * A router that knows the return route the panel links to.
 */
const router = createRouter({
    history: createMemoryHistory(),
    routes: [
        { path: '/:locale/returns/:id', name: 'ReturnTarget', component: { template: '<i />' } },
        { path: '/:locale/contact', name: 'Contact', component: { template: '<i />' } }
    ]
});

/**
 * What `GET /returns/options` answers for an order with nothing to return or cancel.
 */
const NO_OPTIONS: ReturnOptions = {
    orderId: 'o1',
    currency: 'EUR',
    reasons: [],
    exceptions: [],
    returnable: [],
    cancelable: []
};

/**
 * Mounts the panel with the store's calls spied BEFORE mount — the component destructures its
 * actions at setup time.
 *
 * @param props - what the order page would pass
 * @param existing - the returns already opened on the order
 * @param options - what the server says can still be returned and canceled
 * @returns the wrapper and the store
 */
const mountPanel = (
    props: {
        canWithdraw?: boolean;
        withdrawBlocked?: WithdrawBlockedReason;
        withdrawUntil?: string;
        orderNumber?: string;
        partlyShipped?: boolean;
    },
    existing: ReturnListItem[] = [],
    options: ReturnOptions = NO_OPTIONS
) => {
    const store = useReturnsStore();
    vi.spyOn(store, 'fetchOrderReturns').mockResolvedValue(existing);
    vi.spyOn(store, 'fetchReturnOptions').mockResolvedValue(options);
    vi.spyOn(store, 'openReturn').mockResolvedValue(
        aReturn({ status: 'closed', reason: 'withdrawal', lines: [] })
    );
    const wrapper = mount(WithdrawalPanel, {
        props: { orderId: 'o1', ...props },
        global: {
            plugins: [vuetify, i18n, router],
            stubs: { VDialog: { template: '<div><slot /></div>' } }
        }
    });
    return { wrapper, store };
};

/**
 * Signs in a caller holding the given abilities, as `OrdersList.spec` does.
 *
 * @param tenant - the `[action, subject]` pairs the caller holds
 */
const signInWith = (tenant: [string, string][]) => {
    const session = useSessionStore();
    signInForTest();
    session.viewer = { id: 'u2', email: 'staff@example.com', role: 'owner' };
    session.setAbilities({ tenant, platform: [] });
};

/**
 * Mounts a panel whose withdrawal the server refuses, and presses through the confirmation.
 *
 * @returns the wrapper and the store
 */
const pressAndBeRefused = async () => {
    vi.spyOn(useDialogStore(), 'confirm').mockResolvedValue(true);
    const mounted = mountPanel({ canWithdraw: true });
    vi.mocked(mounted.store.openReturn).mockRejectedValue(
        Object.assign(new Error('window closed'), {
            response: { data: { message: 'Window closed' } }
        })
    );
    await flushPromises();

    await mounted.wrapper.get('[data-test=withdraw-button]').trigger('click');
    await flushPromises();
    return mounted;
};

beforeEach(() => {
    setActivePinia(createPinia());
    return loadLocale('en');
});

describe('WithdrawalPanel', () => {
    it('renders nothing when there is no button to show and no return to report', async () => {
        const { wrapper } = mountPanel({ canWithdraw: false });
        await flushPromises();

        expect(wrapper.find('[data-test=withdrawal-panel]').exists()).toBe(false);
    });

    it('offers the button with the deadline the server sent', async () => {
        const { wrapper } = mountPanel({
            canWithdraw: true,
            withdrawUntil: '2026-10-01T10:00:00Z'
        });
        await flushPromises();

        expect(wrapper.find('[data-test=withdraw-button]').exists()).toBe(true);
        expect(wrapper.get('[data-test=withdrawal-until]').text()).toContain('2026');
    });

    it('names the last day as a date only, never a time of day', async () => {
        const { wrapper } = mountPanel({
            canWithdraw: true,
            withdrawUntil: '2026-12-05T23:59:59.999Z'
        });
        await flushPromises();

        const text = wrapper.get('[data-test=withdrawal-until]').text();

        expect(text).toMatch(/until the end of .*December 5, 2026/);
        expect(text).not.toMatch(/\d:\d\d/);
    });

    it('says the period starts at delivery while the window has no end yet', async () => {
        const { wrapper } = mountPanel({ canWithdraw: true });
        await flushPromises();

        expect(wrapper.get('[data-test=withdrawal-until]').text()).toMatch(/delivered/i);
    });

    it('withdraws only after the confirmation, and tells the page', async () => {
        vi.spyOn(useDialogStore(), 'confirm').mockResolvedValue(true);
        const { wrapper, store } = mountPanel({ canWithdraw: true });
        await flushPromises();

        await wrapper.get('[data-test=withdraw-button]').trigger('click');
        await flushPromises();

        expect(store.openReturn).toHaveBeenCalledWith({ orderId: 'o1', reason: 'withdrawal' });
        expect(wrapper.emitted('opened')).toHaveLength(1);
    });

    it('does nothing when the confirmation is declined', async () => {
        vi.spyOn(useDialogStore(), 'confirm').mockResolvedValue(false);
        const { wrapper, store } = mountPanel({ canWithdraw: true });
        await flushPromises();

        await wrapper.get('[data-test=withdraw-button]').trigger('click');
        await flushPromises();

        expect(store.openReturn).not.toHaveBeenCalled();
        expect(wrapper.emitted('opened')).toBeUndefined();
    });

    it('blocks the button in place with the server’s message when the withdrawal is refused', async () => {
        const { wrapper } = await pressAndBeRefused();

        expect(wrapper.find('[data-test=withdraw-error]').exists()).toBe(true);
    });

    it('re-reads after a refusal, since part of the order may be cancelled already', async () => {
        const { wrapper, store } = await pressAndBeRefused();

        expect(wrapper.emitted('opened')).toHaveLength(1);
        // Once on mount, once at the press, once after the refusal.
        expect(store.fetchReturnOptions).toHaveBeenCalledTimes(3);
        expect(store.fetchOrderReturns).toHaveBeenCalledTimes(2);
    });

    it('keeps the refusal on screen when the re-read takes the button away', async () => {
        const { wrapper } = await pressAndBeRefused();

        await wrapper.setProps({ canWithdraw: false });

        expect(wrapper.find('[data-test=withdraw-button]').exists()).toBe(false);
        expect(wrapper.find('[data-test=withdraw-error]').exists()).toBe(true);
    });

    it.each(['goes through', 'is refused'])(
        'puts the lost focus on the panel’s heading when the withdrawal %s',
        async (outcome) => {
            vi.spyOn(useDialogStore(), 'confirm').mockResolvedValue(true);
            const { wrapper, store } = mountPanel({ canWithdraw: true }, [aReturn()]);
            await flushPromises();
            const panel = wrapper.get('[data-test=withdrawal-panel]').element;
            document.body.append(panel);
            const button = wrapper.get<HTMLButtonElement>('[data-test=withdraw-button]').element;
            // What a browser does to a focused button that is disabled or removed; jsdom does not.
            vi.mocked(store.openReturn).mockImplementation(() => {
                button.blur();
                return outcome === 'goes through'
                    ? Promise.resolve(aReturn())
                    : Promise.reject(new Error('window closed'));
            });
            button.focus();

            await wrapper.get('[data-test=withdraw-button]').trigger('click');
            await flushPromises();

            const heading = wrapper.get('h3').element;
            expect(document.activeElement).toBe(heading);
            await wrapper.setProps({ canWithdraw: false });
            expect(document.activeElement).toBe(heading);
            panel.remove();
        }
    );

    it.each([
        ['all_excluded', /made to your specifications/i],
        ['window_closed', /has ended/i],
        ['nothing_left', /already been returned/i]
    ] as const)('shows the button disabled with the server’s reason %s', async (reason, text) => {
        const { wrapper } = mountPanel({ canWithdraw: false, withdrawBlocked: reason });
        await flushPromises();

        const button = wrapper.get('[data-test=withdraw-button]');
        expect(button.attributes('disabled')).toBeDefined();
        expect(wrapper.get('[data-test=withdraw-blocked-reason]').text()).toMatch(text);
        expect(wrapper.find('[data-test=withdraw-blocked-contact]').exists()).toBe(true);
    });

    it('never sends a withdrawal from the disabled button', async () => {
        const { wrapper, store } = mountPanel({
            canWithdraw: false,
            withdrawBlocked: 'window_closed'
        });
        await flushPromises();

        await wrapper.get('[data-test=withdraw-button]').trigger('click');

        expect(store.openReturn).not.toHaveBeenCalled();
    });

    it('offers the enabled button, not the reason, when the server allows it', async () => {
        const { wrapper } = mountPanel({ canWithdraw: true });
        await flushPromises();

        expect(wrapper.find('[data-test=withdraw-blocked-reason]').exists()).toBe(false);
    });

    it('lists what became of a withdrawal already opened', async () => {
        const { wrapper } = mountPanel({ canWithdraw: false }, [aReturn()]);
        await flushPromises();

        expect(wrapper.findAll('[data-test=order-return]')).toHaveLength(1);
        expect(wrapper.get('[data-test=order-return]').text()).toContain('Withdrawal');
    });

    describe('staff acting for the buyer', () => {
        const FOR_BUYER: ReturnOptions = {
            ...NO_OPTIONS,
            reasons: ['withdrawal', 'defective', 'wrong_item', 'other'],
            exceptions: ['other'],
            returnable: [{ productId: 'p1', title: 'Shirt', quantity: 1, withdrawable: true }]
        };

        it('offers Record a withdrawal and the staff form to a caller holding update:Return', async () => {
            signInWith([['update', 'Return']]);
            const { wrapper } = mountPanel({}, [], FOR_BUYER);
            await flushPromises();

            expect(wrapper.find('[data-test=record-withdrawal-open]').exists()).toBe(true);
            const form = wrapper.getComponent(ReturnRequestForm);
            expect(form.props('staff')).toBe(true);
            expect(form.props('exceptions')).toEqual(['other']);
        });

        it('offers neither to the buyer, whose own button the server drives', async () => {
            signInWith([['update', 'Return']]);
            const { wrapper } = mountPanel({ canWithdraw: true }, [], FOR_BUYER);
            await flushPromises();

            expect(wrapper.find('[data-test=record-withdrawal-open]').exists()).toBe(false);
            expect(wrapper.getComponent(ReturnRequestForm).props('staff')).toBe(false);
        });

        it('offers nothing to a caller without update:Return', async () => {
            signInWith([['read', 'Return']]);
            const { wrapper } = mountPanel({}, [], {
                ...FOR_BUYER,
                reasons: [],
                returnable: []
            });
            await flushPromises();

            expect(wrapper.find('[data-test=record-withdrawal-open]').exists()).toBe(false);
        });
    });

    describe('returns form', () => {
        /**
         * What the server says has shipped and can still come back.
         */
        const RETURNABLE: ReturnOptions = {
            ...NO_OPTIONS,
            reasons: ['withdrawal', 'defective', 'wrong_item', 'other'],
            returnable: [{ productId: 'p1', title: 'Shirt', quantity: 1, withdrawable: true }]
        };

        it('is offered when the server lists something returnable, with no withdrawal button needed', async () => {
            const { wrapper } = mountPanel({}, [], RETURNABLE);
            await flushPromises();

            expect(wrapper.find('[data-test=return-request]').exists()).toBe(true);
            expect(wrapper.find('[data-test=withdraw-button]').exists()).toBe(false);
        });

        it('is not offered while nothing is returnable', async () => {
            const { wrapper } = mountPanel({}, [], NO_OPTIONS);
            await flushPromises();

            expect(wrapper.find('[data-test=withdrawal-panel]').exists()).toBe(false);
        });

        it('hands the form the server’s quantities, uncounted', async () => {
            const { wrapper } = mountPanel({}, [], RETURNABLE);
            await flushPromises();

            expect(wrapper.getComponent(ReturnRequestForm).props('lines')).toEqual(
                RETURNABLE.returnable
            );
        });

        it('hands the form the reasons still open, without the withdrawal button’s own', async () => {
            const { wrapper } = mountPanel({}, [], {
                ...RETURNABLE,
                reasons: ['defective', 'wrong_item']
            });
            await flushPromises();

            expect(wrapper.getComponent(ReturnRequestForm).props('reasons')).toEqual([
                'defective',
                'wrong_item'
            ]);
        });

        it('offers no form once only the withdrawal reason is left', async () => {
            const { wrapper } = mountPanel({}, [], { ...RETURNABLE, reasons: ['withdrawal'] });
            await flushPromises();

            expect(wrapper.find('[data-test=return-request]').exists()).toBe(false);
        });

        it('tells the page and re-reads the lists when a return was opened', async () => {
            const { wrapper, store } = mountPanel({}, [], RETURNABLE);
            await flushPromises();
            const calls = vi.mocked(store.fetchReturnOptions).mock.calls.length;

            emitOn(wrapper.getComponent(ReturnRequestForm), 'opened');
            await flushPromises();

            expect(wrapper.emitted('opened')).toHaveLength(1);
            expect(vi.mocked(store.fetchReturnOptions).mock.calls.length).toBe(calls + 1);
        });

        it('stays out of the way when the options read is refused', async () => {
            const { wrapper, store } = mountPanel({}, []);
            vi.mocked(store.fetchReturnOptions).mockRejectedValue(new Error('forbidden'));
            await flushPromises();

            expect(wrapper.find('[data-test=withdrawal-panel]').exists()).toBe(false);
        });
    });

    describe('the confirmation window', () => {
        it.each([
            ['en', 'Withdraw from this order?', 'Confirm withdrawal', 'Go back'],
            ['it', 'Recedere da questo ordine?', 'Conferma recesso', 'Torna indietro']
        ] as const)(
            'is labelled as a withdrawal, in %s',
            async (locale, title, confirmLabel, cancelLabel) => {
                await loadLocale(locale);
                const ask = vi.spyOn(useDialogStore(), 'confirm').mockResolvedValue(false);
                const { wrapper } = mountPanel({ canWithdraw: true });
                await flushPromises();

                await wrapper.get('[data-test=withdraw-button]').trigger('click');
                await flushPromises();

                expect(ask).toHaveBeenCalledWith(
                    expect.objectContaining({ title, confirmLabel, cancelLabel })
                );
            }
        );
    });

    describe('a withdrawal that leaves made-to-order goods', () => {
        /**
         * Two groups before anything left: an ordinary one, and a made-to-order one that stays.
         */
        const MIXED: ReturnOptions = {
            ...NO_OPTIONS,
            cancelable: [
                {
                    fulfillmentOrderId: 'fo1',
                    number: 1,
                    lines: [{ productId: 'p1', title: 'Shirt', quantity: 2 }],
                    refundAmount: '20.00',
                    shippingRefund: '0.00',
                    cancel: true
                },
                {
                    fulfillmentOrderId: 'fo2',
                    number: 2,
                    lines: [{ productId: 'p2', title: 'Mug', quantity: 1 }],
                    refundAmount: '12.50',
                    shippingRefund: '0.00',
                    cancel: false
                }
            ]
        };

        const QUESTION =
            'Order o1. You will receive a written confirmation with the date and time.';
        const SUCCESS = 'Withdrawal received. A confirmation is on its way to your email.';

        /**
         * Mounts the panel with the server answering `options`, ready for one press.
         *
         * @param options - what `GET /returns/options` answers
         * @param answered - the `kind` of the record the withdrawal writes
         * @param partlyShipped - what the order page says has left
         * @returns the wrapper, the store, and the two doors the outcome shows on
         */
        const ready = async (
            options: ReturnOptions,
            answered: 'cancellation' | 'return' = 'cancellation',
            partlyShipped = false
        ) => {
            const ask = vi.spyOn(useDialogStore(), 'confirm').mockResolvedValue(true);
            const toast = vi.spyOn(useNotificationsStore(), 'addMessage');
            const { wrapper, store } = mountPanel(
                { canWithdraw: true, partlyShipped },
                [],
                options
            );
            vi.mocked(store.openReturn).mockResolvedValue(
                aReturn({ kind: answered, status: 'closed', reason: 'withdrawal', lines: [] })
            );
            await flushPromises();
            const press = async () => {
                await wrapper.get('[data-test=withdraw-button]').trigger('click');
                await flushPromises();
            };
            return { wrapper, store, ask, toast, press };
        };

        it('names what goes and what stays, before and after', async () => {
            const { store, ask, toast, press } = await ready(MIXED);

            await press();

            const [[{ message }]] = ask.mock.calls;
            expect(message).toContain('This cancels: 2 × Shirt.');
            expect(message).toContain('stay in your order: 1 × Mug.');
            expect(toast).toHaveBeenCalledWith(
                expect.stringContaining('Still in your order: 1 × Mug.')
            );
            expect(store.openReturn).toHaveBeenCalledWith({ orderId: 'o1', reason: 'withdrawal' });
        });

        it('claims nothing stays when the answer is a return, the page being old', async () => {
            const { ask, toast, press } = await ready(MIXED, 'return');

            await press();

            const [[{ message }]] = ask.mock.calls;
            expect(message).toContain('This cancels: 2 × Shirt.');
            expect(toast).toHaveBeenCalledWith(SUCCESS);
        });

        it.each([
            ['something has left, as the order says', MIXED, true],
            [
                'something has left, as the options say',
                {
                    ...MIXED,
                    returnable: [{ productId: 'p3', title: 'Hat', quantity: 1, withdrawable: true }]
                },
                false
            ],
            [
                'the shop has not started, so everything goes',
                {
                    ...MIXED,
                    cancelable: MIXED.cancelable.map((group) => ({ ...group, cancel: true }))
                },
                false
            ],
            ['the order has one group', NO_OPTIONS, false]
        ])('asks and answers as for the whole order when %s', async (_, options, shipped) => {
            const { ask, toast, press } = await ready(options, 'cancellation', shipped);

            await press();

            expect(ask).toHaveBeenCalledWith(expect.objectContaining({ message: QUESTION }));
            expect(toast).toHaveBeenCalledWith(SUCCESS);
        });

        it('asks from the options as they are at the press, not as the page opened', async () => {
            const { store, ask, press } = await ready(NO_OPTIONS);
            vi.mocked(store.fetchReturnOptions).mockResolvedValue(MIXED);

            await press();

            const [[{ message }]] = ask.mock.calls;
            expect(message).toContain('stay in your order: 1 × Mug.');
        });

        it('goes on with the options already read when the read at the press fails', async () => {
            const { store, ask, press } = await ready(MIXED);
            vi.mocked(store.fetchReturnOptions).mockRejectedValueOnce(new Error('offline'));

            await press();

            const [[{ message }]] = ask.mock.calls;
            expect(message).toContain('stay in your order: 1 × Mug.');
            expect(store.openReturn).toHaveBeenCalledOnce();
        });

        it.each([
            [
                'only part goes',
                MIXED,
                'Order 2026-000001. This cancels: 2 × Shirt. These items stay in your order: 1 × Mug. If you want to ask about them, write to us. You will receive a written confirmation with the date and time.'
            ],
            [
                'the whole order goes',
                NO_OPTIONS,
                'Order 2026-000001. You will receive a written confirmation with the date and time.'
            ]
        ])('names the order by its number when %s', async (_, options, question) => {
            const { wrapper, ask, press } = await ready(options);
            await wrapper.setProps({ orderNumber: '2026-000001' });

            await press();

            expect(ask).toHaveBeenCalledWith(expect.objectContaining({ message: question }));
        });

        it('keeps what was loaded when the connection drops at the press', async () => {
            const ask = vi.spyOn(useDialogStore(), 'confirm').mockResolvedValue(true);
            const { wrapper, store } = mountPanel({ canWithdraw: true }, [aReturn()], MIXED);
            await flushPromises();
            const offline = new Error('offline');
            vi.mocked(store.openReturn).mockRejectedValue(offline);
            vi.mocked(store.fetchOrderReturns).mockRejectedValue(offline);
            // The read at the press answers, then the connection is gone.
            vi.mocked(store.fetchReturnOptions)
                .mockRejectedValue(offline)
                .mockResolvedValueOnce(MIXED);

            await wrapper.get('[data-test=withdraw-button]').trigger('click');
            await flushPromises();

            expect(wrapper.find('[data-test=cancelable-list]').exists()).toBe(true);
            expect(wrapper.findAll('[data-test=order-return]')).toHaveLength(1);

            await wrapper.get('[data-test=withdraw-button]').trigger('click');
            await flushPromises();

            const [, [second]] = ask.mock.calls;
            expect(second.message).toContain('stay in your order: 1 × Mug.');
        });

        it('asks nothing once the page was left during the read', async () => {
            const { wrapper, store, ask } = await ready(MIXED);
            const answer = Promise.withResolvers<ReturnOptions>();
            vi.mocked(store.fetchReturnOptions).mockReturnValueOnce(answer.promise);

            await wrapper.get('[data-test=withdraw-button]').trigger('click');
            wrapper.unmount();
            answer.resolve(MIXED);
            await flushPromises();

            expect(ask).not.toHaveBeenCalled();
        });

        it('hands the focus back to the button before asking', async () => {
            const { wrapper, store, ask } = await ready(MIXED);
            const panel = wrapper.get('[data-test=withdrawal-panel]').element;
            document.body.append(panel);
            const button = wrapper.get<HTMLButtonElement>('[data-test=withdraw-button]').element;
            // The store's own read from here on, so the real `loading` disables and re-enables.
            vi.mocked(store.fetchReturnOptions).mockRestore();
            const answer = Promise.withResolvers<ReturnOptions>();
            vi.mocked(getReturnOptions).mockReturnValueOnce(answer.promise);
            let focused: Element | null = null;
            ask.mockImplementationOnce(() => {
                focused = document.activeElement;
                return Promise.resolve(false);
            });
            button.focus();

            await wrapper.get('[data-test=withdraw-button]').trigger('click');
            await flushPromises();
            expect(button.disabled).toBe(true);
            // What a browser does to a focused button that turns disabled; jsdom does not.
            button.disabled = false;
            button.blur();
            button.disabled = true;
            answer.resolve(MIXED);
            await flushPromises();

            expect(focused).toBe(button);
            panel.remove();
        });
    });

    describe('cancelling what has not shipped', () => {
        /**
         * One fulfillment order with a remainder, and what cancelling it would refund.
         */
        const CANCELABLE: ReturnOptions = {
            ...NO_OPTIONS,
            cancelable: [
                {
                    fulfillmentOrderId: 'fo2',
                    number: 2,
                    lines: [{ productId: 'p2', title: 'Mug', quantity: 1 }],
                    refundAmount: '12.50',
                    shippingRefund: '0.00',
                    cancel: true
                }
            ]
        };

        it('lets the buyer cancel a remainder as part of their withdrawal', async () => {
            const { wrapper, store } = mountPanel({ canWithdraw: true }, [], CANCELABLE);
            await flushPromises();
            expect(wrapper.get('[data-test=cancelable-item]').text()).toContain('12.50');
            expect(wrapper.find('[data-test=cancel-hint]').exists()).toBe(true);

            await wrapper.get('[data-test=cancel-remainder-open]').trigger('click');
            await wrapper.get('[data-test=cancel-remainder-confirm]').trigger('click');
            await flushPromises();

            expect(store.openReturn).toHaveBeenCalledWith({
                orderId: 'o1',
                kind: 'cancellation',
                fulfillmentOrderId: 'fo2',
                reason: 'withdrawal'
            });
            expect(wrapper.emitted('opened')).toHaveLength(1);
        });

        it('lets staff holding the refund key do it too, without the withdrawal button', async () => {
            signInWith([['create', 'Refund']]);
            const { wrapper } = mountPanel({ canWithdraw: false }, [], CANCELABLE);
            await flushPromises();

            expect(wrapper.find('[data-test=cancel-remainder-open]').exists()).toBe(true);
            expect(wrapper.find('[data-test=withdraw-button]').exists()).toBe(false);
            expect(wrapper.find('[data-test=cancel-hint]').exists()).toBe(false);
        });

        it('hides a remainder the server says this caller may not cancel', async () => {
            signInWith([['create', 'Refund']]);
            const [first] = CANCELABLE.cancelable;
            const refused: ReturnOptions = {
                ...CANCELABLE,
                cancelable: [{ ...first, cancel: false }]
            };
            const { wrapper } = mountPanel({ canWithdraw: false }, [], refused);
            await flushPromises();

            expect(wrapper.find('[data-test=cancelable-list]').exists()).toBe(false);
        });

        it('offers nothing to a caller who is neither the buyer nor holds the refund key', async () => {
            signInWith([['read', 'Order']]);
            const { wrapper } = mountPanel({ canWithdraw: false }, [], CANCELABLE);
            await flushPromises();

            expect(wrapper.find('[data-test=cancel-remainder-open]').exists()).toBe(false);
        });
    });
});
