import { test, expect } from '@playwright/test';
import fs from 'fs';

// Final challenge - Test B: The Internet tour
test.use({ baseURL: 'https://the-internet.herokuapp.com' });

test('Test B: The Internet tour', async ({ page }, testInfo) => {
  // 1. On /dynamic_controls: enable the input and type into it
  await page.goto('/dynamic_controls');
  await page.getByRole('button', { name: 'Enable' }).click();
  await page.locator('#input-example input').fill('hello'); // fill waits until the input is enabled
  await expect(page.locator('#message')).toHaveText("It's enabled!");
  await expect(page.locator('#input-example input')).toHaveValue('hello');

  // 2. On /nested_frames: verify the text of all four frames
  await page.goto('/nested_frames');
  const topFrame = page.frameLocator('frame[name="frame-top"]');
  await expect(topFrame.frameLocator('frame[name="frame-left"]').locator('body')).toHaveText('LEFT');
  await expect(topFrame.frameLocator('frame[name="frame-middle"]').locator('#content')).toHaveText('MIDDLE');
  await expect(topFrame.frameLocator('frame[name="frame-right"]').locator('body')).toHaveText('RIGHT');
  await expect(page.frameLocator('frame[name="frame-bottom"]').locator('body')).toHaveText('BOTTOM');

  // 3. On /javascript_alerts: handle all three dialogs (register each handler BEFORE the click)
  await page.goto('/javascript_alerts');

  page.once('dialog', dialog => dialog.accept());
  await page.getByRole('button', { name: 'Click for JS Alert' }).click();
  await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

  page.once('dialog', dialog => dialog.dismiss());
  await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
  await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

  page.once('dialog', dialog => dialog.accept('Playwright'));
  await page.getByRole('button', { name: 'Click for JS Prompt' }).click();
  await expect(page.locator('#result')).toHaveText('You entered: Playwright');

  // 4. On /windows: open the new tab, verify it, close it
  await page.goto('/windows');
  const popupPromise = page.waitForEvent('popup'); // start waiting BEFORE the click
  await page.getByRole('link', { name: 'Click Here' }).click();
  const newTab = await popupPromise;
  await expect(newTab.locator('h3')).toHaveText('New Window');
  await newTab.close();
  await expect(page.locator('h3')).toHaveText('Opening a new window');

  // 5. Upload a file with a unique name, then download it and verify the name
  const fileName = `upload-sample-${Date.now()}.txt`;
  const filePath = testInfo.outputPath(fileName);
  fs.copyFileSync('tests/data/upload-sample.txt', filePath);

  await page.goto('/upload');
  await page.locator('#file-upload').setInputFiles(filePath);
  await page.locator('#file-submit').click();
  await expect(page.locator('#uploaded-files')).toHaveText(fileName);

  await page.goto('/download');
  const downloadPromise = page.waitForEvent('download'); // start waiting BEFORE the click
  await page.getByRole('link', { name: fileName }).click();
  const download = await downloadPromise;
  expect(download.suggestedFilename()).toBe(fileName);
});
