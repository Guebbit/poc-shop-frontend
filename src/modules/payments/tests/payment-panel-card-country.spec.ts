/**
 * @module
 * A digital order paid with an EU card of another country than the billing one: the confirm is
 * refused, the panel says why in its own words and shows the "I confirm where I live" tick, and the
 * retry sends it. A card outside the EU only says to use another card.
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import PaymentPanel from '../components/PaymentPanel.vue';
import { usePaymentsStore } from '../store.ts';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { aProblem } from '../../../../tests/support/unit/fixtures.ts';

wireModulesIntoCore();

/**
 * Mounts the panel with `payForOrder` refusing the first attempt with `code`.
 *
 * @param code - The refusal's `errors[].code`.
 */
const mountPanel = (code: string) => {
    const store = usePaymentsStore();
    store.methods = [{ id: 'card' }];
    vi.spyOn(store, 'fetchPaymentForOrder').mockResolvedValue(undefined);
    vi.spyOn(store, 'fetchMethods').mockResolvedValue([{ id: 'card' }]);
    const payForOrder = vi
        .spyOn(store, 'payForOrder')
        .mockRejectedValueOnce(aProblem(422, [{ code, message: 'Server words.' }]))
        .mockRejectedValue(new Error('stop here'));
    const wrapper = mount(PaymentPanel, {
        props: { orderId: 'order-1', orderPayable: true },
        global: { plugins: [vuetify, i18n] }
    });
    return { payForOrder, wrapper };
};

/**
 * Presses "pay".
 *
 * @param wrapper - The mounted panel.
 */
const pay = (wrapper: ReturnType<typeof mountPanel>['wrapper']) =>
    wrapper.get('form').trigger('submit').then(flushPromises);

beforeEach(() => {
    setActivePinia(createPinia());
    return loadLocale('en');
});

describe('PaymentPanel — the card country', () => {
    it('shows the tick after a mismatch, and sends it with the retry', () => {
        const { payForOrder, wrapper } = mountPanel('PAYMENT_CARD_COUNTRY_MISMATCH');

        return flushPromises()
            .then(() => {
                expect(wrapper.find('[data-test=payment-confirm-card-country]').exists()).toBe(
                    false
                );
                return pay(wrapper);
            })
            .then(() => {
                expect(wrapper.get('[data-test=payment-panel-error]').text()).toContain(
                    'Tick the box below'
                );
                return wrapper.get('[data-test=payment-confirm-card-country] input').setValue(true);
            })
            .then(() => pay(wrapper))
            .then(() => {
                expect(payForOrder.mock.calls[0]?.[3]).toBe(false);
                expect(payForOrder.mock.calls[1]?.[3]).toBe(true);
            });
    });

    it('asks for another card, with no tick, when the card is outside the EU', () => {
        const { wrapper } = mountPanel('PAYMENT_CARD_COUNTRY_NOT_SUPPORTED');

        return flushPromises()
            .then(() => pay(wrapper))
            .then(() => {
                expect(wrapper.get('[data-test=payment-panel-error]').text()).toContain(
                    'Use another card'
                );
                expect(wrapper.find('[data-test=payment-confirm-card-country]').exists()).toBe(
                    false
                );
            });
    });
});
