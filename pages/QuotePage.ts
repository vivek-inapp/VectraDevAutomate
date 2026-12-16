import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class QuotePage extends BasePage {
  readonly detailedQuoteTitle: Locator;
  readonly quoteNameInput: Locator;
  readonly pickupLocationInput: Locator;
  readonly deliveryLocationInput: Locator;
  readonly basePriceInput: Locator;
  readonly continueButton: Locator;

  constructor(page: Page) {
    super(page);
    this.detailedQuoteTitle = page.getByText('Freight Quote Planner');
    this.quoteNameInput = page.getByLabel('Quote Name *');
    this.pickupLocationInput = page.getByPlaceholder('Enter Pickup Location');
    this.deliveryLocationInput = page.getByPlaceholder('Enter Delivery Location');
    this.basePriceInput = page.getByLabel(/Base Price/i);
    this.continueButton = page.getByRole('button', { name: /continue to cargo & equipment/i });
  }

  async open(): Promise<void> {
    await this.goto(`${process.env.BASE_URL || 'https://dev.vectrasmartquote.com/freightroute'}/quote`);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.detailedQuoteTitle).toBeVisible({ timeout: 30000 });
  }

  async createRoute(quoteName: string, pickupLocation: string, deliveryLocation: string): Promise<void> {
    await this.quoteNameInput.fill(quoteName);

    await this.pickupLocationInput.fill(pickupLocation);
    await this.pickupLocationInput.press('ArrowDown');
    await this.pickupLocationInput.press('Enter');

    await this.deliveryLocationInput.fill(deliveryLocation);
    await this.deliveryLocationInput.press('ArrowDown');
    await this.deliveryLocationInput.press('Enter');

    await expect(this.basePriceInput).toBeEnabled({ timeout: 30000 });
    await this.basePriceInput.fill('5.00');

    await expect(this.continueButton).toBeEnabled({ timeout: 30000 });
    await this.continueButton.click();
  }

  async addCargo(): Promise<void> {
    await this.page.getByRole('button', { name: 'Add', exact: true }).first().click();

    const cargoDialog = this.page.getByRole('dialog', { name: 'Add Cargo' });
    await expect(cargoDialog).toBeVisible({ timeout: 30000 });

    const loader = this.page.locator('.full-page-loader');
    await expect(loader).not.toBeVisible({ timeout: 30000 }).catch(() => undefined);

    await cargoDialog.locator('.p-dropdown').nth(0).click();
    await this.page.getByText('Agriculture Machinery', { exact: true }).last().click();

    await cargoDialog.locator('.p-dropdown').nth(1).click();
    await this.page.getByText(/Harver?ster/i).last().click();

    await cargoDialog.getByText('Declared Value of Cargo', { exact: false })
      .locator('xpath=following::input[1]').fill('10000');

    await cargoDialog.getByText(/Length \*/)
      .locator('xpath=following::input[1]').fill('8');
    await cargoDialog.getByText(/Width \*/)
      .locator('xpath=following::input[1]').fill('8');
    await cargoDialog.getByText(/Height \*/)
      .locator('xpath=following::input[1]').fill('8');

    await cargoDialog.getByText('Yes', { exact: true }).click();
    await cargoDialog.getByText('Drivable Cargo', { exact: true }).click();

    await cargoDialog.getByText(/Weight \*/)
      .locator('xpath=following::input[1]').fill('45000');
    await cargoDialog.getByText(/Qty \*/)
      .locator('xpath=following::input[1]').fill('1');

    await cargoDialog.getByRole('button', { name: 'Save Cargo', exact: true }).click();
    await expect(cargoDialog).not.toBeVisible({ timeout: 30000 });
  }

  async suggestTrailerAndVerifyCosts(): Promise<void> {
    const loader = this.page.locator('.full-page-loader');
    await expect(loader).not.toBeVisible({ timeout: 60000 }).catch(() => undefined);

    await this.page.getByRole('button', { name: 'Suggest Trailer', exact: true }).click();

    await expect(this.page.getByRole('button', { name: /trailer a.*recommended/i }).first())
      .toBeVisible({ timeout: 60000 });

    await this.page.getByRole('button', { name: /view cost breakdown/i }).click();

    const breakdown = this.page.getByRole('dialog', { name: /permit cost breakdown/i });
    await expect(breakdown).toBeVisible({ timeout: 30000 });

    for (const amount of ['$550', '$578.97', '$1,128.97']) {
      await expect(breakdown.getByText(amount, { exact: true }).first()).toBeVisible();
    }

    await breakdown.getByRole('button', { name: /close/i }).click();
  }

  async continueToServices(): Promise<void> {
    const continueButton = this.page.getByRole('button', { name: /continue to services/i });
    await expect(continueButton).toBeEnabled({ timeout: 30000 });
    await continueButton.click();

    await expect(this.page.getByRole('button', { name: /review quote/i }))
      .toBeVisible({ timeout: 30000 });
  }

  async reviewAndVerifyQuote(): Promise<void> {
    await this.page.getByRole('button', { name: /review quote/i }).click();

    await expect(this.page.getByText('$8,990.00', { exact: true }).first())
      .toBeVisible({ timeout: 60000 });

    for (const amount of ['$3,949.67', '$1,185.51', '$2,766.19', '$395.17', '$1,128.97', '$750.00', '$8,990.00']) {
      await expect(this.page.getByText(amount, { exact: true }).first()).toBeVisible();
    }

    await this.page.getByRole('button', { name: /generate quote/i }).click();

    const confirmation = this.page.getByRole('dialog', { name: /generate quote/i });
    await expect(confirmation).toBeVisible({ timeout: 30000 });
    await confirmation.getByRole('button', { name: /generate quote/i }).click();

    await expect(this.page.getByText('Success', { exact: true }).first())
      .toBeVisible({ timeout: 30000 });
  }
}
