/**
 * @module
 * The words of a review: the title key per reason and the link key per type, each with its neutral
 * fallback for a value a newer backend sent, and the registry a module fills from `setup`.
 */
import { describe, expect, it } from 'vitest';
import {
    outcomeText,
    registerReviewWords,
    reviewBody,
    reviewTitleKey,
    taskLinkKey
} from '../review-words.ts';
import { TaskLinkType, TaskReason } from '../enums.ts';
import type { TaskOutcome, TaskReview } from '@types';
import { asStub } from '../../../../tests/support/stub.ts';

/**
 * Prints the key, so a case asserts the entry reached and not the English wording.
 */
const translate = (key: string) => key;

describe('reviewTitleKey', () => {
    it.each(Object.values(TaskReason))('keeps the key of the known reason %s', (reason) => {
        expect(reviewTitleKey(reason)).toBe(`review-reason.${reason}.title`);
    });

    it('falls back to the generic key for a reason a newer backend sent', () => {
        expect(reviewTitleKey('reason_from_the_future')).toBe('review-reason.unknown.title');
    });
});

describe('taskLinkKey', () => {
    it.each(Object.values(TaskLinkType))('keeps the key of the known link type %s', (type) => {
        expect(taskLinkKey(type)).toBe(`task-link.${type}`);
    });

    it('falls back to the generic key for a type a newer backend sent', () => {
        expect(taskLinkKey('link_from_the_future')).toBe('task-link.unknown');
    });
});

describe('reviewBody and outcomeText', () => {
    it('words the ones tasks owns without any module registering', () => {
        expect(reviewBody({ reason: 'export_failed' }, { translate, links: [] })).toBe(
            'review-reason.export_failed.body'
        );
        expect(outcomeText({ code: 'replaced' }, { translate })).toBe('task-outcome.replaced');
    });

    it('has no body, and the generic outcome, for a reason or code nobody words', () => {
        // Names a plain object inherits: a lookup that is not `hasOwn` would find a function.
        const review = asStub<TaskReview>({ reason: 'constructor' });
        const outcome = asStub<TaskOutcome>({ code: 'toString' });

        expect(reviewBody(review, { translate, links: [] })).toBeUndefined();
        expect(outcomeText(outcome, { translate })).toBe('task-outcome.unknown');
    });

    it('refuses a second module wording a reason already worded', () => {
        expect(() =>
            registerReviewWords({ reviews: { export_failed: { describe: () => '' } } })
        ).toThrow('export_failed');
    });
});
