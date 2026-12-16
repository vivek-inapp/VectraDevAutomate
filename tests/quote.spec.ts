import { test, expect } from '../fixtures/pageFixtures';
import users from '../test-data/users.json';

test.describe('Detailed Quote', () => {
  test.use({ storageState: 'auth/user.json' });

  test('creation of detailed quote', async ({ dashboardPage, quotePage }) => {
    await dashboardPage.open();
    await dashboardPage.expectLoaded();
    await dashboardPage.createDetailedQuote();

    await quotePage.expectLoaded();
    await quotePage.createRoute('Test Quote', 'Chicago, IL', 'New York, NY');

    await expect(quotePage.page).toHaveURL(/quote|cargo|equipment/i);
    await quotePage.addCargo();
    await quotePage.suggestTrailerAndVerifyCosts();
    await quotePage.continueToServices();
    await quotePage.reviewAndVerifyQuote();
  });
});
