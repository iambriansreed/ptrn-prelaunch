---
'@ptrn/react': patch
---

Truncated no longer re-renders without end when its text is cut short. On React 19 the loop stopped with "Maximum update depth exceeded" and unmounted the whole app, wherever a long text met a narrow box: Snackbar, Tag, FileUploadItem, and the options of anything built on ListItem (checkbox, radio and select lists, the InputPhoneField country list). Truncated now measures its text when the pointer or focus arrives, as the web components do, instead of watching it: the text stays the same element, the tooltip is rendered beside it the first time it shows, and a text cut short after it rendered (a menu reaching its width, a resized window) gets its tooltip too. The text keeps its own content as its name, so the tooltip is hidden from assistive technology rather than read a second time, and the text no longer takes `role="note"` or `aria-labelledby`. Tooltip's wiring moved into an internal `useTooltip` hook that both share; Tooltip itself behaves as before.
