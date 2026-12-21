# @openriti/backstage-plugin-openriti-workflows

Backstage frontend plugin for OpenRiti **generic workflows** — platform-defined
workflows (beyond build/CI) that developers can browse, trigger, and inspect from the
portal, with run history on the relevant catalog entity.

This is an optional add-on to the OpenRiti **Core** install
([`@openriti/backstage-plugin`](https://www.npmjs.com/package/@openriti/backstage-plugin)),
which provides the fetch, permission, and auth APIs this plugin uses to reach the
OpenRiti backend.

## Installation

```bash
yarn workspace app add @openriti/backstage-plugin-openriti-workflows
yarn workspace backend add @openriti/backstage-plugin-openriti-workflows-backend
```

The backend half is required — it serves the workflow definitions and runs.

**Full setup instructions**:
[Installing into an existing Backstage app](https://openriti.dev/docs/platform-engineer-guide/backstage-plugins/installing-into-existing-backstage/).

## License

Apache-2.0
