---
'@openriti/backstage-plugin': minor
'@openriti/backstage-plugin-react': minor
'@openriti/backstage-plugin-common': minor
'@openriti/backstage-plugin-openriti-ci': patch
'@openriti/backstage-plugin-openriti-observability': patch
'@openriti/backstage-plugin-platform-engineer-core': patch
---

Stop overriding the app-wide fetch API and attach the OpenRiti user token to
OpenRiti requests only.

`openRitiAppModule` registered an `api:app/core.fetch` override. In the
portal that was invisible, but in any other Backstage host it replaced the
app's own fetch API for every installed plugin — dropping the default
middleware chain (`plugin://` resolution, failure clarification, and identity
injection scoped to the host's own `backend.baseUrl`) and attaching both the
Backstage token and the OpenRiti IDP token to every outbound request
regardless of destination.

Requests bound for an OpenRiti backend now go through a new
`openRitiFetchApiRef`, which decorates the host's `fetchApiRef` instead of
replacing it. The host keeps its middleware, and OpenRiti credentials travel
only to OpenRiti.

Destinations are checked rather than trusted: the IDP token is attached only to
requests bound for `backend.baseUrl`, so a caller passing an unrelated URL
cannot send the user's credentials to a third party. Direct mode (the
`x-openriti-direct` signal) remains an explicit per-request opt-in for
external OpenRiti services.

The token itself comes from a new `openRitiTokenApiRef` capability rather
than from a named auth provider. The default implementation sources it from the
`openriti-auth` OAuth provider exactly as before, so nothing changes for the
portal; a host whose own session already carries an OpenRiti-accepted token
can now override that one API instead of forking the plugins.

`OpenRitiFetchApi` from `@openriti/backstage-plugin` is deprecated and no
longer registered. `OPENRITI_TOKEN_HEADER` and `OPENRITI_DIRECT_HEADER` are
now exported from `@openriti/backstage-plugin-common` as the single
definition shared by both sides of the wire.
