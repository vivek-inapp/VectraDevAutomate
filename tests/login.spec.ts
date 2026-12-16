import { test, expect } from '../fixtures/pageFixtures';

test.describe('Login page', () => {
  test('user can login with valid credentials', async ({ loginPage, dashboardPage }) => {
    const email = process.env.VALID_EMAIL;
    const password = process.env.VALID_PASSWORD;
    test.skip(!email || !password, 'Set VALID_EMAIL and VALID_PASSWORD in .env to run this test.');

    await loginPage.open();
    await loginPage.expectLoginPage();
    await loginPage.login(email!, password!);
    await dashboardPage.expectLoaded();
  });

  test('login page loads successfully', async ({ loginPage }) => {
    await loginPage.open();
    await loginPage.expectLoginPage();
    await expect(loginPage.page).toHaveTitle(/Vectra Pricing Tool/);
  });
});
