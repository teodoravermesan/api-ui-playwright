import { test, expect } from '../../fixtures/ui.fixture';
import { TestData } from '../../utils/testData';

test.describe('Hybrid API-UI Tests', () => {
    let testData: TestData;
    
    test.beforeEach(async () => {
        testData = new TestData();
    });

    test('Create user via API and login via UI', async ({ page, apiClient, loginPage }) => {
        try {
            // Step 1: Generate test data
            const testUser = testData.generateTestUser();
            
            // Step 2: Create user via API
            const createResponse = await apiClient.createUser(testUser);
            expect(createResponse.status).toBe(201);
            expect(createResponse.data).toBeTruthy();
            
            // Step 3: Login with created user via UI
            await loginPage.navigate();
            await loginPage.login(testUser.userName, testUser.password);

            // Step 4: Verify successful login
            const userNameElement = await loginPage.getUserNameValue();
            await expect(userNameElement).toBeVisible({ timeout: 10000 });
            await expect(userNameElement).toHaveText(testUser.userName);

        } catch (error) {
            console.error('Test failed:', error);
            await page.screenshot({ path: `test-failure-${Date.now()}.png` });
            throw error;
        }
    });
});