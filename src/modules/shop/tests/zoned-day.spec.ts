/**
 * @module
 * A `YYYY-MM-DD` day read as instants in a given zone: the offsets, the daylight-saving changes and
 * the browser's own day while the shop's zone is unknown.
 */
import { describe, expect, it } from 'vitest';
import { endOfDayInstant, startOfDayInstant } from '@/infrastructure/utils/day-range.ts';
import { endOfShopDay, startOfShopDay } from '../zoned-day.ts';

describe('a day in a given zone', () => {
    it('starts at midnight there, whatever the browser zone is', () => {
        expect(startOfShopDay('2026-03-05', 'Europe/Rome')).toBe('2026-03-04T23:00:00.000Z');
        expect(startOfShopDay('2026-07-05', 'Europe/Rome')).toBe('2026-07-04T22:00:00.000Z');
        expect(startOfShopDay('2026-03-05', 'America/New_York')).toBe('2026-03-05T05:00:00.000Z');
    });

    it('ends on the last millisecond there', () => {
        expect(endOfShopDay('2026-03-05', 'Europe/Rome')).toBe('2026-03-05T22:59:59.999Z');
    });

    it('takes the offset of the day itself across the spring daylight-saving change', () => {
        // Rome went from +01:00 to +02:00 on 2026-03-29 at 02:00.
        expect(startOfShopDay('2026-03-29', 'Europe/Rome')).toBe('2026-03-28T23:00:00.000Z');
        expect(endOfShopDay('2026-03-29', 'Europe/Rome')).toBe('2026-03-29T21:59:59.999Z');
    });

    it('takes the offset of the day itself across the autumn daylight-saving change', () => {
        // Rome went from +02:00 to +01:00 on 2026-10-25 at 03:00.
        expect(startOfShopDay('2026-10-25', 'Europe/Rome')).toBe('2026-10-24T22:00:00.000Z');
        expect(endOfShopDay('2026-10-25', 'Europe/Rome')).toBe('2026-10-25T22:59:59.999Z');
    });

    it('is no instant for a day that does not exist', () => {
        expect(startOfShopDay('2026-02-30', 'Europe/Rome')).toBeUndefined();
        expect(endOfShopDay(undefined, 'Europe/Rome')).toBeUndefined();
    });

    it('is the browser’s own day while the zone is unknown', () => {
        expect(startOfShopDay('2026-03-05', '')).toBe(startOfDayInstant('2026-03-05'));
        expect(endOfShopDay('2026-03-05', '')).toBe(endOfDayInstant('2026-03-05'));
    });
});
