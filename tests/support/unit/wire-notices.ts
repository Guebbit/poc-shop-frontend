/**
 * @module
 * Fills the bell's notice registry the way the app does: by running the `setup` of the modules that
 * own notification codes. `wireModulesIntoCore` runs no `setup`, so a spec that words or links a
 * notice passes this to `beforeAll`.
 */
import { enabledModules } from '@/modules';

/**
 * Runs the `setup` of `notifications` (the core's codes) and `shop-tasks` (the shop's codes, which
 * it registers through lazy imports), then waits for those imports to land. Once per spec file: the
 * registry refuses a code registered twice.
 *
 * @returns A promise settling once every code is registered.
 */
export const wireNotices = (): Promise<void> => {
    for (const appModule of enabledModules)
        if (appModule.name === 'notifications' || appModule.name === 'shop-tasks')
            appModule.setup?.();
    // A second import of the same modules settles after the ones `shop-tasks` started.
    return Promise.all([
        import('@/modules/notifications'),
        import('@/modules/shop-tasks/notices')
    ]).then(() => undefined);
};
