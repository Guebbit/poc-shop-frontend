/**
 * `scripts/e2e/einvoice-network.ts` — the one definition of the demo backend that sends e-invoices
 * through the backend's fake network.
 *
 * Two commands start it by hand-written `package.json` text that cannot import the flag
 * (`test:e2e:serial`, `test:e2e:dev`), so the scripts are read as text and held to it; a plain
 * `backend:demo` must not carry it.
 */
import { readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { describe, expect, it } from 'vitest';
import {
    EINVOICE_NETWORK_ENV,
    EINVOICE_NETWORK_FLAG,
    wantsEInvoiceNetwork
} from '../../../../scripts/e2e/einvoice-network';

/** The repo root, four levels above this file. */
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../..');

/** The `scripts` of this repo's `package.json`. */
const { scripts } = JSON.parse(readFileSync(path.join(REPO_ROOT, 'package.json'), 'utf8')) as {
    scripts: Record<string, string>;
};

describe('EINVOICE_NETWORK_ENV', () => {
    it('selects the backend’s fake network, the one `OP48` steers', () => {
        expect(EINVOICE_NETWORK_ENV.NODE_EINVOICING_PROVIDER).toBe('fake');
    });
});

describe('wantsEInvoiceNetwork', () => {
    it('reads the flag among other arguments, and its absence', () => {
        expect(wantsEInvoiceNetwork([EINVOICE_NETWORK_FLAG])).toBe(true);
        expect(wantsEInvoiceNetwork(['--other', EINVOICE_NETWORK_FLAG])).toBe(true);
        expect(wantsEInvoiceNetwork([])).toBe(false);
        expect(wantsEInvoiceNetwork(['--other'])).toBe(false);
    });
});

describe('the e2e commands that start the demo backend', () => {
    it.each(['test:e2e:serial', 'test:e2e:dev'])('%s boots it with the flag', (name) => {
        expect(scripts[name]).toContain(`'npm run backend:demo -- ${EINVOICE_NETWORK_FLAG}'`);
    });

    it('leaves the plain backend:demo script on the backend’s own provider', () => {
        expect(scripts['backend:demo']).not.toContain(EINVOICE_NETWORK_FLAG);
    });
});
