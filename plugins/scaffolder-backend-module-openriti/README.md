# @openriti/backstage-plugin-scaffolder-backend-module

Backstage scaffolder actions for [OpenRiti](https://openriti.dev). Software
templates use them to create OpenRiti control plane resources as part of a
self-service flow — no `kubectl` and no YAML in the developer's hands.

![Self-service actions](https://openriti.dev/img/explore/backstage-powered-developer-portal/self-service-actions.png)

## Actions

Workload resources:

- `openriti:project:create`
- `openriti:component:create`
- `openriti:resource:create`
- `openriti:namespace:create`
- `openriti:environment:create`
- `openriti:deployment-pipeline:create`
- `openriti:notificationchannel:create`

Platform definitions (namespace-scoped and cluster-scoped):

- `openriti:projecttype-definition:create` / `openriti:clusterprojecttype-definition:create`
- `openriti:componenttype-definition:create` / `openriti:clustercomponenttype-definition:create`
- `openriti:resourcetype-definition:create` / `openriti:clusterresourcetype-definition:create`
- `openriti:trait-definition:create` / `openriti:clustertrait-definition:create`
- `openriti:componentworkflow-definition:create` / `openriti:clusterworkflow-definition:create`

## Installation

```bash
yarn workspace backend add @openriti/backstage-plugin-scaffolder-backend-module
```

```ts title="packages/backend/src/index.ts"
backend.add(import('@openriti/backstage-plugin-scaffolder-backend-module'));
```

**Full setup instructions**:
[Installing into an existing Backstage app](https://openriti.dev/docs/platform-engineer-guide/backstage-plugins/installing-into-existing-backstage/).

## License

Apache-2.0
