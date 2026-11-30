import { APIRequestContext, APIResponse } from '@playwright/test';
import { ENV } from '../config/environments';
import { logger } from '../support/logger';
import { HttpMethod } from '../config/endpoints';

type RequestOptions = {
  body?: unknown;
  params?: Record<string, string | number>;
  token?: string;
};

export class ApiClient {
  constructor(private readonly request: APIRequestContext) {}

  async send<T = unknown>(
    method: HttpMethod,
    path: string,
    options: RequestOptions = {}
  ): Promise<{ response: APIResponse; data: T | null }> {
    const startedAt = Date.now();
    const headers: Record<string, string> = { api_key: ENV.API_KEY };
    if (options.token) headers.Authorization = `Bearer ${options.token}`;

    const response = await this.request.fetch(`${ENV.BASE_URL}${path}`, {
      method,
      headers,
      data: options.body,
      params: options.params
    });

    const duration = Date.now() - startedAt;
    logger.info(`${method} ${path} -> ${response.status()} (${duration} ms)`);

    let data: T | null = null;
    const contentType = response.headers()['content-type'] ?? '';
    if (contentType.includes('application/json')) {
      try { data = await response.json() as T; } catch { data = null; }
    }
    return { response, data };
  }
}