import { Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { Subject, catchError, map, of, startWith, switchMap } from 'rxjs';
import { CatalogClientService } from './catalog-client.service';
import { Product } from './catalog-product.model';

type SearchState =
  | { readonly kind: 'idle' }
  | { readonly kind: 'loading'; readonly query: string }
  | { readonly kind: 'ready'; readonly query: string; readonly products: readonly Product[] }
  | { readonly kind: 'error'; readonly query: string };

@Injectable()
export class CatalogSearchStore {
  private readonly client = inject(CatalogClientService);
  private readonly requests = new Subject<string>();
  private readonly current = signal<SearchState>({ kind: 'idle' });

  readonly state = this.current.asReadonly();
  readonly resultCount = computed(() => {
    const state = this.current();
    return state.kind === 'ready' ? state.products.length : 0;
  });

  constructor() {
    this.requests
      .pipe(
        switchMap((query) =>
          this.client.search(query).pipe(
            map((products): SearchState => ({ kind: 'ready', query, products })),
            catchError(() => of<SearchState>({ kind: 'error', query })),
            startWith<SearchState>({ kind: 'loading', query }),
          ),
        ),
        takeUntilDestroyed(),
      )
      .subscribe((state) => this.current.set(state));
  }

  search(query: string): void {
    this.requests.next(query.trim());
  }

  retry(): void {
    const state = this.current();
    if (state.kind === 'error') {
      this.search(state.query);
    }
  }
}
