import { test, expect, request } from '@playwright/test';

// Demo test
test('API call with authentication', async ({ request }) => {
  const loginResponse = await request.post(`${process.env.BASE_URL}/web/index.php/auth/validate`, {
    form: {
      username: process.env.USERNAME as string,
      password: process.env.PASSWORD as string
    }
  });
});