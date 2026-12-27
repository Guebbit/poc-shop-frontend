/**
 * @module
 * The total "Place order" names after a quantity step, through the real HTTP chain (MSW): it is one
 * the page had painted. The step's answer is held, and carries a new price.
 */
import { beforeAll, beforeEach, expect, it, vi } from 'vitest';
import { flushPromises } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { http, HttpResponse } from 'msw';
import { server } from '../../../../tests/support/unit/msw-server.ts';
import { installInterceptors } from '../../../../tests/support/unit/install-interceptors.ts';
import { asStub } from '../../../../tests/support/stub.ts';
import { signInForTest } from '../../../../tests/support/unit/fake-session.ts';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { gate } from '../../../../tests/support/unit/async-answers.ts';
import { instance } from '@/infrastructure/http/client.ts';
import { useSessionStore, type SessionViewer } from '@/infrastructure/session.ts';
import { loadLocale } from '@/i18n';
import { aCart, anOrder } from './cart-fixtures.ts';
import { mountCartPage, router } from './mount-cart-page.ts';
import type { CartResponse } from '@types';

wireModulesIntoCore();

const API = 'https://api.test';

/** The cart after the step, with the unit price risen from 10 to 15 meanwhile. */
const dearer = (): CartResponse => {
    const cart = aCart([['p1', 3]], 'pickup');
    return { ...cart, summary: { ...cart.summary, itemsTotal: '45.00', totalPrice: '45.00' } };
};

/** What the total showed, one entry per change. */
let painted: string[] = [];

/** {@link painted} as it stood when the order request was built. */
let paintedWhenBuilt: string[] | undefined;

beforeAll(() =>
    installInterceptors().then(() => {
        instance.interceptors.request.use((config) => {
            if (config.url === '/cart/checkout') paintedWhenBuilt = [...painted];
            return config;
        });
    })
);

beforeEach(() => {
    painted = [];
    paintedWhenBuilt = undefined;
    setActivePinia(createPinia());
    signInForTest();
    useSessionStore().viewer = asStub<SessionViewer>({ id: 'u1', email: 'u1@example.com' });
    return loadLocale('en').then(() => router.push('/en/cart').then(() => router.isReady()));
});

const pause = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

it('never shows the old total beside the grey button, and sends a total it painted', async () => {
    let sentTotal: string | undefined;
    const held = gate<undefined>();
    let served = aCart([['p1', 2]]);
    server.use(
        http.get(`${API}/cart`, () => HttpResponse.json(served)),
        http.put(`${API}/cart/shipping-method`, () => {
            served = aCart([['p1', 2]], 'pickup');
            return HttpResponse.json(served);
        }),
        http.patch(`${API}/cart/items/p1`, () =>
            held.promise.then(() => HttpResponse.json(dearer()))
        ),
        http.post(`${API}/cart/checkout`, async ({ request }) => {
            const body = (await request.json()) as { expectedTotal: { amount: string } };
            sentTotal = body.expectedTotal.amount;
            return HttpResponse.json(anOrder({ id: 'o1' }), { status: 201 });
        }),
        http.all(`${API}/*`, () => HttpResponse.json({}, { status: 404 }))
    );
    const page = await mountCartPage(aCart([['p1', 2]]));
    await page.pickShipping('pickup', false);
    await pause(100);
    await flushPromises();
    vi.spyOn(router, 'push').mockResolvedValue(undefined);
    const total = () => page.wrapper.get('[data-test=cart-total]').text();
    const button = () => page.wrapper.get('[data-test=cart-checkout]');

    const paint = () => {
        // The order's answer empties the cart, and the total goes with it.
        if (sentTotal !== undefined) return;
        if (painted.at(-1) !== total()) painted.push(total());
        requestAnimationFrame(paint);
    };
    requestAnimationFrame(paint);
    await pause(50);

    await page.wrapper.get('[data-test=cart-increase]').trigger('click');
    await button().trigger('click');
    await pause(150);
    expect(total()).toBe('Updating…');
    expect(sentTotal).toBeUndefined();

    held.resolve(undefined);
    await vi.waitFor(() => {
        expect(button().attributes('disabled')).toBeUndefined();
    });
    await pause(50);
    await button().trigger('click');
    await vi.waitFor(() => {
        expect(sentTotal).toBe('45.00');
    });

    expect(paintedWhenBuilt?.join(' ')).toContain('45.00');
});
