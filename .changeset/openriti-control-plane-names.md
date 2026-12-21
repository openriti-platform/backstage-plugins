---
'@openriti/backstage-plugin': minor
'@openriti/backstage-plugin-auth-backend-module-openriti-auth': minor
'@openriti/backstage-plugin-backend': minor
'@openriti/backstage-plugin-catalog-backend-module': minor
'@openriti/backstage-plugin-common': minor
'@openriti/backstage-plugin-openriti-ci': minor
'@openriti/backstage-plugin-openriti-ci-backend': minor
'@openriti/backstage-plugin-openriti-observability': minor
'@openriti/backstage-plugin-openriti-observability-backend': minor
'@openriti/backstage-plugin-openriti-workflows': minor
'@openriti/backstage-plugin-openriti-workflows-backend': minor
'@openriti/backstage-plugin-permission-backend-module-openriti-policy': minor
'@openriti/backstage-plugin-platform-engineer-core': minor
'@openriti/backstage-plugin-platform-engineer-core-backend': minor
'@openriti/backstage-plugin-react': minor
'@openriti/backstage-plugin-scaffolder-backend-module': minor
'@openriti/backstage-plugin-tech-insights-backend-module-openriti': minor
'@openriti/backstage-portal-app': minor
'@openriti/backstage-portal-backend': minor
'@openriti/create-portal': minor
'@openriti/openriti-auth': minor
'@openriti/openriti-client-node': minor
---

Follow the names the OpenRiti control plane renamed. This version works only with an OpenRiti control plane.

- Read the `openriti.dev/*` annotations and labels, the `openriti.dev/v1alpha1` API version, and the `x-openriti-backstage-portal` and `x-openriti-component-parameter-repository-*` schema extensions.
- Read the Helm chart's `OPENRITI_*` environment variables, and configure the portal under an `openriti:` app-config section instead of `openchoreo:`.
- The sign-in provider is now `openriti-auth`, so its redirect URI is `/api/auth/openriti-auth/handler/frame`. The event-forwarder posts to `/api/events/http/openriti`.
- Cluster-scoped entities live in the `openriti-cluster` catalog namespace, and the scaffolder templates are named `create-openriti-*`.
- The catalog module exports `OpenRitiEntityProvider` instead of `OpenChoreoEntityProvider`.
- The API client types follow the renamed API fields, such as `openriti_clients` and `openriti_security_enabled`.
