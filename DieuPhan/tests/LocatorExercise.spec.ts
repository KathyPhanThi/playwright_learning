import { test, expect } from '@playwright/test';

test.only('Locator Exercises', async ({ page }) => {
  const username = 'standard_user';
  const password = 'secret_sauce';
  const email = 'kathyphan'+ new Date().getTime() +'@gmail.com';

  await page.goto('https://www.saucedemo.com/');
/*
  if (await page.getByRole('button', { name: 'Consent' }).isVisible()) {
   await page.getByRole('button', { name: 'Consent' }).click();}
*/
  await expect(page.getByText('Swag Labs', { exact: true })).toBeVisible();

  await page.getByTestId('user-name').fill(username);
  await page.getByTestId('password').fill(password);
  await page.getByTestId('login-button').click();

    await expect(
    page.getByText('Products', { exact: true })
  ).toBeVisible();



});
