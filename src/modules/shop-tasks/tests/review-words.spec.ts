/**
 * @module
 * The shop's words for its reviews: every body and outcome, built from the figures by the real
 * dictionaries of each language and the real formatters. An absent figure drops its sentence, a
 * value a newer backend sent is left out, and no key or placeholder ever reaches the screen.
 *
 * The last block is the check that every reason, link type and outcome the contract names has its
 * words, in every language.
 */
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { i18n, loadLocale, translate } from '@/i18n';
import {
    outcomeText,
    registerReviewWords,
    reviewBody,
    reviewTitleKey,
    TaskLinkType,
    TaskReason,
    taskLinkKey
} from '@/modules/tasks';
import {
    formatCurrency,
    formatDate,
    formatDay,
    formatPercent
} from '@/infrastructure/utils/formatters.ts';
import { shopReviewWords } from '../review-words.ts';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { asStub } from '../../../../tests/support/stub.ts';
import type { TaskLink, TaskOutcome, TaskReview } from '@types';

wireModulesIntoCore();
registerReviewWords(shopReviewWords);

/**
 * The body of a review as the detail page reads it.
 *
 * @param review - The reason and figures.
 * @param links - The records it is about.
 */
const say = (review: TaskReview, links: TaskLink[] = []): string =>
    reviewBody(review, { translate, links }) ?? '';

/**
 * The outcome line of a closed review.
 *
 * @param outcome - The typed outcome.
 */
const ending = (outcome: TaskOutcome): string => outcomeText(outcome, { translate });

/** A sample of each reason with every figure it can carry. */
const EVERY_REVIEW: Record<TaskReason, TaskReview> = {
    export_failed: { reason: 'export_failed' },
    account_review: { reason: 'account_review' },
    manual_refund_owed: {
        reason: 'manual_refund_owed',
        params: {
            amount: '12.50',
            currency: 'EUR',
            legal: { rule: 'withdrawal', day: '2026-11-04' }
        }
    },
    refund_refused: { reason: 'refund_refused', params: { failureReason: 'disputed' } },
    refund_reversed: { reason: 'refund_reversed', params: { failureReason: 'declined' } },
    amount_mismatch: {
        reason: 'amount_mismatch',
        params: {
            fields: ['amount', 'currency', 'paymentId', 'chargedAt'],
            expected: { amount: '10.00', currency: 'EUR' },
            received: { amount: '9.00', currency: 'USD', paymentId: 'pi_9' }
        }
    },
    refund_unrecorded: {
        reason: 'refund_unrecorded',
        params: { refundRef: 're_1', amount: '5.00', currency: 'EUR', cause: 'lost_race' }
    },
    return_refund_short: {
        reason: 'return_refund_short',
        params: { asked: '20.00', opened: '8.00', currency: 'EUR', cause: 'used_up' }
    },
    dispute_needs_proof: {
        reason: 'dispute_needs_proof',
        params: {
            disputeKind: 'chargeback',
            disputeReason: 'product_not_received',
            evidenceDueBy: '2026-11-20T10:00:00.000Z'
        }
    },
    dispute_awaiting_bank: { reason: 'dispute_awaiting_bank' },
    paid_without_hold: { reason: 'paid_without_hold' },
    tax_rate_missing: { reason: 'tax_rate_missing' },
    consent_due: { reason: 'consent_due', params: { legalDay: '2026-11-30' } },
    credit_note_short: {
        reason: 'credit_note_short',
        params: {
            asked: '30.00',
            credited: '20.00',
            uncovered: '10.00',
            currency: 'EUR',
            overRefunded: true,
            byHandNotes: [{ number: '2026/12', total: '15.00', reversible: true }]
        }
    },
    credited_twice: {
        reason: 'credited_twice',
        params: {
            currency: 'EUR',
            notes: [
                {
                    number: '2026/12',
                    issuedAt: '2026-10-01T09:00:00.000Z',
                    total: '15.00',
                    byHand: true,
                    reversible: true
                },
                {
                    number: '2026/13',
                    issuedAt: '2026-10-03T09:00:00.000Z',
                    total: '60.00',
                    byHand: false,
                    reversible: false
                }
            ],
            units: [{ title: 'Blue mug', credited: 2, back: 1 }],
            uncovered: '10.00'
        }
    },
    canceled_without_refund: { reason: 'canceled_without_refund' },
    einvoice_rejected: {
        reason: 'einvoice_rejected',
        params: { number: '2026/7', rejection: 'never_issued', networkReason: 'Bad VAT number' }
    },
    digital_cross_border_paused: {
        reason: 'digital_cross_border_paused',
        params: { cause: 'last_year_over_threshold' }
    },
    digital_cross_border_near_pause: {
        reason: 'digital_cross_border_near_pause',
        params: { count: '9100.00', stopMark: '10000.00', currency: 'EUR' }
    },
    digital_country_unverified: { reason: 'digital_country_unverified' },
    invoice_reissue_review: {
        reason: 'invoice_reissue_review',
        params: {
            number: '2026/8',
            currency: 'EUR',
            adjustments: [{ category: 'S', rate: 0.22, amount: '4.00' }]
        }
    },
    tax_category_review: {
        reason: 'tax_category_review',
        params: {
            paidOn: '2026-10-01',
            lines: [
                { productId: 'p1', taxClass: 'books', zeroSince: '2026-09-01' },
                { productId: 'p2', taxClass: 'zero' }
            ]
        }
    },
    stamp_outside_sdi: {
        reason: 'stamp_outside_sdi',
        params: { number: '2026/9', documentKind: 'credit_note' }
    },
    line_category_blocked: {
        reason: 'line_category_blocked',
        params: {
            number: '2026/10',
            title: 'Blue mug',
            category: 'Z',
            rate: 0.22,
            currency: 'EUR',
            notes: [
                { number: 'CN-1', amount: '26.67', total: '40.00', reversible: true },
                { number: 'CN-2', amount: '3.00', total: '12.00', reversible: false }
            ],
            adjustment: '-1.22'
        }
    }
};

/** The links a review carries for the two facts only links hold. */
const LINKS: TaskLink[] = [
    { type: 'year', id: '2026' },
    { type: 'tax_class', id: 'books' }
];

beforeEach(() => loadLocale('en'));

/**
 * The body of a hand refund of 12.50 EUR.
 *
 * @param legal - Its legal deadline, if any.
 */
const owed = (legal?: { rule: 'withdrawal' | 'faulty'; day: string }) =>
    say({
        reason: 'manual_refund_owed',
        params: { amount: '12.50', currency: 'EUR', ...(legal ? { legal } : {}) }
    });

describe('a hand refund', () => {
    it('names the amount and what to do', () => {
        expect(owed()).toBe(
            `This refund of ${formatCurrency('12.50', 'EUR')} is for a payment made by hand. Send the money back, then mark the refund returned.`
        );
    });

    it('adds the legal day of a withdrawal', () => {
        expect(owed({ rule: 'withdrawal', day: '2026-11-04' })).toContain(
            `Legal refund deadline (withdrawal): ${formatDay('2026-11-04')}.`
        );
    });

    it('says refund now for a faulty item, and never that the day has passed', () => {
        const text = owed({ rule: 'faulty', day: '2026-11-04' });

        expect(text).toContain('Legal refund deadline (faulty item): refund now.');
        expect(text).not.toContain(formatDay('2026-11-04'));
    });

    it('states the day of a rule it does not know, with no rule name', () => {
        const text = owed({ rule: 'from_the_future' as 'faulty', day: '2026-11-04' });

        expect(text).toContain(`Legal refund deadline: ${formatDay('2026-11-04')}.`);
    });
});

describe('a refused or returned refund', () => {
    it('gives the reason the provider gave', () => {
        expect(say({ reason: 'refund_refused', params: { failureReason: 'declined' } })).toContain(
            'Reason given: The bank declined the refund.'
        );
    });

    it('drops the reason sentence for one a newer backend sent', () => {
        const text = say({
            reason: 'refund_refused',
            params: { failureReason: 'from_the_future' as 'declined' }
        });

        expect(text).toBe(
            'This refund was refused for good. Return the money another way, then mark the refund returned.'
        );
    });

    it('tells a disputed refusal with no open dispute to check the dashboard first', () => {
        const text = say({ reason: 'refund_refused', params: { failureReason: 'disputed' } });

        expect(text).toContain("check it in the provider's dashboard first");
        expect(text).toContain('if the shop won, void the refund and refund by card');
    });

    it('tells a disputed bounce not to pay twice', () => {
        const text = say({ reason: 'refund_reversed', params: { failureReason: 'disputed' } });

        expect(text).toContain('This refund settled, but the bank returned it.');
        expect(text).toContain('Do not pay twice: if the bank kept the money');
    });
});

/**
 * The body of a refund of 7.00 EUR that a dispute held back.
 *
 * @param reason - Refused or sent back.
 * @param over - What the dispute's end says, over "the bank kept nothing".
 */
const afterDispute = (
    reason: 'refund_refused' | 'refund_reversed',
    over: Partial<{
        bankKept: boolean;
        otherCurrency: string;
        markedReturned: boolean;
        followsFlip: boolean;
    }>
) =>
    say({
        reason,
        params: { afterDispute: { amount: '7.00', currency: 'EUR', bankKept: false, ...over } }
    });

/** The held refund's amount, as the sentences print it. */
const heldAmount = () => formatCurrency('7.00', 'EUR');

describe('a refund a dispute held back', () => {
    it('words a refund owed again after staff marked it returned, before anything else', () => {
        const text = afterDispute('refund_reversed', {
            markedReturned: true,
            bankKept: true,
            followsFlip: true
        });

        expect(text).toContain(`This refund of ${heldAmount()} is owed again after a dispute.`);
        expect(text).toContain('the bank took the money back from the buyer');
        expect(text).not.toContain('pay nothing again');
    });

    it('says pay nothing when the bank kept the money, before a flip', () => {
        const text = afterDispute('refund_refused', { bankKept: true, followsFlip: true });

        expect(text).toContain(`This refund of ${heldAmount()} was held back by a dispute.`);
        expect(text).toContain('pay nothing again, just mark the refund returned');
        expect(text).not.toContain('first lost, then won');
    });

    it('asks to check a dispute in another currency', () => {
        expect(afterDispute('refund_refused', { bankKept: true, otherCurrency: 'USD' })).toContain(
            "was in USD, not the payment's EUR"
        );
    });

    it.each([
        ['refund_refused', 'Void the refund, then refund the buyer by card.'],
        ['refund_reversed', 'Agree a way with the buyer, pay, then mark the refund returned.']
    ] as const)('says %s was lost then won, and what to do', (reason, next) => {
        const text = afterDispute(reason, { followsFlip: true });

        expect(text).toContain('The dispute was first lost, then won');
        expect(text).toContain(next);
    });

    it.each([
        ['refund_refused', 'Void the refund, then refund the buyer by card.'],
        ['refund_reversed', 'Agree a way with the buyer, pay, then mark the refund returned.']
    ] as const)('says the bank kept nothing for %s, never that the shop won', (reason, next) => {
        const text = afterDispute(reason, {});

        expect(text).toContain('the bank kept nothing');
        expect(text).not.toContain('won');
        expect(text).toContain(next);
    });
});

/**
 * The body of a mismatch against 10.00 EUR expected.
 *
 * @param fields - What disagrees or is missing.
 * @param received - What the provider reported.
 */
const mismatch = (
    fields: string[],
    received: { amount?: string; currency?: string; paymentId?: string }
) =>
    say({
        reason: 'amount_mismatch',
        params: {
            fields: fields as ['amount'],
            expected: { amount: '10.00', currency: 'EUR' },
            received
        }
    });

describe('a payment the provider reported differently', () => {
    it('sets expected against received, naming what disagrees, with no API path', () => {
        const text = mismatch(['amount', 'currency'], {
            amount: '9.00',
            currency: 'USD',
            paymentId: 'pi_9'
        });

        expect(text).toContain('It disagrees on or left out: amount, currency.');
        expect(text).toContain(`Expected: ${formatCurrency('10.00', 'EUR')}.`);
        expect(text).toContain(`Received: ${formatCurrency('9.00', 'USD')}.`);
        expect(text).toContain('Payment id reported by the provider: pi_9.');
        expect(text).toContain('the money is being returned by itself');
        expect(text).not.toMatch(/(?:GET|POST) \/|\/payments|\/audit/);
    });

    it('says the refund is for the original figures when no amount came, with no received line', () => {
        const text = mismatch(['amount'], {});

        expect(text).toContain(
            `The refund is attempted with the original figures (${formatCurrency('10.00', 'EUR')})`
        );
        expect(text).not.toContain('Received');
        expect(text).not.toContain('Payment id reported');
    });

    it.each([
        [{ amount: '9.00' }, 'Received amount: 9.00.'],
        [{ currency: 'USD' }, 'Received currency: USD.']
    ])('words the one figure that came alone, %o', (received, sentence) => {
        expect(mismatch(['currency'], received)).toContain(sentence);
    });

    it('names a missing capture time and leaves out a field it does not know', () => {
        expect(mismatch(['chargedAt', 'from_the_future'], {})).toContain(
            'It disagrees on or left out: capture time.'
        );
    });
});

describe('the other figures', () => {
    it.each([
        ['lost_race', 'Press "Re-sync refunds" on the payment, then close this.'],
        ['other_currency', 'record it outside the app']
    ] as const)('tells an unrecorded refund of cause %s what to do', (cause, next) => {
        const text = say({
            reason: 'refund_unrecorded',
            params: { refundRef: 're_1', amount: '5.00', currency: 'EUR', cause }
        });

        expect(text).toContain(`A refund of ${formatCurrency('5.00', 'EUR')} (re_1)`);
        expect(text).toContain(next);
    });

    it.each([
        ['no_payment', 'No succeeded payment stands behind the order, so nothing was sent.'],
        ['used_up', 'The rest of the payment already went back another way.']
    ] as const)('says why a return is short: %s', (cause, why) => {
        const text = say({
            reason: 'return_refund_short',
            params: { asked: '20.00', opened: '8.00', currency: 'EUR', cause }
        });

        expect(text).toContain(formatCurrency('20.00', 'EUR'));
        expect(text).toContain(formatCurrency('8.00', 'EUR'));
        expect(text).toContain(why);
        expect(text).toContain('pay any rest outside the app');
    });

    it('says not to refund again after a lost chargeback', () => {
        const text = say({
            reason: 'return_refund_short',
            params: { asked: '20.00', opened: '0.00', currency: 'EUR', cause: 'chargeback_lost' }
        });

        expect(text).toContain('Do not refund again.');
        expect(text).not.toContain('outside the app');
    });

    it.each([
        ['chargeback', 'opened a chargeback on this payment'],
        ['inquiry', 'opened an inquiry on this payment'],
        ['from_the_future', 'opened a dispute on this payment']
    ])('words a dispute of kind %s', (disputeKind, sentence) => {
        const text = say({
            reason: 'dispute_needs_proof',
            params: { disputeKind: disputeKind as 'chargeback', disputeReason: 'fraudulent' }
        });

        expect(text).toContain(sentence);
        expect(text).toContain('Reason given: The buyer says they did not make the payment.');
        expect(text).not.toContain('due by');
    });

    it('gives the evidence date when the provider set one', () => {
        expect(say(EVERY_REVIEW.dispute_needs_proof)).toContain('The evidence is due by ');
    });

    it('says that closing the account review by hand clears the flag', () => {
        expect(say(EVERY_REVIEW.account_review)).toContain(
            'Closing this to-do by hand also clears the flag.'
        );
    });

    it('takes the VAT class from the link, or says it without one', () => {
        expect(say(EVERY_REVIEW.tax_rate_missing, LINKS)).toContain('the "books" tax class');
        expect(say(EVERY_REVIEW.tax_rate_missing)).toContain('A tax class has no VAT rate');
    });

    it('gives the day staff must cancel and refund by, as their job', () => {
        const text = say(EVERY_REVIEW.consent_due);

        expect(text).toContain(
            `cancel and refund the order by ${formatDay('2026-11-30')} (16 CFR 435.2)`
        );
    });

    it('quotes the network only when it said something', () => {
        expect(say(EVERY_REVIEW.einvoice_rejected)).toContain(
            'The network says: Bad VAT number. It was never issued'
        );

        const text = say({
            reason: 'einvoice_rejected',
            params: { number: '2026/7', rejection: 'refused_by_buyer' }
        });

        expect(text).not.toContain('The network says');
        expect(text).toContain('correct the billing address on the order');
    });

    it.each([
        ['last_year_over_threshold', 'Last year (2025)'],
        ['stop_mark', 'This year (2026)']
    ] as const)('takes the year from the link for %s', (cause, sentence) => {
        const review = { reason: 'digital_cross_border_paused', params: { cause } } as const;

        expect(say(review, LINKS)).toContain(sentence);
        expect(say(review)).not.toMatch(/\(\d{4}\)|NaN/);
        expect(say(review)).toContain('one-stop shop (OSS)');
    });

    it('prints the near-pause figures as money', () => {
        const text = say(EVERY_REVIEW.digital_cross_border_near_pause);

        expect(text).toContain(formatCurrency('9100.00', 'EUR'));
        expect(text).toContain(formatCurrency('10000.00', 'EUR'));
    });

    it('prints each adjustment as money, category and percentage', () => {
        expect(say(EVERY_REVIEW.invoice_reissue_review)).toContain(
            `${formatCurrency('4.00', 'EUR')} at S ${formatPercent(0.22)}`
        );
    });

    it('points at the credit-note button only if the reissued invoice needs a credit', () => {
        expect(say(EVERY_REVIEW.invoice_reissue_review)).toContain(
            'Have your accountant check it. If it needs a credit, the order page has "Issue credit note".'
        );
    });

    it('lists each line, with its 0 % start only where the class has one', () => {
        const text = say(EVERY_REVIEW.tax_category_review);

        expect(text).toContain(`product p1 (books, 0% since ${formatDay('2026-09-01')})`);
        expect(text).toContain('product p2 (zero)');
        expect(text).toContain(formatDay('2026-10-01'));
    });

    it('sends the stamp to the accountant, with no placeholder', () => {
        const text = say(EVERY_REVIEW.stamp_outside_sdi);

        expect(text).toContain('The credit note 2026/9');
        expect(text).toContain("Ask the shop's accountant how the stamp duty on this document");
        expect(text).not.toContain('LEGAL TEXT');
    });

    it('names a stamped debit note as one', () => {
        const review = {
            reason: 'stamp_outside_sdi',
            params: { number: '2026/11', documentKind: 'debit_note' }
        } as const;

        expect(say(review)).toContain('The debit note 2026/11 carries a stamp duty');
    });
});

/** A goodwill note of 40.00 EUR with 26.67 EUR of it on the refused line's row. */
const GOODWILL_NOTE = { number: 'CN-1', amount: '26.67', total: '40.00', reversible: true };

/** How the goodwill note reads as a blocker. */
const goodwillBlocker = () =>
    `credit note CN-1, ${formatCurrency('40.00', 'EUR')} in all, ${formatCurrency('26.67', 'EUR')} of it on this row`;

/**
 * The body of a refused fix with these blockers.
 *
 * @param blockers - The notes on the row and, if the invoice has one, its adjustment line.
 */
const refused = (
    blockers: Pick<
        Extract<TaskReview, { reason: 'line_category_blocked' }>['params'],
        'notes' | 'adjustment'
    >
) =>
    say({
        reason: 'line_category_blocked',
        params: {
            number: '2026/10',
            title: 'Blue mug',
            category: 'Z',
            rate: 0.22,
            currency: 'EUR',
            ...blockers
        }
    });

describe('a refused VAT category fix', () => {
    it('gives the steps, and the whole note to issue again, when every blocker can be reversed', () => {
        const text = refused({ notes: [GOODWILL_NOTE] });

        expect(text).toContain(
            `"Blue mug" on invoice 2026/10 could not be moved to Z: an amount with no product sits on its ${formatPercent(0.22)} VAT row and would stay at the old VAT. In the way: ${goodwillBlocker()}.`
        );
        expect(text).toContain(
            'If the whole payment was refunded since, reverse nothing and resolve this. Otherwise, on the order page, in this order: 1. Reverse each credit note named here.'
        );
        expect(text).toContain('3. Issue each one again for its full amount');
        // The closing sentence stays last.
        expect(text).toMatch(/the order page says when it ended\. Resolve this when done\.$/);
        expect(text).not.toContain('Ask your accountant');
    });

    it('sends staff to the accountant, with no steps, when one note cannot be reversed', () => {
        const text = refused({
            notes: [
                GOODWILL_NOTE,
                { number: 'CN-2', amount: '3.00', total: '12.00', reversible: false }
            ]
        });

        expect(text).toContain(
            `In the way: ${goodwillBlocker()}; credit note CN-2, ${formatCurrency('12.00', 'EUR')} in all, ${formatCurrency('3.00', 'EUR')} of it on this row.`
        );
        expect(text).toContain(
            'Ask your accountant before you reverse anything, also where the order page offers Reverse: this fix has no steps for all of these. A repair made outside the app changes nothing here: the fix stays refused, because the app cannot record it. Resolve this when the accountant is done.'
        );
        expect(text).not.toContain('in this order');
    });

    it('sends staff to the accountant when an adjustment line stands beside reversible notes', () => {
        const text = refused({ notes: [GOODWILL_NOTE], adjustment: '-1.22' });

        expect(text).toContain(
            `In the way: ${goodwillBlocker()}; the adjustment line of invoice 2026/10 (${formatCurrency('-1.22', 'EUR')}).`
        );
        expect(text).toContain('Ask your accountant');
        expect(text).not.toContain('in this order');
    });

    it('names the invoice’s adjustment line, which no one can reverse', () => {
        const text = refused({ notes: [], adjustment: '-1.22' });

        expect(text).toContain(
            `In the way: the adjustment line of invoice 2026/10 (${formatCurrency('-1.22', 'EUR')}).`
        );
        expect(text).toContain('Ask your accountant');
        expect(text).not.toContain('in this order');
    });
});

describe('a refused VAT category fix in Italian', () => {
    beforeEach(() => loadLocale('it'));

    it('puts the whole-payment sentence before the steps, and the closing one last', () => {
        const text = refused({ notes: [GOODWILL_NOTE] });

        expect(text).toContain(
            "Se intanto è stato rimborsato tutto il pagamento, non stornare nulla e risolvi questo task. Altrimenti, nella pagina dell'ordine, in quest'ordine: 1. Storna ogni nota di credito indicata qui."
        );
        expect(text).toMatch(/Risolvi questo task quando hai finito\.$/);
    });

    it('sends staff to the accountant also where Reverse is offered', () => {
        const text = refused({ notes: [], adjustment: '-1.22' });

        expect(text).toContain(
            "Chiedi al commercialista prima di stornare qualsiasi documento, anche dove la pagina dell'ordine offre Storna: la correzione non ha passaggi per tutti questi. Una sistemazione fatta fuori dall'app qui non cambia nulla: la correzione resta rifiutata, perché l'app non può registrarla. Risolvi questo task quando il commercialista ha finito."
        );
    });
});

/** A note staff issued by hand, one a refund issued, and a second hand note that cannot be reversed. */
const HAND = {
    number: '2026/12',
    issuedAt: '2026-10-01T09:00:00.000Z',
    total: '15.00',
    byHand: true,
    reversible: true
};

const REFUND = {
    number: '2026/13',
    issuedAt: '2026-10-03T09:00:00.000Z',
    total: '60.00',
    byHand: false,
    reversible: false
};

const HAND_FIXED = { ...HAND, number: '2026/14', total: '20.00', reversible: false };

/** The sentences of the two to-dos, as staff must read them. */
const WORDS = {
    en: {
        body: (notes: string) => `This order may be credited twice: ${notes}.`,
        byHandNote: (number: string, day: string, total: string) =>
            `${number}, issued by hand on ${day}, ${total}`,
        refundNote: (number: string, day: string, total: string) =>
            `${number}, issued by a refund on ${day}, ${total}`,
        units: (title: string, credited: number, back: number) =>
            `"${title}": credited ${credited}, came back or were cancelled before shipping ${back}.`,
        reverse:
            'If a refund paid for the same thing as a note issued by hand, and the buyer did not also get that money another way, such as cash or a card dispute you lost, press Reverse on that note, on the order page, and follow the window. If every note is right, reverse nothing. If you did not issue a note, ask who did; if you are still not sure, ask your accountant. Resolve this when done.',
        accountant:
            'If a refund paid for the same thing as a note issued by hand, and the buyer did not also get that money another way, such as cash or a card dispute you lost, one credit is too many, and the app cannot repair all of this. If every note is right, there is nothing to repair. If you did not issue the note, ask who did, then ask your accountant. Resolve this when done.',
        uncovered: (amount: string) =>
            `${amount} of the refund has no credit note, and this order's invoice or sale record has nothing left to credit.`,
        refused: (amount: string) =>
            `${amount} of the refund has no credit note, and this order's invoice or sale record has nothing left, so the app refuses another credit note. Ask your accountant how the rest is documented. Resolve this when done.`,
        listed: (notes: string) => `Issued by hand: ${notes}.`,
        question:
            'Did the buyer also get the money of the note issued by hand another way, such as cash or a card dispute you lost? If not, press Reverse on that note, on the order page, and follow the window; if it has no Reverse button, ask your accountant. If yes, or if you are not sure: if you did not issue it, ask who did, then ask your accountant. Resolve this when done.',
        questionEach:
            'For each note issued by hand: did the buyer also get its money another way, such as cash or a card dispute you lost? If not, press Reverse on it, on the order page, and follow the window; if it has no Reverse button, ask your accountant. If yes, or if you are not sure: if you did not issue it, ask who did, then ask your accountant. Resolve this when done.',
        overRefunded: 'The payment is over-refunded: see it on the payments page.',
        /** 22:30 UTC on 1 October, as a browser in Rome dates it. */
        lateDay: '10/2/2026'
    },
    it: {
        body: (notes: string) => `Questo ordine potrebbe essere accreditato due volte: ${notes}.`,
        byHandNote: (number: string, day: string, total: string) =>
            `${number}, emessa a mano il ${day}, ${total}`,
        refundNote: (number: string, day: string, total: string) =>
            `${number}, emessa da un rimborso il ${day}, ${total}`,
        units: (title: string, credited: number, back: number) =>
            `"${title}": accreditati ${credited}, rientrati o annullati prima della spedizione ${back}.`,
        reverse:
            "Se un rimborso era per la stessa cosa di una nota emessa a mano, e l'acquirente non ha avuto quei soldi anche in un altro modo, per esempio in contanti o con una contestazione persa con la banca, premi Storna su quella nota, nella pagina dell'ordine, e segui la finestra. Se tutte le note sono giuste, non stornare nulla. Se una nota non l'hai emessa tu, chiedi a chi l'ha emessa; se hai ancora dubbi, chiedi al commercialista. Risolvi questo task quando hai finito.",
        accountant:
            "Se un rimborso era per la stessa cosa di una nota emessa a mano, e l'acquirente non ha avuto quei soldi anche in un altro modo, per esempio in contanti o con una contestazione persa con la banca, un accredito è di troppo, e l'app non può sistemare tutto. Se tutte le note sono giuste, non c'è nulla da sistemare. Se la nota non l'hai emessa tu, chiedi a chi l'ha emessa, poi chiedi al commercialista. Risolvi questo task quando hai finito.",
        uncovered: (amount: string) =>
            `${amount} del rimborso non ha nota di credito, e sulla fattura o sulla registrazione di vendita di questo ordine non resta nulla da accreditare.`,
        refused: (amount: string) =>
            `${amount} del rimborso non ha nota di credito, e sulla fattura o sulla registrazione di vendita di questo ordine non resta nulla, quindi l'app rifiuta un'altra nota di credito. Chiedi al commercialista come documentare il resto. Risolvi questo task quando hai finito.`,
        listed: (notes: string) => `Emesse a mano: ${notes}.`,
        question:
            "L'acquirente ha avuto i soldi della nota emessa a mano anche in un altro modo, per esempio in contanti o con una contestazione persa con la banca? Se no, premi Storna su quella nota, nella pagina dell'ordine, e segui la finestra; se non ha il pulsante Storna, chiedi al commercialista. Se sì, o se hai dubbi: se non l'hai emessa tu, chiedi a chi l'ha emessa, poi chiedi al commercialista. Risolvi questo task quando hai finito.",
        questionEach:
            "Per ogni nota emessa a mano: l'acquirente ha avuto il suo importo anche in un altro modo, per esempio in contanti o con una contestazione persa con la banca? Se no, premi Storna su quella nota, nella pagina dell'ordine, e segui la finestra; se non ha il pulsante Storna, chiedi al commercialista. Se sì, o se hai dubbi: se non l'hai emessa tu, chiedi a chi l'ha emessa, poi chiedi al commercialista. Risolvi questo task quando hai finito.",
        overRefunded:
            'Il pagamento risulta rimborsato oltre il dovuto: controllalo nella pagina dei pagamenti.',
        lateDay: '02/10/2026'
    }
};

/** Money as the sentences print it, in the loaded language. */
const eur = (amount: string) => formatCurrency(amount, 'EUR');

/** A note of a double credit, as its list prints it in one language. */
const printed = (
    words: (typeof WORDS)['en'],
    { number, issuedAt, total, byHand }: typeof HAND
): string =>
    (byHand ? words.byHandNote : words.refundNote)(number, formatDate(issuedAt), eur(total));

/** The body and the unit sentence every double credit opens with. */
const opening = (words: (typeof WORDS)['en'], notes: (typeof HAND)[]) => [
    words.body(notes.map((note) => printed(words, note)).join('; ')),
    words.units('Blue mug', 2, 1)
];

/** A double credit over these notes, with the refund's uncovered part when there is one. */
const twice = (
    notes: (typeof HAND)[],
    over: Partial<Extract<TaskReview, { reason: 'credited_twice' }>['params']> = {}
) =>
    say({
        reason: 'credited_twice',
        params: {
            currency: 'EUR',
            notes,
            units: [{ title: 'Blue mug', credited: 2, back: 1 }],
            ...over
        }
    });

/** A short credit note: 10.00 EUR uncovered, with these notes by hand. */
const short = (
    byHandNotes: { number: string; total: string; reversible: boolean }[],
    overRefunded = false
) =>
    say({
        reason: 'credit_note_short',
        params: {
            asked: '30.00',
            credited: '20.00',
            uncovered: '10.00',
            currency: 'EUR',
            overRefunded,
            byHandNotes
        }
    });

/** The notes by hand, as a short credit note lists them in one language. */
const listed = (words: (typeof WORDS)['en'], ...notes: (typeof HAND)[]) =>
    words.listed(notes.map(({ number, total }) => `${number} (${eur(total)})`).join('; '));

describe.each(['en', 'it'] as const)('the credit to-dos in %s', (locale) => {
    const words = WORDS[locale];

    beforeEach(() => loadLocale(locale));

    it('dates a note in the browser zone, as the order page does', () => {
        const RealDateTimeFormat = Intl.DateTimeFormat;
        vi.spyOn(Intl, 'DateTimeFormat').mockImplementation(function (locales, options) {
            return new RealDateTimeFormat(locales, { timeZone: 'Europe/Rome', ...options });
        });
        const late = { ...HAND, issuedAt: '2026-10-01T22:30:00.000Z' };

        expect(twice([late, REFUND])).toContain(
            words.byHandNote(late.number, words.lateDay, eur(late.total))
        );
    });

    it('says to reverse when the refund is covered and every note by hand can be reversed', () => {
        expect(twice([HAND, REFUND])).toBe(
            [...opening(words, [HAND, REFUND]), words.reverse].join(' ')
        );
    });

    it('sends to the accountant when the refund is covered and a note by hand cannot be reversed', () => {
        const notes = [HAND, HAND_FIXED, REFUND];

        expect(twice(notes)).toBe([...opening(words, notes), words.accountant].join(' '));
    });

    it('asks about the one note by hand when part of the refund has no credit note', () => {
        expect(twice([HAND, REFUND], { uncovered: '10.00' })).toBe(
            [...opening(words, [HAND, REFUND]), words.uncovered(eur('10.00')), words.question].join(
                ' '
            )
        );
    });

    it('asks about each note by hand when there are two, one of them not reversible', () => {
        const notes = [HAND, HAND_FIXED, REFUND];

        expect(twice(notes, { uncovered: '10.00' })).toBe(
            [...opening(words, notes), words.uncovered(eur('10.00')), words.questionEach].join(' ')
        );
    });

    it('says the app refuses another note when part is uncovered and none can be reversed', () => {
        expect(twice([HAND_FIXED, REFUND], { uncovered: '10.00' })).toBe(
            [...opening(words, [HAND_FIXED, REFUND]), words.refused(eur('10.00'))].join(' ')
        );
    });

    it('prints one sentence per product, and none when the double credit names no units', () => {
        const books = { title: 'Book', credited: 3, back: 2 };
        const mug = { title: 'Blue mug', credited: 2, back: 1 };

        expect(twice([HAND, REFUND], { units: [books, mug] })).toContain(
            `${words.units('Book', 3, 2)} ${words.units('Blue mug', 2, 1)}`
        );
        expect(twice([HAND, REFUND], { units: [] })).toBe(
            [
                words.body([HAND, REFUND].map((note) => printed(words, note)).join('; ')),
                words.reverse
            ].join(' ')
        );
    });

    it('names the one note by hand and asks about it', () => {
        expect(short([HAND])).toBe(
            [words.uncovered(eur('10.00')), listed(words, HAND), words.question].join(' ')
        );
    });

    it('asks about each of two notes by hand, one of them not reversible', () => {
        expect(short([HAND, HAND_FIXED])).toBe(
            [
                words.uncovered(eur('10.00')),
                listed(words, HAND, HAND_FIXED),
                words.questionEach
            ].join(' ')
        );
    });

    it('puts the over-refund before the question', () => {
        expect(short([HAND], true)).toBe(
            [
                words.uncovered(eur('10.00')),
                listed(words, HAND),
                words.overRefunded,
                words.question
            ].join(' ')
        );
    });

    it.each([
        ['no note was issued by hand', []],
        ['no note by hand can be reversed', [HAND_FIXED]]
    ])('says the app refuses another note when %s', (_case, byHandNotes) => {
        expect(short(byHandNotes)).toBe(words.refused(eur('10.00')));
        expect(short(byHandNotes, true)).toBe(
            `${words.overRefunded} ${words.refused(eur('10.00'))}`
        );
    });
});

describe('the advice to issue a credit note', () => {
    it('is never given for a short credit note, which the app would refuse', () => {
        expect(say(EVERY_REVIEW.credit_note_short)).not.toContain('Issue a credit note');
    });

    it('stays for a canceled order, whose invoice still has room', () => {
        expect(say(EVERY_REVIEW.canceled_without_refund)).toContain(
            'Issue a credit note on the order page if one is owed.'
        );
    });
});

describe('a figure holding a value a newer backend sent', () => {
    // `asStub`: a value outside the contract's union is exactly what these cases feed in.
    const figures = { asked: '20.00', opened: '8.00', currency: 'EUR' };

    it('tells nothing about an unrecorded refund of an unknown cause', () => {
        const review = asStub<TaskReview>({
            reason: 'refund_unrecorded',
            params: {
                refundRef: 're_1',
                amount: '5.00',
                currency: 'EUR',
                cause: 'from_the_future'
            }
        });

        expect(say(review)).toBe(
            `A refund of ${formatCurrency('5.00', 'EUR')} (re_1) was made at the provider, and the shop has not recorded it.`
        );
    });

    it('gives only the figures of a return short for an unknown cause, never to pay the rest', () => {
        const text = say(
            asStub<TaskReview>({
                reason: 'return_refund_short',
                params: { ...figures, cause: 'from_the_future' }
            })
        );

        expect(text).toBe(
            `${formatCurrency('20.00', 'EUR')} was owed for this return, and ${formatCurrency('8.00', 'EUR')} could be sent.`
        );
        expect(text).not.toContain('outside the app');
    });

    it('drops the reason of a dispute opened for an unknown one', () => {
        const text = say(
            asStub<TaskReview>({
                reason: 'dispute_needs_proof',
                params: { disputeKind: 'chargeback', disputeReason: 'from_the_future' }
            })
        );

        expect(text).not.toContain('Reason given');
        expect(text).toContain('Send the evidence');
    });

    it('drops the next step of an e-invoice rejected in an unknown way', () => {
        const review = asStub<TaskReview>({
            reason: 'einvoice_rejected',
            params: { number: '2026/7', rejection: 'from_the_future' }
        });

        expect(say(review)).toBe('Invoice 2026/7 was rejected by the e-invoice network.');
    });

    it('reads the neutral paused body for an unknown cause, even with the year', () => {
        const review = asStub<TaskReview>({
            reason: 'digital_cross_border_paused',
            params: { cause: 'from_the_future' }
        });

        expect(say(review, LINKS)).toContain(
            'Checkout refuses digital sales to other EU countries. Ask your accountant'
        );
        expect(say(review, LINKS)).not.toContain('2026');
    });

    it('calls the stamped paper a document when its kind is unknown', () => {
        const review = asStub<TaskReview>({
            reason: 'stamp_outside_sdi',
            params: { number: '2026/9', documentKind: 'from_the_future' }
        });

        expect(say(review)).toContain('Document 2026/9 carries a stamp duty');
    });
});

describe('how the shop closed a review', () => {
    it('says the proof is sent', () => {
        expect(ending({ code: 'proof_sent' })).toBe('Proof sent; the bank is deciding.');
    });

    it('names how the dispute ended', () => {
        expect(ending({ code: 'dispute_ended', status: 'won' })).toBe('The dispute ended: Won.');
    });

    it('asks to check the amount when money was kept in another currency', () => {
        expect(
            ending({
                code: 'dispute_ended',
                status: 'lost',
                disputeCurrency: 'USD',
                paymentCurrency: 'EUR'
            })
        ).toContain("was in USD, not the payment's EUR");
    });

    it('says only that it ended, for a status a newer backend sent', () => {
        expect(ending({ code: 'dispute_ended', status: 'from_the_future' as 'won' })).toBe(
            'The dispute ended.'
        );
    });
});

/**
 * Every code an outcome may carry: the type makes a code added later fail to compile here.
 */
const OUTCOME_CODES = {
    replaced: true,
    proof_sent: true,
    dispute_ended: true
} satisfies Record<TaskOutcome['code'], true>;

describe.each(['en', 'it'])('in %s', (locale) => {
    const fallback = i18n.global.fallbackLocale.value;

    // Without the English fallback: a word missing in this language would otherwise read and pass.
    beforeEach(() =>
        loadLocale(locale).then(() => {
            i18n.global.fallbackLocale.value = false;
        })
    );
    afterEach(() => {
        i18n.global.fallbackLocale.value = fallback;
    });

    it.each(Object.values(TaskReason))('words the title and body of %s', (reason) => {
        const title = translate(reviewTitleKey(reason));
        const body = say(EVERY_REVIEW[reason], LINKS);

        expect(title).not.toContain('review-reason.');
        expect(body).not.toBe('');
        expect(body).not.toMatch(/review-reason\.|shop-tasks\.|\{[a-zA-Z]+\}|—|NaN|undefined/);
    });

    it('words every link type, outcome and the neutral fallbacks', () => {
        const keys = [
            reviewTitleKey('from_the_future'),
            taskLinkKey('from_the_future'),
            'task-outcome.unknown',
            ...Object.values(TaskLinkType).map((type) => taskLinkKey(type)),
            ...Object.keys(OUTCOME_CODES).map((code) => `task-outcome.${code}`)
        ];

        expect(keys.filter((key) => translate(key, { status: 'x' }) === key)).toEqual([]);
    });
});
