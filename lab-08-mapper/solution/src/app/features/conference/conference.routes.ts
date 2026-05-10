import { Routes } from '@angular/router';

export const conferenceRoutes: Routes = [
  {
    path: 'form',
    loadComponent: () => import('./form/conference-form').then((c) => c.ConferenceForm),
  },
  {
    path: 'form/:conferenceId',
    loadComponent: () => import('./form/conference-form').then((c) => c.ConferenceForm),
  },
  {
    path: 'list',
    loadComponent: () => import('./list/conference-list').then((c) => c.ConferenceList),
  },
  {
    path: '',
    redirectTo: 'form',
    pathMatch: 'full',
  },
];
