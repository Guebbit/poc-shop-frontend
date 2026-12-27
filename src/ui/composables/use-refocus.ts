/**
 * @module
 * A browser drops focus to the page body when the focused button is disabled or removed. Once the
 * control is ready, this gives it the focus, unless the person has put it somewhere else meanwhile.
 */

/**
 * Focuses a control only when the focus fell to the page body.
 *
 * @param control - The control to hand it to; `undefined` when it is not on the page.
 */
export const refocusIfLost = (control: HTMLElement | undefined): void => {
    if (document.activeElement === document.body) control?.focus({ preventScroll: true });
};
