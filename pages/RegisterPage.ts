import { Page, expect } from '@playwright/test';
import { User } from '../utils/testData';

export class RegisterPage {
  constructor(private page: Page) {}

  async register(user: User) {
    await this.page.click('a[href*="register.htm"]');

    await this.page.fill('input[name="customer.firstName"]', user.firstName);
    await this.page.fill('input[name="customer.lastName"]', user.lastName);
    await this.page.fill('input[name="customer.address.street"]', user.address);
    await this.page.fill('input[name="customer.address.city"]', user.city);
    await this.page.fill('input[name="customer.address.state"]', user.state);
    await this.page.fill('input[name="customer.address.zipCode"]', user.zip);
    await this.page.fill('input[name="customer.phoneNumber"]', user.phone);
    await this.page.fill('input[name="customer.ssn"]', user.ssn);
    await this.page.fill('input[name="customer.username"]', user.username);
    await this.page.fill('input[name="customer.password"]', user.password);
    await this.page.fill('input[name="repeatedPassword"]', user.password);

    await this.page.click('input[value="Register"]');

    // The public demo server can be slow, so allow extra time here
    await expect(
      this.page.locator('text=Your account was created successfully')
    ).toBeVisible({ timeout: 15000 });
  }
}
