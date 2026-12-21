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

Complete the OpenChoreo to OpenRiti rename. This is a breaking change for hosts that install the plugins:

- Packages move to the `@openriti` npm scope, and `openchoreo` in a package name becomes `openriti` (for example `@openchoreo/backstage-plugin-openchoreo-ci` is now `@openriti/backstage-plugin-openriti-ci`). The `@openchoreo/*` packages get no new versions.
- Exported names change the same way: `OpenChoreo*` becomes `OpenRiti*`, `openChoreo*` becomes `openRiti*`, and `Choreo*` becomes `Riti*` (for example `openChoreoClientApiRef` is now `openRitiClientApiRef`).
- Plugin and extension IDs, backend routes (`/api/openchoreo*` is now `/api/openriti*`), permission names (`openchoreo.*` is now `openriti.*`), catalog annotations (`openchoreo.io/*` is now `openriti.io/*`), HTTP headers (`x-openchoreo-*` is now `x-openriti-*`), Tech Insights fact retrievers and facts, and the `openchoreo` entity tag are renamed. Update `app.extensions` keys, permission policies and checks that use the old names. Facts collected under the old retriever IDs are not carried over.
- Scaffolder action IDs (`openchoreo:*` is now `openriti:*`, for example `openriti:component:create`), the field decorator (`openriti:inject-user-token`) and the template secret (`OPENRITI_USER_TOKEN`) are renamed. Update templates registered outside this repository, or their steps fail and get no user token.
- The ComponentType annotation `scaffolder.openchoreo.dev/backstage-template-url` is now `scaffolder.openriti.dev/backstage-template-url`. A ComponentType that still has the old key gets a generated template instead of its custom one.
- The home page widgets (`OpenChoreoRecentlyVisited`, `OpenChoreoOverview`, `OpenChoreoQuickActions`, `OpenChoreoRecentDeployments`) are now `OpenRiti*`. Saved home layouts drop the old names, so users add these widgets again. Update `openriti.home.defaultLayout` entries that use the old names.
- Smaller renames: the theme IDs (`openriti-light`, `openriti-dark`; a saved theme choice resets once), the config key `techInsights.dynamicChecks.openritiStarterChecks`, the default owner group `openriti-users`, and the trace switch `OPENRITI_CLIENT_TRACE_ENABLED`. With an identity provider that issues no refresh tokens, users sign in again once.
- Installs that ran a 1.4.0 milestone get the `openriti-starter-*` checks next to the old `openchoreo-starter-*` ones, including starter checks they had deleted. Delete the old checks (their facts no longer exist) and delete again any new starter checks you don't want.
