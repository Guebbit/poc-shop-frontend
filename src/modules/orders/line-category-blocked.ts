/**
 * @module
 * The refusal of a line-category fix that would leave money with no product at the old VAT. It is an
 * expected state, not a failure: the server's message says what is in the way and what to do, so
 * the dialog shows it as a warning and nothing reaches the error monitor. Nothing here holds state.
 */
import { ERROR_CODES } from '@api/error-codes';
import { getFirstApiError } from '@/infrastructure/http/envelope.ts';

/**
 * Whether a refusal is the "already discounted" one.
 *
 * @param value - Whatever a `.catch` caught, still unknown at this boundary.
 */
export const isLineCategoryBlocked = (value: unknown): boolean =>
    getFirstApiError(value)?.code === ERROR_CODES.ORDER_INVOICE_LINE_ALREADY_DISCOUNTED;
