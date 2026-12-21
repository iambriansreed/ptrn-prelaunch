---
'@ptrn/react': patch
---

Docs: props a component inherits from a shared type (`aria-describedby` and `aria-errormessage` on every field control, `SelectOption.value`) now have descriptions, and props merged in from another component's type keep their examples and joined description lines. The shared props (`id`, `name`, `required`, `disabled`, `readOnly`, `invalid`, `aria-label`, `role`, `style` and the field controls' ARIA attributes) link to their MDN reference, and the meta gives each prop's reference link as `moreInfo`.
