# @openriti/backstage-plugin-tech-insights-backend-module-openriti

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

- 7920881: Add a Tech Insights fact retriever, `openritiAlertingFactRetriever`, that reports how many alert
  rules are configured on each OpenRiti Component's main line and release line, and lists, for each
  environment the line is bound to, whether it is production, whether it has observability, and the
  alerts and incidents of the last 30 days. `openritiAlertCountsResolved` is reported only when
  at least one environment has observability and every such environment returned all its counts, so a check that requires it skips
  rather than passing on partial counts. An observer that times out (10 seconds per query) or can't
  be reached is skipped until the next run. Register it under `techInsights.factRetrievers`. The
  counts need the portal's service credentials to hold `alerts:view` and `incidents:view`.
- 7920881: The deployment retriever reports `openritiEnvironmentDeployments`, a list with one entry per
  environment a component's main line or a release line is bound to. Each entry says whether the
  environment is production, whether the binding is synced, ready and on the latest release, and the
  image registry, image pinning, plain secret-like env values and external Endpoints of the release
  deployed there. Checks select entries by path, e.g.
  `$[?(@.isProduction)].isReady` with `everyFact:equal`. The image and env values now come from each
  binding's ComponentRelease, and external endpoints from Endpoint resources, which need
  `endpoint:view` and `endpointreleasebinding:view` on the project. `openritiReleasesResolved` is
  reported as true only when the ComponentRelease of every binding that renders its release was
  read; checks on the image and env fields should require it, so a line with an environment whose
  release couldn't be read shows no result instead of being judged on the rest.

  The image and env fields, and the starter checks on plain-text secrets and pinned images that use
  them, need the portal's service client to hold `componentrelease:view`. The OpenRiti control
  plane chart grants it to `backstage-catalog-reader` from the release that includes
  openriti-platform/openriti#5594. Portals using another service client must grant it themselves, or
  those fields and `openritiReleasesResolved` are left out and the two starter checks show no
  result.

  `openritiDeployedEnvironments`, `openritiDeployedToProduction`,
  `openritiReadyInAllEnvironments`, `openritiRunsLatestRelease`,
  `openritiPlainTextSecretEnvCount`, `openritiImagePinned`, `openritiImageRegistry` and
  `openritiExternalEndpointCount` are removed. Checks that use them need to move to the list.

### Patch Changes

- 9ea1c9f: Rename OpenRiti to OpenRiti in user-visible text and show the new OpenRiti logo: the default brand name (sidebar wordmark and sign-in card), the sign-in provider title, the platform version card, scaffolder action and step names, Tech Insights fact titles, permission rule descriptions, create-portal output, package descriptions and READMEs. `OpenRitiIcon` now draws the OpenRiti icon (brand blue in light mode, white in dark mode); the portal favicons and app icons use the new logo. Package names, plugin ids, permission names and scaffolder action ids are unchanged, and log and error messages still say OpenRiti. Set `app.branding.name` to keep the old wordmark.
- Updated dependencies [475f7c8]
- Updated dependencies [7e831f0]
- Updated dependencies [ab8a71c]
- Updated dependencies [5c0b61d]
- Updated dependencies [7920881]
- Updated dependencies [cdd16d4]
- Updated dependencies [afa959c]
- Updated dependencies [9ea1c9f]
- Updated dependencies [a66a0e8]
  - @openriti/backstage-plugin-common@1.4.0-m.4
  - @openriti/openriti-auth@1.4.0-m.4
  - @openriti/openriti-client-node@1.4.0-m.4

## 1.4.0-m.3

### Minor Changes

- b08fa1d: Add a Tech Insights fact retriever that reports whether each OpenChoreo Component's last build
  succeeded and its build success rate, read from its workflow runs.
- 8d5322f: Add a Tech Insights fact retriever that reports how each OpenChoreo Component
  is deployed, such as its image registry and whether the image is pinned,
  external endpoints, secret-like plain environment values, the environments it
  runs in, and whether it's in production, ready and on its latest release.
- 8c98aa8: Add a Tech Insights fact retriever for OpenChoreo component types and cluster
  component types. It reports what each one allows, such as traits and workflows,
  and how its templates run containers, such as whether they set resource limits.
- 0522aa1: Report deployment and build facts for each ReleaseLine, read from the line's own Workload, release
  bindings, workflow runs and latest release. A Component's facts now describe its main line only.
  They no longer count other lines' bindings, so a line in production doesn't put its component
  there, and its build facts no longer count other lines' runs.

### Patch Changes

- Updated dependencies [6268316]
- Updated dependencies [86d3c99]
- Updated dependencies [bff9b10]
- Updated dependencies [bff9b10]
- Updated dependencies [be71fce]
- Updated dependencies [bff9b10]
- Updated dependencies [bff9b10]
- Updated dependencies [8aa6389]
- Updated dependencies [6268316]
- Updated dependencies [bcbd114]
- Updated dependencies [6ac94f5]
- Updated dependencies [02c5a87]
- Updated dependencies [6268316]
  - @openchoreo/backstage-plugin-common@1.4.0-m.3
  - @openchoreo/openchoreo-client-node@1.4.0-m.3
