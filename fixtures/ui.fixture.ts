import { test as base } from '@playwright/test';
import { ApiClient, createApiContext } from '../utils/apiClient';

type MyFixtures = {
  api: ApiClient;
};

export const test = base.extend<MyFixtures>({
  api: async ({}, use) => {
    const apiClient = await createApiContext(); // your API key
    await use(apiClient);
    await apiClient['api'].dispose();
  },
});

export { expect } from '@playwright/test';
