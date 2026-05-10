import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'conference',
    loadChildren: () =>
      import('./features/conference/conference.routes').then((r) => r.conferenceRoutes),
  },
  {
    path: '',
    redirectTo: 'conference',
    pathMatch: 'full',
  },
];
