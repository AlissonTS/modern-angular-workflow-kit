import { ChangeDetectionStrategy, Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { map } from 'rxjs';
import { ProductEditorComponent } from './product-editor.component';

@Component({
  selector: 'catalog-product-edit-page',
  imports: [ProductEditorComponent, RouterLink],
  templateUrl: './product-edit-page.component.html',
  styleUrl: './product-edit-page.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductEditPageComponent {
  // Keep each editor's draft and requests tied to one record, even on a reused route.
  protected readonly productId = toSignal(
    inject(ActivatedRoute).paramMap.pipe(map((params) => params.get('productId'))),
  );
}
