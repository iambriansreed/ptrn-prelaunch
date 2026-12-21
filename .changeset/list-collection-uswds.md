---
'@ptrn/react': minor
'@ptrn/web': minor
---

ListCollection now follows the USWDS collection more closely. The thumbnail sits left of the text at its own proportions (64px wide on a phone, 80px from tablet up) instead of a square crop on the right, and the calendar date is a primary month bar over the day in a primary outline at the same width. Every item sits under a rule, the first too. Topic tags are USWDS uppercase tags, and the new `isNew` item prop (`is-new` on `ptrn-list-collection-item`) leads them with a "New" tag. The new `metaIcon` item prop (an `svg` inside `ptrn-list-collection-item`) puts an icon before the first meta entry, and the meta list is now named "More information".
