/**
 * @module
 * The invoicing settings form's validation. The contract's own bounds (title and notice lengths,
 * the decimal pattern of the stop mark) with messages in the active locale; the policy and the IDs
 * are picked from lists, so only the free fields can be wrong.
 */
import { z } from 'zod';
import { translate } from '@/i18n';
import {
    createInvoicingSettingBodyPdfNoticeMax,
    createInvoicingSettingBodyPdfTitleMax,
    createInvoicingSettingBodyStopMarkMax,
    createInvoicingSettingBodyStopMarkRegExp
} from '@api/schemas';

/**
 * A new settings entry as the form holds it: texts as typed, the stop mark as a plain decimal.
 */
export const invoicingSettingFormSchema = z.object({
    pdfTitle: z
        .string()
        .trim()
        .max(createInvoicingSettingBodyPdfTitleMax, {
            error: () => translate('invoicing-form.text-too-long')
        }),
    pdfNotice: z
        .string()
        .trim()
        .max(createInvoicingSettingBodyPdfNoticeMax, {
            error: () => translate('invoicing-form.text-too-long')
        }),
    consumerInvoicePolicy: z
        .string({ error: () => translate('invoicing-form.policy-required') })
        .min(1, {
            error: () => translate('invoicing-form.policy-required')
        }),
    askedIds: z.array(z.string()),
    stopMark: z
        .string({ error: () => translate('invoicing-form.stop-mark-invalid') })
        .trim()
        .max(createInvoicingSettingBodyStopMarkMax, {
            error: () => translate('invoicing-form.stop-mark-invalid')
        })
        .regex(createInvoicingSettingBodyStopMarkRegExp, {
            error: () => translate('invoicing-form.stop-mark-invalid')
        })
});
