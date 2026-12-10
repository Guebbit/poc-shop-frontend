/**
 * @module
 * Pins the shop's two prose pages by name, against the module's own route records rather than a
 * resolved router: both are public, each carries a title the announcer reads, and the name is the
 * one `staticPageRouteName` computes, since every link to these pages is by name.
 */
import { describe, expect, it } from 'vitest';
import { staticPageRouteName } from '@/infrastructure/static-pages.ts';
import routes from '../routes';

describe('shop route records', () => {
    it.each([
        ['about', 'StaticAbout'],
        ['faq', 'StaticFaq']
    ] as const)('serves %s as the route named %s, public, with a title', (path, name) => {
        const route = routes.find((record) => record.path === path);

        expect(route?.name).toBe(name);
        expect(route?.name).toBe(staticPageRouteName(path));
        expect(route?.meta?.title).toBe(`static-pages.${path}.title`);
        /**
         * `not.toHaveProperty`: the route table `satisfies` `RouteRecordRaw[]`, so a key it does not
         * declare is not readable. Absence is the assertion.
         */
        expect(route?.meta).not.toHaveProperty('access');
    });

    it('declares no route this file does not know about', () => {
        expect(routes.map(({ name }) => name)).toEqual(['StaticAbout', 'StaticFaq']);
    });
});
