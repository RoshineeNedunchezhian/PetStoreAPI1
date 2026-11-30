import { APIRequestContext } from '@playwright/test';
import { ApiClient } from '../http/client';
import { ENDPOINTS } from '../config/endpoints';
import { Order } from '../models/order';

export class StoreService {
  private readonly client: ApiClient;
  constructor(request: APIRequestContext) { this.client = new ApiClient(request); }

  async inventory() {
    const result = await this.client.send<Record<string, number>>('GET', ENDPOINTS.store.inventory.path);
    return result;
  }
  placeOrder(order: Order) {
    return this.client.send<Order>('POST', ENDPOINTS.store.placeOrder.path, { body: order });
  }
  findOrder(id: number) {
    return this.client.send<Order>('GET', ENDPOINTS.store.findOrder.path(id));
  }
  deleteOrder(id: number) {
    return this.client.send('DELETE', ENDPOINTS.store.deleteOrder.path(id));
  }
}