import {expect,test,request} from '@playwright/test';
const loginPayload = {userEmail:"anshika@gmail.com",userPassword:"Iamking@000"}
let toekn;

test.beforeAll(async () => {
    const apiContext = await request.newContext({
        ignoreHTTPSErrors: true
    });
    const loginResponse = await apiContext.post("https://rahulshettyacademy.com/api/ecom/auth/login", { data: loginPayload });
    expect(loginResponse.ok()).toBeTruthy();
    const loginJsonResponse = await loginResponse.json();
    token = loginJsonResponse.token;
    console.log(token);   // verify you got it
});

test.only('Web API Testing', async ({page}) => {
    page.addInitScript(value => {
        window.localStorage.setItem('token',value);
    },token);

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
});