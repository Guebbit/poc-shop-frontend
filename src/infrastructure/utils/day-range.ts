/**
 * @module
 * A calendar day (`YYYY-MM-DD`, what a date input holds and the URL carries) read as the first or
 * last instant of that day, for the staff lists' `…From` / `…To` filters, which
 * take instants inclusive at both ends. Pure. Days are the browser's own unless a time zone is
 * given: a money date (`receivedAt`) is a day on the shop's calendar, so its callers pass the
 * shop's zone.
 */

/**
 * A `YYYY-MM-DD` string.
 */
const DAY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/**
 * How far a zone's wall clock is ahead of UTC at an instant.
 * https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl/DateTimeFormat/formatToParts
 *
 * @param instant - The moment, in epoch milliseconds.
 * @param timeZone - An IANA zone.
 * @returns The offset in milliseconds (positive east of Greenwich).
 */
const offsetOf = (instant: number, timeZone: string): number => {
    const parts = Object.fromEntries(
        // eslint-disable-next-line no-restricted-properties -- machine format: reads a zone's wall clock back as numbers, never shown
        new Intl.DateTimeFormat('en-US', {
            timeZone,
            hourCycle: 'h23',
            year: 'numeric',
            month: 'numeric',
            day: 'numeric',
            hour: 'numeric',
            minute: 'numeric',
            second: 'numeric'
        })
            .formatToParts(instant)
            .map(({ type, value }) => [type, Number(value)])
    ) as Record<string, number>; // `as`: every requested part is numeric, formatToParts only adds literals
    // The wall clock read back as if it were UTC, minus the instant, is the offset (whole seconds).
    return (
        Date.UTC(parts.year, parts.month - 1, parts.day, parts.hour, parts.minute, parts.second) -
        Math.floor(instant / 1000) * 1000
    );
};

/**
 * A date at the given time of a day, in the browser's zone or the given one, or nothing when the
 * text is no real day.
 *
 * @param day - Candidate `YYYY-MM-DD`.
 * @param hours - Hour of the day, 0-23.
 * @param minutes - Minute of the hour.
 * @param seconds - Second of the minute.
 * @param milliseconds - Millisecond of the second.
 * @param timeZone - An IANA zone to read the time in; empty or missing means the browser's own.
 * @returns The date, or `undefined` for `2026-02-30`, `abc` or an empty string.
 */
const atTime = (
    day: string | undefined,
    hours: number,
    minutes: number,
    seconds: number,
    milliseconds: number,
    timeZone?: string
): Date | undefined => {
    const match = day === undefined ? null : DAY_PATTERN.exec(day);
    if (!match) return undefined;
    const [year, month, dayOfMonth] = match.slice(1).map(Number);
    // `Date` rolls an impossible day over to the next month; a day that moved is not that day.
    const rolled = new Date(Date.UTC(year, month - 1, dayOfMonth));
    if (rolled.getUTCMonth() !== month - 1 || rolled.getUTCDate() !== dayOfMonth) return undefined;
    if (!timeZone)
        return new Date(year, month - 1, dayOfMonth, hours, minutes, seconds, milliseconds);
    const wall = Date.UTC(year, month - 1, dayOfMonth, hours, minutes, seconds, milliseconds);
    // The offset is read at the first guess, then again at the corrected instant, which settles a
    // day whose own offset differs from the guess's (a daylight-saving change).
    const first = wall - offsetOf(wall, timeZone);
    return new Date(wall - offsetOf(first, timeZone));
};

/**
 * The first instant of a day: the inclusive lower bound of "from this day".
 *
 * @param day - `YYYY-MM-DD`, possibly empty.
 * @param timeZone - The IANA zone the day is on; the browser's own when empty.
 * @returns An ISO 8601 UTC instant, or `undefined` when there is no such day.
 */
export const startOfDayInstant = (day: string | undefined, timeZone?: string): string | undefined =>
    atTime(day, 0, 0, 0, 0, timeZone)?.toISOString();

/**
 * The last millisecond of a day: the inclusive upper bound of "up to this day".
 *
 * @param day - `YYYY-MM-DD`, possibly empty.
 * @param timeZone - The IANA zone the day is on; the browser's own when empty.
 * @returns An ISO 8601 UTC instant, or `undefined` when there is no such day.
 */
export const endOfDayInstant = (day: string | undefined, timeZone?: string): string | undefined =>
    atTime(day, 23, 59, 59, 999, timeZone)?.toISOString();
