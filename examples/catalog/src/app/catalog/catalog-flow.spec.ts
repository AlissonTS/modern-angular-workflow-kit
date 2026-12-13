import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { NavigationEnd, Router, provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { filter, firstValueFrom } from 'rxjs';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { routes } from '../app.routes';
import { CatalogSearchPageComponent } from './catalog-search-page.component';
import { ProductEditPageComponent } from './product-edit-page.component';

describe('catalog routes and editing', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter(routes), provideHttpClient(), provideHttpClientTesting()],
    });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('loads a deep-linked query and reacts to a query change on the same page', async () => {
    const harness = await RouterTestingHarness.create();
    const firstPage = await harness.navigateByUrl(
      '/catalog?q=desk&view=list',
      CatalogSearchPageComponent,
    );
    const oldRequest = http.expectOne('/api/products?q=desk');

    const search = field(harness, '#catalog-query');
    expect(search.value).toBe('desk');
    enter(search, 'mug');
    submitForm(harness);
    await harness.fixture.whenStable();

    expect(oldRequest.cancelled).toBe(true);
    const router = TestBed.inject(Router);
    const url = router.parseUrl(router.url);
    expect(url.queryParams).toEqual({ q: 'mug', view: 'list' });
    expect(harness.routeDebugElement?.componentInstance).toBe(firstPage);
    http.expectOne('/api/products?q=mug').flush([{ id: 'travel-mug', name: 'Travel mug' }]);
    harness.detectChanges();
    const editButton = harness.routeNativeElement?.querySelector('catalog-result-list button');
    expect(editButton).toBeInstanceOf(HTMLButtonElement);
    expect(editButton?.textContent).toContain('Edit Travel mug');
    const navigation = firstValueFrom(router.events.pipe(filter((event) => event instanceof NavigationEnd)));
    (editButton as HTMLButtonElement).click();
    await navigation;
    await loadProduct(harness, 'travel-mug', 'Travel mug');
    expect(router.url).toBe('/catalog/travel-mug?q=mug&view=list');
  });

  it('shows a search failure and retries the query in the URL', async () => {
    const harness = await RouterTestingHarness.create('/catalog?q=desk');
    http.expectOne('/api/products?q=desk').flush(null, { status: 503, statusText: 'Unavailable' });
    harness.detectChanges();

    const page = harness.routeNativeElement!;
    expect(page.querySelector('[role="alert"]')?.textContent).toContain('Could not load products');
    const retry = page.querySelector<HTMLButtonElement>('button[type="button"]');
    expect(retry?.textContent).toBe('Retry');
    retry!.click();
    http.expectOne('/api/products?q=desk').flush([{ id: 'desk-lamp', name: 'Desk lamp' }]);
    harness.detectChanges();

    expect(page.querySelector('[role="alert"]')).toBeNull();
    expect(page.querySelector('[role="status"]')?.textContent).toContain('Results: 1');
    expect(page.querySelector('catalog-result-list button')?.textContent).toContain('Edit Desk lamp');
    expect(TestBed.inject(Router).url).toBe('/catalog?q=desk');
  });

  it('starts a fresh editor when the route ID changes and cancels the previous write', async () => {
    const harness = await RouterTestingHarness.create();
    const firstPage = await harness.navigateByUrl(
      '/catalog/desk-lamp?q=desk',
      ProductEditPageComponent,
    );
    await loadProduct(harness, 'desk-lamp', 'Desk lamp');

    enter(field(harness, '#product-name'), 'Unsaved lamp');
    submitForm(harness);
    const pending = http.expectOne({ method: 'PUT', url: '/api/products/desk-lamp' });

    const secondPage = await harness.navigateByUrl(
      '/catalog/travel-mug?q=desk',
      ProductEditPageComponent,
    );
    expect(secondPage).toBe(firstPage);
    expect(pending.cancelled).toBe(true);
    await loadProduct(harness, 'travel-mug', 'Travel mug');

    expect(field(harness, '#product-name').value).toBe('Travel mug');
    expect(harness.routeNativeElement?.querySelector('a')?.getAttribute('href')).toBe(
      '/catalog?q=desk',
    );
  });

  it('retains a failed draft, ignores a duplicate submission, and accepts a retry', async () => {
    const harness = await RouterTestingHarness.create('/catalog/desk-lamp');
    await loadProduct(harness, 'desk-lamp', 'Desk lamp');

    const name = field(harness, '#product-name');
    enter(name, 'New lamp');
    submitForm(harness);
    const first = http.expectOne({ method: 'PUT', url: '/api/products/desk-lamp' });
    expect(first.request.body).toEqual({ name: 'New lamp' });
    submitForm(harness);
    http.expectNone({ method: 'PUT', url: '/api/products/desk-lamp' });
    first.flush(null, { status: 503, statusText: 'Unavailable' });
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(name.value).toBe('New lamp');
    expect(harness.routeNativeElement?.querySelector('[role="alert"]')?.textContent).toContain(
      'Could not save the product',
    );

    submitForm(harness);
    const retry = http.expectOne({ method: 'PUT', url: '/api/products/desk-lamp' });
    expect(retry.request.body).toEqual({ name: 'New lamp' });
    retry.flush({ id: 'desk-lamp', name: 'New Lamp' });
    await harness.fixture.whenStable();
    harness.detectChanges();

    expect(name.value).toBe('New Lamp');
    expect(harness.routeNativeElement?.querySelector('[role="alert"]')).toBeNull();
    expect(harness.routeNativeElement?.querySelector('[role="status"]')?.textContent).toContain(
      'Product saved',
    );
  });

  it('shows an associated error for a whitespace-only name and sends no write', async () => {
    const harness = await RouterTestingHarness.create('/catalog/desk-lamp');
    await loadProduct(harness, 'desk-lamp', 'Desk lamp');

    const name = field(harness, '#product-name');
    enter(name, '  ');
    submitForm(harness);
    await harness.fixture.whenStable();
    harness.detectChanges();

    http.expectNone({ method: 'PUT', url: '/api/products/desk-lamp' });
    expect(name.getAttribute('aria-describedby')).toBe('product-name-errors');
    expect(harness.routeNativeElement?.querySelector('#product-name-errors')?.textContent)
      .toContain('Enter a product name');
  });

  async function loadProduct(harness: RouterTestingHarness, id: string, name: string): Promise<void> {
    TestBed.tick();
    http.expectOne({ method: 'GET', url: `/api/products/${id}` }).flush({ id, name });
    await harness.fixture.whenStable();
    harness.detectChanges();
  }
});

function field(harness: RouterTestingHarness, selector: string): HTMLInputElement {
  const input = harness.routeNativeElement?.querySelector<HTMLInputElement>(selector);
  if (!input) throw new Error(`Expected an input matching ${selector}`);
  return input;
}

function enter(input: HTMLInputElement, value: string): void {
  input.value = value;
  input.dispatchEvent(new Event('input', { bubbles: true }));
}

function submitForm(harness: RouterTestingHarness): void {
  const form = harness.routeNativeElement?.querySelector('form');
  if (!form) throw new Error('Expected an active form');
  form.dispatchEvent(new SubmitEvent('submit', { bubbles: true, cancelable: true }));
}
