import { Routes } from '@angular/router';

export const catalogRoutes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () => import('./catalog-search-page').then((page) => page.CatalogSearchPage),
  },
  {
    path: ':productId',
    loadComponent: () => import('./product-edit-page').then((page) => page.ProductEditPage),
  },
];
