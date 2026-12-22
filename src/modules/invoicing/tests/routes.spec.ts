/**
 * @module
 * Pins the `meta.access`/`meta.can` the invoicing route declares, checked by name against the
 * module's own route records. A route that quietly loses `meta.can` is indistinguishable from a
 * public one, which is why each expected value is written out rather than derived.
 */
import { describe, expect, it } from 'vitest';
import routes from '../routes';

describe('invoicing route access', () => {
    it('InvoicingSettings (invoicing/settings) needs a signed-in viewer of the settings', () => {
        const route = routes.find(({ name }) => name === 'InvoicingSettings');

        expect(route?.path).toBe('invoicing/settings');
        expect(route?.meta?.access).toBe('auth');
        expect(route?.meta?.can).toEqual(['readAll', 'InvoicingSetting']);
    });

    it('declares no route this file does not know about', () => {
        expect(routes.map(({ name }) => name)).toEqual(['InvoicingSettings']);
    });
});
