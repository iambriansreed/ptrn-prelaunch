---
'@ptrn/mcp': patch
---

Harden the hosted server: `validate_code` takes at most 100,000 characters (and the other tools' text inputs have caps too), a request body at most 256 KiB, results list at most 200 issues with `truncated` and `total` past that, MCP requests are limited to 60 a minute per address with bursts of 20, registry fetches time out after 10 s, and the HTTP entry closes requests after 30 s. Issue line lookup is now a binary search.
