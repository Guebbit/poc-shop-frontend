/**
 * @module
 * Pins the `meta.access`/`meta.can` every tax-rules route declares, checked by name against the
 * module's own route records. A route that quietly loses `meta.can` is indistinguishable from a
 * public one, which is why each expected value is written out rather than derived.
 */
import { describe, expect, it } from 'vitest';
import type { RouteRecordRaw } from 'vue-router';
import routes from '../routes';

/**
 * Looks up a route record by its name.
 *
 * @param name - The route's `name`.
 * @returns The matching record, or `undefined` if none declares that name.
 */
const byName = (name: string): RouteRecordRaw | undefined =>
    routes.find((route) => route.name === name);

describe('tax-rules route access', () => {
    it.each([
        ['TaxRates', 'tax-rules'],
        ['TaxCountryRules', 'tax-rules/country']
    ])('%s (%s) needs a signed-in reader of tax rules', (name, path) => {
        expect(byName(name)?.path).toBe(path);
        expect(byName(name)?.meta?.access).toBe('auth');
        expect(byName(name)?.meta?.can).toEqual(['read', 'TaxRule']);
    });

    it('declares no route this file does not know about', () => {
        expect(routes.map(({ name }) => name).toSorted()).toEqual(
            ['TaxCountryRules', 'TaxRates'].toSorted()
        );
    });
});
