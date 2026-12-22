/**
 * @module
 * The buyer IDs' form-to-wire translation: the VAT number upper-cased, the e-invoice address one
 * `{ kind, value }` object (or an empty string for none), and an existing record read back flat.
 */
import { beforeAll, describe, expect, it } from 'vitest';
import { z } from 'zod';
import { wireModulesIntoCore } from '../../../../tests/support/unit/wire-modules.ts';
import { buyerIdsBody, buyerIdsFormFrom, buyerIdsShape, emptyBuyerIds } from '../buyer-ids';

describe('buyerIdsBody', () => {
    it('upper-cases the VAT number and nests a typed address', () => {
        expect(
            buyerIdsBody({
                taxCode: 'RSSMRA80A01H501U',
                vatNumber: 'it12345678901',
                networkKind: 'pec',
                networkValue: 'shop@pec.example.it'
            })
        ).toEqual({
            taxCode: 'RSSMRA80A01H501U',
            vatNumber: 'IT12345678901',
            networkAddress: { kind: 'pec', value: 'shop@pec.example.it' }
        });
    });

    it('sends no address when none is typed, whatever kind is selected', () => {
        expect(buyerIdsBody(emptyBuyerIds()).networkAddress).toBe('');
    });
});

describe('buyerIdsFormFrom', () => {
    it('reads a stored record back flat', () => {
        expect(
            buyerIdsFormFrom({
                vatNumber: 'IT12345678901',
                networkAddress: { kind: 'peppol_id', value: '0211:abc' }
            })
        ).toEqual({
            taxCode: '',
            vatNumber: 'IT12345678901',
            networkKind: 'peppol_id',
            networkValue: '0211:abc'
        });
    });

    it('starts from the SDI code when there is no record', () => {
        expect(buyerIdsFormFrom(undefined)).toEqual(emptyBuyerIds());
        expect(emptyBuyerIds().networkKind).toBe('sdi_code');
    });
});

describe('buyerIdsShape', () => {
    beforeAll(() => wireModulesIntoCore());

    const schema = z.object(buyerIdsShape);

    it('takes empty IDs', () => {
        expect(schema.safeParse(emptyBuyerIds()).success).toBe(true);
    });

    it.each([
        ['a tax code under 4 characters', { taxCode: 'AB' }],
        ['a VAT number without a country prefix', { vatNumber: '12345678901' }],
        ['an address over 254 characters', { networkValue: 'x'.repeat(255) }]
    ])('refuses %s', (_name, ids) => {
        expect(schema.safeParse({ ...emptyBuyerIds(), ...ids }).success).toBe(false);
    });
});
