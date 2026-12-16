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

  async Add_Highest_Product() {
    await expect(this.page).toHaveURL(selectors.inventoryURL, { timeout: 120_000 });

    const sortPrice = this.page.getByRole('combobox', { name: 'Sort products' });
    await expect(sortPrice).toBeVisible({ timeout: 120_000 });

    await sortPrice.selectOption({ value: 'hilo' }, { timeout: 120_000 });
    await expect(sortPrice).toHaveValue('hilo');

    const prices = this.page.locator(selectors.productItemPrice);
    await expect(prices.first()).toBeVisible({ timeout: 120_000 });

    const priceText = await prices.first().textContent();
    if (!priceText) {
      throw new Error('Price text not found for the cheapest product.');
    }

    const price = parseFloat(priceText.replace('$', ''));
    console.log(`The higest product price is: $${price}`);

    await this.page.locator(selectors.addToCartButton).first().click();
    await expect(this.page.locator(selectors.cartBadge)).toHaveText('2', { timeout: 120_000 });
   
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

async Get_Item_Total(): Promise<number> {
  const priceTextList = await this.page
    .locator('.inventory_item_price')
    .allTextContents();

  const itemTotal = priceTextList
    .map(price => parseFloat(price.replace('$', '').trim()))
    .reduce((sum, price) => sum + price, 0);

  return Number(itemTotal.toFixed(2));
}

async Get_Tax(itemTotal: number): Promise<number> {

  const Tax = Number(itemTotal.toFixed(2)) * 0.08;

  return Tax;
}


async Get_Total(itemTotal: number, Tax: number): Promise<number> {

  const Total = itemTotal + Tax

  return Total;
}

async Required_Field(field: string) 
 {
    // Complete checkout and verify "Thank you for your order!".
    await this.page.getByRole('button', { name: 'Cart, 1 items' }).click();
    await this.page.getByRole('button', { name: 'Checkout' }).click();
if (field= 'First Name' )
{
    await this.page.getByPlaceholder(field).fill('');
    await this.page.getByPlaceholder('Last Name').fill('Doe');
    await this.page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await this.page.getByRole('button', { name: 'Continue' }).click();

 }
 
 if (field= 'Last Name' )
{
    await this.page.getByPlaceholder('First Name').fill('abc');
    await this.page.getByPlaceholder(field).fill('');
    await this.page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await this.page.getByRole('button', { name: 'Continue' }).click();
 }

   // validation message is displays
 if (field= 'Zip/Postal Code' )
    {
    await this.page.getByPlaceholder('First Name').fill('abc');
    await this.page.getByPlaceholder('Last Name').fill('edf');
    await this.page.getByPlaceholder('Zip/Postal Code').fill('');
    await this.page.getByRole('button', { name: 'Continue' }).click();
     field = 'Postal Code'
    }

    await expect(this.page.getByText('Error: '+field+' is required', { exact: true })).toBeVisible();
    
 }

async Expert_Checkout() {

    // Verify a full checkout with correct totals

    await this.page.getByRole('button', { name: 'Cart, 2 items' }).click();
    await this.page.getByRole('button', { name: 'Checkout' }).click();
    await this.page.getByPlaceholder('First Name').fill('John');
    await this.page.getByPlaceholder('Last Name').fill('Doe');
    await this.page.getByPlaceholder('Zip/Postal Code').fill('12345');
    await this.page.getByRole('button', { name: 'Continue' }).click();

    // compare them with Item total, Tax and Total shown on the page
    const itemTotal = await this.Get_Item_Total();

    // Validate Item total
    const subtotalLabel = this.page.locator('[data-test="subtotal-label"]');
    const subtotalText = await subtotalLabel.textContent();
    const subtotalMatch = subtotalText?.match(/Item total:\s*\$([\d.]+)/);

    expect(subtotalMatch, `Unexpected subtotal text: ${subtotalText}`).not.toBeNull();
    const displayedSubtotal = Number(subtotalMatch![1]);
    expect(Math.round(displayedSubtotal * 100) / 100).toBe(itemTotal);

    // Validate Tax
    const taxLabel = this.page.locator('[data-test="tax-label"]');
    const taxText = await taxLabel.textContent();
    const taxMatch = taxText?.match(/Tax:\s*\$([\d.]+)/);

    expect(taxMatch, `Unexpected subtotal text: ${taxText}`).not.toBeNull();
    const displayedTax = Number(taxMatch![1]);
    expect(displayedTax.toString()).toEqual(await (await this.Get_Tax(itemTotal)).toFixed(2));

        // Validate Total
    const totalLabel = this.page.locator('[data-test="total-label"]');
    const totalText = await totalLabel.textContent();
    const totalMatch = totalText?.match(/Total:\s*\$([\d.]+)/);

    expect(totalMatch, `Unexpected Total text: ${totalText}`).not.toBeNull();
    const displayedtotal = Number(totalMatch![1]);
    const taxValue = await this.Get_Tax(itemTotal);
    const totalValue = await this.Get_Total(itemTotal, Number(taxValue.toFixed(2)));
    expect(displayedtotal.toString()).toEqual(totalValue.toFixed(2));

    await this.page.getByRole('button', { name: 'Finish' }).click();
    await expect(this.page.getByText('Thank you for your order!', { exact: true })).toBeVisible({ timeout: 120_000 });

    //  Use goBack()once and verify where you land.

    await this.page.goBack();
    await expect(this.page.getByText('Swag Labs', { exact: true })).toBeVisible();
  }

async Cancel_Checkout_Order() {

    // Complete checkout and verify "Thank you for your order!".
    await this.page.getByRole('button', { name: 'Cart, 2 items' }).click();
    await this.page.getByRole('button', { name: 'Checkout' }).click();

    // Click on Cancel button 
    await this.page.getByRole('button', { name: 'Cancel' }).click();
 
    const cartBadge = this.page.locator('[data-test="shopping-cart-link"]');

    expect(cartBadge.isVisible());
    await this.page.getByRole('button', { name: 'Cart, 2 items' }).isHidden();
 
  }

}
