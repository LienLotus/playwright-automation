import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly username: Locator;
  readonly password: Locator;
  readonly loginButton: Locator;
  readonly error: Locator;
  readonly pwdRequired: Locator;
  readonly profileName: Locator;

  constructor(page: Page) {
    this.page = page;
    this.username = page.locator('input[name="username"]');
    this.password = page.locator('input[name="password"]');
    this.loginButton = page.locator('button[type="submit"]');
    this.error = page.locator('.oxd-alert-content-text');
    this.pwdRequired = page.locator('span:has-text("Required")');
    this.profileName = page.locator('.oxd-userdropdown-name');
  }

  async submit(username: string, password: string) {
    await this.username.fill(username);
    await this.password.fill(password);
    await this.loginButton.click();
  }

  async goto() {
    await this.page.goto('/');
  }

  errorMessage() {
    return this.error;
  }

  passwordRequired() {
    return this.pwdRequired;
  }

  getProfileName() {
    return this.profileName;
  }
}