import { test } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'node:path';

import { LoginPage } from '../pageobjects/LoginPage';
import { ProductPage } from '../pageobjects/ProductPage';


dotenv.config({ path: path.resolve(__dirname, '../utils/.env.example') });

const usernameStandard = process.env.USER_STANDARD ?? '';
const password = process.env.USER_PASSWORD ?? '';

test('Level 4 · Advanced: sorting, Price (low to high', async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Price_Sort('Price (low to high)');
 });

test('Level 4 · Advanced: sorting, Price (high to low)', async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Price_Sort('Price (high to low)');
});

test('Level 4 · Advanced: sorting, Name (A to Z)', async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Price_Sort('Name (A to Z)');
});


test('Level 4 · Advanced: sorting, Name (Z to A)', async ({ page }) => {
  test.setTimeout(180_000);

  const loginPage = new LoginPage(page);
  await loginPage.login(usernameStandard, password);

  const productPage = new ProductPage(page);
  await productPage.Price_Sort('Name (Z to A)');
  
});