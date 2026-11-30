import { test, expect } from '@playwright/test';
import { PetService } from '../services/pet-service';
import { PetBuilder } from '../builders/pet-builder';
import { uniqueId } from './helpers';

test('creates a pet with valid details @smoke', async ({ request }) => {
  const pets = new PetService(request);
  const id = uniqueId();
  const result = await pets.createPet(PetBuilder.build(id, 'Milo'));
  expect(result.response.status()).toBe(200);
  expect(result.data?.id).toBe(id);
  expect(result.data?.name).toBe('Milo');
  await pets.deletePet(id);
});

test('returns the pet that was just created', async ({ request }) => {
  const pets = new PetService(request);
  const id = uniqueId();
  await pets.createPet(PetBuilder.build(id, 'Bruno'));
  try {
    const result = await pets.findPet(id);
    expect(result.response.status()).toBe(200);
    expect(result.data?.name).toBe('Bruno');
  } finally { await pets.deletePet(id); }
});

test('updates an existing pet name', async ({ request }) => {
  const pets = new PetService(request);
  const id = uniqueId();
  const pet = PetBuilder.build(id, 'Rocky');
  await pets.createPet(pet);
  try {
    pet.name = 'Rocky Updated';
    const result = await pets.updatePet(pet);
    expect(result.response.status()).toBe(200);
    expect(result.data?.name).toBe('Rocky Updated');
  } finally { await pets.deletePet(id); }
});

test('finds pets filtered by available status', async ({ request }) => {
  const pets = new PetService(request);
  const id = uniqueId();
  await pets.createPet(PetBuilder.build(id, 'Luna', 'available'));
  try {
    const result = await pets.findPetsByStatus('available');
    expect(result.response.status()).toBe(200);
    expect(Array.isArray(result.data)).toBeTruthy();
    expect(result.data?.some(pet => pet.id === id)).toBeTruthy();
  } finally { await pets.deletePet(id); }
});

test('deletes an existing pet successfully', async ({ request }) => {
  const pets = new PetService(request);
  const id = uniqueId();
  await pets.createPet(PetBuilder.build(id, 'Charlie'));
  const deleted = await pets.deletePet(id);
  expect([200, 204]).toContain(deleted.response.status());
  const lookup = await pets.findPet(id);
  expect(lookup.response.status()).toBe(404);
});