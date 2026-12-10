/**
 * @module
 * The helpdesk's address, the one deployment value the tasks module reads from the container.
 */
import { runtimeValue } from '@/infrastructure/runtime-config.ts';

/**
 * The public URL of the helpdesk (Zammad) staff sign in to, the target of the staff "Helpdesk"
 * entry. Unset means this deployment has no helpdesk, and the entry does not exist.
 *
 * @returns The trimmed runtime or build-time `ZAMMAD_URL`, or `undefined` when neither is set.
 */
export function readZammadUrl(): string | undefined {
    return runtimeValue('ZAMMAD_URL') || import.meta.env.VITE_ZAMMAD_URL?.trim() || undefined;
}
