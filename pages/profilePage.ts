import { Page, Locator } from '@playwright/test';

export class ProfilePage {
  constructor(private page: Page) {}

  get welcomeMessage(): Locator {
    return this.page.locator('.main-header');
  }
}
