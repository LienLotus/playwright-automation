import { test, expect } from '@playwright/test';
import { LoginPage } from '../../src/pages/LoginPage';

test('PERF_LOGIN_001 - Login page load under threshold', async ({ page }) => {
  const start = Date.now();
  const login = new LoginPage(page);
  await login.goto();
  const loadTime = Date.now() - start;
  console.log(`Login page load time: ${loadTime} ms`);

  // Assert load under 5 seconds for demo purposes
  expect(loadTime).toBeLessThan(5000);
});