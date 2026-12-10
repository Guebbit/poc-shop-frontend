/**
 * @module
 * The notice registry: answers a registered code and nothing else, adds every registration to the
 * ones before it, and refuses a code two modules both register.
 */
import { describe, expect, it } from 'vitest';
import { noticeOf, registerNotices } from '../notice-registry';

describe('the notice registry', () => {
    const first = { describe: () => 'first' };
    const second = { describe: () => 'second' };

    it('answers a registered code and nothing else, prototype names included', () => {
        registerNotices({ 'notifications.a': first });

        expect(noticeOf('notifications.a')).toBe(first);
        expect(noticeOf('notifications.unheard-of')).toBeUndefined();
        expect(noticeOf('toString')).toBeUndefined();
    });

    it('keeps what an earlier module registered when another registers', () => {
        registerNotices({ 'notifications.b': first });
        registerNotices({ 'notifications.c': second });

        expect(noticeOf('notifications.b')).toBe(first);
        expect(noticeOf('notifications.c')).toBe(second);
    });

    it('refuses a code two modules both register, naming it, and keeps the first', () => {
        registerNotices({ 'notifications.d': first });

        expect(() => registerNotices({ 'notifications.d': second })).toThrow(
            'Notice code "notifications.d" is declared by more than one module.'
        );
        expect(noticeOf('notifications.d')).toBe(first);
    });
});
