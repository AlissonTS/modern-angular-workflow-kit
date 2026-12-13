import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: 'catalog',
    loadChildren: () => import('./catalog/catalog.routes').then((entry) => entry.catalogRoutes),
  },
  { path: '', pathMatch: 'full', redirectTo: 'catalog' },
  { path: '**', redirectTo: 'catalog' },
];
