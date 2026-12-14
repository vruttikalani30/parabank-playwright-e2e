import { Page, expect } from '@playwright/test';

export class OpenAccountPage {
  constructor(private page: Page) {}

  async openSavingsAccount(): Promise<string> {
    await this.page.click('a[href*="openaccount.htm"]');

    // The "from account" list is filled in by an API call, so wait for it
    await expect(this.page.locator('#fromAccountId option').first()).toBeAttached();

    await this.page.selectOption('#type', '1');
    await this.page.click('input[value="Open New Account"]');

    // The new account number also arrives a moment after the page changes
    const newAccount = this.page.locator('#newAccountId');
    await expect(newAccount).toHaveText(/\d+/, { timeout: 15000 });

    return (await newAccount.textContent())!.trim();
  }
}
