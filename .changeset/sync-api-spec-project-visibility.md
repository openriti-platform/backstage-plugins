---
'@openriti/openriti-client-node': minor
'@openriti/backstage-plugin-catalog-backend-module': patch
---

Sync the OpenRiti API spec to openriti `12dce69e`.

- **Endpoints:** `spec.visibility` accepts `project`, alongside namespace,
  internal and external (openriti#5491).
- **Notification channels:** a webhook's URL can come from a secret
  (`webhookConfig.urlFrom`) instead of `webhookConfig.url`, so `url` is
  optional (openriti#5472). The catalog's notification channel entity keeps
  whichever one the channel has.
