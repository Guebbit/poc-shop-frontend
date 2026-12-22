/**
 * @module
 * `src/modules/addresses/schemas.ts` — the address-book entry form.
 *
 * The bounds are read from `@api/schemas` rather than retyped, so a contract change moves the
 * tests with the form: one past the bound fails, exactly the bound passes.
 */
import { describe, expect, it } from 'vitest';
import {
    createAddressBodyFullNameMax,
    createAddressBodyLabelMax,
    createAddressBodyPhoneMax,
    createAddressBodyStreetMax,
    createAddressBodyZipMax
} from '@api/schemas';
import { addressSchema } from '../schemas';

/** An entry that passes, for tests that vary one field away from valid. */
const validAddress = {
    label: '',
    fullName: 'Ada Lovelace',
    street: '1 Main St',
    city: 'London',
    zip: 'N1',
    country: 'GB',
    phone: '',
    taxCode: '',
    vatNumber: '',
    networkKind: 'sdi_code',
    networkValue: ''
};

describe('addressSchema', () => {
    it('accepts a minimal valid entry', () => {
        expect(addressSchema.safeParse(validAddress).success).toBe(true);
    });

    it('accepts the buyer IDs when typed, the VAT number in either case', () => {
        expect(
            addressSchema.safeParse({
                ...validAddress,
                taxCode: 'RSSMRA80A01H501U',
                vatNumber: 'it12345678901',
                networkValue: 'ABC1234'
            }).success
        ).toBe(true);
    });

    it.each([
        ['a tax code under 4 characters', { taxCode: 'AB' }],
        ['a VAT number with no country prefix', { vatNumber: '12345678901' }]
    ])('refuses %s', (_name, ids) => {
        expect(addressSchema.safeParse({ ...validAddress, ...ids }).success).toBe(false);
    });

    it.each([
        ['label', createAddressBodyLabelMax],
        ['fullName', createAddressBodyFullNameMax],
        ['street', createAddressBodyStreetMax],
        ['zip', createAddressBodyZipMax],
        ['phone', createAddressBodyPhoneMax]
    ])('caps %s at the contract maximum', (field, max) => {
        expect(addressSchema.safeParse({ ...validAddress, [field]: 'a'.repeat(max) }).success).toBe(
            true
        );
        expect(
            addressSchema.safeParse({ ...validAddress, [field]: 'a'.repeat(max + 1) }).success
        ).toBe(false);
    });

    it.each(['fullName', 'street', 'city', 'zip', 'country'])('requires %s', (field) => {
        expect(addressSchema.safeParse({ ...validAddress, [field]: '' }).success).toBe(false);
    });
});
