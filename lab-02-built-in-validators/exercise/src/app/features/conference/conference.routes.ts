import { Routes } from '@angular/router';

export const conferenceRoutes: Routes = [
  {
    path: 'form',
    loadComponent: () => import('./form/conference-form').then((c) => c.ConferenceForm),
  },
  {
    path: '',
    redirectTo: 'form',
    pathMatch: 'full',
  },
];
