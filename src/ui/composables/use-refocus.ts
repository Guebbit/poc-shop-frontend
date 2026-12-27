/**
 * @module
 * A browser drops focus to the page body when the focused button is disabled. Once the button is
 * live again, this gives the focus back, unless the person has put it somewhere else meanwhile.
 */

/**
 * Focuses a control only when the focus fell to the page body.
 *
 * @param control - The button to hand it to; `undefined` when it is not on the page.
 */
export const refocusIfLost = (control: HTMLElement | undefined): void => {
    if (document.activeElement === document.body) control?.focus({ preventScroll: true });
};
