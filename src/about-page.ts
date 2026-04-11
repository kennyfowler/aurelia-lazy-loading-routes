import { routes } from '@aurelia/router';

@routes([
    {
      path: 'child',
      component: () => import('./child-page'),
      title: 'Child',
    },
  ])
export class AboutPage {
  public message = 'About Aurelia 2 Router';
} 