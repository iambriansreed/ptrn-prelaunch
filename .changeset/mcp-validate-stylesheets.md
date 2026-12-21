---
'@ptrn/mcp': patch
---

`validate_code` checks stylesheets: pass `language: "css"` and it reports hardcoded colors and spacing at their line and column without parsing the code as TSX. In TSX and CSS alike it now reports a `var()` of a ptrn token that does not exist (`unknown-token`, with the closest name, and the `-medium` step for a bare color family such as `--theme-color-primary`); the app's own custom properties are left alone. It no longer flags HTML attributes that a component passes on to its element (`type="submit"` on `Button`, `target` on `Link`).
