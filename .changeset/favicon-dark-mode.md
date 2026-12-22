---
'@openriti/create-portal': patch
---

The portal favicon turns white when the browser is in dark mode, so it stays visible on dark tabs. The SVG icon is now the one modern browsers use; `favicon.ico` stays as the fallback, and the unused 16 and 32 px PNG favicons are removed.
