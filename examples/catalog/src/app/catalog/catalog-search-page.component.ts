import { ChangeDetectionStrategy, Component, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { ActivatedRoute, Router } from '@angular/router';
import { distinctUntilChanged, map } from 'rxjs';
import { CatalogResultListComponent } from './catalog-result-list.component';
import { CatalogSearchStore } from './catalog-search.store';

@Component({
  selector: 'catalog-search-page',
  imports: [CatalogResultListComponent],
  providers: [CatalogSearchStore],
  templateUrl: './catalog-search-page.component.html',
  styleUrl: './catalog-search-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogSearchPageComponent {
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
