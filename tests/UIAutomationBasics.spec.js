const {test,expect} = require('@playwright/test');

test('Playwright First Test', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());
});

test('Declaring the page as a fixture(parameter)', async ({browser,page})=>
    {
        await page.goto('https://google.com');
        //const context = await browser.newContext();
        console.log(await page.title());
        await expect(page).toHaveTitle('Google');
    });

test('Validating error message by entering incorrect username', async ({browser})=>
{
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
    console.log(await page.title());

    //login flow edge scenario
    await page.locator('input#username').fill('rahulshetty');
    await page.locator('[type="password"]').fill('Learning@830$3mK2');
    await page.locator('#signInBtn').click();
    console.log(await page.locator("[style*='block']").textContent());
    await expect(page.locator("[style*='block']")).toContainText('Incorrecting');
});

test('Validating error message by entering correct login credentials', async ({browser})=>
    {
        const context = await browser.newContext();
        const page = await context.newPage();
        await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        console.log(await page.title());
    
        //login flow edge scenario
        await page.locator('input#username').fill('rahulshetty');
        await page.locator('[type="password"]').fill('Learning@830$3mK2');
        await page.locator('#signInBtn').click();
    });

    test('Entering correct credentials after getting an error', async ({browser})=>
        {
            const context = await browser.newContext();
            const page = await context.newPage();

            //locators
            const userName = page.locator('input#username');
            const password = page.locator('[type="password"]');
            const signInButton = page.locator('#signInBtn');

            await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
            console.log(await page.title());
        
            //login flow edge scenario
            await userName.fill('rahulshetty');
            await password.fill('Learning@830$3mK2');
            await signInButton.click();
            console.log(await page.locator("[style*='block']").textContent());
            await expect(page.locator("[style*='block']")).toContainText('Incorrect');

            //Entering correct credentials
            await userName.fill("");
            await userName.fill("rahulshettyacademy");
            await password.fill('Learning@830$3mK2');
            await signInButton.click();

            //Asserting a product title displayed on the page after successful login
            // await expect(page.locator(".card-body a").nth(0)).toContainText("iphone X");
            await expect(page.locator(".card-body a").first()).toHaveText("iphone X");
        });

        test('Fetching titles of all the products', async ({ browser }) => {

            const context = await browser.newContext();
            const page = await context.newPage();
        
            // locators
            const userName = page.locator('#username');
            const password = page.locator('[type="password"]');
            const signInButton = page.locator('#signInBtn');
            const productTitles = page.locator('.card-body a');
        
            await page.goto('https://rahulshettyacademy.com/loginpagePractise/');
        
            await userName.fill('rahulshettyacademy');
            await password.fill('Learning@830$3mK2');
            await signInButton.click();
        
            // Wait until products are visible
            await productTitles.first().waitFor();
        
            const allProducts = await productTitles.allTextContents();
        
            console.log(allProducts);
        });