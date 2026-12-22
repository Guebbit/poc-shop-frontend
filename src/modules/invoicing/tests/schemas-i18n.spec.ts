/**
 * @module
 * The invoicing form's validation messages follow the active locale: the schema is thunked, so the
 * same object answers in English, then in Italian. Runs against the real vue-i18n instance with the
 * modules wired in, because a mocked `t` would pass for a message frozen in the wrong language.
 */
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { loadLocale } from '@/i18n';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { invoicingSettingFormSchema } from '../schemas';
import enMessages from '../locales/en.json';
import itMessages from '../locales/it.json';

/**
 * Switches the active locale and waits for reactivity to settle.
 *
 * @param locale - Locale code to switch to.
 * @returns A promise resolving once the locale is active.
 */
const setLocale = (locale: string) => loadLocale(locale).then(() => nextTick());

/** A valid entry, for a case to break one field of. */
const entry = {
    pdfTitle: '',
    pdfNotice: '',
    consumerInvoicePolicy: 'on_request',
    askedIds: [] as string[],
    stopMark: '9000'
};

/**
 * Every issue message the schema produces for a value, in the active locale.
 */
const messagesOf = (value: unknown) =>
    invoicingSettingFormSchema.safeParse(value).error?.issues.map(({ message }) => message) ?? [];

describe('invoicing form messages', () => {
    beforeAll(() => {
        wireModulesIntoCore();
        return setLocale('en');
    });
    afterEach(() => setLocale('en'));

    it('takes an entry with a plain decimal stop mark', () => {
        expect(invoicingSettingFormSchema.safeParse(entry).success).toBe(true);
        expect(
            invoicingSettingFormSchema.safeParse({ ...entry, stopMark: '9000.50' }).success
        ).toBe(true);
    });

    it('resolves the stop-mark message in English, then in Italian, from the same schema', () => {
        const value = { ...entry, stopMark: 'nine thousand' };

        expect(messagesOf(value)).toContain(enMessages['invoicing-form']['stop-mark-invalid']);

        return setLocale('it').then(() => {
            expect(messagesOf(value)).toContain(itMessages['invoicing-form']['stop-mark-invalid']);
        });
    });

    it.each(['', '-1', '9 000', '9,000'])('refuses the stop mark %j', (stopMark) => {
        expect(invoicingSettingFormSchema.safeParse({ ...entry, stopMark }).success).toBe(false);
    });

    it('refuses no policy and a title past the contract length', () => {
        expect(
            invoicingSettingFormSchema.safeParse({ ...entry, consumerInvoicePolicy: '' }).success
        ).toBe(false);
        expect(
            invoicingSettingFormSchema.safeParse({ ...entry, pdfTitle: 'x'.repeat(201) }).success
        ).toBe(false);
    });
});
