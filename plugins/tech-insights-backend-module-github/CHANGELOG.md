# @openriti/backstage-plugin-tech-insights-backend-module-github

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

- 41234dd: Add `githubCodeScanningFactRetriever`, which reads GitHub Code Scanning for
  each Component's repository on the branch it builds from, the same branch
  `githubRepositoryFactRetriever` reads. For every configured scanner (CodeQL by
  default, or any tool that uploads SARIF to GitHub) it reports whether the
  scanner ran there and its open alerts by security severity, such as
  `githubCodeqlOpenCriticalAlertCount`, and `githubCodeScanners` lists the
  scanners that ran. Scanners are configured under
  `techInsights.github.codeScanning`.
- 1462878: Add `githubDependabotFactRetriever` and `githubSecretScanningFactRetriever`,
  which read the open GitHub alerts of each Component's repository. Dependabot
  reports `githubDependabotResolved` and open alerts by advisory severity
  (`githubDependabotOpenCriticalAlertCount`, `githubDependabotOpenHighAlertCount`)
  and in total (`githubDependabotOpenAlertCount`); secret scanning reports
  `githubSecretScanningResolved` and `githubSecretScanningOpenAlertCount`. GitHub
  lists these alerts per repository, not per branch. When a repository's alerts
  can't be read, only the resolved fact is reported, as false.

  GitHub refuses these listings and code scanning without credentials, so the
  two new retrievers and `githubCodeScanningFactRetriever` skip repositories on a
  host with no token or GitHub App under `integrations.github`. Those repositories
  get no facts and cost no request, and each run logs one warning per such host.

## 1.4.0-m.3

### Minor Changes

- 02c5a87: Add a Tech Insights fact retriever for GitHub repositories. For each Component
  it reports whether the repository is archived, its visibility, the days since
  the last push, whether the branch has a `CODEOWNERS` file and a `SECURITY.md`,
  and how the branch is protected.
- 0522aa1: Report GitHub repository and branch protection facts for each ReleaseLine, read from the repository
  and branch the line builds from.

### Patch Changes

- de33470: Report only `githubRepositoryResolved: false` for a component whose GitHub repository or branch
  can't be read, instead of setting every other fact to null. Checks on those facts now skip the
  component instead of failing it.
