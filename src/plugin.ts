import {
  createPlugin
} from '@backstage/core-plugin-api';

import {scaffolderPlugin} from '@backstage/plugin-scaffolder';
import { TeamSelector } from './scaffolder/TeamSelector';
import { rootRouteRef } from './routes';


export const servicenowCustomfieldextFrontendPlugin = createPlugin({
  id: 'servicenow-customfieldext-frontend',
  routes: {
    root: rootRouteRef,
  },
});

export const customFieldExtension = scaffolderPlugin.provide(TeamSelector);


