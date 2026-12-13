import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProductEditor } from './product-editor';

@Component({
  selector: 'catalog-product-edit-page',
  imports: [ProductEditor, RouterLink],
  template: `
    <p><a routerLink="/catalog" queryParamsHandling="preserve">Back to catalog</a></p>
    <h1>Edit product</h1>
    @if (productId(); as id) {
      @for (editorId of [id]; track editorId) {
        <catalog-product-editor [productId]="editorId" />
      }
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductEditPage {
  // Keep each editor's draft and requests tied to one record, even on a reused route.
  protected readonly productId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('productId'))),
  );
}
