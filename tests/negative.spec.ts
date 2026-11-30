import { test, expect } from '@playwright/test';
import { PetService } from '../services/pet-service';
import { StoreService } from '../services/store-service';
import { uniqueId } from './helpers';

test('returns 404 when a pet does not exist', async ({ request }) => {
  const result = await new PetService(request).findPet(uniqueId());
  expect(result.response.status()).toBe(404);
});

test('returns 404 when an order does not exist', async ({ request }) => {
  const result = await new StoreService(request).findOrder(uniqueId());
  expect(result.response.status()).toBe(404);
});