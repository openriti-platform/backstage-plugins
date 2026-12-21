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

Publish the packages under the `@openriti` npm scope. Every `@openchoreo/*` package is renamed: the scope changes, and `openchoreo` in a package name becomes `openriti` (for example `@openchoreo/backstage-plugin-openchoreo-ci` is now `@openriti/backstage-plugin-openriti-ci`). Hosts must replace the old package names in their `package.json` and imports. The `@openchoreo/*` packages get no new versions and will be deprecated.
