---
'@ptrn/react': patch
---

Components that have a USWDS counterpart name it with a new `@uswds` JSDoc tag, and the component metadata carries it as `uswds` (name and USWDS page). An unknown USWDS name in `@uswds` or `@uswdsSimilar` now fails the meta build.
