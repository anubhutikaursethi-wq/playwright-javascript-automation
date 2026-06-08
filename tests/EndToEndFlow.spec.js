const {test,expect} = require('@playwright/test');

test('End to end flow of adding a product to cart till placing the order successfully', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();

    // locators
    const email = page.locator('#userEmail');
    const password = page.locator('#userPassword');
    const loginButton = page.locator('#login');
    const productTitles = page.locator('.card-body');
    const productName = "ZARA COAT 3";

    await page.goto('https://rahulshettyacademy.com/client/#/auth/login');

    //Login to the application
    await email.fill('anubhutikaursethi@gmail.com');
    await password.fill('Iamanubhuti@000');
    await loginButton.click();

    // Wait until products are visible
    await productTitles.first().waitFor();
    const allProducts = await productTitles.allTextContents();
    console.log(allProducts);

    const count = await productTitles.count();
    for(let i=0; i<count; i++)
    {
        if(await productTitles.nth(i).locator('b').textContent() === productName)
        {
            //Adding the product to cart
            await productTitles.nth(i).locator('text= Add To Cart').click();
            break;
        }
    }

    // Navigating to the cart page
    const cartButton = page.locator("[routerlink*='cart']");

    await cartButton.click();
    await page.locator("div li h3").waitFor();
    const bool = await page.locator("div li h3:has-text('"+productName+"')").isVisible();
    expect(bool).toBeTruthy();

    // Navigating to the checkout page

    const checkOutButton = page.locator("text=Checkout");
    await checkOutButton.click();
    
    //Check if cvv code is visible on the page
    const cvvCode = page.locator("//div[text()='CVV Code ']/following-sibling::input");
    const nameOnCard = page.locator("//div[normalize-space(text())='Name on Card']/following-sibling::input");
    const couponCode = page.locator("[name='coupon']");
    const applyCouponButton = page.locator("//button[text()='Apply Coupon']");
    const selectCountry = page.locator("[placeholder='Select Country']");
    const userName = page.locator("[class*='user__name'] label");

    await cvvCode.waitFor();

    await cvvCode.fill("123");
    await nameOnCard.fill("anubhuti");
    await couponCode.fill("rahulshettyacademy");
    await applyCouponButton.click();
    
    expect(await userName.textContent()).toContain("anubhuti");

   // Selecting the country from a dynamic dropdown
   await selectCountry.click();
    await page.keyboard.press('I');
    await page.keyboard.press('n');
    await page.keyboard.press('d');
    await page.waitForTimeout(1500);

    // Wait for the dropdown item to appear
    await page.locator("[class*='ta-item']").first().waitFor({ state: 'visible', timeout: 5000 });

    // Click the India option
    await page.locator("text=' India'").click();

    const placeOrderButton = page.locator("[class*='btnn action__submit']");
    await placeOrderButton.first().waitFor({ state: 'visible', timeout: 5000 });
    await page.locator("a[class*='btnn action__submit']").first().click();
    
    const orderConfirmationMessage = page.locator("td h1");
    await orderConfirmationMessage.waitFor();
    const messageText = await orderConfirmationMessage.textContent();
    expect(messageText.trim().toUpperCase()).toBe("THANKYOU FOR THE ORDER.");
});