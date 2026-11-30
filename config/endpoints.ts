export const ENDPOINTS = {
  pet: {
    create: { method: 'POST', path: '/pet' },
    find: { method: 'GET', path: (id: number) => `/pet/${id}` },
    update: { method: 'PUT', path: '/pet' },
    delete: { method: 'DELETE', path: (id: number) => `/pet/${id}` },
    findByStatus: { method: 'GET', path: '/pet/findByStatus' }
  },
  store: {
    inventory: { method: 'GET', path: '/store/inventory' },
    placeOrder: { method: 'POST', path: '/store/order' },
    findOrder: { method: 'GET', path: (id: number) => `/store/order/${id}` },
    deleteOrder: { method: 'DELETE', path: (id: number) => `/store/order/${id}` }
  },
  user: {
    create: { method: 'POST', path: '/user' },
    login: { method: 'GET', path: '/user/login' },
    find: { method: 'GET', path: (username: string) => `/user/${encodeURIComponent(username)}` },
    delete: { method: 'DELETE', path: (username: string) => `/user/${encodeURIComponent(username)}` }
  }
} as const;

export type HttpMethod = 'GET' | 'POST' | 'PUT' | 'DELETE';

export function endpointPath(path: string | ((value: number | string) => string), value?: number | string): string {
  return typeof path === 'function' ? path(value!) : path;
}