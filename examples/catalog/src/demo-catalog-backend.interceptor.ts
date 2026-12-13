import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, switchMap, throwError, timer } from 'rxjs';

const products = new Map([
  ['desk-lamp', { id: 'desk-lamp', name: 'Desk lamp' }],
  ['field-notebook', { id: 'field-notebook', name: 'Field notebook' }],
  ['travel-mug', { id: 'travel-mug', name: 'Travel mug' }],
]);

export const demoCatalogBackendInterceptor: HttpInterceptorFn = (request, next) => {
  const collectionUrl = '/api/products';
  if (request.url !== collectionUrl && !request.url.startsWith(collectionUrl + '/')) {
    return next(request);
  }

  return timer(150).pipe(switchMap(() => {
    if (request.url === collectionUrl && request.method === 'GET') {
      const query = (request.params.get('q') ?? '').toLowerCase();
      const matches = [...products.values()].filter((product) =>
        product.name.toLowerCase().includes(query),
      );
      return of(new HttpResponse({ body: matches }));
    }

    const id = decodeURIComponent(request.url.slice(collectionUrl.length + 1));
    const product = products.get(id);
    if (!product) {
      return throwError(() => new HttpErrorResponse({ status: 404, statusText: 'Not Found' }));
    }

    if (request.method === 'GET') {
      return of(new HttpResponse({ body: product }));
    }

    if (request.method === 'PUT') {
      const draft = request.body as { name: string };
      const updated = { ...product, name: draft.name };
      products.set(id, updated);
      return of(new HttpResponse({ body: updated }));
    }

    return throwError(() => new HttpErrorResponse({ status: 405, statusText: 'Method Not Allowed' }));
  }));
};
