/**
 * @module
 * Reads a paragraph list out of the dictionary for the shop's prose: the About page and the
 * accessibility statement on the Terms page.
 */

/**
 * Resolves a `tm()` lookup into rendered paragraph strings, `rt()`-processed for any rich-text
 * formatting. `tm` answers `{}` for a path the dictionary does not carry, and an empty object
 * taken for an array would render nothing — so a non-array result becomes an empty list.
 *
 * @param tm - The active `useI18n().tm` function.
 * @param rt - The active `useI18n().rt` function.
 * @param path - Dictionary path holding the paragraph array.
 * @returns The paragraphs, rendered.
 */
export const staticPageParagraphs = (
    tm: (path: string) => unknown,
    rt: (message: string) => string,
    path: string
): string[] => {
    const messages = tm(path);
    return Array.isArray(messages) ? messages.map((message) => rt(message as string)) : [];
};
