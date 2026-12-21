---
'@ptrn/react': patch
---

`utils/cwv` no longer exports its own `CSSWithVariables` type, which clashed with the one in `types/common`. Import `CSSWithVariables` from `types/common` instead; `cssWithVars` still accepts any `--` custom property.
