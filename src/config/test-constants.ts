export const AUTH_STORAGE_STATE = 'playwright/.auth/standard-user.json';
export const PRODUCTS_TO_ADD = 2;

export const API = {
  headers: { 'x-api-key': 'reqres-free-v1' },
  usersPath: '/api/users',
  existingUserId: 2,
  missingUserId: 23,
} as const;