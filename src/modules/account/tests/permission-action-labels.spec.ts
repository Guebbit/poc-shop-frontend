/**
 * @module
 * "What you may do" prints one label per action. The key is built (`permission-action.${action}`),
 * so a verb the backend declares without a label shows a raw key and no test notices.
 */
import { describe, expect, it } from 'vitest';
import { PERMISSION_ACTIONS } from '@api/permission-vocabulary';
import enMessages from '../locales/en.json';
import itMessages from '../locales/it.json';

describe('permission-action labels', () => {
    it.each([
        ['en', enMessages],
        ['it', itMessages]
    ])('%s labels every action the backend declares', (_locale, messages) => {
        const labelled = Object.keys(messages['permission-action']);

        expect(PERMISSION_ACTIONS.filter((action) => !labelled.includes(action))).toEqual([]);
    });
});
