import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class DashboardPage extends BasePage {
  readonly detailedQuoteButton: Locator;

  constructor(page: Page) {
    super(page);
    this.detailedQuoteButton = page.getByRole('button', { name: '+ Detailed Quote' });
  }

  async open(): Promise<void> {
    await this.goto(process.env.BASE_URL ? `${process.env.BASE_URL}/dashboard` : 'https://dev.vectrasmartquote.com/dashboard');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.detailedQuoteButton).toBeVisible({ timeout: 30000 });
  }

  async openAdmin(): Promise<void> {
    await this.goto(process.env.BASE_URL ? `${process.env.BASE_URL}/admin` : 'https://dev.vectrasmartquote.com/admin');
  }

  async createDetailedQuote(): Promise<void> {
    await this.detailedQuoteButton.click();
  }
}
