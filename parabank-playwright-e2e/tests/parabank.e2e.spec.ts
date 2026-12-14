import { test, expect } from '@playwright/test';
import { generateUser } from '../utils/testData';
import { findTransactionByAmount } from '../utils/apiHelper';
import {
  RegisterPage,
  LoginPage,
  HomePage,
  OpenAccountPage,
  AccountsOverviewPage,
  TransferFundsPage,
  BillPayPage
} from '../pages';

test.describe('ParaBank end-to-end banking flow', () => {
  test('new customer opens an account, transfers funds and pays a bill @smoke', async ({ page }) => {
    const user = generateUser();
    const home = new HomePage(page);

    await page.goto('index.htm');
    await new RegisterPage(page).register(user);

    // Registration logs the user in, so log out and back in to test login itself
    await home.logout();
    await new LoginPage(page).login(user.username, user.password);
    await home.verifyGlobalMenu();

    const accountId = await new OpenAccountPage(page).openSavingsAccount();
    await new AccountsOverviewPage(page).verifyAccountVisible(accountId);

    await new TransferFundsPage(page).transferFunds(accountId, accountId, '10');
    await new BillPayPage(page).payBill(accountId, '5');

    // Check the bill payment through the API, using the logged-in session
    const response = await findTransactionByAmount(page.request, accountId, '5');
    expect(response.ok()).toBeTruthy();
    const transactions = await response.json();
    expect(transactions.length).toBeGreaterThan(0);
    expect(Number(transactions[0].amount)).toBe(5);
  });

  test('login is rejected with a wrong password', async ({ page }) => {
    await page.goto('index.htm');
    await page.fill('input[name="username"]', `nobody_${Date.now()}`);
    await page.fill('input[name="password"]', 'wrong');
    await page.click('input[value="Log In"]');
    await expect(page.locator('.error')).toBeVisible();
  });

  test('protected page is not available after logout', async ({ page }) => {
    const user = generateUser();
    await page.goto('index.htm');
    await new RegisterPage(page).register(user);
    await new HomePage(page).logout();

    await page.goto('overview.htm');
    await expect(page.locator('input[name="username"]')).toBeVisible();
  });
});
