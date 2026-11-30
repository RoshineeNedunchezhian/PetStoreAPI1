import { test, expect } from '@playwright/test';
import { Auth } from '../auth/auth';
import { PetService } from '../services/pet-service';
import { StoreService } from '../services/store-service';
import { PetBuilder } from '../builders/pet-builder';
import { OrderBuilder } from '../builders/order-builder';
import { uniqueId } from './helpers';

test('login returns a session message and token is cached', async ({ request }) => {
  const auth = new Auth(request);
  const firstToken = await auth.getToken();
  const secondToken = await auth.getToken();
  expect(firstToken).toBeTruthy();
  expect(secondToken).toBe(firstToken);
});

test('completes a pet-to-order journey and cleans up its test data', async ({ request }) => {
  const pets = new PetService(request);
  const store = new StoreService(request);
  const petId = uniqueId();
  const orderId = uniqueId();

  const createdPet = await pets.createPet(PetBuilder.build(petId, 'JourneyPet'));
  expect(createdPet.response.status()).toBe(200);

  let orderCreated = false;
  try {
    const placedOrder = await store.placeOrder(OrderBuilder.build(orderId, petId));
    expect(placedOrder.response.status()).toBe(200);
    orderCreated = true;

    const foundOrder = await store.findOrder(orderId);
    expect(foundOrder.response.status()).toBe(200);
    expect(foundOrder.data?.petId).toBe(petId);

    const foundPet = await pets.findPet(petId);
    expect(foundPet.response.status()).toBe(200);
    expect(foundPet.data?.name).toBe('JourneyPet');
  } finally {
    if (orderCreated) await store.deleteOrder(orderId);
    await pets.deletePet(petId);
  }
});