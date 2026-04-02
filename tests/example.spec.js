const { test, expect } = require('@playwright/test');

test.describe('Darkins Indian Artisanal Chocolate Website Tests', () => {
  
  let page;
  let browser;
  
  test.beforeAll(async () => {
    browser = await require('playwright').chromium.launch();
    page = await browser.newPage();
  });

  test.afterAll(async () => {
    await browser.close();
  });

  test('should load the homepage correctly', async () => {
    
    await page.goto('https://darkins.in');  
    
    // Check for the presence of the header text or alt text of the logo image
    const headerAltText = await page.getAttribute('img[alt="Darkins Chocolates"]', 'alt', { timeout: 10000 });
    expect(headerAltText).toBe('Darkins Chocolates'); 
    
  });

   test('should navigate to the shop page', async () => {
   
    await page.goto('https://darkins.in');    
    
    await page.click('text=Shop');    
    
    await expect(page).toHaveURL(/.*collections/);   
   
    await page.waitForSelector('h1:has-text("Collections")', { timeout: 10000 });

    // Ensure product categories are displayed
    const categories = await page.locator('h1:has-text("Collections")');
    await expect(categories).toBeVisible(); 
  });

  test('should click on Bestseller item', async () => {
 
  await page.goto('https://darkins.in/collections');  
  
  const bestsellerItem = await page.locator('div.collection-grid-item >> text=Bestseller');  
  
  await bestsellerItem.click();  

 // Verify the page URL after the click
  await expect(page).toHaveURL(/.*collections/);  
});

test('should select Sample from the dropdown list', async () => {
  
  await page.goto('https://darkins.in/collections/artisanal-dark-chocolate-bars');
  
  await page.click('select[name="FilterTags"]'); 

  // Select the "Sample" option from the dropdown
   await page.selectOption('select[name="FilterTags"]', { value: '/collections/artisanal-dark-chocolate-bars/sample' });

  // Optionally, verify the selected option by checking the dropdown's selected value
  const selectedOption = await page.locator('select[name="FilterTags"]');
  const selectedValue = await selectedOption.inputValue();
  expect(selectedValue).toBe('/collections/artisanal-dark-chocolate-bars/sample');
});


test('should fetch product name, review and price', async () => {
  
  await page.goto('https://darkins.in/collections/artisanal-dark-chocolate-bars/sample#MainContent');
  
  const products = await page.locator('div[class="grid-view-item product-card"]');
  const productData = [];
  const productCount = await products.count();

// Loop through the products and fetch data for each one
  for (let i = 0; i < productCount; i++) {
    const productName = await products.nth(i).locator('a[class="grid-view-item__link grid-view-item__image-container full-width-link"]').innerText();
    const reviews = await products.nth(i).locator('div[class="jdgm-prev-badge"]').innerText();
    const price = await products.nth(i).locator('span[class="price-item price-item--regular"]').innerText();

    productData.push({
      productName,
      reviews,
      price,
    });
  }
  
  console.log(productData);

  expect(productData.length).toBeGreaterThan(0);
});


});