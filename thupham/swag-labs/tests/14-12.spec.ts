import { test, expect, Page } from '@playwright/test';

test.describe('14-12 Swag Labs', () => {
  test('Level 1: Beginner login', async ({ page }) => {

    // 1. Verify login succeeds for standard_user: after login the URL contains inventory.html and the page title is Products.
    await page.goto('https://www.saucedemo.com');
    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('secret_sauce');
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page.getByTestId('title')).toHaveText('Products');

    // 2. Verify error is shown when the password is wrong: the error is exactly Epic sadface: Username and password do not match any user in this service.
    await page.goto('https://www.saucedemo.com');

    await page.getByTestId('username').fill('standard_user');
    await page.getByTestId('password').fill('abc_wrongpassword');
    await page.getByRole('button', { name: 'Login' }).click();

    await expect(page.locator('//h3[@data-test="error"]')).toHaveText('Epic sadface: Username and password do not match any user in this service');

   

  });
});