import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { describe, expect, it } from 'vitest';
import { ProductEditorComponent } from './product-editor.component';

describe('ProductEditorComponent', () => {
  it('shows a product load failure and opens the editor after retry', async () => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    const http = TestBed.inject(HttpTestingController);
    const fixture = TestBed.createComponent(ProductEditorComponent);
    fixture.componentRef.setInput('productId', 'desk-lamp');
    fixture.detectChanges();
    TestBed.tick();

    const request = { method: 'GET', url: '/api/products/desk-lamp' };
    http.expectOne(request).flush(null, { status: 503, statusText: 'Unavailable' });
    await fixture.whenStable();
    fixture.detectChanges();

    const editor: HTMLElement = fixture.nativeElement;
    expect(editor.querySelector('[role="alert"]')?.textContent).toContain('Could not load the product');
    expect(editor.querySelector('form')).toBeNull();
    const retry = editor.querySelector<HTMLButtonElement>('button');
    expect(retry?.textContent).toBe('Retry');
    retry!.click();
    TestBed.tick();
    http.expectOne(request).flush({ id: 'desk-lamp', name: 'Desk lamp' });
    await fixture.whenStable();
    fixture.detectChanges();

    expect(editor.querySelector('[role="alert"]')).toBeNull();
    expect(editor.querySelector<HTMLInputElement>('#product-name')?.value).toBe('Desk lamp');
    http.verify();
  });
});
