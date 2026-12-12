---
"webpack": patch
---

Apply `resolve.alias` and `resolve.fallback` to `node:` requests on targets that do not externalize Node.js built-ins, for example `resolve.alias: { "node:fs": false }`. Requests that no alias handles still report the unhandled scheme error.
