# @openriti/backstage-plugin-tech-insights-scorecards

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

- b772a7b: Add `CheckAuthoringAssistantBlueprint` (alpha), an extension blueprint for an
  assistant that writes checks. When an app installs one, the Create button
  offers Manual and Generate with AI, and the check edit page and dialog offer
  to edit a check with AI, reloading the form after the assistant saves it.
  Export `factFieldsOf`, `kindsOfFilter` and `DryRunEntityField`, which now
  takes an optional `label` and `disabled`.
- bd4dd93: Help write checks on list facts. In a condition on a `set` fact, the rule
  editor suggests `path`, and when the fact's schema lists its entry fields in
  `metadata.entries`, it suggests JSONPath selections over them, such as
  `$[*].<field>` and `$[?(@.<flag>)].<field>`, with each field's type and
  description. It warns when a path names a field the entries don't have, and
  when `everyFact:` or `someFact:` is used without a `path` on a fact that isn't
  a list; warnings don't block saving. Dry run shows what a path selected next
  to a preview of the fact, says when it selected nothing, and cuts long values
  with a "… (truncated)" marker.

### Patch Changes

- Updated dependencies [7e831f0]
- Updated dependencies [b772a7b]
- Updated dependencies [7920881]
  - @openriti/backstage-plugin-tech-insights-dynamic-checks-common@1.4.0-m.4

## 1.4.0-m.3

### Minor Changes

- 145586f: Publish the Scorecards plugins: the Scorecards frontend plugin, the
  dynamic-checks Tech Insights backend module, and the permissions they share.
  They now release in lockstep with the other `@openchoreo/*` packages.
- 9569e08: Add the Scorecards overview and entity views. The Scorecards page opens with
  the share of published checks passing, with a breakdown by kind and by check.
  Entities get a Scorecards tab with their tier, pass rate and check results, and
  Systems, Domains and Groups roll up the entities that belong to them. A summary
  card for the Overview tab and an `EntityScorecardRankChip` are also included.
- 3b1ea56: Score release lines apart from their component. With
  `techInsights.scorecards.variants` set to `{ kind: ReleaseLine, parentKind: Component }`,
  a component's tier and checks cover its main line only. Its release lines are
  listed under it with their own tiers, in a Release lines card on its Scorecards
  tab and in the breakdown, where the component's row counts its lines and
  expands to all of them, main first. A release line never changes the tier of its component,
  project, namespace or group, and has no row of its own in the breakdown.

  A release line's Scorecards tab now scores the line itself and links to its
  component, instead of showing the component's scorecard.

### Patch Changes

- Updated dependencies [145586f]
  - @openchoreo/backstage-plugin-tech-insights-dynamic-checks-common@1.4.0-m.3
