import { defineConfig } from '@playwright/test';
import { ENV } from './config/environments';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  retries: process.env.CI ? 1 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: [
    ['list'],
    ['html', { outputFolder: 'reports', open: 'never' }]
  ],
  use: {
    baseURL: ENV.BASE_URL,
    extraHTTPHeaders: { Accept: 'application/json' },
    trace: 'retain-on-failure'
  },
  timeout: 30_000
});