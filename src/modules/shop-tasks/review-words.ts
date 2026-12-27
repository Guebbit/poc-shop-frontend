/**
 * @module
 * The shop's words for its reviews and for how it closes them, built from the figures; `setup`
 * registers them in `tasks`. Titles are dictionary entries (`review-reason.<reason>.title`).
 *
 * - An absent figure drops its sentence: nothing is printed empty or invented.
 * - A value a newer backend sent has no word: its sentence is left out.
 * - No name or address is in the text: the review's links name the records. The ids that are in it
 *   are product ids, the tax class's code, the refund reference and the provider's payment id; a
 *   product's title is in it too.
 *
 * Codes are checked against the dictionary, not the contract's enums: an enum object imported here
 * would ride into the first paint with the whole generated module.
 */
import { i18n } from '@/i18n';
import {
    formatCurrency,
    formatDate,
    formatDateTime,
    formatDay,
    formatPercent
} from '@/infrastructure/utils/formatters.ts';
import type { ReviewBody, ReviewContext, ReviewWords, TaskReason } from '@/modules/tasks';
import type { TaskAfterDispute, TaskLegalDeadline, TaskOutcome, TaskReview } from '@types';

/**
 * The contract's variant for one reason, so a builder's `params` are typed per reason.
 */
type ReviewOf<TReason extends TaskReview['reason']> = Extract<TaskReview, { reason: TReason }>;

/**
 * Joins the sentences that have something to say.
 *
 * @param parts - The sentences, `undefined` for one with nothing to say.
 */
const sentences = (...parts: (string | undefined)[]): string =>
    parts.filter((part) => part !== undefined && part !== '').join(' ');

/**
 * The dictionary key of a code, when this build has a word for it.
 *
 * @param prefix - Where the words are.
 * @param value - What the server sent.
 * @returns `<prefix>.<value>`, or `undefined` for a code from a newer backend.
 */
const keyOf = (prefix: string, value: string | undefined): string | undefined =>
    value !== undefined && i18n.global.te(`${prefix}.${value}`) ? `${prefix}.${value}` : undefined;

/**
 * The sentence that puts the rule beside the date, so staff see why it is due then. A faulty item
 * is due the moment the goods or the proof came, so it reads "refund now" with no date.
 *
 * @param legal - The refund's legal deadline, when the law sets one.
 * @param context - Translate function.
 */
const legalSentence = (
    legal: TaskLegalDeadline | undefined,
    { translate }: ReviewContext
): string | undefined => {
    if (!legal) return undefined;
    if (legal.rule === 'faulty') return translate('shop-tasks.legal.faulty');
    return translate(keyOf('shop-tasks.legal', legal.rule) ?? 'shop-tasks.legal.other', {
        day: formatDay(legal.day)
    });
};

/**
 * What a refund a dispute held back reads as once it is over, in this order: staff had marked it
 * returned, the bank kept the money, a lost dispute was then won, the bank kept nothing.
 *
 * @param reason - Refused or sent back: the next step differs.
 * @param after - What the dispute's end says.
 * @param context - Translate function.
 */
const afterDisputeSentences = (
    reason: 'refund_refused' | 'refund_reversed',
    after: TaskAfterDispute,
    { translate }: ReviewContext
): string => {
    const amount = formatCurrency(after.amount, after.currency);
    if (after.markedReturned)
        return sentences(
            translate('shop-tasks.after-dispute.owed-again', { amount }),
            translate('shop-tasks.after-dispute.marked-returned')
        );
    const held = translate('shop-tasks.after-dispute.held', { amount });
    if (after.bankKept)
        return sentences(
            held,
            translate('shop-tasks.after-dispute.bank-kept'),
            after.otherCurrency
                ? translate('shop-tasks.other-currency', {
                      disputeCurrency: after.otherCurrency,
                      paymentCurrency: after.currency
                  })
                : undefined
        );
    return sentences(
        held,
        translate(`review-reason.${reason}.${after.followsFlip ? 'flip' : 'nothing-kept'}`)
    );
};

/**
 * The question staff answer before they reverse a note issued by hand, worded for one or several.
 *
 * @param notesByHand - How many there are, reversible or not.
 * @param context - Translate function.
 */
const creditQuestion = (notesByHand: number, { translate }: ReviewContext): string =>
    translate(notesByHand > 1 ? 'shop-tasks.credit-question-each' : 'shop-tasks.credit-question');

/**
 * A refused or returned refund: what happened and the provider's reason, else what the end of a
 * dispute says; the legal date last.
 */
const refundProblem: ReviewBody = {
    describe: (review: ReviewOf<'refund_refused' | 'refund_reversed'>, context) => {
        const { translate } = context;
        const { failureReason, legal, afterDispute } = review.params;
        const given = keyOf('shop-tasks.failure-reason', failureReason);
        return sentences(
            afterDispute
                ? afterDisputeSentences(review.reason, afterDispute, context)
                : sentences(
                      translate(`review-reason.${review.reason}.body`),
                      given
                          ? translate('shop-tasks.reason-given', { reason: translate(given) })
                          : undefined,
                      failureReason === 'disputed'
                          ? translate(`review-reason.${review.reason}.disputed`)
                          : undefined
                  ),
            legalSentence(legal, context)
        );
    }
};

/**
 * A reason that says one thing, with no figure.
 *
 * @param reason - Whose body.
 */
const plain = (reason: TaskReason): ReviewBody => ({
    describe: (_review, { translate }) => translate(`review-reason.${reason}.body`)
});

/**
 * One body per shop reason. `export_failed` is the core's, worded in `tasks`.
 */
const reviews = {
    account_review: plain('account_review'),
    manual_refund_owed: {
        describe: (review: ReviewOf<'manual_refund_owed'>, context) => {
            const { amount, currency, legal } = review.params;
            return sentences(
                context.translate('review-reason.manual_refund_owed.body', {
                    amount: formatCurrency(amount, currency)
                }),
                legalSentence(legal, context)
            );
        }
    },
    refund_refused: refundProblem,
    refund_reversed: refundProblem,
    amount_mismatch: {
        describe: (review: ReviewOf<'amount_mismatch'>, { translate }) => {
            const { fields, expected, received } = review.params;
            const named = fields
                .map((field) => keyOf('shop-tasks.mismatch-field', field))
                .filter((key) => key !== undefined)
                .map((key) => translate(key))
                .join(', ');
            const expectedMoney = formatCurrency(expected.amount, expected.currency);
            const cameAs = () => {
                if (received.amount !== undefined && received.currency !== undefined)
                    return translate('review-reason.amount_mismatch.received', {
                        amount: formatCurrency(received.amount, received.currency)
                    });
                if (received.amount !== undefined)
                    return translate('review-reason.amount_mismatch.received-amount', {
                        amount: received.amount
                    });
                if (received.currency !== undefined)
                    return translate('review-reason.amount_mismatch.received-currency', {
                        currency: received.currency
                    });
                return undefined;
            };
            return sentences(
                translate('review-reason.amount_mismatch.body'),
                named
                    ? translate('review-reason.amount_mismatch.fields', { fields: named })
                    : undefined,
                translate('review-reason.amount_mismatch.expected', { amount: expectedMoney }),
                cameAs(),
                received.paymentId
                    ? translate('review-reason.amount_mismatch.received-id', {
                          id: received.paymentId
                      })
                    : undefined,
                // No amount came: nothing was written over the frozen figures, so the refund asks for those.
                received.amount === undefined
                    ? translate('review-reason.amount_mismatch.canceled-original', {
                          amount: expectedMoney
                      })
                    : translate('review-reason.amount_mismatch.canceled'),
                translate('review-reason.amount_mismatch.next')
            );
        }
    },
    refund_unrecorded: {
        describe: (review: ReviewOf<'refund_unrecorded'>, { translate }) => {
            const { refundRef, amount, currency, cause } = review.params;
            const next = keyOf('review-reason.refund_unrecorded', cause);
            return sentences(
                translate('review-reason.refund_unrecorded.body', {
                    amount: formatCurrency(amount, currency),
                    ref: refundRef
                }),
                next ? translate(next) : undefined
            );
        }
    },
    return_refund_short: {
        describe: (review: ReviewOf<'return_refund_short'>, { translate }) => {
            const { asked, opened, currency, cause } = review.params;
            if (cause === 'chargeback_lost')
                return translate('review-reason.return_refund_short.chargeback_lost', {
                    asked: formatCurrency(asked, currency)
                });
            const why = keyOf('review-reason.return_refund_short', cause);
            return sentences(
                translate('review-reason.return_refund_short.body', {
                    asked: formatCurrency(asked, currency),
                    opened: formatCurrency(opened, currency)
                }),
                why ? translate(why) : undefined,
                why ? translate('review-reason.return_refund_short.check') : undefined
            );
        }
    },
    dispute_needs_proof: {
        describe: (review: ReviewOf<'dispute_needs_proof'>, { translate }) => {
            const { disputeKind, disputeReason, evidenceDueBy } = review.params;
            const given = keyOf('shop-tasks.dispute-reason', disputeReason);
            return sentences(
                translate(
                    keyOf('review-reason.dispute_needs_proof', disputeKind) ??
                        'review-reason.dispute_needs_proof.body'
                ),
                given
                    ? translate('shop-tasks.reason-given', { reason: translate(given) })
                    : undefined,
                translate('review-reason.dispute_needs_proof.evidence'),
                evidenceDueBy
                    ? translate('review-reason.dispute_needs_proof.due', {
                          date: formatDateTime(evidenceDueBy)
                      })
                    : undefined
            );
        }
    },
    dispute_awaiting_bank: plain('dispute_awaiting_bank'),
    paid_without_hold: plain('paid_without_hold'),
    tax_rate_missing: {
        describe: (_review, { translate, links }) => {
            const taxClass = links.find((link) => link.type === 'tax_class')?.id;
            return taxClass === undefined
                ? translate('review-reason.tax_rate_missing.body')
                : translate('review-reason.tax_rate_missing.named', { taxClass });
        }
    },
    consent_due: {
        describe: (review: ReviewOf<'consent_due'>, { translate }) =>
            translate('review-reason.consent_due.body', {
                day: formatDay(review.params.legalDay)
            })
    },
    credit_note_short: {
        describe: (review: ReviewOf<'credit_note_short'>, context) => {
            const { translate } = context;
            const { uncovered, currency, overRefunded, byHandNotes } = review.params;
            const missing = formatCurrency(uncovered, currency);
            const over = overRefunded
                ? translate('review-reason.credit_note_short.over-refunded')
                : undefined;
            // With no note to reverse, the invoice can take no further credit note at all.
            if (byHandNotes.every((note) => !note.reversible))
                return sentences(
                    over,
                    translate('shop-tasks.credit-refused', { uncovered: missing })
                );
            const notes = byHandNotes
                .map(({ number, total }) => `${number} (${formatCurrency(total, currency)})`)
                .join('; ');
            return sentences(
                translate('shop-tasks.credit-uncovered', { uncovered: missing }),
                translate('review-reason.credit_note_short.by-hand', { notes }),
                over,
                creditQuestion(byHandNotes.length, context)
            );
        }
    },
    credited_twice: {
        describe: (review: ReviewOf<'credited_twice'>, context) => {
            const { translate } = context;
            const { currency, notes, units, uncovered } = review.params;
            const listed = notes
                .map(({ number, issuedAt, total, byHand }) =>
                    translate(`review-reason.credited_twice.${byHand ? 'by-hand' : 'refund'}`, {
                        number,
                        date: formatDate(issuedAt),
                        total: formatCurrency(total, currency)
                    })
                )
                // Not a comma: each note holds commas of its own.
                .join('; ');
            const found = sentences(
                translate('review-reason.credited_twice.body', { notes: listed }),
                ...units.map(({ title, credited, back }) =>
                    translate('review-reason.credited_twice.units', { title, credited, back })
                )
            );
            const byHandNotes = notes.filter((note) => note.byHand);
            if (uncovered === undefined)
                return sentences(
                    found,
                    translate(
                        `review-reason.credited_twice.${byHandNotes.every((note) => note.reversible) ? 'reverse' : 'accountant'}`
                    )
                );
            const missing = formatCurrency(uncovered, currency);
            if (byHandNotes.every((note) => !note.reversible))
                return sentences(
                    found,
                    translate('shop-tasks.credit-refused', { uncovered: missing })
                );
            return sentences(
                found,
                translate('shop-tasks.credit-uncovered', { uncovered: missing }),
                creditQuestion(byHandNotes.length, context)
            );
        }
    },
    canceled_without_refund: {
        describe: (_review, { translate }) =>
            sentences(
                translate('review-reason.canceled_without_refund.body'),
                translate('shop-tasks.issue-credit-note')
            )
    },
    einvoice_rejected: {
        describe: (review: ReviewOf<'einvoice_rejected'>, { translate }) => {
            const { number, rejection, networkReason } = review.params;
            const next = keyOf('review-reason.einvoice_rejected', rejection);
            return sentences(
                translate('review-reason.einvoice_rejected.body', { number }),
                networkReason
                    ? translate('review-reason.einvoice_rejected.network', {
                          reason: networkReason
                      })
                    : undefined,
                next ? translate(next) : undefined
            );
        }
    },
    digital_cross_border_paused: {
        describe: (review: ReviewOf<'digital_cross_border_paused'>, { translate, links }) => {
            const year = links.find((link) => link.type === 'year')?.id;
            const why = keyOf('review-reason.digital_cross_border_paused', review.params.cause);
            return sentences(
                year !== undefined && why
                    ? translate(why, { year, lastYear: String(Number(year) - 1) })
                    : translate('review-reason.digital_cross_border_paused.body'),
                translate('review-reason.digital_cross_border_paused.advice')
            );
        }
    },
    digital_cross_border_near_pause: {
        describe: (review: ReviewOf<'digital_cross_border_near_pause'>, { translate }) => {
            const { count, stopMark, currency } = review.params;
            return translate('review-reason.digital_cross_border_near_pause.body', {
                sales: formatCurrency(count, currency),
                stopMark: formatCurrency(stopMark, currency)
            });
        }
    },
    digital_country_unverified: plain('digital_country_unverified'),
    invoice_reissue_review: {
        describe: (review: ReviewOf<'invoice_reissue_review'>, { translate }) => {
            const { number, currency, adjustments } = review.params;
            const lines = adjustments
                .map((line) =>
                    translate('review-reason.invoice_reissue_review.line', {
                        amount: formatCurrency(line.amount, currency),
                        category: line.category,
                        rate: formatPercent(line.rate)
                    })
                )
                .join(', ');
            return translate('review-reason.invoice_reissue_review.body', { number, lines });
        }
    },
    tax_category_review: {
        describe: (review: ReviewOf<'tax_category_review'>, { translate }) => {
            const { paidOn, lines } = review.params;
            const listed = lines
                .map(({ productId, taxClass, zeroSince }) =>
                    zeroSince === undefined
                        ? translate('review-reason.tax_category_review.line', {
                              productId,
                              taxClass
                          })
                        : translate('review-reason.tax_category_review.line-since', {
                              productId,
                              taxClass,
                              day: formatDay(zeroSince)
                          })
                )
                .join(', ');
            return translate('review-reason.tax_category_review.body', {
                day: formatDay(paidOn),
                lines: listed
            });
        }
    },
    line_category_blocked: {
        describe: (review: ReviewOf<'line_category_blocked'>, { translate }) => {
            const { number, title, category, rate, currency, notes, adjustment } = review.params;
            const blockers = notes.map((note) =>
                translate('review-reason.line_category_blocked.note', {
                    number: note.number,
                    total: formatCurrency(note.total, currency),
                    amount: formatCurrency(note.amount, currency)
                })
            );
            if (adjustment !== undefined)
                blockers.push(
                    translate('review-reason.line_category_blocked.adjustment', {
                        number,
                        amount: formatCurrency(adjustment, currency)
                    })
                );
            // A note's `reversible` means the fix's three steps cover it, and can be false where the
            // order page offers Reverse. The adjustment line never can be reversed, so with it, as
            // with any note the steps do not cover, the accountant comes first.
            const allReversible =
                adjustment === undefined &&
                notes.length > 0 &&
                notes.every((note) => note.reversible);
            return sentences(
                translate('review-reason.line_category_blocked.body', {
                    title,
                    number,
                    category,
                    rate: formatPercent(rate),
                    // Not a comma: each blocker holds commas of its own.
                    blockers: blockers.join('; ')
                }),
                translate(
                    `review-reason.line_category_blocked.${allReversible ? 'steps' : 'accountant'}`
                )
            );
        }
    },
    stamp_outside_sdi: {
        describe: (review: ReviewOf<'stamp_outside_sdi'>, { translate }) => {
            const { number, documentKind } = review.params;
            return translate(
                keyOf('review-reason.stamp_outside_sdi', documentKind) ??
                    'review-reason.stamp_outside_sdi.body',
                { number }
            );
        }
    }
} satisfies Record<Exclude<TaskReason, 'export_failed'>, ReviewBody>;

/**
 * The shop's words, by reason and by outcome code.
 */
export const shopReviewWords: ReviewWords = {
    reviews,
    outcomes: {
        proof_sent: {
            /** The evidence is with the bank. */
            describe: (_outcome, { translate }) => translate('task-outcome.proof_sent')
        },
        dispute_ended: {
            /** How the bank decided, and the currency check when money was kept in another one. */
            describe: (outcome: Extract<TaskOutcome, { code: 'dispute_ended' }>, { translate }) => {
                const { status, disputeCurrency, paymentCurrency } = outcome;
                const ended = keyOf('shop-tasks.dispute-status', status);
                return sentences(
                    ended
                        ? translate('task-outcome.dispute_ended', { status: translate(ended) })
                        : translate('task-outcome.dispute_ended-plain'),
                    disputeCurrency && paymentCurrency
                        ? translate('shop-tasks.other-currency', {
                              disputeCurrency,
                              paymentCurrency
                          })
                        : undefined
                );
            }
        }
    }
};
