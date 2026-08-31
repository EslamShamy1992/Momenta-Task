import { expect, test } from '@playwright/test';
import { API } from '../../src/config/test-constants';
import { createApiUser } from '../../src/data/test-data';

test.describe('ReqRes users API', () => {
  test('creates a user and validates the response contract', async ({ request }) => {
    const response = await request.post(API.usersPath, {
      headers: API.headers,
      data: createApiUser(),
    });

    expect(response.status()).toBe(201);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toMatchObject({
      name: expect.any(String),
      job: expect.any(String),
      id: expect.any(String),
      createdAt: expect.any(String),
    });
  });

  test('retrieves an existing user and validates its fields', async ({ request }) => {
    const response = await request.get(`${API.usersPath}/${API.existingUserId}`, { headers: API.headers });

    expect(response.status()).toBe(200);
    expect(response.headers()['content-type']).toContain('application/json');
    expect(await response.json()).toMatchObject({
      data: {
        id: 2,
        email: expect.stringMatching(/@/),
        first_name: expect.any(String),
        last_name: expect.any(String),
        avatar: expect.stringMatching(/^https?:\/\//),
      },
      support: { url: expect.stringMatching(/^https?:\/\//), text: expect.any(String) },
    });
  });

  test('updates a user and confirms the submitted values', async ({ request }) => {
    const updatedUser = createApiUser();
    const response = await request.put(`${API.usersPath}/${API.existingUserId}`, {
      headers: API.headers,
      data: updatedUser,
    });

    expect(response.status()).toBe(200);
    expect(await response.json()).toMatchObject({ ...updatedUser, updatedAt: expect.any(String) });
  });

  test('deletes a user with the expected no-content response', async ({ request }) => {
    const response = await request.delete(`${API.usersPath}/${API.existingUserId}`, { headers: API.headers });

    expect(response.status()).toBe(204);
  });

  test('returns a structured not-found response for an unknown user', async ({ request }) => {
    const response = await request.get(`${API.usersPath}/${API.missingUserId}`, { headers: API.headers });

    expect(response.status()).toBe(404);
    expect(await response.json()).toMatchObject({});
  });
});