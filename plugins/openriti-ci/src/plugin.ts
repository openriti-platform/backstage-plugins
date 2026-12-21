import {
  createPlugin,
  createRoutableExtension,
  createApiFactory,
  discoveryApiRef,
  fetchApiRef,
} from '@backstage/core-plugin-api';

import { rootRouteRef } from './routes';
import { openRitiCiClientApiRef } from './api/OpenRitiCiClientApi';
import { OpenRitiCiClient } from './api/OpenRitiCiClient';

/**
 * OpenRiti CI Plugin
 *
 * This plugin provides CI/Workflow functionality for OpenRiti components.
 * It includes workflow runs listing, build triggering, and configuration management.
 */
export const openritiCiPlugin = createPlugin({
  id: 'openriti-ci',
  routes: {
    root: rootRouteRef,
  },
  apis: [
    createApiFactory({
      api: openRitiCiClientApiRef,
      deps: {
        discoveryApi: discoveryApiRef,
        fetchApi: fetchApiRef,
      },
      factory: ({ discoveryApi, fetchApi }) =>
        new OpenRitiCiClient(discoveryApi, fetchApi),
    }),
  ],
});

/**
 * Workflows component - displays workflow runs and configuration
 * for a component entity. This is the main entry point for the CI plugin.
 *
 * Exported as a routable extension to ensure proper plugin registration
 * and feature flag discovery.
 */
export const WorkflowsPage = openritiCiPlugin.provide(
  createRoutableExtension({
    name: 'WorkflowsPage',
    component: () => import('./components/Workflows').then(m => m.Workflows),
    mountPoint: rootRouteRef,
  }),
);
