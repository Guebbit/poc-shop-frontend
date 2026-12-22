/**
 * @module
 * Zod validation schemas for the three add forms, with i18n-thunked messages resolved at parse
 * time. The bounds are the contract's own (`@api/schemas`), never restated. The date check is the
 * browser's calendar day: the server's, on the shop's own calendar, is the one that decides, and a
 * 422 on the field says so.
 */
import { z } from 'zod';
import { translate } from '@/i18n';
import {
    createCountrySettingBodyAllowedCategoriesMax,
    createCountrySettingBodyStampNaturaCodesItemMax,
    createCountrySettingBodyStampNaturaCodesMax,
    createCountrySettingBodyStampAmountRegExp,
    createCountrySettingBodyStampThresholdRegExp,
    createExemptionReasonBodyKeyMax,
    createExemptionReasonBodyKeyRegExp,
    createExemptionReasonBodyLegalReferenceMax,
    createExemptionReasonBodyNaturaCodeMax,
    createExemptionReasonBodyTextMax,
    createExemptionReasonBodyVatexMax
} from '@api/schemas';

/**
 * Today as `YYYY-MM-DD` in the browser's own zone, the earliest day a form offers.
 *
 * @returns The day, in the form a date input holds.
 */
export const todayInput = (): string => {
    const now = new Date();
    return [
        String(now.getFullYear()),
        String(now.getMonth() + 1).padStart(2, '0'),
        String(now.getDate()).padStart(2, '0')
    ].join('-');
};

/**
 * The first day a rate or reason applies: required; the server decides whether it is too early,
 * since a day before the first entry is allowed.
 */
const startDaySchema = z
    .string({ error: () => translate('tax-rules-form.valid-from-required') })
    .regex(/^\d{4}-\d{2}-\d{2}$/, { error: () => translate('tax-rules-form.valid-from-required') });

/**
 * The first day a country setting applies: required, and not before today.
 */
const validFromSchema = startDaySchema.refine((value) => value >= todayInput(), {
    error: () => translate('tax-rules-form.valid-from-past')
});

/**
 * A required text of at most `max` characters.
 *
 * @param max - The contract's maximum length.
 * @returns The schema.
 */
const requiredText = (max: number) =>
    z
        .string({ error: () => translate('tax-rules-form.text-required') })
        .trim()
        .min(1, { error: () => translate('tax-rules-form.text-required') })
        .max(max, { error: () => translate('tax-rules-form.text-too-long') });

/**
 * A rate typed in percent, as a number: the comma is accepted as the decimal mark.
 *
 * @param text - What the staff member typed, `22` or `7,5`.
 * @returns The number.
 */
export const percentOf = (text: string): number => Number(text.replace(',', '.'));

/**
 * A new rate. The rate is typed in percent (`22` for 22 %), the way staff say it; the request
 * carries the fraction.
 */
export const taxRateFormSchema = z.object({
    taxClass: z.string({ error: () => translate('tax-rules-form.class-required') }).min(1, {
        error: () => translate('tax-rules-form.class-required')
    }),
    ratePercent: z
        .string({ error: () => translate('tax-rules-form.rate-invalid') })
        .trim()
        .refine((value) => /^\d+(?:[.,]\d+)?$/.test(value) && percentOf(value) < 100, {
            error: () => translate('tax-rules-form.rate-invalid')
        }),
    validFrom: startDaySchema
});

/**
 * A new exemption reason: its stable key, wording, codes and legal reference.
 */
export const exemptionReasonFormSchema = z.object({
    key: z
        .string({ error: () => translate('tax-rules-form.key-invalid') })
        .max(createExemptionReasonBodyKeyMax, {
            error: () => translate('tax-rules-form.key-invalid')
        })
        .regex(createExemptionReasonBodyKeyRegExp, {
            error: () => translate('tax-rules-form.key-invalid')
        }),
    vatex: z
        .string()
        .trim()
        .max(createExemptionReasonBodyVatexMax, {
            error: () => translate('tax-rules-form.text-too-long')
        }),
    text: requiredText(createExemptionReasonBodyTextMax),
    naturaCode: requiredText(createExemptionReasonBodyNaturaCodeMax),
    legalReference: requiredText(createExemptionReasonBodyLegalReferenceMax),
    validFrom: startDaySchema
});

/**
 * A new country setting: the categories a product may carry, and, optionally, the stamp rule.
 * The stamp is all or nothing: a threshold, an amount and the Natura codes that count toward it.
 */
export const countrySettingFormSchema = z
    .object({
        allowedCategories: z
            .array(z.string(), { error: () => translate('tax-rules-form.categories-required') })
            .min(1, { error: () => translate('tax-rules-form.categories-required') })
            .max(createCountrySettingBodyAllowedCategoriesMax),
        stampThreshold: z.string().trim(),
        stampAmount: z.string().trim(),
        stampNaturaCodes: z.string().trim(),
        goodwillMonths: z
            .string()
            .trim()
            .refine((value) => value === '' || /^[1-9]\d{0,2}$/.test(value), {
                error: () => translate('tax-rules-form.goodwill-months-invalid')
            }),
        validFrom: validFromSchema
    })
    .superRefine((value, context) => {
        const given = [value.stampThreshold, value.stampAmount, value.stampNaturaCodes].filter(
            Boolean
        );
        if (given.length === 0) return;
        const complain = (path: string, key: string) =>
            context.addIssue({ code: 'custom', path: [path], message: translate(key) });
        if (!createCountrySettingBodyStampThresholdRegExp.test(value.stampThreshold))
            complain('stampThreshold', 'tax-rules-form.stamp-amount-invalid');
        if (!createCountrySettingBodyStampAmountRegExp.test(value.stampAmount))
            complain('stampAmount', 'tax-rules-form.stamp-amount-invalid');
        const codes = naturaCodesOf(value.stampNaturaCodes);
        if (
            codes.length === 0 ||
            codes.length > createCountrySettingBodyStampNaturaCodesMax ||
            codes.some((code) => code.length > createCountrySettingBodyStampNaturaCodesItemMax)
        )
            complain('stampNaturaCodes', 'tax-rules-form.stamp-codes-invalid');
    });

/**
 * The Natura codes a comma-separated field holds.
 *
 * @param text - What the staff member typed, `N4, N2.2`.
 * @returns The codes, trimmed, with empty entries dropped.
 */
export const naturaCodesOf = (text: string): string[] =>
    text
        .split(',')
        .map((code) => code.trim())
        .filter(Boolean);
