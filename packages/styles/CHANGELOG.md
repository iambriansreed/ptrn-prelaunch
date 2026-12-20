# @ptrn/styles

## 0.1.0

### Minor Changes

- def2c6b: First public release. The design tokens as custom properties, built from the U.S. Web Design System Design Kit: the primitives, the `default` and `project-theme` themes, the color themes `forest`, `lagoon`, `plum`, `berry` and `clay` derived from `default`, a derived `-dark` version of every theme, the fonts, the prose styles and the reset that `@ptrn/react` and `@ptrn/web` share, plus the tokens as a JavaScript module.

### Patch Changes

- 9c717a0: Dark themes draw table cell borders in a mid gray instead of white, so tables no longer glare on the dark page. Light themes keep the USWDS ink borders.
- 5f2caef: Plainer descriptions: component, prop, attribute and spec text no longer uses em dashes, arrows, curly quotes or acronyms, and the Model Context Protocol server's messages use three dots instead of an ellipsis character.
- 83b103f: Project themes: `--theme-color-disabled-dark`, `-darker` and `-darkest` now continue the disabled scale (black at 70, 80 and 90 percent on project-theme, white on project-theme-dark) instead of flipping color, which left disabled text, such as a disabled Button label or menu item, invisible on the page.
- 68793d5: The stylesheet headers, `tokens/manifest.json` and the `source` export of `tokens.js` name the Figma file and version the tokens were exported from, and the manifest lists the kit values ptrn corrects (`source.corrected`). The `source` type in `tokens.d.ts` now declares every field it has.
- 8464048: `@ptrn/styles/prose` resolves for Sass (`@use 'pkg:@ptrn/styles/prose'`), like `reset`.
- 61cc95c: Visited links now follow the theme. `--component-link-visited-color` was USWDS's fixed violet in all fourteen themes, and in dark mode it was no lighter than an unvisited link, so the two looked alike; it is now a stronger shade of the theme's own primary (two grades past the link color), which stays clearly apart from the link and passes 4.5:1 on the page in every theme, light and dark.
