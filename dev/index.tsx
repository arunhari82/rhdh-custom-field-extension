import { createDevApp } from '@backstage/dev-utils';
import { servicenowCustomfieldextFrontendPlugin } from '../src/plugin';

createDevApp()
  .registerPlugin(servicenowCustomfieldextFrontendPlugin)
  // .addPage({
  //   element: < />,
  //   title: 'Root Page',
  //   path: '/servicenow-customfieldext-frontend',
  // })
  .render();
