import { Page, Locator } from '@playwright/test';

export class ProfilePage {
  constructor(private page: Page) {}

  getUserNameElement() {
    return this.page.locator('[data-test="username"]');
  }
}
