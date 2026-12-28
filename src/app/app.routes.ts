import { Routes } from '@angular/router';

import { EventDetails } from './pages/event-details/event-details';
import { EventList } from './pages/event-list/event-list';
import { NotFound } from './pages/not-found/not-found';

export const routes: Routes = [
  { path: '', redirectTo: 'events', pathMatch: 'full' },
  { path: 'events', component: EventList, title: 'Events | EventHub' },
  { path: 'events/:id', component: EventDetails, title: 'Event details | EventHub' },
  {
    path: 'about',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
    title: 'About | EventHub',
  },
  { path: '**', component: NotFound, title: 'Page not found | EventHub' },
];
