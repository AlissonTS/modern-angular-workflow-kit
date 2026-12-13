import { ChangeDetectionStrategy, Component, input, output } from '@angular/core';
import { Product } from './catalog-product.model';

@Component({
  selector: 'catalog-result-list',
  template: `
    <ul aria-label="Products">
      @for (product of products(); track product.id) {
        <li>
          <button type="button" (click)="selected.emit(product.id)">Edit {{ product.name }}</button>
        </li>
      }
    </ul>
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CatalogResultListComponent {
  readonly products = input.required<readonly Product[]>();
  readonly selected = output<string>();
}
