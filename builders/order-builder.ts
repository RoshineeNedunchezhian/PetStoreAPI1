import { Order } from '../models/order';

export class OrderBuilder {
  static build(id: number, petId: number): Order {
    return { id, petId, quantity: 1, status: 'placed', complete: true };
  }
}