---
'@openriti/backstage-design-system': patch
'@openriti/backstage-plugin': patch
'@openriti/backstage-plugin-auth-backend-module-openriti-auth': patch
'@openriti/backstage-plugin-backend': patch
'@openriti/backstage-plugin-catalog-backend-module': patch
'@openriti/backstage-plugin-catalog-backend-module-openriti-users': patch
'@openriti/backstage-plugin-common': patch
'@openriti/backstage-plugin-openriti-ci': patch
'@openriti/backstage-plugin-openriti-ci-backend': patch
'@openriti/backstage-plugin-openriti-observability': patch
'@openriti/backstage-plugin-openriti-observability-backend': patch
'@openriti/backstage-plugin-openriti-workflows': patch
'@openriti/backstage-plugin-openriti-workflows-backend': patch
'@openriti/backstage-plugin-permission-backend-module-openriti-policy': patch
'@openriti/backstage-plugin-platform-engineer-core': patch
'@openriti/backstage-plugin-platform-engineer-core-backend': patch
'@openriti/backstage-plugin-react': patch
'@openriti/backstage-plugin-scaffolder-backend-module': patch
'@openriti/backstage-plugin-thunder-idp-client-node': patch
'@openriti/backstage-portal-backend': patch
'@openriti/cell-diagram': patch
'@openriti/openapi-client-generator-node': patch
'@openriti/openriti-auth': patch
'@openriti/openriti-client-node': patch
---

Security update: move to Backstage 1.56.6, the last release that runs on
Node 22. This removes `vm2` (pulled in by `@backstage/config-loader` 1.10) and
picks up the Backstage scaffolder, TechDocs, OIDC, catalog, proxy and
`backend-defaults` security fixes. Hosts that install these packages into their
own Backstage app should upgrade it to 1.56.6 as well
(`versions:bump --release 1.56.6`): the frontend plugins now depend on
`@backstage/frontend-plugin-api` 0.18, which a 1.51 app cannot share.

`openChoreoEntityPageOverride` now hides the plugin page header on the entity
page. Backstage's own entity page did this until 1.53; without it a "Catalog"
header appears above the OpenChoreo entity header.
