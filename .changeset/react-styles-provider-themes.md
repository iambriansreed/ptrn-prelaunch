---
'@ptrn/react': patch
---

`StylesProvider` no longer puts all fourteen themes (about 515 KB) in an app's bundle. It loads the `default` theme and its dark version at once and each other theme, from a chunk of its own, the first time `UIProvider` switches to it. A theme that only part of the page sets with its own `data-uswds-theme` now has to be named in the new `themes` prop (`<StylesProvider themes={['forest']} />`, or `themes="all"`).
