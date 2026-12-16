import { test, expect } from '../fixtures/pageFixtures';

test.describe('Admin module', () => {
  test.use({ storageState: 'auth/user.json' });

  test('admin dashboard loads', async ({ adminPage }) => {
    await adminPage.open();
    await adminPage.expectLoaded();
  });

  test('admin can add a user', async ({ adminPage }) => {
    await adminPage.open();
    await adminPage.expectLoaded();
    await adminPage.addUser('John', 'john.doe@example.com', 'User');
  });

test('admin can add geography', async ({ adminPage }) => {
    await adminPage.open();
    await adminPage.expectLoaded();
    await adminPage.addGeography();
  }
);

});
