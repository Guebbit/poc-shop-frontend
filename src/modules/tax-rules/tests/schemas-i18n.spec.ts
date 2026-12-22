/**
 * @module
 * The tax-rules forms' validation messages follow the active locale: the schemas are thunked, so
 * the same object answers in English, then in Italian. Runs against the real vue-i18n instance with
 * the modules wired in, because a mocked `t` would pass for a message frozen in the wrong language.
 * Also pins the rules the three forms add to the contract's own bounds.
 */
import { afterEach, beforeAll, describe, expect, it } from 'vitest';
import { nextTick } from 'vue';
import { loadLocale } from '@/i18n';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import {
    countrySettingFormSchema,
    percentOf,
    exemptionReasonFormSchema,
    naturaCodesOf,
    taxRateFormSchema,
    todayInput
} from '../schemas';
import enMessages from '../locales/en.json';
import itMessages from '../locales/it.json';

/**
 * Switches the active locale and waits for reactivity to settle.
 *
 * @param locale - Locale code to switch to.
 * @returns A promise resolving once the locale is active.
 */
const setLocale = (locale: string) => loadLocale(locale).then(() => nextTick());

/**
 * Every issue message a schema produces for a value, in the active locale.
 */
const messagesOf = (
    schema: { safeParse: (value: unknown) => { error?: { issues: { message: string }[] } } },
    value: unknown
) => schema.safeParse(value).error?.issues.map(({ message }) => message) ?? [];

/** A day that is certainly after today. */
const TOMORROW = '2999-01-01';

describe('tax-rules form messages', () => {
    beforeAll(() => {
        wireModulesIntoCore();
        return setLocale('en');
    });
    afterEach(() => setLocale('en'));

    it('resolves the past-date message in English, then in Italian, from the same schema', () => {
        const value = {
            allowedCategories: ['Z'],
            stampThreshold: '',
            stampAmount: '',
            stampNaturaCodes: '',
            goodwillMonths: '',
            validFrom: '2000-01-01'
        };

        expect(messagesOf(countrySettingFormSchema, value)).toEqual([
            enMessages['tax-rules-form']['valid-from-past']
        ]);

        return setLocale('it').then(() => {
            expect(messagesOf(countrySettingFormSchema, value)).toEqual([
                itMessages['tax-rules-form']['valid-from-past']
            ]);
        });
    });

    it('leaves a rate or reason start day in the past to the server', () => {
        expect(
            taxRateFormSchema.safeParse({
                taxClass: 'reduced',
                ratePercent: '10',
                validFrom: '2000-01-01'
            }).success
        ).toBe(true);
        expect(
            exemptionReasonFormSchema.safeParse({
                key: 'export',
                vatex: '',
                text: 'Exempt',
                naturaCode: 'N4',
                legalReference: 'Art. 10',
                validFrom: '2000-01-01'
            }).success
        ).toBe(true);
    });

    it('accepts a rate with a point or a comma as the decimal mark', () => {
        for (const ratePercent of ['22', '7.5', '7,5', '0'])
            expect(
                taxRateFormSchema.safeParse({
                    taxClass: 'reduced',
                    ratePercent,
                    validFrom: TOMORROW
                }).success
            ).toBe(true);
    });

    it('accepts today and a later day for a rate', () => {
        for (const validFrom of [todayInput(), TOMORROW])
            expect(
                taxRateFormSchema.safeParse({ taxClass: 'reduced', ratePercent: '4', validFrom })
                    .success
            ).toBe(true);
    });

    it.each(['-1', '100', '250', 'abc', '', '7.5.1'])('refuses the rate %s %%', (ratePercent) => {
        expect(
            taxRateFormSchema.safeParse({ taxClass: 'reduced', ratePercent, validFrom: TOMORROW })
                .success
        ).toBe(false);
    });

    it('refuses an exemption key with a capital or a space, and one over the contract length', () => {
        const reason = {
            vatex: '',
            text: 'Exempt',
            naturaCode: 'N4',
            legalReference: 'Art. 10',
            validFrom: TOMORROW
        };

        for (const key of ['Export', 'no space', 'x'.repeat(65), '']) {
            expect(exemptionReasonFormSchema.safeParse({ ...reason, key }).success).toBe(false);
        }
        expect(exemptionReasonFormSchema.safeParse({ ...reason, key: 'export_eu' }).success).toBe(
            true
        );
    });
});

describe('the country setting form', () => {
    /** A setting with no stamp, for a case to add one to. */
    const setting = {
        allowedCategories: ['S', 'E'],
        stampThreshold: '',
        stampAmount: '',
        stampNaturaCodes: '',
        goodwillMonths: '',
        validFrom: TOMORROW
    };

    beforeAll(() => wireModulesIntoCore());

    it('takes a setting with no stamp', () => {
        expect(countrySettingFormSchema.safeParse(setting).success).toBe(true);
    });

    it('takes a whole stamp', () => {
        expect(
            countrySettingFormSchema.safeParse({
                ...setting,
                stampThreshold: '77.47',
                stampAmount: '2.00',
                stampNaturaCodes: 'N4, N2.2'
            }).success
        ).toBe(true);
    });

    it.each([
        ['an amount without a threshold', { stampAmount: '2.00', stampNaturaCodes: 'N4' }],
        [
            'a threshold that is not a number',
            { stampThreshold: 'abc', stampAmount: '2', stampNaturaCodes: 'N4' }
        ],
        ['a stamp without codes', { stampThreshold: '77.47', stampAmount: '2.00' }]
    ])('refuses %s', (_name, stamp) => {
        expect(countrySettingFormSchema.safeParse({ ...setting, ...stamp }).success).toBe(false);
    });

    it.each(['0', '1.5', 'abc', '-3'])(
        'refuses the goodwill window %s months',
        (goodwillMonths) => {
            expect(countrySettingFormSchema.safeParse({ ...setting, goodwillMonths }).success).toBe(
                false
            );
        }
    );

    it('takes a whole number of months as the goodwill window', () => {
        expect(
            countrySettingFormSchema.safeParse({ ...setting, goodwillMonths: '12' }).success
        ).toBe(true);
    });

    it('refuses no category at all', () => {
        expect(
            countrySettingFormSchema.safeParse({ ...setting, allowedCategories: [] }).success
        ).toBe(false);
    });
});

describe('percentOf', () => {
    it('reads the comma as the decimal mark', () => {
        expect(percentOf('7,5')).toBe(7.5);
    });
});

describe('naturaCodesOf', () => {
    it('trims each code and drops empty entries', () => {
        expect(naturaCodesOf(' N4, ,N2.2 ,')).toEqual(['N4', 'N2.2']);
    });
});
