/**
 * @module
 * The two refusals of a confirm on digital lines that the buyer can act on: a card outside the EU
 * (use another card) and an EU card of another country than the billing one (tick "I confirm I
 * live there" and retry). Pure: it reads the rejection and names the refusal; the panel owns the words.
 */
import { ERROR_CODES } from '@api/error-codes';
import { hasErrorCode } from '@/infrastructure/utils/errors.ts';

/**
 * @param error - The rejection `payForOrder` threw.
 * @returns Which card-country refusal it is, or `undefined` for any other failure.
 */
export const cardCountryRefusalOf = (error: unknown): 'mismatch' | 'not-supported' | undefined => {
    if (hasErrorCode(error, ERROR_CODES.PAYMENT_CARD_COUNTRY_MISMATCH)) return 'mismatch';
    if (hasErrorCode(error, ERROR_CODES.PAYMENT_CARD_COUNTRY_NOT_SUPPORTED)) return 'not-supported';
    return undefined;
};
