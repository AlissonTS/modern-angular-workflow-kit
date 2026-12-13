import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  inject,
  input,
  linkedSignal,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { FormField, FormRoot, form, required, validate } from '@angular/forms/signals';
import { firstValueFrom } from 'rxjs';
import { CatalogClient } from './catalog-client';
import { ProductDraft } from './catalog-product';

@Component({
  selector: 'catalog-product-editor',
  imports: [FormField, FormRoot],
  template: `
    @if (product.hasValue()) {
      <form [formRoot]="editorForm">
        <fieldset [disabled]="editorForm().submitting()">
          <label for="product-name">Product name</label>
          <input
            id="product-name"
            [formField]="editorForm.name"
            [attr.aria-invalid]="showNameError() ? 'true' : null"
            [attr.aria-describedby]="showNameError() ? 'product-name-errors' : null"
          />
          @if (showNameError()) {
            <ul id="product-name-errors">
              @for (error of editorForm.name().errors(); track error.kind) {
                <li>{{ error.message }}</li>
              }
            </ul>
          }
          <button type="submit">Save product</button>
        </fieldset>
        @if (editorForm().submitting()) {
          <p role="status">Saving product…</p>
        } @else if (saved()) {
          <p role="status">Product saved.</p>
        }
        @if (saveError(); as message) {
          <p role="alert">{{ message }}</p>
        }
      </form>
    } @else if (product.error()) {
      <p role="alert">Could not load the product.</p>
      <button type="button" (click)="product.reload()">Retry</button>
    } @else {
      <p role="status">Loading product…</p>
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductEditor {
  private readonly client = inject(CatalogClient);
  private readonly destroyRef = inject(DestroyRef);
  private readonly savedName = signal<string | undefined>(undefined);

  readonly productId = input.required<string>();
  protected readonly product = this.client.productResource(this.productId);
  private readonly draft = linkedSignal<ProductDraft>(() => ({
    name: this.product.hasValue() ? this.product.value().name : '',
  }));

  protected readonly saveError = signal<string | null>(null);
  protected readonly editorForm = form(
    this.draft,
    (path) => {
      required(path.name, { message: 'Enter a product name.' });
      validate(path.name, ({ value }) => {
        const name = value();
        if (name && !name.trim()) {
          return { kind: 'blankName', message: 'Enter a product name.' };
        }
        return undefined;
      });
    },
    {
      submission: {
        action: async (field) => {
          this.savedName.set(undefined);
          this.saveError.set(null);
          try {
            const saved = await firstValueFrom(
              this.client
                .update(this.productId(), { name: field().value().name.trim() })
                .pipe(takeUntilDestroyed(this.destroyRef)),
              { defaultValue: undefined },
            );
            if (saved) {
              field().reset({ name: saved.name });
              this.savedName.set(saved.name);
            }
          } catch {
            this.saveError.set('Could not save the product. Try again.');
          }
        },
      },
    },
  );

  protected readonly showNameError = computed(
    () => this.editorForm.name().touched() && this.editorForm.name().invalid(),
  );
  protected readonly saved = computed(() => this.savedName() === this.draft().name);
}
