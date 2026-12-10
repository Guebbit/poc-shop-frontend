// requires-module: locales
/**
 * Typed factory for the `locales` module's contract entity: `aLanguage`. Typed against the
 * generated contract type and parsed through `GetLocaleResponse`, so a value a spec overrides with
 * one the contract refuses fails at the factory; the result is the original object, never the
 * parse. Deleted with the module (its header names it).
 */
import { GetLocaleResponse } from '@api/schemas';
import { contractBody } from './orval-fixture-schema.ts';
import type { Language } from '@types';

/**
 * A valid language as `GET /locales` lists it: every required field (`actions` included, all
 * `false`), plus whatever a case sets. The base language is the tag's own, unless a case says so.
 *
 * @param overrides - the fields a case actually cares about
 * @returns a `Language` that parses against the generated schema
 */
export const aLanguage = (overrides: Partial<Language> = {}): Language =>
    contractBody<Language>(GetLocaleResponse, {
        tag: 'en',
        baseLanguage: overrides.tag ?? 'en',
        name: 'English',
        nativeName: 'English',
        direction: 'ltr',
        active: true,
        apps: ['demo-fe'],
        source: 'static',
        entryCount: 0,
        revision: 1,
        actions: { update: false, activate: false, deactivate: false, delete: false },
        ...overrides
    });
