/**
 * @module
 * The words of a review, a to-do the system opened: it carries a reason and typed figures, no text.
 *
 * | Part      | Where its words come from                                        |
 * | --------- | ---------------------------------------------------------------- |
 * | title     | the dictionary, `review-reason.<reason>.title`                    |
 * | body      | a builder the module that owns the reason registers from `setup` |
 * | outcome   | the same, for how the system closed it                           |
 * | link type | the dictionary, `task-link.<type>`                               |
 *
 * A newer backend may send a reason, type or outcome this build has no word for: it reads a neutral
 * word, never a raw key. Reactive: a module may register after a task has rendered.
 */
import { shallowRef } from 'vue';
import { TaskLinkType, TaskReason } from './enums.ts';
import { taskKindKey } from './task-kind.ts';
import type { TaskLink, TaskListItem, TaskOutcome, TaskReview } from '@types';

/**
 * What wording needs from the reader, handed in by whoever renders it.
 */
export interface WordingContext {
    /**
     * The translate function.
     */
    translate: (key: string, named?: Record<string, unknown>) => string;
}

/**
 * What a review's body is built from besides its own figures: the records it is about.
 */
export interface ReviewContext extends WordingContext {
    /**
     * The review's links; some facts, such as a year or a tax class, are only here.
     */
    links: readonly TaskLink[];
}

/**
 * How one reason's body is built. Declared with method syntax on purpose: an entry narrows
 * `review` to its own reason's variant, which method bivariance allows.
 */
export interface ReviewBody {
    /**
     * The body, as the detail page and the inbox preview read it.
     *
     * @param review - The reason and its figures.
     * @param context - Translate function and the review's links.
     */
    describe(review: TaskReview, context: ReviewContext): string;
}

/**
 * How one outcome code reads; method syntax for the same reason as {@link ReviewBody}.
 */
export interface OutcomeWords {
    /**
     * The sentence of a closed review.
     *
     * @param outcome - How the system closed it.
     * @param context - Translate function.
     */
    describe(outcome: TaskOutcome, context: WordingContext): string;
}

/**
 * The words a module adds, by reason and by outcome code.
 */
export interface ReviewWords {
    reviews?: Record<string, ReviewBody>;
    outcomes?: Record<string, OutcomeWords>;
}

/**
 * Every registered word, `tasks`' own to begin with. Replaced as a whole on each registration, so a
 * shallow ref is enough to make readers re-run.
 */
const registered = shallowRef<Required<ReviewWords>>({
    reviews: {
        export_failed: {
            describe: (_review, { translate }) => translate('review-reason.export_failed.body')
        }
    },
    outcomes: {
        replaced: { describe: (_outcome, { translate }) => translate('task-outcome.replaced') }
    }
});

/**
 * Add a module's words. Call it from the module's `setup`; skip it and its reviews keep their title
 * and have no body.
 *
 * @param words - Bodies by reason, sentences by outcome code.
 * @throws {Error} when a reason or code is already worded: one module would silently shadow another.
 */
export const registerReviewWords = ({ reviews = {}, outcomes = {} }: ReviewWords): void => {
    const current = registered.value;
    const taken = [
        ...Object.keys(reviews).filter((reason) => Object.hasOwn(current.reviews, reason)),
        ...Object.keys(outcomes).filter((code) => Object.hasOwn(current.outcomes, code))
    ];
    if (taken.length > 0)
        throw new Error(`"${taken.join(', ')}" is worded by more than one module.`);
    registered.value = {
        reviews: { ...current.reviews, ...reviews },
        outcomes: { ...current.outcomes, ...outcomes }
    };
};

/**
 * The translation key of a review's title.
 *
 * @param reason - The reason the server sent.
 * @returns `review-reason.<reason>.title` for a known reason, else the generic "to-do".
 */
export const reviewTitleKey = (reason: string): string =>
    Object.hasOwn(TaskReason, reason)
        ? `review-reason.${reason}.title`
        : 'review-reason.unknown.title';

/**
 * The translation key of a link's type.
 *
 * @param type - The link type the server sent.
 * @returns `task-link.<type>` for a known type, else the generic "record".
 */
export const taskLinkKey = (type: string): string =>
    Object.hasOwn(TaskLinkType, type) ? `task-link.${type}` : 'task-link.unknown';

/**
 * What a task is called: a review by its reason, a visitor's message by its subject.
 *
 * @param task - A task, or an inbox row.
 * @param translate - The translate function.
 */
export const taskTitle = (
    task: Pick<TaskListItem, 'kind' | 'subject' | 'review'>,
    translate: WordingContext['translate']
): string =>
    task.review
        ? translate(reviewTitleKey(task.review.reason))
        : (task.subject ?? translate(taskKindKey(task.kind)));

/**
 * A review's body.
 *
 * @param review - The reason and its figures.
 * @param context - Translate function and the review's links.
 * @returns The text, or `undefined` for a reason nobody words.
 */
export const reviewBody = (review: TaskReview, context: ReviewContext): string | undefined => {
    const { reviews } = registered.value;
    return Object.hasOwn(reviews, review.reason)
        ? reviews[review.reason].describe(review, context)
        : undefined;
};

/**
 * How the system closed a review.
 *
 * @param outcome - The typed outcome.
 * @param context - Translate function.
 * @returns The sentence; a generic one for a code nobody words.
 */
export const outcomeText = (outcome: TaskOutcome, context: WordingContext): string => {
    const { outcomes } = registered.value;
    const words = Object.hasOwn(outcomes, outcome.code) ? outcomes[outcome.code] : undefined;
    return words?.describe(outcome, context) ?? context.translate('task-outcome.unknown');
};
