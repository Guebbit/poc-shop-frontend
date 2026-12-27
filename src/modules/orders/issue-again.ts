/**
 * @module
 * What staff issue again by hand once a note is reversed, as sentences. The server works out the
 * figures (`OrderDocument.issueAgain`, `issueAgainAmount`); the reverse window says them before the
 * press and the order page keeps them after it.
 * @see docs/modules/orders.md#reverse
 */
import type { ComposerTranslation } from 'vue-i18n';
import { formatCurrency } from '@/infrastructure/utils/formatters.ts';
import type { OrderDocument } from '@types';

/**
 * The sentences that apply to one note: the goods, then the amount.
 *
 * @param note - The note to reverse, or just reversed.
 * @param t - The caller's translator.
 * @returns One sentence for each thing to issue again; empty when there is nothing.
 */
export const issueAgainSentences = (note: OrderDocument, t: ComposerTranslation): string[] => {
    const { issueAgain = [], issueAgainAmount = '0', currency } = note;
    const sentences: string[] = [];
    if (issueAgain.length > 0) {
        const lines = issueAgain
            .map(({ quantity, title }) =>
                t('credit-note-dialog.earlier-note-goods', { units: quantity, title })
            )
            .join(', ');
        sentences.push(t('reverse-credit-note-dialog.issue-again', { lines }));
    }
    if (Number(issueAgainAmount) > 0) {
        const amount = formatCurrency(issueAgainAmount, currency);
        sentences.push(t('reverse-credit-note-dialog.issue-again-amount', { amount }));
    }
    return sentences;
};
