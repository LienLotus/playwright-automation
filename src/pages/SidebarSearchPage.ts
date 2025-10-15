import { Page, Locator } from '@playwright/test';

export class SidebarSearchPage {
  readonly page: Page;
  readonly searchIcon: Locator;
  readonly searchInput: Locator;
  readonly resultsList: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchIcon = page.locator('button[aria-label="Search"] , button:has(svg[role="img"])').first();
    this.searchInput = page.locator('input[placeholder*="Search"]');
    this.resultsList = page.locator('.oxd-main-menu-search-result, .oxd-main-menu nav');
  }

  async openSearch() {
    await this.searchInput.waitFor({ state: 'visible' });
    await this.searchInput.click();
  }

  async searchFor(text: string) {
    await this.searchInput.fill(text);
    await this.page.waitForTimeout(50);
  }

  async clickResult(name: string) {
    const result = this.page.locator(`.oxd-main-menu-item >> text=${name}`);
    await result.first().click();
  }

  async getResultList() {
    return this.resultsList;
  }
}