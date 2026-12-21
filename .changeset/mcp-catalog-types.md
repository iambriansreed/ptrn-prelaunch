---
'@ptrn/mcp': patch
'@ptrn/react': patch
---

The catalog describes the object types props take: `get_component` lists the fields of `Table`'s `TableColumn`, `Select`'s `SelectOption` and the others under `types`, so an assistant no longer guesses them. Each component also names the HTML element it passes other attributes to (`element`), and `get_tokens` lists the stacking layers from `@ptrn/react`'s base styles under kind `z-index` (`--z-index-navbar` and the rest), each with what it is for. The setup in `DESIGN.md` and the server's guide now installs all three packages, renders `StylesProvider` inside `UIProvider` and puts `data-ptrn` on `<body>`.
