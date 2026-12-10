/**
 * `DESIGN.md` states the palette; this keeps it equal to the theme the app runs on.
 *
 * ── What each case guards ──────────────────────────────────────────────────────────────────
 * 1. The file lists colour tokens at all (an empty parse would pass every comparison below).
 * 2. Each theme's tokens in `DESIGN.md` equal `light` / `dark` in `src/ui/vuetify/theme.ts`,
 *    name for name and value for value.
 *
 * Typography, spacing, radii and breakpoints are not in DESIGN.md and are NOT guarded;
 * `docs/understand/design-system.md` says who owns each.
 */
import { describe, expect, it } from 'vitest';
import { readRoot } from '../../scripts/css-sources';
import { dark, light } from '../../src/ui/vuetify/theme';

/**
 * Reads the token and colour rows (a table, padded by Prettier) under one `## <heading>` of DESIGN.md.
 * @param heading the section heading, without the `## `
 * @returns token name to colour
 */
const tokensUnder = (heading: string): Record<string, string> => {
    const section = readRoot('DESIGN.md')
        .split(/^## /m)
        .find((part) => part.startsWith(heading));
    return Object.fromEntries(
        [...(section ?? '').matchAll(/^\|\s*`([a-z-]+)`\s*\|\s*`(#[0-9a-f]{6})`\s*\|$/gm)].map(
            ([, name, colour]) => [name, colour]
        )
    );
};

describe('DESIGN.md tokens', () => {
    it.each([
        ['Light theme', light.colors],
        ['Dark theme', dark.colors]
    ])('the %s table equals the theme file', (heading, colours) => {
        const documented = tokensUnder(heading);

        expect(Object.keys(documented)).not.toHaveLength(0);
        expect(documented).toEqual(colours);
    });
});
