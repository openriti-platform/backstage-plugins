import { createDevApp } from '@backstage/dev-utils';
import { ritiPlugin, Environments } from '../src/plugin';

createDevApp()
  .registerPlugin(ritiPlugin)
  .addPage({
    element: <Environments />,
    title: 'Root Page',
    path: '/openriti',
  })
  .render();
