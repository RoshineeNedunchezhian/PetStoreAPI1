import { APIRequestContext } from '@playwright/test';
import { ApiClient } from '../http/client';
import { ENDPOINTS } from '../config/endpoints';
import { Pet, PetStatus } from '../models/pet';

export class PetService {
  private readonly client: ApiClient;
  constructor(request: APIRequestContext) { this.client = new ApiClient(request); }

  createPet(pet: Pet) { return this.client.send<Pet>('POST', ENDPOINTS.pet.create.path, { body: pet }); }
  findPet(id: number) { return this.client.send<Pet>('GET', ENDPOINTS.pet.find.path(id)); }
  updatePet(pet: Pet) { return this.client.send<Pet>('PUT', ENDPOINTS.pet.update.path, { body: pet }); }
  deletePet(id: number) { return this.client.send('DELETE', ENDPOINTS.pet.delete.path(id)); }
  findPetsByStatus(status: PetStatus) {
    return this.client.send<Pet[]>('GET', ENDPOINTS.pet.findByStatus.path, { params: { status } });
  }
}