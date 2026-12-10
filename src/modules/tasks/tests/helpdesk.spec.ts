/**
 * `readZammadUrl` — `src/modules/tasks/helpdesk.ts`.
 */
import { describe, it, expect, afterEach, vi } from 'vitest';
import { readZammadUrl } from '../helpdesk';

afterEach(() => {
    Reflect.deleteProperty(globalThis, '__APP_CONFIG');
    vi.unstubAllEnvs();
});

describe('readZammadUrl', () => {
    it('is undefined when neither the container nor the build set it', () => {
        vi.stubEnv('VITE_ZAMMAD_URL', '');
        expect(readZammadUrl()).toBeUndefined();
    });

    it('falls back to the build-time value', () => {
        vi.stubEnv('VITE_ZAMMAD_URL', 'https://build.example.com');
        expect(readZammadUrl()).toBe('https://build.example.com');
    });

    it('prefers the container value over the build-time one', () => {
        vi.stubEnv('VITE_ZAMMAD_URL', 'https://build.example.com');
        (globalThis as { __APP_CONFIG?: object }).__APP_CONFIG = {
            ZAMMAD_URL: 'https://help.example.com'
        };
        expect(readZammadUrl()).toBe('https://help.example.com');
    });

    it('reads a blank container value as unset, so the build-time value still applies', () => {
        vi.stubEnv('VITE_ZAMMAD_URL', 'https://build.example.com');
        (globalThis as { __APP_CONFIG?: object }).__APP_CONFIG = { ZAMMAD_URL: '   ' };
        expect(readZammadUrl()).toBe('https://build.example.com');
    });

    it('reads a blank build-time value as unset', () => {
        vi.stubEnv('VITE_ZAMMAD_URL', '   ');
        expect(readZammadUrl()).toBeUndefined();
    });
});
