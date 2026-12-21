import {
  createPlugin,
  createRoutableExtension,
  createComponentExtension,
  createApiFactory,
  discoveryApiRef,
  fetchApiRef,
} from '@backstage/core-plugin-api';
import { openRitiClientApiRef } from './api/OpenRitiClientApi';
import { OpenRitiClient } from './api/OpenRitiClient';
import {
  rootCatalogEnvironmentRouteRef,
  accessControlRouteRef,
  resourceEnvironmentsRouteRef,
} from './routes';

export const ritiPlugin = createPlugin({
  id: 'openriti',
  apis: [
    createApiFactory({
      api: openRitiClientApiRef,
      deps: {
        discoveryApi: discoveryApiRef,
        fetchApi: fetchApiRef,
      },
      factory: ({ discoveryApi, fetchApi }) =>
        new OpenRitiClient(discoveryApi, fetchApi),
    }),
  ],
});

// Component page tab
export const Environments = ritiPlugin.provide(
  createRoutableExtension({
    name: 'RitiEnvironments',
    component: () =>
      import('./components/Environments').then(m => m.Environments),
    mountPoint: rootCatalogEnvironmentRouteRef,
  }),
);

// Resource page tab
export const ResourceEnvironments = ritiPlugin.provide(
  createRoutableExtension({
    name: 'RitiResourceEnvironments',
    component: () =>
      import('./components/ResourceEnvironments').then(
        m => m.ResourceEnvironments,
      ),
    mountPoint: resourceEnvironmentsRouteRef,
  }),
);

// System entity page tab
export const CellDiagram = ritiPlugin.provide(
  createRoutableExtension({
    name: 'RitiSystemTab',
    component: () =>
      import('./components/CellDiagram/CellDiagram').then(m => m.CellDiagram),
    mountPoint: rootCatalogEnvironmentRouteRef,
  }),
);

// Overview cards (non-routable components for entity overview page)
export const WorkflowsOverviewCard = ritiPlugin.provide(
  createComponentExtension({
    name: 'WorkflowsOverviewCard',
    component: {
      lazy: () =>
        import('./components/Workflows').then(m => m.WorkflowsOverviewCard),
    },
  }),
);

export const DeploymentStatusCard = ritiPlugin.provide(
  createComponentExtension({
    name: 'DeploymentStatusCard',
    component: {
      lazy: () =>
        import('./components/Environments').then(m => m.DeploymentStatusCard),
    },
  }),
);

export const RuntimeHealthCard = ritiPlugin.provide(
  createComponentExtension({
    name: 'RuntimeHealthCard',
    component: {
      lazy: () =>
        import('./components/RuntimeLogs').then(m => m.RuntimeHealthCard),
    },
  }),
);

export const DeploymentPipelineCard = ritiPlugin.provide(
  createComponentExtension({
    name: 'DeploymentPipelineCard',
    component: {
      lazy: () =>
        import('./components/Projects/OverviewCards').then(
          m => m.DeploymentPipelineCard,
        ),
    },
  }),
);

// Access Control page
export const AccessControlPage = ritiPlugin.provide(
  createRoutableExtension({
    name: 'AccessControlPage',
    component: () =>
      import('./components/AccessControl').then(m => m.AccessControlPage),
    mountPoint: accessControlRouteRef,
  }),
);
