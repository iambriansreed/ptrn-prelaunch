---
'@ptrn/react': patch
---

`ComponentMeta` gains `hasDemo`: whether the component's docs page renders a live demo. The docs site's accessibility suite, and the "WCAG passed" tag, now cover every component with a demo, including Calendar, the form fields and SwitchOption, which were left out for having no usage snippet.
