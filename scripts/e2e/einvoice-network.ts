/**
 * The e-invoice network an e2e demo backend sends through: the backend's fake one, which answers
 * what a journey steers it to (`OP48`).
 *
 * Only the e2e commands boot with it: `test:e2e:serial` passes {@link EINVOICE_NETWORK_FLAG} to
 * `backend:demo`, and the shards (`run-shards.ts`) spread the environment themselves. A plain
 * `npm run backend:demo`, the backend's own demo and development profiles and the live stack keep
 * the provider they were given, `pdf`, which sends nothing: an invoice there is shown stamped,
 * never sent. The Laravel twin reads no such variable.
 */

/** The environment that selects the fake network. */
export const EINVOICE_NETWORK_ENV: Readonly<Record<string, string>> = {
    NODE_EINVOICING_PROVIDER: 'fake'
};

/** The argument `run-backend.ts` takes to boot with {@link EINVOICE_NETWORK_ENV}. */
export const EINVOICE_NETWORK_FLAG = '--einvoice-network';

/**
 * Whether a command line asks for the fake e-invoice network.
 *
 * @param argv - the arguments after the script name
 */
export const wantsEInvoiceNetwork = (argv: readonly string[]): boolean =>
    argv.includes(EINVOICE_NETWORK_FLAG);
