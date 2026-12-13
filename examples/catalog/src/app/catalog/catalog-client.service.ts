import { HttpClient, httpResource } from '@angular/common/http';
import { Injectable, Signal, inject } from '@angular/core';
import { Product, ProductDraft } from './catalog-product.model';

@Injectable({ providedIn: 'root' })
export class CatalogClientService {
  private readonly http = inject(HttpClient);

  search(query: string) {
    return this.http.get<readonly Product[]>('/api/products', { params: { q: query } });
  }

  productResource(productId: Signal<string>) {
    return httpResource<Product>(() => this.productUrl(productId()));
  }

  update(productId: string, draft: ProductDraft) {
    return this.http.put<Product>(this.productUrl(productId), draft);
  }

  private productUrl(productId: string): string {
    return `/api/products/${encodeURIComponent(productId)}`;
  }
}
