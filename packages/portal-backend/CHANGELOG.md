# @openriti/backstage-portal-backend

## 1.4.0-m.4

### Minor Changes

- 7e831f0: Move to Backstage 1.57. Hosts that install these packages into their own
  Backstage app must upgrade it to 1.57 (`versions:bump --release 1.57.1`), with
  Node 24.15+ or 26.13+, TypeScript 5.9 and React 18: the plugins now depend on
  `@backstage/frontend-plugin-api` 1.x and `@backstage/plugin-catalog-react` 4.x,
  which apps on older Backstage releases cannot share. Hosts that cannot
  upgrade yet should stay on 1.3.x. The legacy frontend exports are unchanged.

  `useUrlSyncedTab` no longer updates the URL again when the tab it last
  requested is requested again. Under Backstage 1.57 the environment overrides
  page otherwise looped on its default tab and crashed with React error #185.

- 7920881: Complete the OpenChoreo to OpenRiti rename. This is a breaking change for hosts that install the plugins:

  - Packages move to the `@openriti` npm scope, and `openchoreo` in a package name becomes `openriti` (for example `@openchoreo/backstage-plugin-openchoreo-ci` is now `@openriti/backstage-plugin-openriti-ci`). The `@openchoreo/*` packages get no new versions.
  - Exported names change the same way: `OpenChoreo*` becomes `OpenRiti*`, `openChoreo*` becomes `openRiti*`, and `Choreo*` becomes `Riti*` (for example `openChoreoClientApiRef` is now `openRitiClientApiRef`).
  - Plugin and extension IDs, backend routes (`/api/openchoreo*` is now `/api/openriti*`), permission names (`openchoreo.*` is now `openriti.*`), catalog annotations (`openchoreo.io/*` is now `openriti.io/*`), HTTP headers (`x-openchoreo-*` is now `x-openriti-*`), Tech Insights fact retrievers and facts, and the `openchoreo` entity tag are renamed. Update `app.extensions` keys, permission policies and checks that use the old names. Facts collected under the old retriever IDs are not carried over.
  - Scaffolder action IDs (`openchoreo:*` is now `openriti:*`, for example `openriti:component:create`), the field decorator (`openriti:inject-user-token`) and the template secret (`OPENRITI_USER_TOKEN`) are renamed. Update templates registered outside this repository, or their steps fail and get no user token.
  - The ComponentType annotation `scaffolder.openchoreo.dev/backstage-template-url` is now `scaffolder.openriti.dev/backstage-template-url`. A ComponentType that still has the old key gets a generated template instead of its custom one.
  - The home page widgets (`OpenChoreoRecentlyVisited`, `OpenChoreoOverview`, `OpenChoreoQuickActions`, `OpenChoreoRecentDeployments`) are now `OpenRiti*`. Saved home layouts drop the old names, so users add these widgets again. Update `openriti.home.defaultLayout` entries that use the old names.
  - Smaller renames: the theme IDs (`openriti-light`, `openriti-dark`; a saved theme choice resets once), the config key `techInsights.dynamicChecks.openritiStarterChecks`, the default owner group `openriti-users`, and the trace switch `OPENRITI_CLIENT_TRACE_ENABLED`. With an identity provider that issues no refresh tokens, users sign in again once.
  - Installs that ran a 1.4.0 milestone get the `openriti-starter-*` checks next to the old `openchoreo-starter-*` ones, including starter checks they had deleted. Delete the old checks (their facts no longer exist) and delete again any new starter checks you don't want.

- afa959c: Follow the names the OpenRiti control plane renamed. This version works only with an OpenRiti control plane.

  - Read the `openriti.dev/*` annotations and labels, the `openriti.dev/v1alpha1` API version, and the `x-openriti-backstage-portal` and `x-openriti-component-parameter-repository-*` schema extensions.
  - Read the Helm chart's `OPENRITI_*` environment variables, and configure the portal under an `openriti:` app-config section instead of `openchoreo:`.
  - The sign-in provider is now `openriti-auth`, so its redirect URI is `/api/auth/openriti-auth/handler/frame`. The event-forwarder posts to `/api/events/http/openriti`.
  - Cluster-scoped entities live in the `openriti-cluster` catalog namespace, and the scaffolder templates are named `create-openriti-*`.
  - The catalog module exports `OpenRitiEntityProvider` instead of `OpenChoreoEntityProvider`.
  - The API client types follow the renamed API fields, such as `openriti_clients` and `openriti_security_enabled`.

### Patch Changes

- 475f7c8: Security update: move to Backstage 1.56.6, the last release that runs on
  Node 22. This removes `vm2` (pulled in by `@backstage/config-loader` 1.10) and
  picks up the Backstage scaffolder, TechDocs, OIDC, catalog, proxy and
  `backend-defaults` security fixes. Hosts that install these packages into their
  own Backstage app should upgrade it to 1.56.6 as well
  (`versions:bump --release 1.56.6`): the frontend plugins now depend on
  `@backstage/frontend-plugin-api` 0.18, which a 1.51 app cannot share.

  `openRitiEntityPageOverride` now hides the plugin page header on the entity
  page. Backstage's own entity page did this until 1.53; without it a "Catalog"
  header appears above the OpenRiti entity header.

- 9ea1c9f: Rename OpenRiti to OpenRiti in user-visible text and show the new OpenRiti logo: the default brand name (sidebar wordmark and sign-in card), the sign-in provider title, the platform version card, scaffolder action and step names, Tech Insights fact titles, permission rule descriptions, create-portal output, package descriptions and READMEs. `OpenRitiIcon` now draws the OpenRiti icon (brand blue in light mode, white in dark mode); the portal favicons and app icons use the new logo. Package names, plugin ids, permission names and scaffolder action ids are unchanged, and log and error messages still say OpenRiti. Set `app.branding.name` to keep the old wordmark.
- Updated dependencies [475f7c8]
- Updated dependencies [7e831f0]
- Updated dependencies [68610f1]
- Updated dependencies [58fdad5]
- Updated dependencies [5c0b61d]
- Updated dependencies [d1eaac7]
- Updated dependencies [7920881]
- Updated dependencies [afa959c]
- Updated dependencies [9ea1c9f]
  - @openriti/backstage-plugin-auth-backend-module-openriti-auth@1.4.0-m.4
  - @openriti/backstage-plugin-backend@1.4.0-m.4
  - @openriti/backstage-plugin-catalog-backend-module@1.4.0-m.4
  - @openriti/backstage-plugin-catalog-backend-module-openriti-users@1.4.0-m.4
  - @openriti/backstage-plugin-openriti-ci-backend@1.4.0-m.4
  - @openriti/backstage-plugin-openriti-observability-backend@1.4.0-m.4
  - @openriti/backstage-plugin-openriti-workflows-backend@1.4.0-m.4
  - @openriti/backstage-plugin-permission-backend-module-openriti-policy@1.4.0-m.4
  - @openriti/backstage-plugin-platform-engineer-core-backend@1.4.0-m.4
  - @openriti/backstage-plugin-scaffolder-backend-module@1.4.0-m.4
  - @openriti/openriti-auth@1.4.0-m.4

## 1.4.0-m.3

### Patch Changes

- Updated dependencies [11f6b1d]
- Updated dependencies [6268316]
- Updated dependencies [6268316]
- Updated dependencies [86d3c99]
- Updated dependencies [bff9b10]
- Updated dependencies [bff9b10]
- Updated dependencies [be71fce]
- Updated dependencies [bff9b10]
- Updated dependencies [8aa6389]
- Updated dependencies [6268316]
- Updated dependencies [6ac94f5]
- Updated dependencies [597beb1]
- Updated dependencies [4808a76]
- Updated dependencies [02c5a87]
- Updated dependencies [6268316]
- Updated dependencies [72a8302]
  - @openchoreo/backstage-plugin-permission-backend-module-openchoreo-policy@1.4.0-m.3
  - @openchoreo/backstage-plugin-backend@1.4.0-m.3
  - @openchoreo/backstage-plugin-catalog-backend-module@1.4.0-m.3
  - @openchoreo/backstage-plugin-scaffolder-backend-module@1.4.0-m.3
  - @openchoreo/backstage-plugin-openchoreo-ci-backend@1.4.0-m.3
  - @openchoreo/backstage-plugin-openchoreo-observability-backend@1.4.0-m.3
  - @openchoreo/backstage-plugin-openchoreo-workflows-backend@1.4.0-m.3
  - @openchoreo/backstage-plugin-platform-engineer-core-backend@1.4.0-m.3

## 1.4.0-m.2

### Patch Changes

- Updated dependencies [1cec15b]
  - @openchoreo/backstage-plugin-catalog-backend-module@1.4.0-m.2
  - @openchoreo/backstage-plugin-scaffolder-backend-module@1.4.0-m.2
  - @openchoreo/backstage-plugin-backend@1.4.0-m.2
  - @openchoreo/backstage-plugin-openchoreo-ci-backend@1.4.0-m.2
  - @openchoreo/backstage-plugin-openchoreo-observability-backend@1.4.0-m.2
  - @openchoreo/backstage-plugin-openchoreo-workflows-backend@1.4.0-m.2
  - @openchoreo/backstage-plugin-permission-backend-module-openchoreo-policy@1.4.0-m.2
  - @openchoreo/backstage-plugin-platform-engineer-core-backend@1.4.0-m.2

## 1.4.0-m.1

### Patch Changes

- Updated dependencies [acc4c81]
- Updated dependencies [f5ca212]
- Updated dependencies [c67978a]
- Updated dependencies [cdc4c6e]
  - @openchoreo/backstage-plugin-auth-backend-module-openchoreo-auth@1.4.0-m.1
  - @openchoreo/backstage-plugin-catalog-backend-module@1.4.0-m.1
  - @openchoreo/backstage-plugin-backend@1.4.0-m.1
  - @openchoreo/backstage-plugin-openchoreo-ci-backend@1.4.0-m.1
  - @openchoreo/backstage-plugin-openchoreo-observability-backend@1.4.0-m.1
  - @openchoreo/backstage-plugin-openchoreo-workflows-backend@1.4.0-m.1
  - @openchoreo/backstage-plugin-platform-engineer-core-backend@1.4.0-m.1
  - @openchoreo/backstage-plugin-catalog-backend-module-openchoreo-users@1.4.0-m.1
  - @openchoreo/backstage-plugin-scaffolder-backend-module@1.4.0-m.1
  - @openchoreo/backstage-plugin-permission-backend-module-openchoreo-policy@1.4.0-m.1
  - @openchoreo/openchoreo-auth@1.4.0-m.1

## 1.3.0

### Minor Changes

- ca4d1b2: Add `@openchoreo/backstage-portal-backend` — the stock portal's backend
  composition (feature bundle + IDP root-router middleware) as a reusable
  published package. The monorepo backend now consumes it; runtime behavior is
  unchanged. The app shell also moves into the private
  `@openchoreo/backstage-portal-app` package (`createPortalApp()`), leaving
  `packages/app` as a thin consumer — the shared base for the new-frontend-system
  migration and the custom-portal scaffold.

### Patch Changes

- Updated dependencies [4c7f96c]
- Updated dependencies [9130de9]
- Updated dependencies [c234b33]
- Updated dependencies [36f0982]
- Updated dependencies [67ba0da]
- Updated dependencies [9eb3d31]
- Updated dependencies [4278619]
- Updated dependencies [435463f]
- Updated dependencies [eb94bf1]
  - @openchoreo/backstage-plugin-openchoreo-observability-backend@1.3.0
  - @openchoreo/backstage-plugin-scaffolder-backend-module@1.3.0
  - @openchoreo/backstage-plugin-auth-backend-module-openchoreo-auth@1.3.0
  - @openchoreo/backstage-plugin-backend@1.3.0
  - @openchoreo/backstage-plugin-catalog-backend-module@1.3.0
  - @openchoreo/backstage-plugin-openchoreo-ci-backend@1.3.0
  - @openchoreo/backstage-plugin-permission-backend-module-openchoreo-policy@1.3.0
  - @openchoreo/backstage-plugin-openchoreo-workflows-backend@1.3.0
  - @openchoreo/backstage-plugin-platform-engineer-core-backend@1.3.0
  - @openchoreo/openchoreo-auth@1.3.0
  - @openchoreo/backstage-plugin-catalog-backend-module-openchoreo-users@1.3.0

## 1.3.0-next.0

### Minor Changes

- ca4d1b2: Add `@openchoreo/backstage-portal-backend` — the stock portal's backend
  composition (feature bundle + IDP root-router middleware) as a reusable
  published package. The monorepo backend now consumes it; runtime behavior is
  unchanged. The app shell also moves into the private
  `@openchoreo/backstage-portal-app` package (`createPortalApp()`), leaving
  `packages/app` as a thin consumer — the shared base for the new-frontend-system
  migration and the custom-portal scaffold.

### Patch Changes

- Updated dependencies [4c7f96c]
- Updated dependencies [9130de9]
- Updated dependencies [c234b33]
- Updated dependencies [36f0982]
- Updated dependencies [67ba0da]
- Updated dependencies [9eb3d31]
- Updated dependencies [4278619]
- Updated dependencies [435463f]
- Updated dependencies [eb94bf1]
  - @openchoreo/backstage-plugin-openchoreo-observability-backend@1.3.0-next.0
  - @openchoreo/backstage-plugin-scaffolder-backend-module@1.3.0-next.0
  - @openchoreo/backstage-plugin-auth-backend-module-openchoreo-auth@1.3.0-next.0
  - @openchoreo/backstage-plugin-backend@1.3.0-next.0
  - @openchoreo/backstage-plugin-catalog-backend-module@1.3.0-next.0
  - @openchoreo/backstage-plugin-openchoreo-ci-backend@1.3.0-next.0
  - @openchoreo/backstage-plugin-permission-backend-module-openchoreo-policy@1.3.0-next.0
  - @openchoreo/backstage-plugin-openchoreo-workflows-backend@1.3.0-next.0
  - @openchoreo/backstage-plugin-platform-engineer-core-backend@1.3.0-next.0
