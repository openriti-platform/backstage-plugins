---
'@openriti/backstage-plugin-common': minor
'@openriti/backstage-plugin-catalog-backend-module': minor
'@openriti/backstage-plugin-scaffolder-backend-module': minor
'@openriti/backstage-plugin-react': minor
'@openriti/backstage-plugin': minor
'@openriti/backstage-plugin-openriti-ci': minor
'@openriti/backstage-plugin-platform-engineer-core': minor
---

Make the catalog namespace for cluster-scoped entities configurable with `openriti.clusterNamespace`.
It defaults to `openriti-cluster`, so existing portals see no change. Set it at install time: changing
it later changes the refs of all cluster-scoped entities. The catalog module logs a warning when the
value matches an existing namespace name.

Adds `DEFAULT_CLUSTER_NAMESPACE` and `getClusterNamespace(config)` to the common package and a
`useClusterNamespace()` hook to the react package. `CLUSTER_NAMESPACE` from
`@openriti/backstage-plugin-react` is still exported but deprecated.
