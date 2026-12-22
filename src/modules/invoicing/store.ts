/**
 * @module
 * Pinia store for the invoicing settings. The list is staff's (`display:InvoicingSetting`), read in
 * whole and added to with one write that reloads it: an entry is never edited or removed. The
 * newest entry's checkout fields (the policy and the IDs asked for) are what a buyer's screens read,
 * open to guests, so they sit apart and are read once.
 */
import { ref } from 'vue';
import { defineStore } from 'pinia';
import { useStructureRestApi } from '@guebbit/vue-toolkit';
import { queryClient } from '@/infrastructure/query-client.ts';
import { useResetOnViewerChange } from '@/infrastructure/utils/use-reset-on-viewer-change.ts';
import { createInvoicingSetting, getCurrentInvoicingSetting, listInvoicingSettings } from '@api';
import type {
    CreateInvoicingSettingRequest,
    CurrentInvoicingSetting,
    InvoicingSetting
} from '@types';

/**
 * The shop's invoicing settings.
 */
export const useInvoicingStore = defineStore('invoicing', () => {
    /**
     * Shared loading flag plus the request runner every read and write below goes through.
     */
    const { loading, fetchAny } = useStructureRestApi<InvoicingSetting, string>({
        resourceKey: 'invoicing',
        queryClient
    });

    /**
     * Every entry, newest first.
     */
    const settings = ref<InvoicingSetting[]>([]);

    /**
     * What checkout needs of the newest entry; `undefined` until read.
     */
    const current = ref<CurrentInvoicingSetting>();

    /**
     * The read in flight or settled, so the several forms of one checkout share one request.
     */
    let currentRead: Promise<CurrentInvoicingSetting> | undefined;

    /**
     * Loads every entry.
     *
     * @returns A promise resolving with the entries, newest first.
     */
    const fetchSettings = () =>
        fetchAny(() =>
            listInvoicingSettings().then((response) => {
                settings.value = response.items;
                return settings.value;
            })
        );

    /**
     * Adds an entry, then reloads the list. Critical step-up: the shared reauth prompt opens
     * before the write goes through.
     *
     * @param data - The policy, the IDs asked for, the stop mark and the PDF texts.
     * @returns A promise resolving once the list shows the entry.
     */
    const addSetting = (data: CreateInvoicingSettingRequest) =>
        fetchAny(() =>
            createInvoicingSetting(data).then(() => {
                currentRead = undefined;
                return fetchSettings();
            })
        );

    /**
     * Reads what checkout needs of the newest entry, once; a failed read is tried again by the
     * next caller. A background read, outside `fetchAny`: a checkout form must not spin on it.
     *
     * @returns A promise resolving with the policy and the IDs asked for.
     */
    const fetchCurrent = () => {
        currentRead ??= getCurrentInvoicingSetting()
            .then((response) => {
                current.value = response;
                return response;
            })
            .catch((error: unknown) => {
                currentRead = undefined;
                throw error;
            });
        return currentRead;
    };

    /**
     * Forgets the previous person's list.
     */
    useResetOnViewerChange(() => {
        settings.value = [];
    });

    return { loading, settings, current, fetchSettings, addSetting, fetchCurrent };
});
