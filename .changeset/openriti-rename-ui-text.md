---
'@openriti/backstage-design-system': patch
'@openriti/backstage-plugin': patch
'@openriti/backstage-plugin-auth-backend-module-openriti-auth': patch
'@openriti/backstage-plugin-backend': patch
'@openriti/backstage-plugin-catalog-backend-module': patch
'@openriti/backstage-plugin-catalog-backend-module-openriti-users': patch
'@openriti/backstage-plugin-common': patch
'@openriti/backstage-plugin-openriti-ci': patch
'@openriti/backstage-plugin-openriti-ci-backend': patch
'@openriti/backstage-plugin-openriti-observability': patch
'@openriti/backstage-plugin-openriti-observability-backend': patch
'@openriti/backstage-plugin-openriti-workflows': patch
'@openriti/backstage-plugin-openriti-workflows-backend': patch
'@openriti/backstage-plugin-permission-backend-module-openriti-policy': patch
'@openriti/backstage-plugin-platform-engineer-core-backend': patch
'@openriti/backstage-plugin-react': patch
'@openriti/backstage-plugin-scaffolder-backend-module': patch
'@openriti/backstage-plugin-tech-insights-backend-module-openriti': patch
'@openriti/backstage-portal-app': patch
'@openriti/backstage-portal-backend': patch
'@openriti/cell-diagram': patch
'@openriti/create-portal': patch
'@openriti/openriti-auth': patch
'@openriti/openriti-client-node': patch
---

Rename OpenChoreo to OpenRiti in user-visible text and show the new OpenRiti logo: the default brand name (sidebar wordmark and sign-in card), the sign-in provider title, the platform version card, scaffolder action and step names, Tech Insights fact titles, permission rule descriptions, create-portal output, package descriptions and READMEs. `OpenChoreoIcon` now draws the OpenRiti icon (brand blue in light mode, white in dark mode); the portal favicons and app icons use the new logo. Package names, plugin ids, permission names and scaffolder action ids are unchanged, and log and error messages still say OpenChoreo. Set `app.branding.name` to keep the old wordmark.
