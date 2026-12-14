import { jest } from '@jest/globals';

/**
 * Jsdom lays nothing out, so no element has a client rect and tabbable (which focus-trap and Dialog find controls with)
 * counts nothing as visible: a trap then focuses its fallback. Gives every element a rect until the returned function
 * runs, for tests that check which control takes focus.
 */
export function withLayout() {
    const spy = jest.spyOn(Element.prototype, 'getClientRects').mockReturnValue([{}] as unknown as DOMRectList);
    return () => spy.mockRestore();
}
