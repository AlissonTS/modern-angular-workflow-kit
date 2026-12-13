import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { distinctUntilChanged, map } from 'rxjs';
import { CatalogResultList } from './catalog-result-list';
import { CatalogSearchStore } from './catalog-search-store';

@Component({
  selector: 'catalog-search-page',
  imports: [CatalogResultList],
  providers: [CatalogSearchStore],
  template: `
    <h1>Product catalog</h1>
    <form (submit)="submitSearch($event)">
      <label for="catalog-query">Search products</label>
      <input
        #searchInput
        id="catalog-query"
        type="search"
        name="q"
        [value]="draftQuery()"
        (input)="draftQuery.set(searchInput.value)"
      />
      <button type="submit">Search</button>
    </form>

    @let state = store.state();
    @switch (state.kind) {
      @case ('loading') {
        <p role="status">Loading products…</p>
      }
      @case ('ready') {
        @if (state.products.length) {
          <p role="status">Results: {{ store.resultCount() }}</p>
          <catalog-result-list [products]="state.products" (selected)="openProduct($event)" />
        } @else {
          <p role="status">No matching products.</p>
        }
      }
      @case ('error') {
        <p role="alert">Could not load products.</p>
        <button type="button" (click)="store.retry()">Retry</button>
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogSearchPage {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly store = inject(CatalogSearchStore);
  protected readonly draftQuery = signal('');

  constructor() {
    this.route.queryParamMap
      .pipe(
        map((params) => params.get('q')?.trim() ?? ''),
        distinctUntilChanged(),
        takeUntilDestroyed(),
      )
      .subscribe((query) => {
        this.draftQuery.set(query);
        this.store.search(query);
      });
  }

  protected submitSearch(event: Event): void {
    event.preventDefault();
    const query = this.draftQuery().trim();
    if (query === (this.route.snapshot.queryParamMap.get('q')?.trim() ?? '')) {
      this.draftQuery.set(query);
      this.store.search(query);
      return;
    }

    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q: query || null },
      queryParamsHandling: 'merge',
    });
  }

  protected openProduct(productId: string): void {
    void this.router.navigate(['/catalog', productId], {
      queryParamsHandling: 'preserve',
    });
  }
}
