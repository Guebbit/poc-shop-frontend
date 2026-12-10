/**
 * @module
 * The bell's notice registry: how each notification code is worded and where it links.
 *
 * `notifications` owns it. A module that owns a code registers its entries from its `setup`, so the
 * dependency runs contributor → owner and the kernel carries no notification vocabulary.
 *
 * Reactive, because a contributor may register after the bell has rendered: a computed that read
 * a code before it was registered runs again once it is.
 */
import { shallowRef } from 'vue';
import type { RouteParamsRawGeneric } from 'vue-router';

/**
 * What a notice's wording needs from the reader, handed in by whoever renders it.
 */
export interface NoticeContext {
    /**
     * Languages to try for a record's name, best first: the reader's, then the site's main one.
     */
    preferred: readonly string[];
    /**
     * The translate function; a notice's code is usually its own dictionary key.
     */
    translate: (key: string, named?: Record<string, unknown>) => string;
    /**
     * How a date reads in the sentence.
     */
    formatDate: (iso: string) => string;
    /**
     * How a plain `YYYY-MM-DD` site day reads in the sentence: a promised date, which no zone moves.
     */
    formatDay: (day: string) => string;
}

/**
 * Where a notice links, as one of two shapes. The reader resolves either only when this build
 * ships the screen and the reader may open it.
 */
export type NoticeTarget =
    | {
          /**
           * The route name a sibling or this module owns.
           */
          route: string;
          /**
           * The route's own path params, e.g. `{ id }`.
           */
          params?: RouteParamsRawGeneric;
      }
    | {
          /**
           * An app path the server named (`tasks/t1?tab=open`), query included, kept as a string:
           * a `{ path }` location object drops the query on resolve.
           */
          path: string;
      };

/**
 * What the registry knows of a stored notification: its code. The module that owns the code types
 * the rest (`AppNotice<TNotice>`).
 */
export interface StoredNotice {
    /** The notification code the registry is keyed by. */
    code: string;
}

/**
 * How one notification code is worded and where it links. Declared with method syntax on purpose:
 * an entry narrows `notice` to its own code's variant, which method bivariance allows.
 *
 * @template TNotice - The stored row the owning module types; the registry only needs its code.
 */
export interface AppNotice<TNotice extends StoredNotice = StoredNotice> {
    /**
     * The sentence the reader sees.
     *
     * @param notice - The stored row, of this entry's code.
     * @param context - Language, translate function and date spelling.
     */
    describe(notice: TNotice, context: NoticeContext): string;
    /**
     * The screen the notice is about. Omitted for a notice that points nowhere.
     *
     * @param notice - The stored row, of this entry's code.
     */
    target?(notice: TNotice): NoticeTarget | undefined;
}

/**
 * Every registered notice, by code. Replaced as a whole on each registration, so a shallow ref is
 * enough to make readers re-run.
 */
const registeredNotices = shallowRef<Record<string, AppNotice>>({});

/**
 * Add a module's notices. Call it from the module's `setup`; skip it and the module's codes read
 * as a generic notification linking nowhere.
 *
 * @param notices - code to entry
 * @throws {Error} when a code is already registered: one module would silently shadow the other.
 */
export const registerNotices = (notices: Record<string, AppNotice>): void => {
    for (const code of Object.keys(notices))
        if (Object.hasOwn(registeredNotices.value, code))
            throw new Error(`Notice code "${code}" is declared by more than one module.`);
    registeredNotices.value = { ...registeredNotices.value, ...notices };
};

/**
 * The entry a module registered for a code.
 *
 * @param code - The notification's code.
 * @returns The entry, or `undefined` for a code no enabled module declares (a newer backend).
 */
export const noticeOf = (code: string): AppNotice | undefined =>
    Object.hasOwn(registeredNotices.value, code) ? registeredNotices.value[code] : undefined;
