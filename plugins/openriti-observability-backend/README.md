# @openriti/backstage-plugin-openriti-observability-backend

Backend half of the OpenRiti observability plugin. Mounts at
`/api/openriti-observability-backend` and serves runtime logs, metrics, traces, alerts,
audit logs, and cost data from the OpenRiti observability plane to
[`@openriti/backstage-plugin-openriti-observability`](https://www.npmjs.com/package/@openriti/backstage-plugin-openriti-observability).

## Installation

```bash
yarn workspace backend add @openriti/backstage-plugin-openriti-observability-backend
```

```ts title="packages/backend/src/index.ts"
backend.add(
  import('@openriti/backstage-plugin-openriti-observability-backend'),
);
```

**Full setup instructions**:
[Installing into an existing Backstage app](https://openriti.dev/docs/platform-engineer-guide/backstage-plugins/installing-into-existing-backstage/).

## License

Apache-2.0
