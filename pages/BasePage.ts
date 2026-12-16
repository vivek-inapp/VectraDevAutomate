import { expect, type Page } from '@playwright/test';

export class BasePage {
  constructor(public readonly page: Page) {}

  async goto(path: string): Promise<void> {
    await this.page.goto(path);
  }

  async waitForUrl(regex: RegExp, timeout = 30000): Promise<void> {
    await this.page.waitForURL(regex, { timeout });
  }

  async expectUrl(regex: RegExp, timeout = 30000): Promise<void> {
    await expect(this.page).toHaveURL(regex, { timeout });
  }
}
