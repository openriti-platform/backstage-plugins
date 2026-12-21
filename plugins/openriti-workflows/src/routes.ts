import { createRouteRef, createSubRouteRef } from '@backstage/core-plugin-api';

export const rootRouteRef = createRouteRef({
  id: 'openriti-workflows',
});

export const workflowDetailsRouteRef = createSubRouteRef({
  id: 'openriti-workflows-details',
  parent: rootRouteRef,
  path: '/:workflowName',
});

export const triggerWorkflowRouteRef = createSubRouteRef({
  id: 'openriti-workflows-trigger',
  parent: rootRouteRef,
  path: '/:workflowName/trigger',
});

export const workflowRunDetailsRouteRef = createSubRouteRef({
  id: 'openriti-workflows-run-details',
  parent: rootRouteRef,
  path: '/runs/:runName',
});
