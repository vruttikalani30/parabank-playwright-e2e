import { Page, expect } from '@playwright/test';

export class HomePage {
  constructor(private page: Page) {}

  async verifyGlobalMenu() {
    const menu = [
      'Open New Account',
      'Accounts Overview',
      'Transfer Funds',
      'Bill Pay',
      'Find Transactions'
    ];

    for (const item of menu) {
      await this.page.click(`a:has-text("${item}")`);
      // Pages contain hidden headings too, so check only the visible one
      await expect(this.page.getByRole('heading', { name: item }).first()).toBeVisible();
    }
  }

  async logout() {
    await this.page.click('a[href*="logout.htm"]');
    await expect(this.page.locator('input[name="username"]')).toBeVisible();
  }
}
