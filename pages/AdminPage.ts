import { expect, type Locator, type Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class AdminPage extends BasePage {
  readonly addNewButton: Locator;
  readonly nameInput: Locator;
  readonly emailInput: Locator;
  readonly roleDropdown: Locator;
  readonly addUserButton: Locator;

  readonly geographyMenu: Locator;
  readonly regionDropdown: Locator;
  readonly jurisdictionCodeInput: Locator;
  readonly saveButton: Locator;

  constructor(page: Page) {
    super(page);

    /*ADD NEW USER*/
    this.addNewButton = page.getByRole('button', { name: /add new/i });
    this.nameInput = page.getByPlaceholder('Enter name');
    this.emailInput = page.getByPlaceholder('Enter email address');
    this.roleDropdown = page.locator('.admin-user-modal__dropdown');
    this.addUserButton = page.getByRole('button', { name: /add user/i });

    /*ADD NEW GEOGRPAHY*/
    this.geographyMenu = page.getByRole('button', { name: /geography/i });
    this.addNewButton = page.getByRole('button', { name: /add new/i });
    this.regionDropdown = page.locator('div[role="button"][aria-label="Select region"]');
    this.jurisdictionCodeInput = page.getByPlaceholder('Enter jurisdiction code');
    this.saveButton = page.getByRole('button', { name: /save/i });
  }

  async open(): Promise<void> {
    await this.goto(`${process.env.BASE_URL || 'https://dev.vectrasmartquote.com'}/admin`);
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/\/admin/i, { timeout: 30000 });
    await expect(
      this.page.getByRole('heading', { name: /Admin Module|Admin Console|Admin/i })
    ).toBeVisible({ timeout: 30000 });
  }

  async addUser(name: string, email: string, role: string): Promise<void> {
    await this.addNewButton.click();
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.roleDropdown.click();
    await this.page.locator('.p-dropdown-item-label', { hasText: role }).click();
    await this.addUserButton.click();
  }

async addGeography(region: string = 'North', jurisdictionCode: string = 'Test'): Promise<void> {
    await this.geographyMenu.click();
    await this.addNewButton.click();
    await this.regionDropdown.click();
    await this.page.locator('.p-dropdown-panel').getByText(region, { exact: true }).click();
    await this.jurisdictionCodeInput.fill('CT');
    await this.saveButton.click();
    /*Reversal of the above steps to maintain the state of the application after adding a geography*/
    await this.addNewButton.click();
    await this.regionDropdown.click();
    await this.page.locator('li[role="option"]').filter({ hasText: region }).first().click();
    await this.jurisdictionCodeInput.fill('CT');
    await this.saveButton.click();
}
}
