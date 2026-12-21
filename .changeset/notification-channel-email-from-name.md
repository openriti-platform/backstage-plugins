---
'@openriti/backstage-plugin': minor
'@openriti/backstage-plugin-catalog-backend-module': minor
'@openriti/backstage-plugin-scaffolder-backend-module': minor
'@openriti/openriti-client-node': minor
---

Email notification channels can set a sender display name. The create form adds an optional
"Sender Name" field (`emailConfig.fromName`), the scaffolder action forwards it to the OpenChoreo
API, and the channel overview card shows the sender as `Name <address>`. The client is regenerated
for the new `NotificationEmailConfig.fromName` field.
