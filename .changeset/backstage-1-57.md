---
'@openriti/backstage-design-system': minor
'@openriti/backstage-plugin': minor
'@openriti/backstage-plugin-auth-backend-module-openriti-auth': minor
'@openriti/backstage-plugin-backend': minor
'@openriti/backstage-plugin-catalog-backend-module': minor
'@openriti/backstage-plugin-catalog-backend-module-openriti-users': minor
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
'@openriti/backstage-plugin-tech-insights-backend-module-dynamic-checks': minor
'@openriti/backstage-plugin-tech-insights-backend-module-github': minor
'@openriti/backstage-plugin-tech-insights-backend-module-openriti': minor
'@openriti/backstage-plugin-tech-insights-dynamic-checks-common': minor
'@openriti/backstage-plugin-tech-insights-scorecards': minor
'@openriti/backstage-plugin-thunder-idp-client-node': minor
'@openriti/backstage-portal-app': minor
'@openriti/backstage-portal-backend': minor
'@openriti/cell-diagram': minor
'@openriti/create-portal': minor
'@openriti/openapi-client-generator-node': minor
'@openriti/openriti-auth': minor
'@openriti/openriti-client-node': minor
---

Move to Backstage 1.57. Hosts that install these packages into their own
Backstage app must upgrade it to 1.57 (`versions:bump --release 1.57.1`), with
Node 24.15+ or 26.13+, TypeScript 5.9 and React 18: the plugins now depend on
`@backstage/frontend-plugin-api` 1.x and `@backstage/plugin-catalog-react` 4.x,
which apps on older Backstage releases cannot share. Hosts that cannot
upgrade yet should stay on 1.3.x. The legacy frontend exports are unchanged.

`useUrlSyncedTab` no longer updates the URL again when the tab it last
requested is requested again. Under Backstage 1.57 the environment overrides
page otherwise looped on its default tab and crashed with React error #185.
