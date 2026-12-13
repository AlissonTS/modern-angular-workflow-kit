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
import { CatalogClientService } from './catalog-client.service';
import { ProductDraft } from './catalog-product.model';

@Component({
  selector: 'catalog-product-editor',
  imports: [FormField, FormRoot],
  templateUrl: './product-editor.component.html',
  styleUrl: './product-editor.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProductEditorComponent {
  private readonly client = inject(CatalogClientService);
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
