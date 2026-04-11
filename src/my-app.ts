import { routes } from '@aurelia/router';

@routes([
    {
      path: ['', 'welcome'],
      component: () => import('./welcome-page'),
      title: 'Welcome',
    },
    {
      path: 'about',
      component: () => import('./about-page'),
      title: 'About',
    },
  ])
export class MyApp {
}
