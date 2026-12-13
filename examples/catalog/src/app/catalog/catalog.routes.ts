import { Routes } from '@angular/router';

export const catalogRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./catalog-search-page.component').then((page) => page.CatalogSearchPageComponent),
  },
  {
    path: ':productId',
    loadComponent: () =>
      import('./product-edit-page.component').then((page) => page.ProductEditPageComponent),
  },
];
