import { test, expect, Page } from '@playwright/test';
async function addToCart(page: Page, name: string) {
  const card = page
    .getByTestId('inventory-item')
    .filter({ hasText: name }).getByRole('button', { name: 'Add to cart' }).click();
}

test('End to end order', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Swag Labs/);
  await page.getByTestId('username').fill('standard_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('login-button').click();

  await expect(page.getByTestId('title')).toHaveText('Products');

  //add 2 products to cart
  await addToCart(page, 'Sauce Labs Backpack');
  await addToCart(page, 'Sauce Labs Onesie');

  //check cart badge
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');
  
  //check cart
  await page.getByTestId('shopping-cart-link').click();
  await expect(page.getByTestId('title')).toHaveText('Your Cart');

  await expect(page.getByTestId('inventory-item-name')).toHaveText([
      'Sauce Labs Onesie'
      ,'Sauce Labs Backpack'
  ]);

  //checkout
  await page.getByTestId('checkout').click();
  await expect(page.getByTestId('title')).toHaveText('Checkout: Your Information');
  await page.getByTestId('firstName').fill('Thai');
  await page.getByTestId('lastName').fill('Tho');
  await page.getByTestId('postalCode').fill('1234');

  await page.getByTestId('continue').click();
//check total
  await expect(page.getByTestId('subtotal-label')).toContainText('37.98');
  await expect(page.getByTestId('tax-label')).toContainText('3.04');
  await expect(page.getByTestId('total-label')).toContainText('41.02');

  await page.getByTestId('finish').click();

  await expect(page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
});

// test('get started link', async ({ page }) => {
//   await page.goto('https://playwright.dev/');

//   // Click the get started link.
//   await page.getByRole('link', { name: 'Get started' }).click();

//   // Expects page to have a heading with the name of Installation.
//   await expect(page.getByRole('heading', { name: 'Installation' })).toBeVisible();
// });
