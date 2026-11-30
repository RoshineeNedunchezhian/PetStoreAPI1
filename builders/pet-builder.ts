import { Pet, PetStatus } from '../models/pet';

export class PetBuilder {
  static build(id: number, name: string, status: PetStatus = 'available'): Pet {
    return {
      id, name, photoUrls: [], status,
      category: { id: 1, name: 'Dogs' },
      tags: []
    };
  }
}