import { test, expect } from '@playwright/test';

// Final challenge - Test A: Swag Labs order as performance_glitch_user
// Uses baseURL (saucedemo.com) and testIdAttribute (data-test) from playwright.config.ts
test('Test A: Swag Labs order as performance_glitch_user', async ({ page }) => {
  // 1. Go to the login page, fill username and password, submit with Enter
  await page.goto('/');
  await page.getByTestId('username').fill('performance_glitch_user');
  await page.getByTestId('password').fill('secret_sauce');
  await page.getByTestId('password').press('Enter');

  // 2. Verify the inventory URL (the login is slow, so raise the timeout)
  await expect(page).toHaveURL(/inventory\.html/, { timeout: 10000 });

  // 3. Sort by Price (low to high) and add the cheapest product to the cart
  await page.getByTestId('product-sort-container').selectOption('lohi');
  const cheapest = page.getByTestId('inventory-item').first();
  await expect(cheapest.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Onesie');
  await cheapest.getByRole('button', { name: 'Add to cart' }).click();

  // 4. Reload and verify the cart badge is still 1
  await page.reload();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

  // 5. Complete checkout and verify "Thank you for your order!"
  await page.getByTestId('shopping-cart-link').click();
  await page.getByTestId('checkout').click();
  await page.getByTestId('firstName').fill('San');
  await page.getByTestId('lastName').fill('Nguyen');
  await page.getByTestId('postalCode').fill('12345');
  await page.getByTestId('continue').click();
  await page.getByTestId('finish').click();
  await expect(page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();

  // 6. Use goBack() once and verify where you land: the previous page, checkout overview (step two)
  await page.goBack();
  await expect(page).toHaveURL(/checkout-step-two\.html/);
});
