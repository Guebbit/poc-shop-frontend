/**
 * @module
 * The task page's record routes: which staff page shows the record a task links to.
 *
 * `tasks` owns it. A module that owns a record registers its link type from its `setup`, so
 * `tasks` links the record without knowing the module.
 */

/**
 * Every registered record route, by task link type.
 */
let registeredRoutes: Record<string, string> = {};

/**
 * Add a module's record routes. Call it from the module's `setup`; skip it and a task linked to
 * that record shows as plain text.
 *
 * @param routes - task link type to the route name of the page that shows it (taking `{ id }`)
 * @throws {Error} when a link type is already registered: one module would silently shadow the other.
 */
export const registerRecordRoutes = (routes: Record<string, string>): void => {
    for (const type of Object.keys(routes))
        if (Object.hasOwn(registeredRoutes, type))
            throw new Error(`Record link type "${type}" is declared by more than one module.`);
    registeredRoutes = { ...registeredRoutes, ...routes };
};

/**
 * The route name a module registered for a task link type.
 *
 * @param type - The task link's type (`user`).
 * @returns The route name, or `undefined` for a type no enabled module declares.
 */
export const recordRouteOf = (type: string): string | undefined =>
    Object.hasOwn(registeredRoutes, type) ? registeredRoutes[type] : undefined;
