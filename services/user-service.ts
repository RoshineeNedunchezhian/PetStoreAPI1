import { APIRequestContext } from '@playwright/test';
import { ApiClient } from '../http/client';
import { ENDPOINTS } from '../config/endpoints';
import { LoginResult, User } from '../models/user';

export class UserService {
  private readonly client: ApiClient;
  constructor(request: APIRequestContext) { this.client = new ApiClient(request); }

  createUser(user: User) {
    return this.client.send<User>('POST', ENDPOINTS.user.create.path, { body: user });
  }
  login(username: string, password: string) {
    return this.client.send<LoginResult>('GET', ENDPOINTS.user.login.path, {
      params: { username, password }
    });
  }
  findUser(username: string) {
    return this.client.send<User>('GET', ENDPOINTS.user.find.path(username));
  }
  deleteUser(username: string) {
    return this.client.send('DELETE', ENDPOINTS.user.delete.path(username));
  }
}