import { test, expect } from '@playwright/test';
import * as dotenv from 'dotenv';
import * as path from 'node:path';

import { LoginPage } from '../pageobjects/LoginPage';

dotenv.config({ path: path.resolve(__dirname, '../utils/.env.example') });

test.only('Locator Exercises', async ({ page }) => {

  const loginPage = new LoginPage(page);

  const username = process.env.USER_STANDARD ?? '';
  const password = process.env.USER_PASSWORD ?? '';

  await loginPage.login(username, password);

});
