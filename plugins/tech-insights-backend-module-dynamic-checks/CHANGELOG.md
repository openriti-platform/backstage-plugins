# @openriti/backstage-plugin-tech-insights-backend-module-dynamic-checks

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

- bd4dd93: Explain conditions with a `path` in dry run. Each such condition carries the
  value the path selected (`factResult`) and a preview of the fact it selected
  from (`factPreview`, the fact's JSON cut to 300 characters, with
  `factPreviewTruncated` when cut). When the path selected nothing, the
  condition is marked `selectedNothing` and the result has an `empty-selection`
  reason saying so. For `everyFact:` and `someFact:` the reason also says
  whether the condition, including any `not` around it, passed or failed only
  because nothing was selected.
- b772a7b: Register the check operations as Actions Registry actions, which
  `@backstage/plugin-mcp-actions-backend` serves as MCP tools
  (`tech-insights.list-checks` and so on). `list-checks`, `get-check`,
  `list-fact-schemas`, `get-entity-facts`, `dry-run-check` and `validate-check`
  only read. `create-check`, `update-check`, `publish-check` and
  `unpublish-check` need a signed-in user with the manage permission. Every call
  is authorized like the REST routes, which the actions share their validation,
  dry-run and errors with. Add `GET /dynamic-checks/fact-schemas`, which lists
  only running fact retrievers. Move `kindsOfFilter`, `filterCoversKinds` and
  `isKindKey` to the common package. `validate-check` and `dry-run-check` take
  an optional check `id`, so an edit is validated and tested with that check's
  entity filter, as `update-check` validates the save and the check runs. A
  check's description and metadata fields are optional: left out, `update-check`
  keeps them, and an empty one removes it.

  The validator now also rejects `equal` or `notEqual` with a list value, a
  non-list operator on a list fact, a number operator on a fact that isn't a
  number, fact retrievers that share no entity kind, and retrievers that don't
  collect facts for any kind the check's filter allows. A published check with
  one of these problems gave every entity the same answer or never had a result. After the
  upgrade it is no longer evaluated and drops out of scores until it is fixed,
  and the backend logs a warning naming it.

- 7920881: Complete the OpenChoreo to OpenRiti rename. This is a breaking change for hosts that install the plugins:

  - Packages move to the `@openriti` npm scope, and `openchoreo` in a package name becomes `openriti` (for example `@openchoreo/backstage-plugin-openchoreo-ci` is now `@openriti/backstage-plugin-openriti-ci`). The `@openchoreo/*` packages get no new versions.
  - Exported names change the same way: `OpenChoreo*` becomes `OpenRiti*`, `openChoreo*` becomes `openRiti*`, and `Choreo*` becomes `Riti*` (for example `openChoreoClientApiRef` is now `openRitiClientApiRef`).
  - Plugin and extension IDs, backend routes (`/api/openchoreo*` is now `/api/openriti*`), permission names (`openchoreo.*` is now `openriti.*`), catalog annotations (`openchoreo.io/*` is now `openriti.io/*`), HTTP headers (`x-openchoreo-*` is now `x-openriti-*`), Tech Insights fact retrievers and facts, and the `openchoreo` entity tag are renamed. Update `app.extensions` keys, permission policies and checks that use the old names. Facts collected under the old retriever IDs are not carried over.
  - Scaffolder action IDs (`openchoreo:*` is now `openriti:*`, for example `openriti:component:create`), the field decorator (`openriti:inject-user-token`) and the template secret (`OPENRITI_USER_TOKEN`) are renamed. Update templates registered outside this repository, or their steps fail and get no user token.
  - The ComponentType annotation `scaffolder.openchoreo.dev/backstage-template-url` is now `scaffolder.openriti.dev/backstage-template-url`. A ComponentType that still has the old key gets a generated template instead of its custom one.
  - The home page widgets (`OpenChoreoRecentlyVisited`, `OpenChoreoOverview`, `OpenChoreoQuickActions`, `OpenChoreoRecentDeployments`) are now `OpenRiti*`. Saved home layouts drop the old names, so users add these widgets again. Update `openriti.home.defaultLayout` entries that use the old names.
  - Smaller renames: the theme IDs (`openriti-light`, `openriti-dark`; a saved theme choice resets once), the config key `techInsights.dynamicChecks.openritiStarterChecks`, the default owner group `openriti-users`, and the trace switch `OPENRITI_CLIENT_TRACE_ENABLED`. With an identity provider that issues no refresh tokens, users sign in again once.
  - Installs that ran a 1.4.0 milestone get the `openriti-starter-*` checks next to the old `openchoreo-starter-*` ones, including starter checks they had deleted. Delete the old checks (their facts no longer exist) and delete again any new starter checks you don't want.

### Patch Changes

- 78cf6d5: The OpenRiti starter checks on plain-text secrets and pinned images judge every environment a
  line is bound to, through `openritiEnvironmentDeployments`, and show no result when the release
  of any of those environments can't be read (`openritiReleasesResolved`). Starter checks are seeded once, so a
  database seeded by an earlier version keeps its earlier versions of these two checks. Their facts
  no longer exist, so they show as checks that can't be evaluated; edit them onto
  `openritiEnvironmentDeployments` or delete them.
- 84962e8: The OpenRiti starter checks gain "Latest build succeeded" (Bronze), "Production deployments are
  ready" (Silver), "Alert rules are configured" (Silver) and "No unacknowledged production incidents"
  (Gold), and drop "CODEOWNERS file exists" and "Security policy exists". The incidents check shows
  no result until every environment with observability has returned its alert counts. Databases
  already seeded with the starter checks keep their earlier checks.
- Updated dependencies [7e831f0]
- Updated dependencies [b772a7b]
- Updated dependencies [7920881]
  - @openriti/backstage-plugin-tech-insights-dynamic-checks-common@1.4.0-m.4

## 1.4.0-m.3

### Minor Changes

- 145586f: Publish the Scorecards plugins: the Scorecards frontend plugin, the
  dynamic-checks Tech Insights backend module, and the permissions they share.
  They now release in lockstep with the other `@openchoreo/*` packages.
- 4808a76: An entity's check results and facts now follow access to the entity. Running
  checks for one entity, and reading its latest facts or their history, answer
  403 when the caller can't read the entity in the catalog. The bulk check run
  lets holders of the dynamic-check read permission through; anyone else must be
  able to read every entity they list.
- 38fc9c9: Add OpenChoreo starter checks behind `techInsights.dynamicChecks.openchoreoStarterChecks`. When
  it's on, 9 published checks on deployment, component type and GitHub facts are added once per
  database, and edits, unpublishing and deletion made afterwards are kept.

### Patch Changes

- 19fcb89: The OpenChoreo starter checks on components also name `ReleaseLine` in their filters, so each
  release line is held to the same checks as its component's main line, judged on its own facts.
- Updated dependencies [145586f]
  - @openchoreo/backstage-plugin-tech-insights-dynamic-checks-common@1.4.0-m.3
