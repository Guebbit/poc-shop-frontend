/**
 * @module
 * Mounts the real form component and spies on the store's own write, the same pattern
 * `stock-movement-form.spec.ts` uses: the field state and validation are this component's job,
 * the write itself is the store's, already proven in `store.spec.ts`.
 */
import { describe, expect, it, beforeEach, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import { useNotificationsStore } from '@guebbit/vue-toolkit';
import RecordOfflinePaymentForm from '../components/RecordOfflinePaymentForm.vue';
import { usePaymentsStore } from '../store.ts';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { aProblem } from '../../../../tests/support/unit/fixtures.ts';

wireModulesIntoCore();

/**
 * The shop's zone and its load are faked, the day helpers are the real ones; the load is answered at
 * once, so the form's request is what a test sees. The zone is far from any browser's (UTC+14), so a
 * caller that drops it goes red.
 */
vi.mock('@/modules/shop', async (importOriginal) => ({
    ...(await importOriginal<typeof import('@/modules/shop')>()),
    loadShop: () => Promise.resolve(undefined),
    shopTimeZone: { value: 'Pacific/Kiritimati' }
}));

/**
 * Stands in for Vuetify's `v-select`, same reasoning as `stock-movement-form.spec.ts`'s stub: a
 * real teleported overlay is unrelated to what this suite proves. `bank_transfer` is the second
 * option so a change event actually moves the model off its default (`bank_transfer` is first in
 * the generated enum — see `OutsideMoneyMethod` — so this stub lists it second to
 * keep the "picks something other than the default" case meaningful).
 */
const V_SELECT_STUB = {
    props: ['modelValue'],
    emits: ['update:modelValue'],
    template:
        '<select :value="modelValue" @change="$emit(\'update:modelValue\', $event.target.value)">' +
        '<option value="cash">Cash</option><option value="bank_transfer">Bank transfer</option></select>'
};

/**
 * Mounts the offline-payment form, with the method select stubbed.
 *
 * @param lateTransfer - the payment's `actions.recordLateTransfer`, when the page passes it
 */
const mountForm = (lateTransfer?: boolean) =>
    mount(RecordOfflinePaymentForm, {
        props: { orderId: 'order-1', lateTransfer },
        global: { plugins: [vuetify, i18n], stubs: { VSelect: V_SELECT_STUB } }
    });

beforeEach(() => {
    setActivePinia(createPinia());
    return loadLocale('en');
});

describe('RecordOfflinePaymentForm', () => {
    it('records the chosen method and reference, and emits once it lands', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockResolvedValue(undefined);
        const wrapper = mountForm();

        return wrapper
            .get('[data-test=record-offline-method]')
            .setValue('bank_transfer')
            .then(() => wrapper.get('[data-test=record-offline-reference] input'))
            .then((field) => field.setValue('TRX-1'))
            .then(() => wrapper.get('form').trigger('submit'))
            .then(() => flushPromises())
            .then(() => {
                expect(payments.recordOfflinePayment).toHaveBeenCalledWith('order-1', {
                    method: 'bank_transfer',
                    reference: 'TRX-1',
                    receivedAt: undefined
                });
                expect(wrapper.emitted('recorded')).toHaveLength(1);
            });
    });

    it('says the order stays canceled and a refund is owed, for a late transfer', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockResolvedValue(undefined);
        const toast = vi.spyOn(useNotificationsStore(), 'addMessage');
        const wrapper = mountForm(true);

        return wrapper
            .get('form')
            .trigger('submit')
            .then(() => flushPromises())
            .then(() => {
                expect(toast).toHaveBeenCalledWith(
                    'Late transfer recorded — the order stays canceled and a refund is owed.'
                );
            });
    });

    it('says the order is paid, for an ordinary recording', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockResolvedValue(undefined);
        const toast = vi.spyOn(useNotificationsStore(), 'addMessage');
        const wrapper = mountForm();

        return wrapper
            .get('form')
            .trigger('submit')
            .then(() => flushPromises())
            .then(() => {
                expect(toast).toHaveBeenCalledWith('Payment recorded — the order is paid.');
            });
    });

    it('omits an empty reference rather than sending an empty string, defaulting the method', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockResolvedValue(undefined);
        const wrapper = mountForm();

        return wrapper
            .get('form')
            .trigger('submit')
            .then(() => flushPromises())
            .then(() => {
                /**
                 * `bank_transfer` is the first offline method in the contract's own enum order —
                 * the field's default is that order's first value, not a literal chosen here.
                 */
                expect(payments.recordOfflinePayment).toHaveBeenCalledWith('order-1', {
                    method: 'bank_transfer',
                    reference: undefined,
                    receivedAt: undefined
                });
            });
    });

    it('sends a chosen date as midnight in the shop zone, not the browser zone', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockResolvedValue(undefined);
        const wrapper = mountForm();

        return wrapper
            .get('[data-test=record-offline-received-at] input')
            .setValue('2026-01-05')
            .then(() => wrapper.get('form').trigger('submit'))
            .then(() => flushPromises())
            .then(() => {
                expect(payments.recordOfflinePayment).toHaveBeenCalledWith(
                    'order-1',
                    expect.objectContaining({ receivedAt: '2026-01-04T10:00:00.000Z' })
                );
            });
    });

    it('does not emit `recorded` when the API refuses', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockRejectedValue(
            aProblem(409, [{ code: 'PAYMENT_IN_FLIGHT', message: 'in flight' }])
        );
        const wrapper = mountForm();

        return wrapper
            .get('form')
            .trigger('submit')
            .then(() => flushPromises())
            .then(() => {
                expect(wrapper.emitted('recorded')).toBeUndefined();
            });
    });

    it('puts a refusal that names a field on that field, not in the banner', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockRejectedValue(
            aProblem(422, [
                {
                    code: 'VALIDATION_ERROR',
                    message: 'Reference already used',
                    details: { field: 'reference' },
                    field: 'reference'
                }
            ])
        );
        const wrapper = mountForm();

        return wrapper
            .get('form')
            .trigger('submit')
            .then(() => flushPromises())
            .then(() => {
                expect(wrapper.get('[data-test=record-offline-reference]').text()).toContain(
                    'Reference already used'
                );
                expect(wrapper.find('[data-test=record-offline-payment-error]').exists()).toBe(
                    false
                );
            });
    });

    it('puts a refusal of the received day on the date field', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockRejectedValue(
            aProblem(422, [
                {
                    code: 'VALIDATION_ERROR',
                    message: 'No VAT rate was in force that day',
                    details: { field: 'receivedAt' },
                    field: 'receivedAt'
                }
            ])
        );
        const wrapper = mountForm();

        return wrapper
            .get('[data-test=record-offline-received-at] input')
            .setValue('2020-01-05')
            .then(() => wrapper.get('form').trigger('submit'))
            .then(() => flushPromises())
            .then(() => {
                expect(wrapper.get('[data-test=record-offline-received-at]').text()).toContain(
                    'No VAT rate was in force that day'
                );
                expect(wrapper.find('[data-test=record-offline-payment-error]').exists()).toBe(
                    false
                );
            });
    });

    it('blocks the form in place for a refusal that names no field', () => {
        const payments = usePaymentsStore();
        vi.spyOn(payments, 'recordOfflinePayment').mockRejectedValue(
            aProblem(409, [{ code: 'PAYMENT_IN_FLIGHT', message: 'in flight' }])
        );
        const wrapper = mountForm();

        return wrapper
            .get('form')
            .trigger('submit')
            .then(() => flushPromises())
            .then(() => {
                expect(wrapper.get('[data-test=record-offline-payment-error]').text()).toContain(
                    'in flight'
                );
            });
    });
});
