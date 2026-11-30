import { test, expect } from '@playwright/test';
import { StoreService } from '../services/store-service';
import { OrderBuilder } from '../builders/order-builder';
import { uniqueId } from './helpers';

test('inventory counts are non-negative integers @smoke', async ({ request }) => {
  const store = new StoreService(request);
  const result = await store.inventory();
  expect(result.response.status()).toBe(200);
  expect(result.data).not.toBeNull();
  for (const count of Object.values(result.data ?? {})) {
    expect(Number.isInteger(count)).toBeTruthy();
    expect(count).toBeGreaterThanOrEqual(0);
  }
});

test('returns the order that was just placed', async ({ request }) => {
  const store = new StoreService(request);
  const id = uniqueId();
  const result = await store.placeOrder(OrderBuilder.build(id, 1));
  expect(result.response.status()).toBe(200);
  expect(result.data?.id).toBe(id);
  const found = await store.findOrder(id);
  expect(found.response.status()).toBe(200);
  expect(found.data?.petId).toBe(1);
  await store.deleteOrder(id);
});

test('finds an order by its ID', async ({ request }) => {
  const store = new StoreService(request);
  const id = uniqueId();
  await store.placeOrder(OrderBuilder.build(id, 1));
  try {
    const result = await store.findOrder(id);
    expect(result.response.status()).toBe(200);
    expect(result.data?.id).toBe(id);
  } finally { await store.deleteOrder(id); }
});

test('deletes an existing order', async ({ request }) => {
  const store = new StoreService(request);
  const id = uniqueId();
  await store.placeOrder(OrderBuilder.build(id, 1));
  const result = await store.deleteOrder(id);
  expect([200, 204]).toContain(result.response.status());
});