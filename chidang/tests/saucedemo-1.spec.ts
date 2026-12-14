import { test, expect } from "@playwright/test";

test('end-to-end order', async ({ page }) => {
    await page.goto('https://www.saucedemo.com/');
    await expect(page).toHaveTitle(/Swag Labs/);

    //Input login credentials and click login button
    await page.getByPlaceholder("Username").fill("standard_user");
    await page.getByPlaceholder("Password").fill("secret_sauce");
    await page.getByRole("button", { name: "Login" }).click();

    //Verify that the products page is displayed
    await expect(page.getByText("Products")).toBeVisible();

    //Add a product to the cart
    await page.locator("#add-to-cart-sauce-labs-backpack").first().click();
    await page.locator("#add-to-cart-sauce-labs-fleece-jacket").first().click();

    //Click on the cart icon
    await page.locator("#shopping_cart_container").click();
    await expect(page.getByText("Your Cart")).toBeVisible();
    await expect(page.getByText("Sauce Labs Backpack")).toBeVisible();
    await expect(page.getByText("Sauce Labs Fleece Jacket")).toBeVisible();
    
    //Click on the checkout button
    await page.getByRole("button", { name: "Checkout" }).click();
    await expect(page.getByText("Checkout: Your Information")).toBeVisible();

    //Fill in the checkout information
    await page.getByPlaceholder("First Name").fill("John");
    await page.getByPlaceholder("Last Name").fill("Doe");
    await page.getByPlaceholder("Zip/Postal Code").fill("12345");
    await page.getByRole("button", { name: "Continue" }).click();

    //Verify that the checkout overview page is displayed
    await expect(page.getByText("Checkout: Overview")).toBeVisible();
    await expect(page.getByText("Item total: $79.98")).toBeVisible();
    await expect(page.getByText("Tax: $6.40")).toBeVisible();
    await expect(page.getByText("Total: $86.38")).toBeVisible();

    //Click on the finish button
    await page.getByRole("button", { name: "Finish" }).click();
    await expect(page.getByText("Checkout: Complete!")).toBeVisible();
    await expect(page.getByText("Thank you for your order!")).toBeVisible();
});