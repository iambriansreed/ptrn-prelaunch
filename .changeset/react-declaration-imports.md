---
'@ptrn/react': patch
---

Declaration files no longer reach consumers with the package's internal `-/` import paths. tsc writes the import types it infers with double quotes, which the build did not rewrite, so a type such as `useUIContext`'s return type resolved to `any` in an app. The build now rewrites both quote styles and fails when a declaration file imports something that does not resolve.
