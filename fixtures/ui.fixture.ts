import { test as base } from '@playwright/test';
import { ApiClient } from '../utils/apiClient';
import { LoginPage } from '../pages/loginPage';

type Fixtures = {
  apiClient: ApiClient;
  loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
  apiClient: async ({ request }, use) => {
    const apiClient = new ApiClient(request);
    await use(apiClient);
  },
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  }
});

export { expect } from '@playwright/test';
