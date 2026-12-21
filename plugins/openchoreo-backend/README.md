# @openriti/backstage-plugin-backend

The core Backstage **backend** plugin for [OpenRiti](https://openriti.dev).

It mounts at `/api/openchoreo` and serves the OpenRiti control plane to the
OpenRiti frontend plugins — projects, components, environments, deployments,
promotions, workload configuration, secrets, and access control — attaching the
caller's identity provider token to each upstream call.

This plugin is required by [`@openriti/backstage-plugin`](https://www.npmjs.com/package/@openriti/backstage-plugin);
install the two together.

## Installation

```bash
yarn workspace backend add @openriti/backstage-plugin-backend
```

```ts title="packages/backend/src/index.ts"
backend.add(import('@openriti/backstage-plugin-backend'));
```

`@openriti/openriti-client-node` and the other shared libraries are dependencies of
this package, so there is nothing else to install for it to work. You will separately
want `@openriti/openriti-auth` in your backend, because the IDP token middleware it
provides has to be wired into the root router by hand.

Configuration lives in two places, and they are not interchangeable. The control plane
URL goes in `openriti.baseUrl`, and `openriti.auth` holds the **service** client
credentials used for background work such as the catalog entity provider. The
**sign-in** client is separate, under `auth.providers.openriti-auth` — see
[`@openriti/backstage-plugin-auth-backend-module-openriti-auth`](https://www.npmjs.com/package/@openriti/backstage-plugin-auth-backend-module-openriti-auth).

**Full setup instructions** — including the IDP token middleware the plugin depends on:
[Installing into an existing Backstage app](https://openriti.dev/docs/platform-engineer-guide/backstage-plugins/installing-into-existing-backstage/).

## Documentation

- [Backstage plugins overview](https://openriti.dev/docs/platform-engineer-guide/backstage-plugins/overview/)
- [Troubleshooting](https://openriti.dev/docs/platform-engineer-guide/backstage-plugins/troubleshooting/)

## License

Apache-2.0
