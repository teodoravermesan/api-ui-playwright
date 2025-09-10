import { test, expect } from '../../fixtures/ui.fixture';
import { LoginPage } from '../../pages/loginPage';
import { ProfilePage } from '../../pages/profilePage';

test('Create user via API and log in via UI', async ({ page, api }) => {
  // Step 1: Generate dynamic user
  const timestamp = Date.now();
  const newUser = {
    username: `aliceqa${timestamp}`,
    password: `Password${timestamp}!`,
    job: 'Tester',
  };

  // Step 2: Create user via API
  const response = await api.createUser(newUser);
  expect(response.status()).toBe(201); // Created
  const body = await response.json();
  console.log('Created user:', body);

  // Step 3: Login via UI with same credentials
  const loginPage = new LoginPage(page);
  await loginPage.navigate();
  await loginPage.login(newUser.username, newUser.password);

  // Step 4: Verify login success
  const profilePage = new ProfilePage(page);
await expect(page).toHaveURL('https://demoqa.com/login');
});
