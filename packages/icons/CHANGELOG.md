# @ptrn/icons

## 0.1.0

### Minor Changes

- def2c6b: First public release. The 245 icons of the U.S. Web Design System (USWDS 3.14.0), as React components and as `.svg` files, with `@ptrn/icons/meta` listing each icon's title and search terms.

### Patch Changes

- 61cc95c: The components the docs site uses can be rendered on a server and hydrated in the browser. Generated ids come from React's `useId` instead of a random string, so the server and the browser give an element the same id (they now look like `ptrn-r1`). UIProvider assumes a desktop width while it renders on a server or hydrates, then takes the real width, and its context only changes when a value in it does. While it hydrates it leaves the theme on `<html>` alone, so a saved theme a page script put there before the first paint does not flash the default one. Link's trailing icons load with the component instead of lazily. The listeners SnackbarManager and other custom events add no longer read `document` while rendering. In `@ptrn/icons`, the new `loadIcon(name)` loads an icon ahead of time so `SvgIcon` renders it without suspending. Flag names Hong Kong, Macao and Palestine the same way in every JavaScript engine.
