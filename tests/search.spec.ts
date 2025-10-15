import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { SidebarSearchPage } from '../src/pages/SidebarSearchPage';
import { getUserByName } from '../src/utils/testData';

let search: SidebarSearchPage;
let admin;

test.describe('Sidebar Search feature', () => {
  test.beforeEach(async ({ page }) => {
    const login = new LoginPage(page);
    search = new SidebarSearchPage(page);
    admin = getUserByName('valid_user')!;
    await login.goto();
    await login.submit(admin.username, admin.password);
  });

  test('TC_SEARCH_001 - Search for Admin and navigate', async ({ page }) => {
    await search.openSearch();
    await search.searchFor('Admin');
    await search.clickResult('Admin');
    await expect(page).toHaveURL(/admin/);
  });

  test('TC_SEARCH_002 - Search for non-existent item shows no results', async ({ page }) => {
    await search.openSearch();
    await search.searchFor('NoSuchMenuItem');
    await expect(search.resultsList).toBeHidden();
  });
});