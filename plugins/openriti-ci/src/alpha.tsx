import { openRitiFetchApiRef } from '@openriti/backstage-plugin-react';
import {
  ApiBlueprint,
  createFrontendPlugin,
  discoveryApiRef,
  PluginWrapperBlueprint,
} from '@backstage/frontend-plugin-api';
import { EntityContentBlueprint } from '@backstage/plugin-catalog-react/alpha';
import { isOpenRitiManagedOfKind } from '@openriti/backstage-plugin-common';

import { rootRouteRef } from './routes';
import { openRitiCiClientApiRef } from './api/OpenRitiCiClientApi';
import { OpenRitiCiClient } from './api/OpenRitiCiClient';

const ciClientApi = ApiBlueprint.make({
  name: 'open-riti-ci-client',
  params: defineParams =>
    defineParams({
      api: openRitiCiClientApiRef,
      deps: { discoveryApi: discoveryApiRef, fetchApi: openRitiFetchApiRef },
      factory: ({ discoveryApi, fetchApi }) =>
        new OpenRitiCiClient(discoveryApi, fetchApi),
    }),
});

// Wraps this plugin's own extensions in the TanStack Query provider (see the
// openriti plugin's alpha for the full rationale). Shares the one `queryClient`
// singleton across all OpenRiti plugins.
const queryProvider = PluginWrapperBlueprint.make({
  name: 'query-provider',
  params: defineParams =>
    defineParams({
      loader: async () => {
        const { OpenRitiQueryProvider } = await import(
          '@openriti/backstage-plugin-react'
        );
        return { component: OpenRitiQueryProvider };
      },
    }),
});

const workflowsEntityContent = EntityContentBlueprint.make({
  name: 'workflows',
  params: {
    path: '/workflows',
    title: 'Build',
    group: 'build',
    filter: isOpenRitiManagedOfKind('component'),
    loader: () => import('./components/Workflows').then(m => <m.Workflows />),
  },
});

/**
 * NFS entry point for the OpenRiti CI plugin.
 */
export default createFrontendPlugin({
  pluginId: 'openriti-ci',
  routes: { root: rootRouteRef },
  extensions: [ciClientApi, queryProvider, workflowsEntityContent],
});
