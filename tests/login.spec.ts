import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { getUserByName } from '../src/utils/testData';

let login: LoginPage;
let admin;

test.describe('Login feature', () => {
  test.beforeEach(async ({ page }) => {
    login = new LoginPage(page);
  });

  test('TC_LOGIN_001 - Successful login with valid credentials', async ({ page }) => {
    admin = getUserByName('valid_user')!;
    await login.goto();
    await login.submit(admin.username, admin.password);
    await expect(page).toHaveURL(/dashboard/);
  });

  test('TC_LOGIN_002 - Invalid password shows error', async ({ page }) => {
    admin = getUserByName('invalid_password')!;
    await login.goto();
    await login.submit(admin.username, admin.password);
    await expect(login.errorMessage()).toHaveText('Invalid credentials');
  });

  test('TC_LOGIN_003 - Empty password shows Required', async ({ page }) => {
    admin = getUserByName('empty_password')!;
    await login.goto();
    await login.submit(admin.username, admin.password);
    await expect(login.passwordRequired()).toBeVisible();
  });

  test('TC_LOGIN_004 - Invalid username shows error', async ({ page }) => {
    admin = getUserByName('invalid_username')!;
    await login.goto();
    await login.submit(admin.username, admin.password);
    await expect(login.errorMessage()).toHaveText('Invalid credentials');
  });

  test('TC_LOGIN_005 - Empty username shows Required', async ({ page }) => {
    admin = getUserByName('empty_username')!;
    await login.goto();
    await login.submit(admin.username, admin.password);
    await expect(login.passwordRequired()).toBeVisible();
  });
});