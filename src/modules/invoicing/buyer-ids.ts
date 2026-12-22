/**
 * @module
 * The buyer IDs an invoice can carry (tax code, VAT number, e-invoice address) as a form holds
 * them: flat text fields, shared by every form that asks for them (the address book, the staff
 * billing correction), with the one translation to the wire's nested `networkAddress`. Which of
 * them a shop asks for is the invoicing setting's (`askedIds`); this only validates and shapes.
 */
import { z } from 'zod';
import { translate } from '@/i18n';
import {
    createAddressBodyNetworkAddressValueMax,
    createAddressBodyTaxCodeMax,
    createAddressBodyTaxCodeMin,
    createAddressBodyVatNumberRegExp
} from '@api/schemas';
import { AddressNetworkAddressKind } from '@api';

/**
 * The IDs' form fields.
 */
export interface BuyerIdsForm {
    taxCode: string;
    vatNumber: string;
    networkKind: string;
    networkValue: string;
}

/**
 * The e-invoice address kinds the network address select offers, in the contract's order.
 */
export const networkAddressKinds = Object.values(AddressNetworkAddressKind);

/**
 * A blank set of IDs: nothing typed, the Italian code (the one most buyers have) preselected.
 *
 * @returns The form fields.
 */
export const emptyBuyerIds = (): BuyerIdsForm => ({
    taxCode: '',
    vatNumber: '',
    networkKind: AddressNetworkAddressKind.sdi_code,
    networkValue: ''
});

/**
 * The form fields of a record that may carry IDs (an address entry, an order's billing address).
 *
 * @param record - The record, or `undefined` for a new one.
 * @returns The form fields.
 */
export const buyerIdsFormFrom = (
    record:
        | {
              taxCode?: string | undefined;
              vatNumber?: string | undefined;
              networkAddress?: { kind: string; value: string } | undefined;
          }
        | undefined
): BuyerIdsForm => ({
    ...emptyBuyerIds(),
    taxCode: record?.taxCode ?? '',
    vatNumber: record?.vatNumber ?? '',
    ...(record?.networkAddress
        ? { networkKind: record.networkAddress.kind, networkValue: record.networkAddress.value }
        : {})
});

/**
 * The IDs' validation: each empty or within the contract's bounds. Spread into a form's schema.
 */
export const buyerIdsShape = {
    taxCode: z
        .string()
        .trim()
        .refine(
            (value) =>
                value === '' ||
                (value.length >= createAddressBodyTaxCodeMin &&
                    value.length <= createAddressBodyTaxCodeMax),
            { error: () => translate('buyer-ids.tax-code-invalid') }
        ),
    vatNumber: z
        .string()
        .trim()
        .refine(
            (value) => value === '' || createAddressBodyVatNumberRegExp.test(value.toUpperCase()),
            {
                error: () => translate('buyer-ids.vat-number-invalid')
            }
        ),
    networkKind: z.string(),
    networkValue: z
        .string()
        .trim()
        .max(createAddressBodyNetworkAddressValueMax, {
            error: () => translate('buyer-ids.network-value-invalid')
        })
};

/**
 * The IDs as the wire spells them: the VAT number upper-cased (the contract's pattern), the
 * address as one `{ kind, value }` object or an empty string for none (which `toRequestBody` turns
 * into the clear a PATCH needs).
 *
 * @param form - The form's fields.
 * @returns The three wire fields.
 */
export const buyerIdsBody = (form: BuyerIdsForm) => ({
    taxCode: form.taxCode,
    vatNumber: form.vatNumber.toUpperCase(),
    networkAddress: form.networkValue ? { kind: form.networkKind, value: form.networkValue } : ''
});
