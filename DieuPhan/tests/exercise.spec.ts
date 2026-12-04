import { test, expect } from '@playwright/test';

test('has title', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Automation Exercise/);
});

test.only('Test Case 1: Register User', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');
 // Expect a title to have a substring.
  await expect(page).toHaveTitle(/Automation Exercise/);

  /*
  // Wait for the page to load completely
  const signupLink = page.getByRole('link', {
  name: 'Signup / Login',
  exact: true,
});

await expect(signupLink).toBeVisible();
await signupLink.click();
await expect(
  page.getByRole('heading', { name: 'New User Signup!' })
).toBeVisible();
*/

  await page.goto('https://www.automationexercise.com/login');
  await page.getByRole('button', { name: 'Consent' }).click();

  await expect(
    page.getByRole('heading', { name: 'New User Signup!' })
  ).toBeVisible();

 // await page.getByRole('link', { name: 'Signup / Login' }).click();
 // await page.getByRole('heading', { name: 'New User Signup!' }).click();
  await page.locator('[name="name"]').fill('KathyPhan');
  await page.locator('form[action="/signup"] [name="email"]').fill('kathyphan'+ new Date().getTime() +'@gmail.com');
  await page.locator('form[action="/signup"] button[type="submit"]').click();
  await page.locator('#id_gender2').check();
  await page.locator('#password').fill('PW123456');
  
  await page.locator('div').filter({ hasText: 'Enter Account Information' }).nth(1).click();
  await page.locator('#days').selectOption('12');
  await page.locator('#months').selectOption('7');
  await page.locator('#years').selectOption('2010');

  await page.locator('#newsletter').check();
  await page.locator('#first_name').fill('Dieu');
  await page.locator('#last_name').fill('Phan');
  await page.locator('#address1').fill('Address 1234');
  await page.locator('#country').selectOption('United States');
  await page.locator('#state').fill('Binh Tan');
  await page.locator('#city').fill('HCM');
  await page.locator('#zipcode').fill('084');
  await page.locator('#mobile_number').fill('123456789');
  await page.getByRole('button', { name: 'Create Account' }).click();
  await expect(page.getByText('Account Created!')).toBeVisible();
  await page.getByRole('link', { name: 'Continue' }).click();
  
  await page.goto('https://www.automationexercise.com/');
  //await page.locator('iframe[name="aswift_2"]').contentFrame().getByRole('button', { name: 'Close ad' }).click();
await expect(
  page.getByText('Logged in as KathyPhan', { exact: true })
).toBeVisible();

//  await page.getByRole('button', { name: 'Consent' }).click();

//await page.getByRole('link', { name: 'Delete Account' }).click();
/*
await expect(
  page.getByRole('heading', { name: 'Account Deleted!', exact: true })
).toBeVisible();

await page.getByRole('link', { name: 'Continue', exact: true }).click();

*
  /*
await page.goto('https://www.automationexercise.com/');

await Promise.all([
  page.waitForURL(/\/delete_account$/, { timeout: 15_000 }),
  page.getByRole('link', { name: 'Delete Account', exact: true }).click(),
]);

await expect(
  page.locator('[data-qa="account-deleted"]')
).toBeVisible();

await page.getByRole('link', { name: 'Continue', exact: true }).click();
*/

});
