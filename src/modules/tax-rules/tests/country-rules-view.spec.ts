/**
 * @module
 * The country rules page: the settings and the exemption reasons are listed read-only, the add
 * forms appear only for an account that may create a rule, and each submit sends what the contract
 * expects (the stamp only when it is filled in, an empty VATEX code left out).
 */
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { flushPromises, mount } from '@vue/test-utils';
import { createPinia, setActivePinia } from 'pinia';
import {
    createCountrySetting,
    createExemptionReason,
    listCountrySettings,
    listExemptionReasons
} from '@api';
import type { CountrySetting, ExemptionReason, PaginationMeta } from '@types';
import TaxCountryRules from '../views/TaxCountryRules.vue';
import { i18n, loadLocale } from '@/i18n';
import vuetify from '@/ui/vuetify';
import { useSessionStore } from '@/infrastructure/session.ts';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { signInForTest } from '../../../../tests/support/unit/fake-session.ts';

wireModulesIntoCore();

vi.mock('@api', async (importOriginal) => ({
    ...(await importOriginal<Record<string, unknown>>()),
    listCountrySettings: vi.fn(),
    listExemptionReasons: vi.fn(),
    createCountrySetting: vi.fn(),
    createExemptionReason: vi.fn()
}));

/** The page's one setting, with a stamp. */
const SETTING: CountrySetting = {
    id: 's1',
    allowedCategories: ['S', 'E'],
    stamp: { threshold: '77.47', amount: '2.00', naturaCodes: ['N4'] },
    validFrom: '2020-01-01',
    createdAt: '2020-01-01T00:00:00.000Z',
    createdBy: 'system'
};

/** The page's one reason, without a VATEX code. */
const REASON: ExemptionReason = {
    id: 'e1',
    key: 'export_eu',
    text: 'Exempt export',
    naturaCode: 'N3.1',
    legalReference: 'Art. 8',
    validFrom: '2020-01-01',
    createdAt: '2020-01-01T00:00:00.000Z',
    createdBy: 'system'
};

/** A pagination meta for one page. */
const META: PaginationMeta = { page: 1, pageSize: 10, totalItems: 1, totalPages: 1 };

/**
 * Signs in with the given abilities.
 *
 * @param abilities - The tenant abilities the account holds.
 */
const signIn = (abilities: [string, string][]) => {
    const session = useSessionStore();
    signInForTest();
    session.viewer = { id: 'operator1', email: 'operator@example.com', role: 'admin' };
    session.setAbilities({ tenant: abilities, platform: [] });
};

/** Mounts the page and lets its two reads settle. */
const mountPage = () => {
    const wrapper = mount(TaxCountryRules, { global: { plugins: [vuetify, i18n] } });
    return flushPromises().then(() => wrapper);
};

beforeEach(() => {
    vi.clearAllMocks();
    setActivePinia(createPinia());
    vi.mocked(listCountrySettings).mockResolvedValue({ items: [SETTING], meta: META });
    vi.mocked(listExemptionReasons).mockResolvedValue({ items: [REASON], meta: META });
    vi.mocked(createCountrySetting).mockResolvedValue(SETTING);
    vi.mocked(createExemptionReason).mockResolvedValue(REASON);
    return loadLocale('en');
});

describe('TaxCountryRules', () => {
    it('lists the settings with their stamp and the reasons with their codes', () => {
        signIn([['read', 'TaxRule']]);

        return mountPage().then((wrapper) => {
            const setting = wrapper.get('[data-test=setting-row]').text();
            expect(setting).toContain('S — standard, E — exempt');
            expect(setting).toContain('2.00 from 77.47');
            const reason = wrapper.get('[data-test=reason-row]').text();
            expect(reason).toContain('export_eu');
            expect(reason).toContain('N3.1');
            expect(reason).toContain('Art. 8');
        });
    });

    it('shows no add form to an account that may only read', () => {
        signIn([['read', 'TaxRule']]);

        return mountPage().then((wrapper) => {
            expect(wrapper.find('[data-test=setting-form]').exists()).toBe(false);
            expect(wrapper.find('[data-test=reason-form]').exists()).toBe(false);
        });
    });

    it('starts the form from the entry in force, so what is not typed again is kept', () => {
        signIn([
            ['read', 'TaxRule'],
            ['create', 'TaxRule']
        ]);
        vi.mocked(listCountrySettings).mockResolvedValue({
            items: [
                { ...SETTING, id: 's2', allowedCategories: ['S'], validFrom: '2999-01-01' },
                {
                    ...SETTING,
                    goodwillVatWindow: { months: 12 }
                }
            ],
            meta: META
        });

        return mountPage()
            .then((wrapper) =>
                wrapper
                    .get('[data-test=setting-valid-from] input')
                    .setValue('2999-02-01')
                    .then(() => wrapper.get('[data-test=setting-form] form').trigger('submit'))
            )
            .then(flushPromises)
            .then(() => {
                expect(createCountrySetting).toHaveBeenCalledWith({
                    allowedCategories: ['S', 'E'],
                    stamp: { threshold: '77.47', amount: '2.00', naturaCodes: ['N4'] },
                    goodwillVatWindow: { months: 12 },
                    validFrom: '2999-02-01'
                });
            });
    });

    it('adds a setting with no stamp when the stamp fields are empty', () => {
        vi.mocked(listCountrySettings).mockResolvedValue({ items: [], meta: META });
        signIn([
            ['read', 'TaxRule'],
            ['create', 'TaxRule']
        ]);

        return mountPage()
            .then((wrapper) =>
                wrapper
                    .get('[data-test=setting-category-S] input')
                    .setValue(true)
                    .then(() =>
                        wrapper.get('[data-test=setting-valid-from] input').setValue('2999-01-01')
                    )
                    .then(() => wrapper.get('[data-test=setting-form] form').trigger('submit'))
            )
            .then(flushPromises)
            .then(() => {
                expect(createCountrySetting).toHaveBeenCalledWith({
                    allowedCategories: ['S'],
                    validFrom: '2999-01-01'
                });
            });
    });

    it('adds a setting with its stamp, the codes split on commas', () => {
        vi.mocked(listCountrySettings).mockResolvedValue({ items: [], meta: META });
        signIn([
            ['read', 'TaxRule'],
            ['create', 'TaxRule']
        ]);

        return mountPage()
            .then((wrapper) =>
                wrapper
                    .get('[data-test=setting-category-S] input')
                    .setValue(true)
                    .then(() =>
                        wrapper.get('[data-test=setting-stamp-threshold] input').setValue('77.47')
                    )
                    .then(() =>
                        wrapper.get('[data-test=setting-stamp-amount] input').setValue('2.00')
                    )
                    .then(() =>
                        wrapper.get('[data-test=setting-stamp-codes] input').setValue('N4, N2.2')
                    )
                    .then(() =>
                        wrapper.get('[data-test=setting-valid-from] input').setValue('2999-01-01')
                    )
                    .then(() => wrapper.get('[data-test=setting-form] form').trigger('submit'))
            )
            .then(flushPromises)
            .then(() => {
                expect(createCountrySetting).toHaveBeenCalledWith({
                    allowedCategories: ['S'],
                    stamp: { threshold: '77.47', amount: '2.00', naturaCodes: ['N4', 'N2.2'] },
                    validFrom: '2999-01-01'
                });
            });
    });

    it('adds a reason and leaves an empty VATEX code out of the request', () => {
        signIn([
            ['read', 'TaxRule'],
            ['create', 'TaxRule']
        ]);

        return mountPage()
            .then((wrapper) =>
                wrapper
                    .get('[data-test=reason-key] input')
                    .setValue('export_eu')
                    .then(() => wrapper.get('[data-test=reason-natura] input').setValue('N3.1'))
                    .then(() =>
                        wrapper.get('[data-test=reason-text] input').setValue('Exempt export')
                    )
                    .then(() => wrapper.get('[data-test=reason-legal] input').setValue('Art. 8'))
                    .then(() =>
                        wrapper.get('[data-test=reason-valid-from] input').setValue('2999-01-01')
                    )
                    .then(() => wrapper.get('[data-test=reason-form] form').trigger('submit'))
            )
            .then(flushPromises)
            .then(() => {
                expect(createExemptionReason).toHaveBeenCalledWith({
                    key: 'export_eu',
                    text: 'Exempt export',
                    naturaCode: 'N3.1',
                    legalReference: 'Art. 8',
                    validFrom: '2999-01-01'
                });
            });
    });
});
