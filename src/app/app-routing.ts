import { Route } from '@vaadin/router';
import './not-found/not-found.js';
import './landing-page/landing-page';
import { routes as landingPageRoute } from './landing-page/landing-page-routing';
import './user-dashboard/user-dashboard';
import './inventory-page/inventory-page';

export const routes: Route[] = [
  { path: 'inventory-page', component: 'app-inventory-page', name: 'Inventory Page' },
  { path: 'user-dashboard', component: 'app-user-dashboard', name: 'User Dashboard' },
  { path: 'landing-page', component: 'app-landing-page', name: 'Landing Page', children: landingPageRoute },
  { path: '', redirect: 'landing-page/landing-page-content' },
  // The fallback route should always be after other alternatives.
  { path: '(.*)', component: 'app-not-found' }
];
