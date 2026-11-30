export const ENV = {
  BASE_URL: process.env.API_BASE_URL ?? 'https://petstore.swagger.io/v2',
  API_KEY: process.env.API_KEY ?? 'special-key'
} as const;