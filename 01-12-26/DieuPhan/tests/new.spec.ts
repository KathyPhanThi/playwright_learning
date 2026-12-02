import { test, expect } from '@playwright/test';

test.only('has title', async ({ page }) => {
  await page.goto('https://www.automationexercise.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle("Automation Exercise");
});
