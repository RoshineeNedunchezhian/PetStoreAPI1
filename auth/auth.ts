import { APIRequestContext } from '@playwright/test';
import { UserService } from '../services/user-service';

export class Auth {
  private cachedToken: string | null = null;
  private readonly users: UserService;

  constructor(request: APIRequestContext) { this.users = new UserService(request); }

  async getToken(): Promise<string> {
    if (this.cachedToken) return this.cachedToken;

    // Petstore v2 returns a demo session string in `message`, not an OAuth JWT.
    const result = await this.users.login('testuser', 'test123');
    if (!result.data?.message) {
      throw new Error(`Petstore login did not return a session message (HTTP ${result.response.status()})`);
    }
    this.cachedToken = result.data.message;
    return this.cachedToken;
  }

  clearToken(): void { this.cachedToken = null; }
}