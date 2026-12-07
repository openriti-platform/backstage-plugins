---
'@openriti/backstage-plugin-auth-backend-module-openriti-auth': minor
'@openriti/backstage-portal-backend': minor
---

MCP clients can call the portal's MCP actions (`/api/mcp-actions/v1`) with an
OpenRiti IDP access token, the same login as the control plane and observer
MCP servers, and every call runs as that user.

Add `OpenRitiTokenAuthModule`, an `openriti-token` auth provider that
verifies an IDP access token and issues a Backstage user token for the same
user and groups as the browser sign-in, which now share one mapping. The portal
backend loads it, and when `auth.providers.openriti-token` is set and
`openriti.features.auth.enabled` is not false, its root router serves
protected-resource metadata for the MCP actions, swaps an IDP token for a
Backstage token, and keeps the IDP token for the OpenRiti permission policy
and template runs. Nothing changes until that block is configured.
