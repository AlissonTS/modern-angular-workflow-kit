import { provideHttpClient } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { Component } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { CatalogSearchStore } from './catalog-search.store';

@Component({ template: '', providers: [CatalogSearchStore] })
class StoreOwner {}

describe('CatalogSearchStore', () => {
  let http: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: [provideHttpClient(), provideHttpClientTesting()] });
    http = TestBed.inject(HttpTestingController);
  });

  afterEach(() => http.verify());

  it('cancels the old request and publishes only the current result', () => {
    const store = TestBed.createComponent(StoreOwner).debugElement.injector.get(CatalogSearchStore);

    store.search('desk');
    const first = http.expectOne('/api/products?q=desk');
    store.search('mug');
    expect(first.cancelled).toBe(true);
    expect(store.state()).toEqual({ kind: 'loading', query: 'mug' });

    const products = [{ id: 'travel-mug', name: 'Travel mug' }];
    http.expectOne('/api/products?q=mug').flush(products);
    expect(store.state()).toEqual({ kind: 'ready', query: 'mug', products });
    expect(store.resultCount()).toBe(1);
  });

  it('recovers from an HTTP error on retry, including an empty success', () => {
    const store = TestBed.createComponent(StoreOwner).debugElement.injector.get(CatalogSearchStore);

    store.search('mug');
    http.expectOne('/api/products?q=mug').flush(null, { status: 503, statusText: 'Unavailable' });
    expect(store.state()).toEqual({ kind: 'error', query: 'mug' });

    store.retry();
    http.expectOne('/api/products?q=mug').flush([]);
    expect(store.state()).toEqual({ kind: 'ready', query: 'mug', products: [] });
  });

  it('isolates state per owner and cancels pending work when an owner is destroyed', () => {
    const firstOwner = TestBed.createComponent(StoreOwner);
    const secondOwner = TestBed.createComponent(StoreOwner);
    const firstStore = firstOwner.debugElement.injector.get(CatalogSearchStore);
    const secondStore = secondOwner.debugElement.injector.get(CatalogSearchStore);

    firstStore.search('desk');
    const pending = http.expectOne('/api/products?q=desk');
    expect(secondStore.state()).toEqual({ kind: 'idle' });
    firstOwner.destroy();
    expect(pending.cancelled).toBe(true);

    secondStore.search('mug');
    http.expectOne('/api/products?q=mug').flush([{ id: 'travel-mug', name: 'Travel mug' }]);
    expect(secondStore.resultCount()).toBe(1);
  });
});
