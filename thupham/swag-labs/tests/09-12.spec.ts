import { test, expect, Page } from '@playwright/test';

test.describe('09-12 Swag Labs', () => {
  test('Part 1 - Input actions', async ({ page }) => {
      await page.goto('https://www.saucedemo.com/');
  
      // 1.1 Type a username
      await page.getByTestId('username').fill('standard_user');
  
      // 1.2 Type the password,then submit with the Enter key (no click)
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByTestId('password').press('Enter');

      // 1.3 Type the username one key at a time
      await page.goto('https://www.saucedemo.com/');

      await page.getByTestId('username').pressSequentially('standard_user', { delay: 100 });

      // 1.4 Clear the username field, verify it is empty
      await page.getByTestId('username').clear();
      
      await expect(page.getByTestId('username')).toHaveValue('');

      // 1.5 Sort by "Price (high to low)"
      await page.getByTestId('username').fill('standard_user');
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByTestId('password').press('Enter');
      await expect(page.getByTestId('title')).toHaveText('Products');

      await page.getByTestId('product-sort-container').selectOption('hilo');
      
      // 1.6 Tick checkbox 1, untick checkbox 2, verify both
      await page.goto('https://the-internet.herokuapp.com/checkboxes');

      await page.getByRole('checkbox').nth(0).check();
      await page.getByRole('checkbox').nth(1).uncheck();

      await expect(page.getByRole('checkbox').nth(0)).toBeChecked();
      await expect(page.getByRole('checkbox').nth(1)).not.toBeChecked();

      // 1.7 Select "Option 2"
      await page.goto('https://the-internet.herokuapp.com/dropdown');

      await page.locator('#dropdown').selectOption('2');
      await expect(page.locator('#dropdown')).toHaveValue('2');

      // 1.8 Press the Tab key in the input, verify the result text
      await page.goto('https://the-internet.herokuapp.com/key_presses');

      await page.locator('#target').press('Tab');
      await expect(page.locator('#result')).toHaveText('You entered: TAB');

      // 1.9 Hover the 1st avatar. verify its caption shows
      await page.goto('https://the-internet.herokuapp.com/hovers');

      await page.locator('.figure').first().hover();
      await expect(page.locator('.figcaption').first()).toBeVisible();
      await expect(page.locator('.figcaption').first()).toContainText('name: user1');

      // 1.10 Drag column A onto column B, verify the headers swapped
      await page.goto('https://the-internet.herokuapp.com/drag_and_drop');

      await page.locator('#column-a').dragTo(page.locator('#column-b'));
      await expect(page.locator('#column-a header')).toHaveText('B');

    });

  test('Part 2 - Auto-waiting and actionability', async ({ page }) => {
    
      // 2.1 Click Start; text "Hello World!" is hidden, then shown after a few seconds
      await page.goto('https://the-internet.herokuapp.com/dynamic_loading/1');

      await page.getByRole('button', { name: 'Start' }).click();
      await expect(page.locator('#finish')).toHaveText('Hello World!', { timeout: 10000 });

      // 2.2 Same, but the element is added to the DOM only after loading
      await page.goto('https://the-internet.herokuapp.com/dynamic_loading/2');

      await page.getByRole('button', { name: 'Start' }).click();
      await expect(page.locator('#loading')).toBeHidden({ timeout: 10000});
      await expect(page.locator('#finish')).toHaveText('Hello World!');

      // 2.3 Type into the disabled input before enabling it, with a short timeout. What happens and why?
      await page.goto('https://the-internet.herokuapp.com/dynamic_controls');

      // await page.locator('#input-example input').fill('hello', { timeout: 2000});
      
      // 2.4 Click Enable then type; no manual wait
      await page.getByRole('button', { name: 'Enable' }).click();
      await page.locator('#input-example input').fill('hello');
      await expect(page.locator('#message')).toHaveText("It's enabled!");

      // 2.5 Click Remove, verify the checkbox disappears
      await page.getByRole('button', { name: 'Remove '}).click();
      await expect(page.locator('#checkbox')).toBeHidden({ timeout: 10000});

      // 2.6 Login is slow; verify the Products title without failing
      await page.goto('https://www.saucedemo.com/');

      await page.getByTestId('username').fill('performance_glitch_user');
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByTestId('password').press('Enter');

      await expect(page.getByTestId('title')).toHaveText('Products', { timeout: 10000 });

      // 2.7 Check that Login is clickable without clicking it
      await page.goto('https://www.saucedemo.com/');
      await page.getByTestId('login-button').click({ trial: true });

    });

  test('Part 3 - Navigation', async ({ page }) => {

      // 3.1 Open the login page using baseurl
      await page.goto('/');

      // 3.2 Verify the browser tab title
      await expect(page).toHaveTitle('Swag Labs');

      // 3.3 Log in, verify you are on the inventory page
      await page.getByTestId('username').fill('standard_user');
      await page.getByTestId('password').fill('secret_sauce');
      await page.getByTestId('password').press('Enter');

      await expect(page).toHaveURL(/inventory\.html/);
  
      // 3.4 Click the Backpack name, wait until the detail URL is loaded
      await page.getByText('Sauce Labs Backpack').click();
      await page.waitForURL(/inventory-item.html\?id=4/);

      // 3.5 Go back to the list, then forward to the detail page
      await page.goBack();
      await expect(page).toHaveURL(/inventory\.html/);

      await page.goForward();
      await expect(page).toHaveURL(/inventory-item.html\?id=4/);

      // 3.6 Add the Backpage to cart, reload, verify the badge still show 1
      await page.getByRole('button', { name: 'Add to cart' }).click();
      await page.reload();
      await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

      // 3.7 Open /inventory.html directly, verify the access error
      await page.context().clearCookies();
      await page.goto('/inventory.html');
      await expect(page.getByTestId('error')).toContainText('You can only access');

    });

  test('Part 4 - Frames', async ({ page }) => {

      // 4.1 Read the editor text inside the TinyMCE iframe #mce_0_ifr
      await page.goto('https://the-internet.herokuapp.com/iframe');

      const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
      await expect(editor).toHaveText('Your content goes here.');

      // 4.2 Same, with the newer contactFrame() style
      const editor2 = page.locator('#mce_0_ifr').contentFrame().locator('#tinymce');
      await expect(editor2).toHaveText('Your content goes here.');

      // 4.3 Read "MIDDLE" from the middle frame inside the top frame
      await page.goto('https://the-internet.herokuapp.com/nested_frames');

      await expect(
        page
          .frameLocator('frame[name="frame-top"]')
          .frameLocator('frame[name="frame-middle"]')
          .locator('#content')
      ).toHaveText('MIDDLE');

      await expect(
        page
          .locator('frame[name="frame-top"]')
          .contentFrame()
          .locator('frame[name="frame-middle"]')
          .contentFrame()
          .locator('#content')
      ).toHaveText('MIDDLE');

      // 4.4 Read "BOTTOM" from the bottom frame
      await expect(
        page
          .frameLocator('frame[name="frame-bottom"]')
          .locator('body')
      ).toHaveText('BOTTOM');

      await expect(
        page
          .locator('frame[name="frame-bottom"]')
          .contentFrame()
          .locator('body')
      ).toHaveText('BOTTOM');

      /* 4.5 Try page.locator('#content') without entering a frame. What happens?
      await expect(page.locator('#content')).toHaveText('MIDDLE', { timeout: 2000 });

      Result: Error: element(s) not found
      */

    });

  test('Part 5 - Dialogs, modals and new tabs', async ({ page }) => {

      // 5.1 Accept the JS Alert and check its message
      await page.goto('https://the-internet.herokuapp.com/javascript_alerts');

      page.once('dialog', async d => {
        expect(d.message()).toBe('I am a JS Alert');
        await d.accept(); 
      });

      await page.getByRole('button', { name: 'Click for JS Alert'}).click();
      await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');

      // 5.2 Click Cancel on the JS Confirm
      page.once('dialog', async d => {
        expect(d.message()).toBe('I am a JS Confirm');
        await d.dismiss(); 
      });

      await page.getByRole('button', { name: 'Click for JS Confirm'}).click();
      await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

      // 5.3 Type a text into the JS Prompt and press OK (e.g: "Playwright")
      page.once('dialog', async d => {
        expect(d.message()).toBe('I am a JS prompt');
        await d.accept('Playwright'); 
      });

      await page.getByRole('button', { name: 'Click for JS Prompt'}).click();
      await expect(page.locator('#result')).toHaveText('You entered: Playwright');

      // 5.4 Without any handler, click JS Confirm. What does #result show and why?
      await page.getByRole('button', { name: 'Click for JS Confirm' }).click();
      await expect(page.locator('#result')).toHaveText('You clicked: Cancel');

      // 5.5 Right-click the box, accept the alert it opens
      await page.goto('https://the-internet.herokuapp.com/context_menu');

      page.once('dialog', d => d.accept(''));
      await page.locator('#hot-spot').click({ button: 'right'});

      // 5.6 Close the HTML modal that opens on page load
      await page.goto('https://the-internet.herokuapp.com/entry_ad');

      await page.locator('.modal-footer p').click();
      await expect(page.locator('#modal')).toBeHidden();

      // 5.7 Click "Click Here", work with the new tab
      await page.goto('https://the-internet.herokuapp.com/windows');

      const popupPromise = page.waitForEvent('popup');
      await page.getByRole('link', { name: 'Click Here' }).click();
      const newTab = await popupPromise;
      
      await expect(newTab.locator('h3')).toHaveText('New Window');

      // 5.8 Close the new tab and verify the original page is still usable
      await newTab.close();
      await expect(page.locator('h3')).toHaveText('Opening a new window');

    });

});
