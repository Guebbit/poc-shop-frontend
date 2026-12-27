/**
 * @module
 * "Place order" around a quantity step: it waits for the step, says why, and locks what it sends
 * while the order is out. The page and the store are real; each answer is held by the test.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import {
    getCart,
    updateCartItemByProductId,
    setCartShippingMethod,
    checkout as apiCheckout
} from '@api';
import { useSessionStore, type SessionViewer } from '@/infrastructure/session.ts';
import { loadLocale } from '@/i18n';
import { asStub } from '../../../../tests/support/stub.ts';
import { aCart, anOrder } from './cart-fixtures.ts';
import { gate, answered, type Answer } from '../../../../tests/support/unit/async-answers.ts';
import {
    AddressPickerStub,
    mountCartPage,
    router,
    type MountedCartPage
} from './mount-cart-page.ts';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { emitOn } from '../../../../tests/support/unit/mounted-vm.ts';
import type { CartResponse } from '@types';

wireModulesIntoCore();

vi.mock('@api', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@api')>()),
    getCart: vi.fn(),
    updateCartItemByProductId: vi.fn(),
    setCartShippingMethod: vi.fn(),
    checkout: vi.fn()
}));

beforeEach(() => {
    sessionStorage.clear();
    vi.resetAllMocks();
    vi.mocked(getCart).mockResolvedValue(answered(aCart([['p1', 2]])));
    vi.mocked(setCartShippingMethod).mockImplementation(({ shippingMethodId }) =>
        Promise.resolve(answered(aCart([['p1', 2]], shippingMethodId)))
    );
    vi.mocked(apiCheckout).mockResolvedValue(answered(anOrder({ id: 'o1' })));
    vi.spyOn(router, 'push').mockResolvedValue(undefined);
    setActivePinia(createPinia());
    useSessionStore().viewer = asStub<SessionViewer>({ id: 'u1', email: 'u1@example.com' });
    return loadLocale('en').then(() => router.replace('/en/cart').then(() => router.isReady()));
});

/** The "Place order" button. */
const button = ({ wrapper }: MountedCartPage) => wrapper.get('[data-test=cart-checkout]');

/** Whether "Place order" can be pressed. */
const enabled = (page: MountedCartPage) => button(page).attributes('disabled') === undefined;

/** What the total's live region says. */
const shownTotal = ({ wrapper }: MountedCartPage) => wrapper.get('[data-test=cart-total]').text();

/** The quantity the first line shows. */
const shownQuantity = ({ wrapper }: MountedCartPage) =>
    wrapper.get('[data-test=cart-item] p[role=status] span').text();

/** The body of the order request, once one left. */
const orderBody = () => vi.mocked(apiCheckout).mock.calls[0]?.[0];

/** Mounts the page ready to order: a pickup, a billing entry chosen, a note typed. */
const readyPage = async () => {
    const page = await mountCartPage(aCart([['p1', 2]]));
    await page.pickShipping('pickup', false);
    await page.wrapper.get('[data-test=cart-notes] textarea').setValue('ring twice');
    return page;
};

/**
 * Steps the line from 2 to 3, as a person does before pressing "Place order". Its answer is the
 * test's to give.
 *
 * @param page - The mounted page.
 * @returns The ways to answer the step: with a cart, or with a failure.
 */
const stepLine = async (page: MountedCartPage) => {
    const step = gate<Answer<typeof updateCartItemByProductId>>();
    vi.mocked(updateCartItemByProductId).mockReturnValueOnce(step.promise);
    await page.wrapper.get('[data-test=cart-increase]').trigger('click');
    const sent = () =>
        vi.waitFor(() => {
            expect(updateCartItemByProductId).toHaveBeenCalledTimes(1);
        });
    return {
        answer: async (cart: CartResponse) => {
            await sent();
            step.resolve(answered(cart));
            await flushPromises();
        },
        fail: async () => {
            await sent();
            step.reject({ status: 503, errors: [] });
            await flushPromises();
        }
    };
};

describe('Place order while a quantity step is on its way', () => {
    it('is grey, says "Updating…" for the total, and places nothing when pressed', async () => {
        const page = await readyPage();
        const step = await stepLine(page);

        expect(enabled(page)).toBe(false);
        expect(shownTotal(page)).toBe('Updating…');
        expect(page.wrapper.get('[data-test=cart-total]').attributes('role')).toBe('status');
        await button(page).trigger('click');
        await step.answer(aCart([['p1', 3]], 'pickup'));

        expect(apiCheckout).not.toHaveBeenCalled();
    });

    it('places nothing when the step and the press come before the page could re-render', async () => {
        const page = await readyPage();
        const step = gate<Answer<typeof updateCartItemByProductId>>();
        vi.mocked(updateCartItemByProductId).mockReturnValueOnce(step.promise);

        // Both dispatched in the same task: no re-render, so no `disabled`, in between.
        await Promise.all([
            page.wrapper.get('[data-test=cart-increase]').trigger('click'),
            button(page).trigger('click')
        ]);
        await vi.waitFor(() => {
            expect(updateCartItemByProductId).toHaveBeenCalledTimes(1);
        });
        step.resolve(answered(aCart([['p1', 3]], 'pickup')));
        await flushPromises();

        expect(apiCheckout).not.toHaveBeenCalled();
    });

    it('sends one order, at the total then on screen, on a press after the answer', async () => {
        const page = await readyPage();
        const step = await stepLine(page);
        await step.answer(aCart([['p1', 3]], 'pickup'));

        expect(shownTotal(page)).toContain('30.00');
        await button(page).trigger('click');
        await flushPromises();

        expect(apiCheckout).toHaveBeenCalledTimes(1);
        expect(orderBody()).toMatchObject({
            expectedTotal: { amount: '30.00', currency: 'EUR' },
            notes: 'ring twice',
            billingAddressId: 'billing-1'
        });
    });

    it('stays grey until both of two stepped lines are answered', async () => {
        const two = aCart([
            ['p1', 2],
            ['p2', 2]
        ]);
        vi.mocked(getCart).mockResolvedValue(answered(two));
        vi.mocked(setCartShippingMethod).mockResolvedValue(
            answered(
                aCart(
                    [
                        ['p1', 2],
                        ['p2', 2]
                    ],
                    'pickup'
                )
            )
        );
        const page = await mountCartPage(two);
        await page.pickShipping('pickup', false);
        const first = gate<Answer<typeof updateCartItemByProductId>>();
        const second = gate<Answer<typeof updateCartItemByProductId>>();
        vi.mocked(updateCartItemByProductId)
            .mockReturnValueOnce(first.promise)
            .mockReturnValueOnce(second.promise);
        for (const increase of page.wrapper.findAll('[data-test=cart-increase]')) {
            await increase.trigger('click');
        }
        await vi.waitFor(() => {
            expect(updateCartItemByProductId).toHaveBeenCalledTimes(2);
        });
        const both = aCart(
            [
                ['p1', 3],
                ['p2', 3]
            ],
            'pickup'
        );

        first.resolve(answered(both));
        await flushPromises();
        expect(enabled(page)).toBe(false);
        second.resolve(answered(both));
        await flushPromises();

        expect(enabled(page)).toBe(true);
    });

    it('shows the stock’s own number and warning once answered', async () => {
        const page = await readyPage();
        const step = await stepLine(page);

        // The server's answer to 3 when only 2 can be bought: the line stays at 2, with a warning.
        await step.answer({
            ...aCart([['p1', 2]], 'pickup'),
            warnings: [
                {
                    code: 'MERCHANDISE_NOT_ENOUGH_STOCK',
                    productId: 'p1',
                    requested: 3,
                    resulting: 2
                }
            ]
        });

        expect(shownQuantity(page)).toBe('Quantity: 2');
        expect(page.wrapper.get('[data-test=cart-line-warning]').text()).toContain('2');
        expect(shownTotal(page)).toContain('20.00');
    });

    it('stays grey when the answer leaves a line that cannot be bought', async () => {
        const page = await readyPage();
        const step = await stepLine(page);

        await step.answer(aCart([['p1', 3]], 'pickup', ['p1']));

        expect(enabled(page)).toBe(false);
        expect(shownTotal(page)).toContain('30.00');
    });

    it('gives back the old quantity, total and button, with the error, when the save fails', async () => {
        const page = await readyPage();
        const step = await stepLine(page);

        await step.fail();

        expect(shownQuantity(page)).toBe('Quantity: 2');
        expect(shownTotal(page)).toContain('20.00');
        expect(page.wrapper.find('[data-test=cart-line-action-error]').exists()).toBe(true);
        expect(enabled(page)).toBe(true);
    });
});

/**
 * Presses "Place order" with the order's answer held.
 *
 * @param page - The mounted page.
 * @returns The request's gate.
 */
const pressAndHold = async (page: MountedCartPage) => {
    const order = gate<Answer<typeof apiCheckout>>();
    vi.mocked(apiCheckout).mockReturnValueOnce(order.promise);
    await button(page).trigger('click');
    await flushPromises();
    return order;
};

/** The fieldset the order's own fields sit in. */
const orderFields = ({ wrapper }: MountedCartPage) => wrapper.get('fieldset');

describe('while the order is being placed', () => {
    it('locks everything the order carries, from shipping to the note', async () => {
        const page = await readyPage();
        expect(orderFields(page).attributes('disabled')).toBeUndefined();

        await pressAndHold(page);

        expect(orderFields(page).attributes('disabled')).toBeDefined();
        for (const part of [
            '[data-test=shipping-selector-stub]',
            '[data-test=billing-address-picker]',
            '[data-test=cart-notes]'
        ]) {
            expect(orderFields(page).find(part).exists()).toBe(true);
        }
        expect(orderFields(page).find('[data-test=cart-checkout]').exists()).toBe(false);
        expect(page.wrapper.get('[data-test=cart-increase]').attributes('disabled')).toBeDefined();
    });

    it('sends what was on screen at the press', async () => {
        const page = await readyPage();
        await pressAndHold(page);

        const billing = page.wrapper
            .findAllComponents(AddressPickerStub)
            .find((picker) => picker.props('purpose') === 'billing');
        if (!billing) throw new Error('no billing picker');
        emitOn(billing, 'update:modelValue', 'billing-2');
        await flushPromises();

        expect(orderBody()).toMatchObject({
            notes: 'ring twice',
            billingAddressId: 'billing-1'
        });
    });

    it('unlocks the fields when the order is refused', async () => {
        const page = await readyPage();
        const order = await pressAndHold(page);

        order.reject({ status: 422, errors: [{ code: 'CART_BUYER_TAX_CODE_REQUIRED' }] });
        await flushPromises();

        expect(orderFields(page).attributes('disabled')).toBeUndefined();
        expect(enabled(page)).toBe(true);
    });
});

/** Mounts the ready page into the document, where an element can hold focus. */
const attachedPage = async () => {
    const page = await readyPage();
    document.body.append(page.wrapper.get('#cart-page').element);
    return page;
};

describe('focus after a refusal', () => {
    const refusal = { status: 422, errors: [{ code: 'CART_BUYER_TAX_CODE_REQUIRED' }] };

    it('goes back to "Place order" when it fell to the page body', async () => {
        const page = await attachedPage();
        page.wrapper.get<HTMLElement>('[data-test=cart-checkout]').element.focus();
        const order = await pressAndHold(page);
        // A browser moves focus to the body when the focused button is disabled; jsdom does not.
        // Narrowing cast: what holds focus is the button focused above, or the body.
        (document.activeElement as HTMLElement | null)?.blur();
        expect(document.activeElement).toBe(document.body);

        order.reject(refusal);
        await flushPromises();

        expect(document.activeElement).toBe(button(page).element);
        page.wrapper.unmount();
        document.body.replaceChildren();
    });

    it('stays where the shopper moved it', async () => {
        const page = await attachedPage();
        const order = await pressAndHold(page);
        const elsewhere = document.createElement('input');
        document.body.append(elsewhere);
        elsewhere.focus();

        order.reject(refusal);
        await flushPromises();

        expect(document.activeElement).toBe(elsewhere);
        page.wrapper.unmount();
        document.body.replaceChildren();
    });
});
