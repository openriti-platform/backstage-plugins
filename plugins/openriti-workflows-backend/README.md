# @openriti/backstage-plugin-openriti-workflows-backend

Backend half of the OpenRiti generic workflows plugin. Mounts at
`/api/openriti-workflows-backend` and serves workflow definitions and workflow runs from the
OpenRiti control plane to
[`@openriti/backstage-plugin-openriti-workflows`](https://www.npmjs.com/package/@openriti/backstage-plugin-openriti-workflows).

## Installation

```bash
yarn workspace backend add @openriti/backstage-plugin-openriti-workflows-backend
```

```ts title="packages/backend/src/index.ts"
backend.add(import('@openriti/backstage-plugin-openriti-workflows-backend'));
```

**Full setup instructions**:
[Installing into an existing Backstage app](https://openriti.dev/docs/platform-engineer-guide/backstage-plugins/installing-into-existing-backstage/).

## License

Apache-2.0
