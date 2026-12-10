import { Page, expect } from '@playwright/test';

const selectors = {


  username: ['input[placeholder=\'Username\']', 'input[id=\'user-name\']', 'input[name=\'user-name\']'],
  password: ['input[placeholder=\'Password\']', 'input[id=\'password\']', 'input[name=\'password\']'],
  loginButton: ['xpath=//input[@class=\'submit-button btn_action\']']

};

export class LoginPage {
  constructor(public page: Page) { }

  async login(username: string, password: string) {
    const baseUrl = process.env.BASE_URL || 'https://www.saucedemo.com/';
    await this.page.goto(baseUrl);
    await expect(this.page.getByText('Swag Labs', { exact: true })).toBeVisible();

    await fillFirst(this.page, selectors.username, username);
    await fillFirst(this.page, selectors.password, password);

    // Wait for the login button to be visible before clicking
    const loginButtonLocator = this.page.locator(selectors.loginButton.join(', '));
    await expect(loginButtonLocator).toBeVisible(); // Ensure the button is visible
    await loginButtonLocator.click(); // Click the button
  }
}

// Helper functions to fill or click the first matching selector

async function fillFirst(page: Page, selectors: string[], value: string) {
  for (const selector of selectors) {
    const el = page.locator(selector);
    if (await el.count() > 0) {
      await el.first().fill(value);
      return;
    }
  }
  throw new Error(`No matching selector found to fill: ${selectors.join(', ')}`);
}

async function clickFirst(page: Page, selectors: string[]) {
  for (const selector of selectors) {
    const el = page.locator(selector);
    if (await el.count() > 0) {
      await el.first().click();
    /*  
      await expect(
        page.getByText('Products', { exact: true })
      ).toBeVisible();
   */
      return;
    }
  }
  throw new Error(`No matching selector found to click: ${selectors.join(', ')}`);
}
