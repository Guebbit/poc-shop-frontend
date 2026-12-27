/**
 * @module
 * The credit notes and records that count as already credited, and the sentence that lists one. Both
 * the credit-note window and the reverse window show them.
 * @see docs/modules/orders.md#already-credited
 */
import type { ComposerTranslation } from 'vue-i18n';
import { formatCurrency, formatDate } from '@/infrastructure/utils/formatters.ts';
import type { OrderDocument } from '@types';

/**
 * The notes that count as already credited: not reversed, and not an invoice correction.
 *
 * @param rows - The order's documents, oldest first.
 * @returns The credit notes and records among them.
 */
export const earlierNotesOf = (rows: OrderDocument[]): OrderDocument[] =>
    rows.filter(
        ({ kind, reversed, reason }) =>
            (kind === 'credit_note' || kind === 'credit_record') &&
            !reversed &&
            reason !== 'correction'
    );

/**
 * One note in one sentence: its kind, number, date, amount, source and products.
 *
 * @param note - A credit note or credit record, from {@link earlierNotesOf}.
 * @param t - The caller's translator.
 * @returns The sentence.
 */
export const earlierNoteText = (note: OrderDocument, t: ComposerTranslation): string =>
    t('credit-note-dialog.earlier-note', {
        kind: t(`order-documents.kind-${note.kind}`),
        number: note.number,
        date: formatDate(note.issuedAt),
        amount: formatCurrency(note.grandTotal, note.currency),
        source: t(`credit-note-dialog.source-${note.reason}`),
        goods:
            (note.goods ?? [])
                .map(({ units, title }) =>
                    t('credit-note-dialog.earlier-note-goods', { units, title })
                )
                .join(', ') || t('credit-note-dialog.earlier-note-no-goods')
    });
