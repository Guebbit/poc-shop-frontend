/**
 * `TermsChecklist` — the unfinished-text marker on the shop's Terms page: a warning plus a
 * headings-only checklist of what the terms of sale must cover, from the page's own dictionary branch.
 */
import { describe, expect, it, vi } from 'vitest';
import { mount } from '@vue/test-utils';
import TermsChecklist from '../components/TermsChecklist.vue';
import vuetify from '@/ui/vuetify';

vi.mock('vue-i18n', async (importOriginal) => {
    const actual = await importOriginal<typeof import('vue-i18n')>();
    return {
        ...actual,
        useI18n: () => ({
            t: (key: string) => key,
            tm: (path: string) => [`${path}#one`, `${path}#two`],
            rt: (message: string) => message
        })
    };
});

/** Mounts the checklist with a real Vuetify. */
const mountChecklist = () => mount(TermsChecklist, { global: { plugins: [vuetify] } });

describe('TermsChecklist', () => {
    it('says the terms text is missing and lists what it must cover', () => {
        const text = mountChecklist().text();

        expect(text).toContain('static-pages.terms.placeholder.notice');
        expect(text).toContain('static-pages.terms.placeholder.checklist-title');
        expect(text).toContain('static-pages.terms.placeholder.sections#one');
        expect(text).toContain('static-pages.terms.placeholder.sections#two');
    });

    it('puts the warning in an alert, so it is announced as one', () => {
        expect(mountChecklist().find('[role="alert"]').exists()).toBe(true);
    });
});
