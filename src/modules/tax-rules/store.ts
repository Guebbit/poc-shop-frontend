/**
 * @module
 * Pinia store for the tax rules. Three entry lists, each read in whole pages and each added to
 * with one write that reloads the page being looked at: an entry is never edited or removed, so
 * there is nothing else to keep in step, and the row worth showing is the server's, not a local guess.
 */
import { ref } from 'vue';
import { defineStore } from 'pinia';
import { useStructureRestApi } from '@guebbit/vue-toolkit';
import { queryClient } from '@/infrastructure/query-client.ts';
import { useResetOnViewerChange } from '@/infrastructure/utils/use-reset-on-viewer-change.ts';
import {
    createCountrySetting,
    createExemptionReason,
    createTaxRate,
    listCountrySettings,
    listExemptionReasons,
    listTaxRates
} from '@api';
import type {
    CountrySetting,
    CreateCountrySettingRequest,
    CreateExemptionReasonRequest,
    CreateTaxRateRequest,
    ExemptionReason,
    TaxRate
} from '@types';

/**
 * One page of a list, as the screens read it: the rows and how many pages exist.
 */
export interface EntryPage<TEntry> {
    items: TEntry[];
    totalPages: number;
}

/**
 * The shop's VAT rates, country settings and exemption reasons.
 *
 * Every entry is dated and add-only: a new one replaces an older one for the same key from its
 * `validFrom`, and the older one stays readable as the history. The server refuses a `validFrom`
 * before today, in the shop's own calendar, so this store does not second-guess the date.
 */
export const useTaxRulesStore = defineStore('tax-rules', () => {
    /**
     * Shared loading flag plus the request runner every read and write below goes through.
     */
    const { loading, fetchAny } = useStructureRestApi<TaxRate, string>({
        resourceKey: 'tax-rules',
        queryClient
    });

    /**
     * The rates on the current page, newest first.
     */
    const rates = ref<EntryPage<TaxRate>>({ items: [], totalPages: 0 });

    /**
     * The country settings (allowed categories, stamp) on the current page, newest first.
     */
    const countrySettings = ref<EntryPage<CountrySetting>>({ items: [], totalPages: 0 });

    /**
     * The exemption reasons on the current page, newest first.
     */
    const exemptionReasons = ref<EntryPage<ExemptionReason>>({ items: [], totalPages: 0 });

    /**
     * The last page each list was read at, so a write reloads what the staff member is looking at.
     */
    const pages = { rates: 1, countrySettings: 1, exemptionReasons: 1 };

    /**
     * Loads a page of the rates.
     *
     * @param page - 1-based page; omitted, the last one read.
     * @returns A promise resolving with the page.
     */
    const fetchRates = (page = pages.rates) =>
        fetchAny(() => {
            pages.rates = page;
            return listTaxRates({ page }).then((response) => {
                rates.value = { items: response.items, totalPages: response.meta.totalPages };
                return rates.value;
            });
        });

    /**
     * Loads a page of the country settings.
     *
     * @param page - 1-based page; omitted, the last one read.
     * @returns A promise resolving with the page.
     */
    const fetchCountrySettings = (page = pages.countrySettings) =>
        fetchAny(() => {
            pages.countrySettings = page;
            return listCountrySettings({ page }).then((response) => {
                countrySettings.value = {
                    items: response.items,
                    totalPages: response.meta.totalPages
                };
                return countrySettings.value;
            });
        });

    /**
     * Loads a page of the exemption reasons.
     *
     * @param page - 1-based page; omitted, the last one read.
     * @returns A promise resolving with the page.
     */
    const fetchExemptionReasons = (page = pages.exemptionReasons) =>
        fetchAny(() => {
            pages.exemptionReasons = page;
            return listExemptionReasons({ page }).then((response) => {
                exemptionReasons.value = {
                    items: response.items,
                    totalPages: response.meta.totalPages
                };
                return exemptionReasons.value;
            });
        });

    /**
     * Adds a rate, then reloads the rates from the first page, where the newest entry sits.
     * Critical step-up: the shared reauth prompt opens before the write goes through.
     *
     * @param data - The class, its rate (`0.22` for 22 %) and the first day it applies.
     * @returns A promise resolving once the list shows the entry.
     */
    const addRate = (data: CreateTaxRateRequest) =>
        fetchAny(() => createTaxRate(data).then(() => fetchRates(1)));

    /**
     * Adds a country setting, then reloads the settings from the first page.
     *
     * @param data - The allowed categories, the stamp rule if any, and the first day it applies.
     * @returns A promise resolving once the list shows the entry.
     */
    const addCountrySetting = (data: CreateCountrySettingRequest) =>
        fetchAny(() => createCountrySetting(data).then(() => fetchCountrySettings(1)));

    /**
     * Adds an exemption reason, then reloads the reasons from the first page.
     *
     * @param data - The reason's key, wording, codes and the first day it applies.
     * @returns A promise resolving once the list shows the entry.
     */
    const addExemptionReason = (data: CreateExemptionReasonRequest) =>
        fetchAny(() => createExemptionReason(data).then(() => fetchExemptionReasons(1)));

    /**
     * Forgets the previous person's lists.
     */
    useResetOnViewerChange(() => {
        rates.value = { items: [], totalPages: 0 };
        countrySettings.value = { items: [], totalPages: 0 };
        exemptionReasons.value = { items: [], totalPages: 0 };
        pages.rates = 1;
        pages.countrySettings = 1;
        pages.exemptionReasons = 1;
    });

    return {
        loading,
        rates,
        countrySettings,
        exemptionReasons,
        fetchRates,
        fetchCountrySettings,
        fetchExemptionReasons,
        addRate,
        addCountrySetting,
        addExemptionReason
    };
});
