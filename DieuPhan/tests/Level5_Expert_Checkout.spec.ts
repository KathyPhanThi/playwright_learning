import { test } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'node:path';

import { LoginPage } from '../pageobjects/LoginPage';
import { ProductPage } from '../pageobjects/ProductPage';


dotenv.config({ path: path.resolve(__dirname, '../utils/.env.example') });

const usernameStandard = process.env.USER_STANDARD ?? '';
const password = process.env.USER_PASSWORD ?? '';
const first_name = 'First Name';
const last_name = 'Last Name';
const post_code = 'Zip/Postal Code';


test('Level 5 - Expert Checkout', async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Add_Cheapest_Product();
  await productPage.Add_Highest_Product();
  await productPage.Expert_Checkout();
 });

test('Level 5 - Validation for required fields: '+ first_name, async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Add_Cheapest_Product();
  await productPage.Required_Field(first_name);
});

test('Level 5 - Validation for required fields: '+ last_name, async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Add_Cheapest_Product();
  await productPage.Required_Field(last_name);
});

test('Level 5 - Validation for required fields: '+ post_code, async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Add_Cheapest_Product();
  await productPage.Required_Field(post_code);

});

test('Level 5 - Expert Cancel Checkout', async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Add_Cheapest_Product();
  await productPage.Add_Highest_Product();
  await productPage.Cancel_Checkout_Order();
 });