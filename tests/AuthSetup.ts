import { test } from '@playwright/test';
import path from 'path';

const authFile = path.join(__dirname, '..', 'auth', 'user.json');

test('authenticate user and save storage state', async ({ page }) => {
  const email = process.env.VALID_EMAIL;
  const password = process.env.VALID_PASSWORD;

  if (!email || !password) {
    throw new Error('Set VALID_EMAIL and VALID_PASSWORD in .env before running authenticated tests.');
  }

  await page.goto(`${process.env.BASE_URL || 'https://dev.vectrasmartquote.com'}/login`);
  await page.getByPlaceholder('eg:admin@heavyhaul.com').fill(email);
  await page.getByPlaceholder('••••••••').fill(password);
  await page.getByRole('button', { name: 'Sign in to Dashboard' }).click();
  await page.waitForURL(/.*(dashboard|quotes).*/i, { timeout: 30000 }).catch(() => undefined);
  await page.context().storageState({ path: authFile });
});
