import { createDevApp } from '@backstage/dev-utils';
import { openritiCiPlugin, WorkflowsPage } from '../src/plugin';

createDevApp()
  .registerPlugin(openritiCiPlugin)
  .addPage({
    element: <WorkflowsPage />,
    title: 'Root Page',
    path: '/openriti-ci',
  })
  .render();
