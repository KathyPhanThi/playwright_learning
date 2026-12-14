import { Page, expect, test } from '@playwright/test';
import { once } from 'process';


const selectors = {
  inventoryURL: /\/inventory\.html/,
  productItemPrice: '.inventory_item_price',
  addToCartButton: '.inventory_item:first-child button',
  cartBadge: '.shopping_cart_badge'
};

//Create a typed array of 4 sort cases

const sortCases = ['lohi', 'hilo', 'az', 'za'];

export class ProductPage 
{
  constructor(public page: Page) { }

  async Price_Sort(sort_label: string)
  
  {
    await expect(this.page).toHaveURL(selectors.inventoryURL, { timeout: 120_000 });

    const sortPrice = this.page.getByRole('combobox', { name: 'Sort products' });
    await expect(sortPrice).toBeVisible({ timeout: 120_000 });

  // Use a for...of loop to create one test per case, titled Verify products are sorted by <label>.
  for (const sortCase of sortCases) {
    await test.step(`Verify products are sorted by ${sort_label}`, async () => {
      await sortPrice.selectOption({ value: sortCase }, { timeout: 120_000 });
      await expect(sortPrice).toHaveValue(sortCase);

      const prices = this.page.locator(selectors.productItemPrice);
      await expect(prices.first()).toBeVisible({ timeout: 120_000 });
      console.log(` Products are sorted by ${sort_label} successfully.`);

      // Additional verification logic can be added here to check the actual order of products based on the selected sort option.
//read all prices with allTextContents(), for prices, turn $29.99 into the number 29.99 , compare with a sorted copy of the same list

await this.page.locator(selectors.productItemPrice).allTextContents().then((prices) => {
  const priceNumbers = prices.map(price => parseFloat(price.replace('$', '')));
  const sortedPrices = [...priceNumbers].sort((a, b) => a - b);

  if (sortCase === 'lohi') 
    {
    expect(priceNumbers).toEqual(sortedPrices);
  } 
  else if (sortCase === 'hilo') {
    expect(priceNumbers).toEqual(sortedPrices.reverse());
  } 
  else if (sortCase === 'az') {
    // Implement logic for A to Z sorting verification if needed
  } 
  else if (sortCase === 'za') {
    // Implement logic for Z to A sorting verification if needed
  }
  
  });
   
    });
  }
}

async Add_Cheapest_Product() {
    await expect(this.page).toHaveURL(selectors.inventoryURL, { timeout: 120_000 });

    const sortPrice = this.page.getByRole('combobox', { name: 'Sort products' });
    await expect(sortPrice).toBeVisible({ timeout: 120_000 });

    await sortPrice.selectOption({ value: 'lohi' }, { timeout: 120_000 });
    await expect(sortPrice).toHaveValue('lohi');

    const prices = this.page.locator(selectors.productItemPrice);
    await expect(prices.first()).toBeVisible({ timeout: 120_000 });

    const priceText = await prices.first().textContent();
    if (!priceText) {
      throw new Error('Price text not found for the cheapest product.');
    }

    const price = parseFloat(priceText.replace('$', ''));
    console.log(`The cheapest product price is: $${price}`);

    await this.page.locator(selectors.addToCartButton).first().click();
    await expect(this.page.locator(selectors.cartBadge)).toHaveText('1', { timeout: 120_000 });
   
  }

   async Checkout_Order() {

    // Complete checkout and verify "Thank you for your order!".
    await this.page.getByRole('button', { name: 'Cart, 1 items' }).click();
    await this.page.getByRole('button', { name: 'Checkout' }).click();
    await this.page.getByPlaceholder('First Name').fill('John');
    await this.page.getByPlaceholder('Last Name').fill('Doe');
    await this.page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await this.page.getByRole('button', { name: 'Continue' }).click();
    await this.page.getByRole('button', { name: 'Finish' }).click();
    await expect(this.page.getByText('Thank you for your order!', { exact: true })).toBeVisible({ timeout: 120_000 });

    //  Use goBack()once and verify where you land.
    await this.page.goBack();
       await expect(this.page.getByText('Swag Labs', { exact: true })).toBeVisible();
  }
}
